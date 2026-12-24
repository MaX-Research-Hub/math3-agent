# fix.py CARTELLA < righe "vecchio => nuovo": sostituzioni che devono trovare il testo almeno una volta
import pathlib
import sys

D = pathlib.Path("/home/user/math3-handbook/i18n/it") / sys.argv[1]
P = sorted(D.rglob("*.md"))
T = {p: p.read_text() for p in P}
for l in sys.stdin.read().split("\n"):
    if " => " not in l:
        continue
    a, b = l.split(" => ", 1)
    n = sum(t.count(a) for t in T.values())
    if n != 1:
        print(n, a[:70])
    for p in P:
        T[p] = T[p].replace(a, b)
for p in P:
    p.write_text(T[p])
