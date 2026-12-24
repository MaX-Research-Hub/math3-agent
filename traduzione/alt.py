"""VOLUME descrizioni.json < correzioni: scrive le descrizioni italiane in i18n/it/figs/<VOL>/<vol>-<file>.yaml"""

import json
import pathlib
import re
import sys

import yaml

vol, src = sys.argv[1:3]
d = json.load(open(src))
sub = [l.rstrip("\n").split(" => ") for l in sys.stdin if " => " in l]
used = dict.fromkeys((a for a, _ in sub), 0)
by = {}
for k, v in d.items():
    t = v["it"].strip()
    for a, b in sub:
        used[a] += t.count(a)
        t = t.replace(a, b)
    t = re.sub(r"(\d)\.(\d)", r"\1,\2", t)
    by.setdefault(v["file"], {})[k] = t
D = pathlib.Path("i18n/it/figs") / vol
D.mkdir(parents=True, exist_ok=True)
for f, m in by.items():
    p = D / f"{vol.lower()}-{f}.yaml"
    y = (yaml.safe_load(p.read_text()) or {}) if p.exists() else {}
    y["alt"] = dict(sorted(m.items()))
    p.write_text(yaml.safe_dump(y, allow_unicode=True, sort_keys=False, width=10000))
print("non trovate:", [a for a, n in used.items() if not n])
