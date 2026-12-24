"""eti.py VOL < rapporto di mhb check: adatta le chiavi di lab.py ai nomi esatti delle etichette

Toglie le voci che non sono etichette e dà a «(a)~testo» e «$formula$» la traduzione già scritta per «testo» e «formula».
Stampa le etichette ancora da tradurre.
"""

import pathlib
import re
import sys

import yaml

D = pathlib.Path("/home/user/math3-handbook/i18n/it/figs") / sys.argv[1]
manca, via = {}, {}
for l in sys.stdin:
    m = re.match(r"(i18n/\S+?\.yaml):\d+:\d+: I006 warning: (.*)", l)
    if not m:
        continue
    n, r = pathlib.Path(m[1]).name, m[2]
    if "with no it entry:" in r:
        manca.setdefault(n, []).extend(re.findall("“(.*?)”", r.split("entry:", 1)[1]))
    elif "is no label" in r:
        via.setdefault(n, []).extend(re.findall("“(.*?)”", r))
for n in {**manca, **via}:
    p = D / n
    y = (yaml.safe_load(p.read_text()) or {}) if p.exists() else {}
    for k in manca.get(n, []):
        m = re.fullmatch(r"(\(\w\)~)(.*)", k) or re.fullmatch(r"(\$)(.*)\$", k)
        if m and m[2] in y:
            y[k] = m[1] + y[m[2]] + ("$" if m[1] == "$" else "")
        else:
            print(n[:-5], "|", k)
    y = {k: v for k, v in y.items() if k not in via.get(n, []) or k in manca.get(n, [])}
    if y:
        p.write_text(yaml.safe_dump(y, allow_unicode=True, sort_keys=False, width=10000))
    elif p.exists():
        p.unlink()
