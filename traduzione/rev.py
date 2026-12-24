# rev.py ARCHIVIO: installa le bozze in i18n/it con l'intestazione giusta ed elenca le parole ignote
import collections
import hashlib
import pathlib
import re
import sys
import tarfile

from spylls.hunspell import Dictionary

H = pathlib.Path("/home/user/math3-handbook")
d = Dictionary.from_files("/home/user/spell/node_modules/dictionary-it/index")
W = (
    set(pathlib.Path("/home/user/q/ok.txt").read_text().split())
    if pathlib.Path("/home/user/q/ok.txt").exists()
    else set()
)
pat = re.compile(
    r"\$\$.*?\$\$|\$[^$]+\$|\[?@[\w:-]+|\{[^}]*\}|^:::.*?(?=\(|$)|\]\([^)]*\)|https?://\S+|\[\[[^\]|]*\|", re.M | re.S
)
with tarfile.open(sys.argv[1]) as t:
    for m in t.getmembers():
        if not m.isfile() or not m.name.endswith(".md") or ".." in m.name:
            continue
        rel = m.name.split("math3-it/")[-1]
        s = t.extractfile(m).read().decode()
        en = H / "content" / rel
        if not en.is_file():
            print("ignoto", rel)
            continue
        _, fm, body = s.split("---\n", 2)
        ti = re.search(r"^title:.*", fm, re.M).group(0)
        h = hashlib.sha256(en.read_bytes()).hexdigest()[:8]
        o = H / "i18n/it" / rel
        if o.exists():
            continue
        o.parent.mkdir(parents=True, exist_ok=True)
        o.write_text(
            f'---\n{ti}\nsource: content/{rel}\nsource_hash: "{h}"\ntranslator: agent\nreviewed_by: ""\n---\n'
            f"{body.rstrip()}\n"
        )
        c = collections.Counter(
            w
            for w in re.findall(r"[^\W\d_]+(?:['’](?=[^\W\d_]))?", pat.sub(" ", body))
            if len(w) > 2 and w not in W and not d.lookup(w) and not d.lookup(w.lower())
        )
        print(rel, dict(c))
