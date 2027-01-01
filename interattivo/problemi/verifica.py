"""Ricalcola con SymPy la risposta di ogni variante, partendo solo dal testo stampato.

Qui c'è S15; gli altri volumi sono in verifica_numeri.py.

uso: node problemi/prova.js dati.json && python3 problemi/verifica.py dati.json
"""

import json
import re
import sys
from collections import Counter

from sympy import Poly, S, Symbol, expand, oo, simplify, solveset, symbols
from sympy.calculus.util import continuous_domain
from sympy.parsing.sympy_parser import (
    implicit_multiplication,
    parse_expr,
    standard_transformations,
)

x, k, t, x1, x2 = symbols("x k t x1 x2", real=True)
NOMI = {"x": x, "k": k, "t": t, "x1": x1, "x2": x2, "h": Symbol("h"), "y": Symbol("y")}
REGOLE = (*standard_transformations, implicit_multiplication)


def leggi(s):
    s = s.replace("₁", "1").replace("₂", "2").replace("·", "*").replace("^", "**")
    s = re.sub(r"√(\d+)", r"sqrt(\1)", s).replace("√", "sqrt").replace("kx", "k*x")
    s = re.sub(r"(x[12])(x[12])", r"\1*\2", s)
    return parse_expr(s, local_dict=NOMI, transformations=REGOLE)


def uguali(a, b):
    return simplify(expand(a - b)) == 0


def reali(sin, des, v):
    dominio = continuous_domain(sin, v, S.Reals) & continuous_domain(des, v, S.Reals)
    return set(solveset(sin - des, v, dominio))


def stessi(a, b):
    return len(a) == len(b) and all(any(uguali(p, q) for q in b) for p in a)


def risolve(q, v=x):
    f = re.search(r"(?:Risolvi|equazione) \$([^$]+)\$", q["testo"]).group(1)
    sin, des = f.split("=")
    return stessi(reali(leggi(sin), leggi(des), v), {leggi(g) for g in q["finale"]["giuste"]})


def prova(q):
    formule = re.findall(r"\$([^$]+)\$", q["testo"])
    c, d = q["finale"], q["id"]
    if d in ("potenze", "radicali", "moltiplicare", "notevoli", "scomporre", "completare"):
        return uguali(leggi(formule[0]), leggi(c["giusta"]))
    if d in ("trova-errore", "formula", "fratta"):
        return risolve(q)
    if d == "parametro":
        e = leggi(formule[1].split("=")[0])
        disc = Poly(e, x).discriminant()
        testo = q["testo"]
        if "doppia" in testo:
            return stessi(reali(disc, S.Zero, k), {leggi(g) for g in c["giuste"]})
        cond = disc > 0 if "due soluzioni" in testo else disc < 0 if "non ha" in testo else disc >= 0
        v = leggi(c["giusta"])
        insieme = {
            "<": S.Reals & (k < v).as_set(),
            ">": S.Reals & (k > v).as_set(),
            "≤": (k <= v).as_set(),
            "≥": (k >= v).as_set(),
        }[c["op"]]
        return cond.as_set() == insieme
    if d == "parabola":
        p = Poly(leggi(formule[0].split("=")[1]), x)
        a, b, _ = p.all_coeffs()
        h = -b / (2 * a)
        return (a, h, p.eval(h)) == (c["a"], c["h"], c["k"])
    if d == "recinto":
        rete = int(re.search(r"Hai (\d+) m", q["testo"]).group(1))
        n = 3 if "un divisorio" in q["testo"] else 4 if "due divisori" in q["testo"] else 2
        area = expand(x * (rete - n * x))
        massimo = max(area.subs(x, z) for z in solveset(area.diff(x), x, S.Reals))
        return area.limit(x, oo) == -oo and massimo == leggi(c["giusta"])
    if d == "palla":
        h = leggi(formule[2].split("=")[1])
        sol = reali(h, leggi(formule[3]), t)
        return stessi(sol, {leggi(g) for g in c["giuste"]}) and all(s > 0 for s in sol)
    if d == "somma-prodotto":
        r = sorted(reali(leggi(formule[0].split("=")[0]), S.Zero, x))
        valore = leggi(formule[3]).subs({x1: r[0], x2: r[1]})
        return len(r) == 2 and not r[0].is_rational and uguali(valore.radsimp(), leggi(c["giusta"]))
    if d == "retta-parabola":
        f, g = (leggi(s.split("=")[1]) for s in formule[:2])
        punti = {(s, g.subs(x, s)) for s in reali(f, g, x)}
        return punti == {tuple(leggi(v) for v in p) for p in c["giusti"]}
    raise ValueError(d)


def identita(q):
    """Le uguaglianze della soluzione che non sono equazioni da risolvere: qui devono essere identità."""
    if q["id"] in ("moltiplicare", "notevoli", "scomporre", "completare", "recinto"):
        for riga in q["soluzione"]:
            for f in re.findall(r"\$([^$]+)\$", riga):
                lati = [leggi(s) for s in f.split("=") if s != "A"]
                if len(lati) > 1 and "x=" not in f and not all(uguali(lati[0], b) for b in lati[1:]):
                    return False
    return True


dati = [q for q in json.load(open(sys.argv[1])) if q["v"] == "S15"]
buone, male = Counter(), []
for q in dati:
    if prova(q) and identita(q):
        buone[q["id"]] += 1
    else:
        male.append((q["id"], q["n"], q["testo"], q["finale"].get("giusta", q["finale"].get("giuste"))))
print(sum(buone.values()), "risposte uguali a quelle di SymPy,", len(male), "diverse")
print(dict(buone))
for m in male[:20]:
    print(m)
sys.exit(bool(male))
