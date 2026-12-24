"""etichette.py VOL : elenca le etichette delle figure ancora senza traduzione italiana
etichette.py VOL --scrivi < righe "inglese => italiano" : le scrive nei file di i18n/it/figs/VOL

Da lanciare con `uv run python` nella cartella di math3-agent. «(a)~testo» si può dare anche come «testo».
"""

import os
import pathlib
import re
import sys

import yaml

sys.path.insert(0, os.getcwd())
from mhb import figs  # noqa: E402

R = pathlib.Path("/home/user/math3-handbook")


def senza(k):
    return re.sub(r"^\(\w\)~", "", k)


falliti = []
manca = [(rel, k) for _, rel, m, _ in figs.label_report(str(R), "it", sys.argv[1], falliti) for k in m]
if "--scrivi" in sys.argv:
    t = dict(l.split(" => ", 1) for l in sys.stdin.read().split("\n") if " => " in l)
    resto = []
    for rel, k in manca:
        v = t.get(k)
        if v is None and senza(k) in t:
            v = k[: len(k) - len(senza(k))] + t[senza(k)]
        if v is None:
            resto.append((rel, k))
            continue
        p = R / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        y = (yaml.safe_load(p.read_text()) or {}) if p.exists() else {}
        p.write_text(yaml.safe_dump({**y, k: v}, allow_unicode=True, sort_keys=False, width=10000))
    manca = resto
for f in falliti:
    print("NON LETTA", f[0].name, f[2])
for k in dict.fromkeys(senza(k) for _, k in manca):
    print(k)
