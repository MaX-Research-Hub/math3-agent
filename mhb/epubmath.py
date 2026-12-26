"""The formulas of an EPUB for the reading systems that have no MathML: many on Android print it as loose letters.

A short formula, as y = mx + b or 3/2, is HTML text, with italic letters and sub and sup: it takes the size, the font
and the colour of the page, dark theme included. Any other formula is a PNG that XeTeX draws in the fonts of the book,
with its width and its depth in em, on white, so that it reads in a dark theme too. filters/epubmath.lua puts them
in the book in place of the formulas."""

from __future__ import annotations

import html
import json
import os
import re
import shutil
import subprocess

from .textmath import tex_text

NB = "\u00a0"
REL = {"=": "=", "<": "&lt;", ">": "&gt;", r"\leq": "≤", r"\le": "≤", r"\geq": "≥", r"\ge": "≥", r"\neq": "≠",
       r"\ne": "≠", r"\approx": "≈", r"\to": "→", r"\Rightarrow": "⇒", r"\in": "∈", r"\lt": "&lt;", r"\gt": "&gt;"}
BIN = {"+": "+", "-": "−", r"\times": "×", r"\div": "÷", r"\cdot": "·", r"\pm": "±"}
SYM = {r"\dots": "…", r"\ldots": "…", r"\cdots": "…", r"\%": "%", r"\$": "$", r"\circ": "°", r"\infty": "∞",
       r"\pi": "π", r"\alpha": "α", r"\beta": "β", r"\gamma": "γ", r"\theta": "θ", r"\{": "{", r"\}": "}",
       r"\triangle": "△", r"\angle": "∠", r"\parallel": "∥", r"\perp": "⊥", r"\varphi": "φ", r"\delta": "δ",
       r"\varepsilon": "ε", r"\lambda": "λ", r"\mu": "μ", r"\sigma": "σ", r"\omega": "ω", r"\Delta": "Δ",
       r"\lvert": "|", r"\rvert": "|"}
FUN = {rf"\{f}" for f in ("sin", "cos", "tan", "cot", "sec", "csc", "arcsin", "arccos", "arctan", "sinh", "cosh",
                          "tanh", "ln", "log", "exp", "gcd", "lcm", "max", "min")}
SPACE = {r"\,": "\u202f", r"\;": NB, r"\ ": NB, r"\quad": NB + " ", r"\qquad": NB + NB + " ", r"\!": "", "~": NB}
_TOKEN = re.compile(r"\\[A-Za-z]+|\\.|\s+|\d+(?:\{,\}\d+)?|.", re.S)


class _Hard(Exception):
    """The formula is no line of text."""


class _Line:
    def __init__(self, tex: str):
        self.t = [x for x in _TOKEN.findall(tex) if not x.isspace()]
        self.i = 0

    def arg(self) -> list[str]:
        """The tokens of the next argument."""
        if self.i >= len(self.t):
            raise _Hard
        x = self.t[self.i]
        self.i += 1
        if x != "{":
            return [x]
        depth, start = 1, self.i
        while depth:
            if self.i >= len(self.t):
                raise _Hard
            depth += {"{": 1, "}": -1}.get(self.t[self.i], 0)
            self.i += 1
        return self.t[start:self.i - 1]


def _run(tokens: list[str], small: bool = False) -> str:
    """HTML of a list of tokens. `small`: inside a script or a fraction, with no script, fraction or wide space."""
    p, out, unary, depth, fun = _Line(""), [], True, 0, False
    p.t = tokens
    while p.i < len(p.t):
        x = p.t[p.i]
        p.i += 1
        if fun and x not in ("^", "_"):       # sin x and sin² x, but sin(x + 1)
            out.append("" if x in "()[],;" or x in REL or x in SPACE else NB)
            fun = False
        if x in FUN:
            if out and re.search(r"[\w>°′)]$", out[-1]):
                out.append(NB)
            out.append(x[1:])
            fun, unary = True, True
            continue
        if x in REL:
            out.append(REL[x] if small else f"{NB}{REL[x]} ")
            unary = True
            continue
        if x in BIN:
            out.append(BIN[x] if small or unary else f"{NB}{BIN[x]}{NB}")
            unary = True
            continue
        if x in (r"\text", r"\mathrm"):
            raise _Hard          # the tokens lost its spaces: html_of() takes the texts out first
        if x[0] == "\ue000":
            out.append(html.escape(x[1:]))
        elif re.fullmatch(r"[A-Za-z]", x):
            out.append(f'<span class="mi">{x}</span>')
        elif x[0].isdigit():
            out.append(x.replace("{,}", ","))
        elif x in "()[]|,;:.!/?":
            depth += (x in "([") - (x in ")]")
            out.append(x + ((NB if depth > 0 else " ") if x in ",;" and not small else ""))     # (1, 3) on one line
            unary = x in "([,;:|"
            continue
        elif x == "'":
            out.append("′")
        elif x in SYM:
            out.append(SYM[x])
        elif x in SPACE:
            out.append(SPACE[x])
            continue
        elif x in (r"\left", r"\right"):
            if p.i < len(p.t) and p.t[p.i] in "()[]|":
                continue
            raise _Hard
        elif x in "^_" and not small:
            a = p.arg()
            if a == [r"\circ"]:
                out.append("°")
            else:
                tag = "sup" if x == "^" else "sub"
                out.append(f"<{tag}>{_run(a, small=True)}</{tag}>")
            if p.i < len(p.t) and p.t[p.i] in "^_":
                raise _Hard      # a letter with both scripts
            if fun:
                continue
        elif x in (r"\frac", r"\tfrac", r"\dfrac") and not small:
            a, b = p.arg(), p.arg()
            if not all(len(z) <= 2 and all(re.fullmatch(r"[A-Za-z]|\d+", y) for y in z) for z in (a, b)):
                raise _Hard
            out.append(f'<span class="fr"><sup>{_run(a, small=True)}</sup>/<sub>{_run(b, small=True)}</sub></span>')
        else:
            raise _Hard
        unary = False
    return "".join(out)


_TEXT = re.compile(r"\\(?:text|mathrm|operatorname)\{([^{}\\$]*)\}")


def html_of(tex: str) -> str | None:
    """The formula as HTML text, or None when it needs a picture."""
    tokens, i = [], 0
    for m in _TEXT.finditer(tex):
        tokens += _Line(tex[i:m.start()]).t + ["\ue000" + m[1]]
        i = m.end()
    try:
        out = _run(tokens + _Line(tex[i:]).t).strip(" ")
    except _Hard:
        return None
    long = len(re.sub(r"<[^>]*>|&\w+;", "", out))
    if long > 24:                # a line of a phone: a long sum breaks after its signs
        out = re.sub(rf"({NB}[+−×÷·±]){NB}", r"\1 ", out)
    short = long <= 14           # y = 3x + 2 stays on one line
    return re.sub(r" (?![^<>]*>)", NB, out) if short and ", " not in out else out


_MATH = re.compile(r"\$\$(.*?)\$\$|(?<![\\$])\$((?:\\[^\n]|[^$\\\n])+)\$", re.S)
_TAG = re.compile(r"\\tag\{[^{}]*\}\s*$")
DPI = 400


def key(tex: str, display: bool) -> str:
    return ("D" if display else "I") + re.sub(r"\s+", " ", tex).strip()


def write(md: str, outdir: str, header: str, command) -> tuple[str, int]:
    """Write outdir/math.json, the HTML of each formula of the Markdown by its key, and the pictures in
    outdir/formule. `header` is the LaTeX before \\begin{document}, and `command` gives the command that compiles a
    file. Give back the path of math.json and the number of the pictures."""
    out, hard = {}, []
    for m in _MATH.finditer(md):
        display = m[1] is not None
        tex = _TAG.sub("", m[1] if display else m[2]).strip()
        k = key(tex, display)
        if k in out:
            continue
        h = None if display and re.search(r"\\d?frac(?![a-z])", tex) else html_of(tex)
        if h is None:
            hard.append((k, tex, display))
            out[k] = ""
        else:
            out[k] = f'<span class="{"md" if display else "m"}">{h}</span>'
    if hard:
        for (k, tex, display), (src, deep, wide) in zip(hard, _draw(hard, outdir, header, command), strict=True):
            alt = html.escape(tex_text(tex), quote=True)
            img = (f'<img src="{src}" alt="{alt}" class="{"fd" if display else "f"}" '
                   f'style="width:{wide:.3f}em;vertical-align:{-deep:.3f}em" />')
            out[k] = f'<span class="md">{img}</span>' if display else img
    path = os.path.join(outdir, "math.json")
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False)
    return path, len(hard)


def _draw(hard: list[tuple[str, str, bool]], outdir: str, header: str, command) -> list[tuple[str, float, float]]:
    """A picture of each formula, with its depth and its width in em, a hair of white round it included."""
    from .latex import brace_scripts  # latex.py imports much: only when there is something to draw
    d = os.path.join(outdir, "formule")
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    body = "\n".join(r"\formula{$" + (r"\displaystyle " if display else "") + tex + "$}" for _, tex, display in hard)
    body = brace_scripts(body)     # as in the PDF: `_\mathbb{Q}` stops XeTeX
    open(os.path.join(outdir, "formule.tex"), "w", encoding="utf-8").write(header + r"""
\newsavebox\fbx \newwrite\fms \immediate\openout\fms=formule.txt
\newcommand\formula[1]{\sbox\fbx{\color{black}#1}\immediate\write\fms{\the\ht\fbx\space\the\dp\fbx\space\the\wd\fbx}%
  \pdfpagewidth=\dimexpr\wd\fbx+2pt\relax \pdfpageheight=\dimexpr\ht\fbx+\dp\fbx+2pt\relax
  \shipout\vbox{\kern-1in\kern1pt\hbox{\kern-1in\kern1pt\box\fbx}}}
\hoffset=0pt \voffset=0pt
\begin{document}
""" + body + "\n\\immediate\\closeout\\fms\n\\end{document}\n")
    r = subprocess.run(command("formule.tex"), cwd=outdir, capture_output=True, text=True, errors="replace")
    pdf = os.path.join(outdir, "formule.pdf")
    if r.returncode or not os.path.exists(pdf):
        raise RuntimeError("the formulas of the EPUB failed:\n" + (r.stdout + r.stderr)[-3000:])
    subprocess.run(["pdftoppm", "-r", str(DPI), "-gray", "-png", pdf, os.path.join(d, "f")], check=True)
    sizes = [[float(x.removesuffix("pt")) for x in ln.split()]
             for ln in open(os.path.join(outdir, "formule.txt")) if ln.strip()]
    names = sorted(os.listdir(d))
    if not len(names) == len(sizes) == len(hard):
        raise RuntimeError(f"the formulas of the EPUB: {len(hard)} formulas, {len(names)} pictures")
    return [(os.path.join(d, n), (dp + 1) / 10, (w + 2) / 10) for n, (_, dp, w) in zip(names, sizes, strict=True)]
