"""lab.py VOL < 'file: en => it | en => it' : etichette italiane delle figure"""

import pathlib
import sys

import yaml

D = pathlib.Path("/home/user/math3-handbook/i18n/it/figs") / sys.argv[1]
D.mkdir(parents=True, exist_ok=True)
for l in sys.stdin.read().split("\n"):
    if ": " not in l:
        continue
    f, r = l.split(": ", 1)
    p = D / (f + ".yaml")
    y = (yaml.safe_load(p.read_text()) or {}) if p.exists() else {}
    y = {**dict(x.split(" => ") for x in r.split(" | ")), **y}
    p.write_text(yaml.safe_dump(y, allow_unicode=True, sort_keys=False, width=10000))
