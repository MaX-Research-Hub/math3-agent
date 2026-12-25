"""An edition of a translated volume with its own look: a page for the printers at home, the marks of who edits it, and
links from the figures to their interactive versions on a site.

`mhb build --edition FILE` reads the settings from a YAML file (interattivo/stampa/edizione.yaml, for the Italian
edition). The text of the volume stays the one of the handbook; the edition changes only how it prints:

- the numbers have the decimal comma (print_numbers), which the source does not have, because the formulas of a
  translation are those of the English text;
- the PDF is A4 with the title page of tex/edition.sty, and a figure that is interactive on the site has a QR code;
- the EPUB has its formulas as text or as pictures (epubmath.py), because many reading systems on phones do not read
  MathML, and its figures as PNG, with a link to the interactive figure.
"""

from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass, field

import yaml

from .content import Volume

MONTHS = ("gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre").split()


@dataclass
class Edition:
    folder: str                         # the folder of the YAML file
    data: dict                          # its fields
    editor: str = ""                    # who edits the edition, and the rights of the logo
    rights: str = ""
    logo: str = ""
    pages: dict[str, str] = field(default_factory=dict)      # the folder on the site of each volume that is there
    covers: str = ""                    # the folder with <code>.pdf and <code>.png

    def __getitem__(self, k: str) -> str:
        return str(self.data[k]).strip()

    def date(self, iso: str) -> str:
        y, m, d = (int(x) for x in iso.split("-"))
        return self["data"].format(data=f"{'1º' if d == 1 else d} {MONTHS[m - 1]} {y}")

    def license(self, iso: str) -> list[str]:
        return [x.strip().format(anno=iso[:4]) for x in self.data["licenza"]] + [x for x in (self.editor, self.rights)
                                                                                 if x]

    def cover(self, code: str, ext: str) -> str | None:
        p = os.path.join(self.covers, f"{code}.{ext}") if self.covers else ""
        return p if p and os.path.exists(p) else None

    def live(self, code: str) -> set[str]:
        """The names of the figures of a volume that are interactive: the first argument of each call of figure.js."""
        p = os.path.join(self.folder, "..", code, "figure.js")
        if code not in self.pages or not os.path.exists(p):
            return set()
        return set(re.findall(r"^\w+\('([\w-]+)'", open(p, encoding="utf-8").read(), re.M))

    def url(self, code: str, chapter: str, figure: str) -> str:
        """The interactive figure on the site: the page of its chapter (inizio.html before chapter 1, fine.html after
        the last one) and its anchor, as interattivo/volume.js writes them."""
        page = f"cap{int(chapter):02d}.html" if chapter.isdigit() else "fine.html" if chapter else "inizio.html"
        return f"{self['sito']}{self.pages[code]}/{page}#fig-{figure}"


def load(path: str, covers: str = "") -> Edition:
    folder = os.path.dirname(os.path.abspath(path))
    e = Edition(folder, yaml.safe_load(open(path, encoding="utf-8")), covers=covers)
    site = os.path.join(folder, "..", "sito")
    head = os.path.join(site, "testata", "testata.json")
    if os.path.exists(head):
        t = json.load(open(head, encoding="utf-8"))
        e.editor, e.rights = t.get("curatore", ""), t.get("diritti", "")
        e.logo = os.path.join(os.path.dirname(os.path.abspath(head)), t["immagine"])
    vols = json.load(open(os.path.join(site, "volumi.json"), encoding="utf-8"))
    e.pages = {v["v"]: v["pagina"] for g in vols["gradi"] for v in g["volumi"] if v.get("pronto")}
    return e


def apply(edition: Edition, vol: Volume) -> None:
    """Write the numbers of the translated files of a volume with the comma, in place."""
    parts = [f for ch in vol.chapters for f in (ch.index, *ch.sections, ch.notes, ch.summary, ch.exercises,
                                                ch.solutions)]
    for f in (*vol.front, *parts, *vol.back):
        if f is not None and not f.fallback:
            f.body = print_numbers(f.body)
            if f.fm.get("title"):
                f.fm["title"] = print_numbers(str(f.fm["title"]))
    for ch in vol.chapters:
        ch.title = print_numbers(ch.title)


_DECIMAL = re.compile(r"(\d)\.(?=\d)")
_GROUP = re.compile(r"\([^()]*\)|\\\{[^{}]*\\\}")
_THOUSANDS = re.compile(r"\d{1,3}(?:\{,\}\d{3})+")
_LIST = re.compile(r"-?[\d.]+(?:, (?:-?[\d.]+|\\[lc]?dots))+")
# what is not text: code, display and inline math, attributes, citations, comments and addresses
_PIECE = re.compile(r"(?P<skip>^(?P<f>`{3,}|~{3,}).*?^(?P=f)|`[^`\n]+`|<!--.*?-->|(?<!\\)\{[^{}\n]*\}|\[@[^\]\n]*\]"
                    r"|https?://[^\s)>\]]+)|(?P<math>\$\$.*?\$\$|(?<![\\$])\$(?:\\[^\n]|[^$\\\n])+\$)", re.S | re.M)


def math_numbers(tex: str) -> str:
    """The numbers of a formula in Italian, as interattivo/volume.js: 2.5 is 2{,}5, 4{,}000 is 4000 and 24{,}000 has a
    thin space; the coordinates and the lists with a decimal number have a semicolon between them."""
    if _DECIMAL.search(tex):
        def semicolons(m: re.Match) -> str:
            return m[0].replace(", ", ";\\, ") if _DECIMAL.search(m[0]) else m[0]
        tex = _GROUP.sub(semicolons, tex)
        if _LIST.fullmatch(tex.strip("$ ")):
            tex = tex.replace(", ", ";\\ ")

    def thousands(m: re.Match) -> str:
        c = m[0].split("{,}")
        return "".join(c) if len(c) == 2 and len(c[0]) == 1 else "\\,".join(c)
    tex = _THOUSANDS.sub(thousands, tex)
    return _DECIMAL.sub(r"\1{,}", tex)


_PAIR = re.compile(r"\((?:[^()\d]{0,2}[\d.]+)(?:, [^()\d]{0,2}[\d.]+)+\)")


def _text_numbers(text: str) -> str:
    text = _PAIR.sub(lambda m: m[0].replace(", ", "; ") if _DECIMAL.search(m[0]) else m[0], text)
    return _DECIMAL.sub(r"\1,", text)


def print_numbers(text: str) -> str:
    out, i = [], 0
    for m in _PIECE.finditer(text):
        out += [_text_numbers(text[i:m.start()]), m[0] if m["skip"] else math_numbers(m[0])]
        i = m.end()
    return "".join(out) + _text_numbers(text[i:])
