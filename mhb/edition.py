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

from . import collection
from .content import File, Volume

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

    def book(self, code: str) -> dict:
        """The libro.json of a volume: the chapters of a collection, the figures added after a statement (`dopo`) and
        the translated comments of the programs (`commenti`)."""
        p = os.path.join(self.folder, "..", code, "libro.json")
        return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}

    def place(self, book, vol: Volume) -> str:
        """The line under the series on the title page: the volume, or the volumes of a collection."""
        codes = list(dict.fromkeys(v.code for v in vol.sources))
        if not codes:
            return book.s("book.volume", code=vol.code)
        return self["raccolta" if len(codes) == 1 else "raccolte"].format(volumi=" e ".join(codes))

    def _figures(self, code: str) -> str:
        p = os.path.join(self.folder, "..", code, "figure.js")
        return open(p, encoding="utf-8").read() if code in self.pages and os.path.exists(p) else ""

    def live(self, code: str) -> set[str]:
        """The names of the figures of a volume that are interactive: the first argument of each call of figure.js."""
        return set(re.findall(r"^\w+\('([\w-]+)'", self._figures(code), re.M))

    def extra(self, code: str, figure: str) -> str:
        """The title of an interactive figure that the site adds to the volume: the second argument of its call."""
        m = re.search(r"\w+\('" + re.escape(figure) + r"','((?:[^'\\]|\\.)*)'", self._figures(code))
        return m[1].replace("\\'", "'") if m else ""

    def url(self, code: str, chapter: str, figure: str, kind: str = "fig") -> str:
        """The interactive figure on the site: the page of its chapter (inizio.html before chapter 1, fine.html after
        the last one) and its anchor, as interattivo/volume.js writes them; an added figure has the anchor #w-<name>."""
        page = f"cap{int(chapter):02d}.html" if chapter.isdigit() else "fine.html" if chapter else "inizio.html"
        return f"{self['sito']}{self.pages[code]}/{page}#{kind}-{figure}"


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


def add_collections(book, which: str) -> None:
    """The collections among the volumes of --volume (collection.py). A collection takes the labels of its chapters
    for itself, so it is built alone."""
    codes = [c.strip() for c in which.split(",") if c.strip()]
    for code in codes:
        data = book.edition.book(code)
        if collection.sources(data):
            if len(codes) > 1:
                raise SystemExit(f"mhb: build the collection {code} alone")
            collection.make(book, code, os.path.join(book.edition.folder, "..", code), data)


def apply(edition: Edition, vol: Volume) -> None:
    """Write the translated files of a volume as the edition prints them, in place: the numbers with the comma, the
    comments of the programs in the language, a link after each statement that has one more figure on the site."""
    data = edition.book(vol.code)
    parts = [(f, str(ch.num)) for ch in vol.chapters for f in (ch.index, *ch.sections, ch.notes, ch.summary,
                                                               ch.exercises, ch.solutions)]
    for f, chap in (*((f, "") for f in vol.front), *parts, *((f, "A") for f in vol.back)):
        if f is not None and not f.fallback:
            for old, new in edition.data.get("parole", {}).items():
                f.body = f.body.replace(old, new)
            f.body = comments(print_numbers(f.body), data.get("commenti", {}))
            _add_figures(edition, vol.code, f, chap, data.get("dopo", {}))
            if f.fm.get("title"):
                f.fm["title"] = print_numbers(str(f.fm["title"]))
    for ch in vol.chapters:
        ch.title = print_numbers(ch.title)


_CODE = re.compile(r"^(`{3,}|~{3,}).*?^\1", re.S | re.M)


def comments(body: str, words: dict[str, str]) -> str:
    """The comments of the programs (// ...) in the language: the source keeps the programs of the English text."""
    if not words:
        return body
    return _CODE.sub(lambda c: re.sub(r"// (.*)", lambda m: "// " + words.get(m[1], m[1]), c[0]), body)


def _add_figures(edition: Edition, code: str, f: File, chapter: str, after: dict[str, list[str]]) -> None:
    for label, names in after.items():
        lines = f.body.split("\n")
        start = next((i for i, ln in enumerate(lines) if re.match(rf"::: \w+ {re.escape(label)}(?![\w-])", ln)), None)
        if start is None:
            continue
        depth = 0
        for end in range(start, len(lines)):
            depth += -1 if lines[end].strip() == ":::" else 1 if re.match(r"::: ?\w", lines[end]) else 0
            if not depth:
                break
        links = [f"[{edition.extra(code, n)}]({edition.url(code, chapter, n, 'w')}){{.extra}}" for n in names]
        f.body = "\n".join([*lines[:end + 1], *(x for ln in links for x in ("", ln)), "", *lines[end + 1:]])


_DECIMAL = re.compile(r"(\d)\.(?=\d)")
_GROUP = re.compile(r"\([^()]*\)|\\\{[^{}]*\\\}")
_THOUSANDS = re.compile(r"\d{1,3}(?:\{,\}\d{3})+")
_LIST = re.compile(r"-?[\d.]+(?:, (?:-?[\d.]+|\\[lc]?dots))+")
# what is not text: code, display and inline math, attributes, citations, comments and addresses
_PIECE = re.compile(r"(?P<skip>^(?P<f>`{3,}|~{3,}).*?^(?P=f)|(?<!`)(?P<t>`+)(?!`)[^\n]+?(?<!`)(?P=t)(?!`)"
                    r"|<!--.*?-->|(?<!\\)\{[^{}\n]*\}|\[@[^\]\n]*\]"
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


_NUMBER = re.compile(r"(?<![IVX]\.)(?<![\d.])\d+(?:\.\d+)+")    # not the III.9.9 of a theorem
# 25.000 and 3.040.500 in the text have the points of the thousands (S4, how other countries write them), and 4.36.0 is
# a version: they stay, as on the site
_POINTS = re.compile(r"[1-9]\d{1,2}\.000|\d+(?:\.\d+){2,}")
_PAIR = re.compile(r"\((?:[^()\d]{0,2}[\d.]+)(?:, [^()\d]{0,2}[\d.]+)+\)")


# «Sezioni 4.7 e 10.6» names parts of a book: these are not decimals
_REFERENCE = re.compile(
    r"\b(?:Capitol[oi]|Sezion[ei]|Teorem[ai]|Lemm[ai]|Corollari?o?|Proposizion[ei]|Definizion[ei]|Osservazion[ei]"
    r"|Esempi?o?|Esercizi?o?|Figur[ae]|Tabell[ae]|Equazion[ei]|Algoritm[oi]) (?:da )?\d+(?:\.\d+)*"
    r"(?:(?:, | e | o | a |-)(?:da )?\d+(?:\.\d+)*)*")


def _text_numbers(text: str) -> str:
    text = _PAIR.sub(lambda m: m[0].replace(", ", "; ") if _DECIMAL.search(m[0]) else m[0], text)
    text = _REFERENCE.sub(lambda m: m[0].replace(".", "\0"), text)
    text = re.sub(r"\bGo 1\.(?=\d)", "Go 1\0", text)    # a version of the language
    text = _NUMBER.sub(lambda m: m[0] if _POINTS.fullmatch(m[0]) else m[0].replace(".", ","), text)
    return text.replace("\0", ".")


def print_numbers(text: str) -> str:
    out, i = [], 0
    for m in _PIECE.finditer(text):
        out += [_text_numbers(text[i:m.start()]), m[0] if m["skip"] else math_numbers(m[0])]
        i = m.end()
    return "".join(out) + _text_numbers(text[i:])
