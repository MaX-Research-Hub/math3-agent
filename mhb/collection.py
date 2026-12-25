"""A collection: a book made of chosen chapters of one or more volumes, with first pages of its own.

The folder of a collection (interattivo/ANALISI1/, for the Italian edition) has libro.json, with the volume `da` and its
`capitoli` (or `fonti`, a list of such pairs) and its `titolo`, and inizio/, the first pages in Markdown.

The chapters of one volume keep their numbers. The chapters of several volumes are numbered 1, 2, 3, and a reference to
a chapter that is not in the collection names its volume, as interattivo/volume.js does. The first pages repeat
statements of the chapters left out, with their labels: they keep the number that they have in their volume.
"""

from __future__ import annotations

import dataclasses
import os
import re

from .content import Chapter, File, Loader, Volume

_RESTATED = re.compile(r"^::: \w+ (\w+:[\w-]+)|\{#(eq:[\w-]+)\}", re.M)
# «Capitolo 7», «Capitoli 2, 5 e 6», where the text does not name the volume
_CHAPTERS = re.compile(r"(?<![A-Z]\d, )(?<![A-Z]\d\d, )\bCapitol[oi] \d+(?:(?:, | e | o | a )\d+)*(?!\d| di [A-Z]\d)")


def sources(book: dict) -> list[dict]:
    """The volumes and the chapters of a libro.json, or [] when the book is a whole volume."""
    return book.get("fonti") or ([{"da": book["da"], "capitoli": book["capitoli"]}] if book.get("da") else [])


def make(book, code: str, folder: str, data: dict) -> Volume:
    """The collection as a volume of the book: copies of the chapters, so that the edition can change their text."""
    chosen, new = [], {}
    fonts = sources(data)
    for x in fonts:
        v = book.volume(x["da"].split("-")[0])
        for n in x["capitoli"]:
            ch = next((c for c in v.chapters if c.folder.startswith(n + "-")), None) if v else None
            if ch is None:
                raise SystemExit(f"mhb: {code}: no chapter {n} of {x['da']} in {book.root}")
            chosen.append((v, ch))
            new[v.code, ch.num] = len(chosen)
    if len(fonts) == 1:
        new = {}
    load = Loader(book.root)
    d = os.path.join(folder, "inizio")
    front = [load.file(os.path.join(d, f)) for f in sorted(os.listdir(d)) if f.endswith(".md")]
    first = chosen[0][0]
    out = dataclasses.replace(first, code=code, slug=code.lower(), title=data["titolo"], planned=[], front=front,
                              back=[], description=data.get("descrizione", ""), given={},
                              sources=[v for v, _ in chosen], chapters=[_copy(ch, v.code, new) for v, ch in chosen])
    book.volumes.append(out)
    return out


def _copy(ch: Chapter, code: str, new: dict) -> Chapter:
    def text(f: File | None) -> File | None:
        return f and dataclasses.replace(f, fm=dict(f.fm), body=chapters(f.body, code, new))
    return dataclasses.replace(ch, num=new.get((code, ch.num), ch.num), index=text(ch.index),
                               sections=[text(f) for f in ch.sections], notes=text(ch.notes), summary=text(ch.summary),
                               exercises=text(ch.exercises), solutions=text(ch.solutions))


def chapters(body: str, code: str, new: dict) -> str:
    """The chapters that the text of a volume names by number: with the new number when they are in the collection, else
    with the volume. `new` is empty when the numbers do not change."""
    def one(m: re.Match) -> str:
        if all((code, int(n)) in new for n in re.findall(r"\d+", m[0])):
            return re.sub(r"\d+", lambda n: str(new[code, int(n[0])]), m[0])
        return f"{m[0]} di {code}"
    return _CHAPTERS.sub(one, body) if new else body


def numbers(labels: dict, v: Volume) -> None:
    """Give the statements repeated in the first pages the number of their volume: `labels` are those of the series."""
    several = len({x.code for x in v.sources}) > 1
    for f in v.front:
        for m in _RESTATED.finditer(f.text):
            lab = labels.get(m[1] or m[2])
            if lab is not None and lab.number:
                v.given[m[1] or m[2]] = lab.number + (f" di {lab.volume}" if several and m[1] else "")
