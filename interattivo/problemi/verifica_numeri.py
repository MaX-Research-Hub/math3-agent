"""Ricalcola le risposte di S14, S18 e S19 partendo solo dal testo stampato.

Non usa niente di motore.js: ha un suo lettore delle formule e risolve i problemi per altra via,
con numeri di 40 cifre. Le equazioni goniometriche si risolvono cercando le radici in tutto il giro.

uso: node problemi/prova.js dati.json && uv run --with mpmath python problemi/verifica_numeri.py dati.json
"""

import json
import re
import sys
from collections import Counter
from itertools import combinations

from mpmath import acos, asin, atan, cos, e, findroot, log, mp, mpf, pi, sin, sqrt, tan

mp.dps = 40
FUN = {"sin": sin, "cos": cos, "tan": tan, "arcsin": asin, "arccos": acos, "arctan": atan, "abs": abs}
PEZZI = re.compile(
    r"\s*(\d+\.\d+|\d+|arcsin|arccos|arctan|abs|sin|cos|tan|log|ln|[a-zα-γ][₁₂]?|π|[-+·/^√()°_=≤≥<>:])"
)


class Lettore:
    """Discesa ricorsiva: valore della formula per certi valori delle lettere."""

    def __init__(self, s, lettere):
        self.t, i = [], 0
        s = s.strip()
        while i < len(s):
            m = PEZZI.match(s, i)
            if not m:
                raise ValueError(f"non leggo {s!r} da {i}")
            self.t.append(m.group(1))
            i = m.end()
        self.i, self.v = 0, lettere

    def qui(self):
        return self.t[self.i] if self.i < len(self.t) else ""

    def prendi(self):
        self.i += 1
        return self.t[self.i - 1]

    def inizia(self):
        q = self.qui()
        return bool(q) and (q[0].isalnum() or q in "π√(")

    def somma(self):
        segno = -1 if self.qui() == "-" else 1
        if self.qui() in ("-", "+"):
            self.prendi()
        r = segno * self.prodotto()
        while self.qui() in ("+", "-"):
            r = r + self.prodotto() if self.prendi() == "+" else r - self.prodotto()
        return r

    def prodotto(self):
        r = self.potenza()
        while True:
            if self.qui() in ("·", "/", ":"):
                r = r * self.potenza() if self.prendi() == "·" else r / self.potenza()
            elif self.inizia():
                r = r * self.potenza()
            else:
                return r

    def esponente(self):
        if self.qui() == "-":
            self.prendi()
            return -self.atomo()
        return self.atomo()

    def potenza(self):
        r = self.atomo()
        if self.qui() == "°":
            self.prendi()
            r = r * pi / 180
        if self.qui() == "^":
            self.prendi()
            r = mpf(r) ** self.esponente()
        return r

    def atomo(self):
        q = self.prendi()
        if q[0].isdigit():
            return mpf(q)
        if q == "(":
            r = self.somma()
            assert self.prendi() == ")"
            return r
        if q == "√":
            return sqrt(self.atomo())
        if q == "π":
            return pi
        if q in FUN or q in ("log", "ln"):
            base, esp = (e if q == "ln" else mpf(10)), None
            if self.qui() == "_":
                self.prendi()
                base = self.atomo()
            if self.qui() == "^":
                self.prendi()
                esp = self.atomo()
            if self.qui() == "(":
                a = self.atomo()
            else:
                a = self.potenza()
                while self.inizia() and self.qui() not in FUN and self.qui() not in ("(", "log", "ln"):
                    a *= self.potenza()
            r = FUN[q](a) if q in FUN else log(a) / log(base)
            return r if esp is None else r**esp
        if q == "e" and "e" not in self.v:
            return +e
        return mpf(self.v[q])


def val(s, **v):
    p = Lettore(s, v)
    r = p.somma()
    assert p.i == len(p.t), s
    return r


def ug(a, b):
    return abs(a - b) < mpf(10) ** -25 * max(1, abs(a), abs(b))


def insieme(A, B):
    return len(A) == len(B) and all(any(ug(a, b) for b in B) for a in A)


def lati(eq):
    return re.split(r"[=<>≤≥]", eq)


def dif(eq, **v):
    a, b = lati(eq)
    return val(a, **v) - val(b, **v)


def lineare(eq):
    """Coefficienti di ax+by=c dalla formula stampata."""
    z = dif(eq, x=0, y=0)
    return dif(eq, x=1, y=0) - z, dif(eq, x=0, y=1) - z, -z


def sistema(E, F):
    a, b, c = lineare(E)
    d, f, g = lineare(F)
    D = a * f - b * d
    return (c * f - b * g) / D, (a * g - c * d) / D


def retta(risposta, *punti):
    return all(ug(val(risposta, x=x), y) for x, y in punti)


def radici_giro(f):
    """Zeri di f(x), x in gradi, tra 0 compreso e 360 escluso: tutti i multipli di 2,5° e i cambi di segno."""
    Z = []
    passi = [mpf(i) * 5 / 2 for i in range(144)]
    for i, g in enumerate(passi):
        a = f(g)
        if a is not None and abs(a) < mpf(10) ** -25:
            Z.append(g)
            continue
        h = g + mpf(5) / 2
        b = f(h) if i < 143 else None
        if a is not None and b is not None and abs(b) > mpf(10) ** -25 and a * b < 0:
            if abs(a) < 50 and abs(b) < 50:
                Z.append(findroot(f, (g, h), solver="anderson"))
    return Z


def giro(eq):
    def f(g):
        if "tan" in eq and ug(abs(cos(g * pi / 180)), 0):
            return None
        return dif(eq, x=g * pi / 180)

    return radici_giro(f)


def sol(q):
    return [val(g) for g in q["finale"]["giuste"]]


def tondo(v, q, dec):
    """La risposta esatta è v, e il testo chiede proprio quell'arrotondamento."""
    c = q["finale"]
    return c["dec"] == dec and ug(v, val(c["giusta"]))


def campi(q):
    return [val(c["giusta"]) for c in q["finale"]["campi"]]


def punti(t):
    return [
        tuple(val(v) if v != "k" else "k" for v in p) for p in re.findall(r"\(\$([^$]+)\$; \$([^$]+)\$\)", t)
    ]


def s14(q, t, F, c):  # noqa: C901
    d = q["id"]
    if d == "tabella":
        X, Y = (list(map(val, map(str, r[1:]))) for r in q["tabella"])
        return retta(c["giusta"], *zip(X, Y, strict=True))
    if d == "pendenza":
        (a, b), (u, v) = punti(t)
        return ug(val(c["giusta"]) * (u - a), v - b)
    if d == "allineati":
        k = val(c["giusta"])
        (a, b), (u, v), (m, n) = [tuple(k if z == "k" else z for z in p) for p in punti(t)]
        return ug((u - a) * (n - b), (v - b) * (m - a))
    if d == "esplicita":
        return all(ug(dif(F[0], x=x, y=val(c["giusta"], x=x)), 0) for x in (0, 1, 7))
    if d == "disegna":
        m = c["mosse"]
        return all(ug(dif(F[0], x=x, y=y), 0) for x, y in m) and ug(dif(F[0], x=0, y=c["b"]), 0)
    if d == "due-punti":
        return retta(c["giusta"], *punti(t))
    if d == "perpendicolare":
        m = val(F[0].split("=")[1], x=1) - val(F[0].split("=")[1], x=0)
        n = val(c["giusta"], x=1) - val(c["giusta"], x=0)
        return retta(c["giusta"], *punti(t)) and (ug(m, n) if "parallela" in t else ug(m * n, -1))
    if d == "parametro":
        E, G = F[1:]

        def con(k):
            G2 = G.replace("kx", f"({k})x").replace("=k", f"=({k})")
            return (*lineare(E), *lineare(G2))

        def quante(k):
            a, b, s, u, v, r = con(k)
            if not ug(a * v, b * u):
                return 1
            return 99 if ug(b * r, v * s) else 0

        k, voluto = c["giusta"], 0 if "non ha" in t else 99
        return quante(k) == voluto and quante(f"{k}+1") != voluto and quante(f"{k}-3") != voluto
    if d in ("sostituzione", "riduzione", "trova-errore"):
        x, y = sistema(*F[:2])
        veri = all(
            ug(dif(f, x=x, y=y), 0)
            for r in q["soluzione"]
            for f in re.findall(r"\$([^$]+)\$", r)
            if f.count("=") == 1 and "k" not in f
        )
        return insieme([x], campi(q)[:1]) and insieme([y], campi(q)[1:]) and veri
    if d == "biglietti":
        n, a, b, tot = map(int, re.findall(r"\d+", t))
        x = [x for x in range(n + 1) if a * x + b * (n - x) == tot]
        return len(x) == 1 and campi(q) == [x[0], n - x[0]]
    if d == "tendenza":
        X, Y = (r[1:] for r in q["tabella"])
        med = [(mpf(sum(X[i : i + 3])) / 3, mpf(sum(Y[i : i + 3])) / 3) for i in (0, 3)]
        return retta(c["giusta"], *med)
    if d == "tariffa":
        A, B = (re.search(rf"tariffa {n} costa ([^;.]*)", t).group(1) for n in "AB")

        def costo(s, x):
            fisso = re.search(r"(\d+) € (?:al mese|fissi)", s)
            return (int(fisso.group(1)) if fisso else 0) + int(
                re.search(r"(\d+) € per ogni", s).group(1)
            ) * x

        v, segno = val(c["giusta"]), 1 if "conviene la tariffa A" in t else -1
        return all(
            (segno * (costo(A, x) - costo(B, x)) < 0) == ((x < v) if c["op"] == "<" else (x > v))
            for x in (v - 1, v, v + 1, v + 50, mpf(0))
        )
    if d == "regione":
        R = [lineare(f.replace("≤", "=")) for f in F[4:6]] + [(1, 0, 0), (0, 1, 0)]
        V = []
        for (a, b, s), (u, v, r) in combinations(R, 2):
            D = a * v - b * u
            if D:
                x, y = (s * v - b * r) / D, (a * r - s * u) / D
                if x >= 0 and y >= 0 and all(a * x + b * y <= s for a, b, s in R[:2]):
                    V.append(val(F[6], x=x, y=y))
        return ug(max(V), val(c["giusta"]))
    raise ValueError(d)


def s18(q, t, F, c):  # noqa: C901
    d = q["id"]
    if d == "percentuali":
        f = mpf(1)
        for v, n in re.findall(r"(aumenta|diminuisce) (?:del |dell’)(\d+)%", t):
            f *= 1 + (1 if v == "aumenta" else -1) * mpf(n) / 100
        return ug((f - 1) * 100, val(c["giusta"]))
    if d in ("frazionario", "reali", "logaritmo", "un-logaritmo"):
        return ug(val(F[0]), val(c["giusta"])) and re.fullmatch(r"-?\d+(/\d+)?", c["giusta"])
    if d == "curva":
        a, b = campi(q)
        return a > 0 and b > 0 and all(ug(a * b**x, y) for x, y in punti(t))
    if d == "interesse":
        C, r, n = (
            mpf(re.search(s, t).group(1)) for s in (r"Depositi (\d+)", r"(\d+)%", r"dopo (\d+) anni")
        )
        k = {"una volta all’anno": 1, "ogni sei mesi": 2, "ogni tre mesi": 4, "ogni mese": 12}[
            re.search(r"capitale ([^.]*)\.", t).group(1)
        ]
        for _ in range(int(n) * k):
            C += C * r / 100 / k
        return tondo(C, q, 2)
    if d == "continuo":
        C, r, n = map(mpf, re.findall(r"\d+", t)[:3])
        return tondo(C * mp.exp(r * n / 100), q, 2)
    if d == "esprimi":
        return ug(val(F[2]), val(c["giusta"], a=log(2) / log(10), b=log(3) / log(10)))
    if d == "prendi-log":
        return ug(dif(F[0], x=val(c["giusta"])), 0)
    if d in ("nascosta", "eq-log", "trova-errore"):
        S = sol(q)
        eq = F[0]
        if not all(ug(dif(eq, x=s), 0) for s in S):
            return False
        # nessun'altra radice: si cercano i cambi di segno dove la formula ha senso

        def f(x):
            try:
                r = dif(eq, x=x)
                return r if mp.im(r) == 0 and mp.isfinite(r) else None
            except (ValueError, ZeroDivisionError):
                return None

        lim = 12 if d == "nascosta" else 40
        L = [mpf(i) / 8 + mpf("0.0137") for i in range(-lim * 8, lim * 8)]
        if d == "trova-errore":
            L += [mpf(i) * 5 + mpf("0.0137") for i in range(-240, -8)] + [
                mpf(i) * 5 + mpf("0.0137") for i in range(8, 240)
            ]
            L.sort()
        W = [(x, f(x)) for x in L]
        cambi = [
            (a, b)
            for (a, u), (b, v) in zip(W, W[1:], strict=False)
            if u is not None and v is not None and u * v < 0
        ]
        fuori = [s for s in S if not any(a <= s <= b for a, b in cambi)]
        return len(cambi) + len(fuori) == len(S) and all(abs(s) > L[-1] for s in fuori)
    if d == "disequazione":
        v, eq = val(c["giusta"]), F[0]
        op = re.search(r"[<>≤≥]", eq).group()

        def vale(o, z):
            return {"<": z < -EPS, ">": z > EPS, "≤": z <= EPS, "≥": z >= -EPS}[o]

        return all(vale(op, dif(eq, x=x)) == vale(c["op"], x - v) for x in (v - 2, v - 0.1, v, v + 0.1, v + 2))
    if d == "dimezzamento":
        H, p = val(F[0]), mpf(re.search(r"(\d+)%", t).group(1))
        n = findroot(lambda n: 100 * mpf("0.5") ** (n / H) - p, H)
        return tondo(n, q, 1)
    if d == "decibel":
        if "Quante volte" in t:
            a, b = map(int, re.findall(r"(\d+) dB", t))
            return ug(mpf(10) ** (mpf(a) / 10) / mpf(10) ** (mpf(b) / 10), val(c["giusta"]))
        a, n = map(int, re.search(r"livello di (\d+) dB. Se ne accendono (\d+)", t).groups())
        tot = sum(mpf(10) ** (mpf(a) / 10) for _ in range(n))
        return tondo(10 * log(tot) / log(10), q, 1)
    raise ValueError(d)


EPS = mpf(10) ** -25
QUAD = {"primo": (1, 1), "secondo": (-1, 1), "terzo": (-1, -1), "quarto": (1, -1)}


def angolo(q, t):
    """L'angolo descritto da quadrante e valore di seno o coseno."""
    f, v = re.search(r"\$(sin|cos) x=([^$]+)\$", t).groups()
    v, (sc, ss) = val(v), QUAD[re.search(r"nel (\w+) quadrante", t).group(1)]
    a = asin(v) if f == "sin" else acos(v)
    for x in (a, pi - a, -a):
        if cos(x) * sc > 0 and sin(x) * ss > 0 and ug(FUN[f](x), v):
            return x
    raise ValueError(t)


def s19(q, t, F, c):  # noqa: C901
    d, G = q["id"], c.get("giusta")
    if d == "rapporti":
        f, v = re.match(r"(\w+) α=(.*)", F[0]).groups()
        a = {"sin": asin, "cos": acos, "tan": atan}[f](val(v))
        L = {"opposto": sin(a), "adiacente": cos(a), "ipotenusa": mpf(1)}
        nota, cerca = re.split(r"misura \$\d+\$\.", t)
        noto = [k for k in L if k in nota][0]
        chiesto = [k for k in L if k in cerca][0]
        D = mpf(re.search(r"misura \$(\d+)\$", t).group(1))
        return ug(L[chiesto] / L[noto] * D, val(G))
    if d in ("valori", "riferimento", "arco") and "$" in t and d != "arco":
        return ug(val(F[0]), val(G))
    if d == "torre":
        dist, o, g = mpf(re.search(r"a (\d+) m", t).group(1)), val(F[0]), val(F[1])
        return tondo(o + dist * sin(g) / cos(g), q, 1)
    if d == "due-angoli":
        a, b, m = val(F[1]), val(F[3]), mpf(re.search(r"per (\d+) m", t).group(1))
        # triangolo A B cima: teorema dei seni, poi l'altezza
        return tondo(m * sin(a) / sin(b - a) * sin(b), q, 0)
    if d == "seni":
        a, A, C = val(F[1]), val(F[2].split("=")[1]), val(F[3].split("=")[1])
        b = findroot(lambda b: (a * sin(C) / sin(A)) ** 2 - (a * a + b * b - 2 * a * b * cos(C)), 2 * a)
        return A + C < pi and abs(a * sin(pi - A - C) / sin(A) - val(G)) < EPS and tondo(
            a * sin(A + C) / sin(A), q, 1
        ) and b > 0
    if d == "coseno":
        if "terzo lato" in t:
            a, b, g = map(val, F[:3])
            return ug(sqrt((a - b * cos(g)) ** 2 + (b * sin(g)) ** 2), val(G))
        a, b, z = sorted(map(val, F[:3]))
        x = (a * a - z * z + b * b) / (2 * b)
        return a + b > z and ug(x / a, val(G))
    if d == "arco":
        r = val(re.search(r"raggio \$([^$]+)\$", t).group(1))
        if "Quanti gradi" in t:
            return ug(val(re.search(r"lungo \$([^$]+)\$", t).group(1)) / (2 * pi * r) * 360, val(G))
        g = mpf(re.search(r"\$(\d+)°\$", t).group(1)) / 360
        return ug(g * 2 * pi * r if "lungo" in t else g * pi * r * r, val(G))
    if d == "onda":
        f = F[0].split("=")[1]

        def y(u):
            return val(f, x=u * pi / 4)

        (a, b), (u, v) = c["mosse"]
        W = [y(mpf(i) / 4) for i in range(-64, 65)]
        sale = y(a + mpf("0.01")) > b > y(a - mpf("0.01"))
        media = ug((max(W) + min(W)) / 2, b)
        prima = all(y(a + (u - a) * mpf(i) / 10) < v - EPS for i in range(10))
        return ug(y(a), b) and ug(y(u), v) and ug(max(W), v) and sale and media and prima and u > a
    if d in ("altro-valore", "duplicazione"):
        return ug(val(re.findall(r"vale \$([^$]+)\$", t)[0], x=angolo(q, t)), val(G))
    if d == "semplifica":
        vere = all(
            ug(dif(f, x=z), 0)
            for r in q["soluzione"]
            for f in re.findall(r"\$([^$]+=[^$]+)\$", r)
            for z in (mpf("0.7"), mpf(2))
        )
        return vere and all(ug(val(F[0], x=z), val(G, x=z)) for z in map(mpf, ("0.3", "1.1", "2.3", "4", "5.5")))
    if d == "addizione":
        ang = {}
        for f, n, v in re.findall(r"\$(sin|cos) (α|β)=([^$]+)\$", t):
            ang[n] = asin(val(v)) if f == "sin" else acos(val(v))
        return ug(val(re.search(r"vale \$([^$]+)\$", t).group(1), **ang), val(G))
    if d == "inverse":
        r = val(F[0])
        return ug(r * 180 / pi, val(G)) if c.get("unita") else ug(r, val(G))
    if d in ("equazione", "secondo-grado", "trova-errore"):
        S = sol(q)
        return S == sorted(S) and insieme(giro(F[0]), S)
    raise ValueError(d)


def controlla(volumi):
    """Passa ogni variante alla funzione del suo volume e stampa il conto; esce con 1 se qualcosa non torna."""
    dati = [q for q in json.load(open(sys.argv[1])) if q["v"] in volumi]
    buone, male = Counter(), []
    for q in dati:
        t = q["testo"]
        try:
            ok = volumi[q["v"]](q, t, re.findall(r"\$([^$]+)\$", t), q["finale"])
        except Exception as x:
            ok, t = False, f"{type(x).__name__} {x}: {t}"
        if ok:
            buone[f"{q['v']} {q['id']}"] += 1
        else:
            male.append((q["v"], q["id"], q["n"], t, q["finale"].get("giusta", q["finale"].get("giuste"))))
    print(sum(buone.values()), "risposte uguali,", len(male), "diverse")
    print(dict(buone))
    print(Counter((m[0], m[1]) for m in male) or "")
    visti = Counter()
    for m in male:
        visti[m[:2]] += 1
        if visti[m[:2]] < 3:
            print(m)
    sys.exit(bool(male))


if __name__ == "__main__":
    controlla({"S14": s14, "S18": s18, "S19": s19})
