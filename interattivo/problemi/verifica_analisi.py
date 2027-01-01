"""Ricalcola le risposte di ANALITICA1, S17 e ANALISI2 partendo solo dal testo stampato.

Usa il lettore di verifica_numeri.py, che è indipendente da motore.js. Le rette e le circonferenze si controllano
con le distanze e con i punti, le disequazioni con una griglia di valori, le derivate con il limite del rapporto.

uso: node problemi/prova.js dati.json && uv run --with mpmath python problemi/verifica_analisi.py dati.json
"""

import re

from mpmath import diff, mpc, mpf, polyroots, sqrt
from verifica_numeri import campi, controlla, dif, insieme, lineare, punti, sol, ug, val

GRIGLIA = [mpf(i) / 4 for i in range(-90, 91)]
PROVE = [mpf(i) / 10 for i in (3, 17, -20, 41, -33)]
LONTANI = [mpf(-1000), mpf(1000)]


def cerchio(eq):
    """Centro e quadrato del raggio, dai valori dell'equazione in pochi punti."""

    def g(x, y):
        return dif(eq, x=x, y=y)

    k = (g(1, 0) + g(-1, 0)) / 2 - g(0, 0)
    assert ug(k, (g(0, 1) + g(0, -1)) / 2 - g(0, 0)) and ug(g(1, 1) - g(1, 0) - g(0, 1) + g(0, 0), 0)
    a, b = (-(g(*p) - g(*[-c for c in p])) / 4 / k for p in ((1, 0), (0, 1)))
    return a, b, a * a + b * b - g(0, 0) / k


def prop(u, v):
    """Due vettori sono proporzionali."""
    return any(v) and all(ug(u[i] * v[j], u[j] * v[i]) for i in range(len(u)) for j in range(i))


def passa(eq, *pp):
    return all(ug(dif(eq, x=x, y=y), 0) for x, y in pp)


def par(eq):
    a, b, _ = lineare(eq)
    return a, b


def dist2(p, q):
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2


def dentro(s, x):
    """x appartiene all'insieme scritto con le disuguaglianze, per esempio «x<-2 o 1<=x<3»."""
    for pezzo in s.split(" o "):
        t = re.split(r"(<=|>=|<|>|=)", pezzo)
        v = [x if u == "x" else val(u) for u in t[::2]]
        c = {"<": lambda a, b: a < b, ">": lambda a, b: a > b, "=": ug}
        if all(
            ug(a, b) if ug(a, b) and "=" in o else c[o[0]](a, b) and not ug(a, b)
            for a, o, b in zip(v, t[1::2], v[1:], strict=False)
        ):
            return True
    return False


def vera(formula, x, **v):
    """La disequazione del testo è vera in x; falsa dove non ha senso."""
    a, o, b = re.split(r"([<>≤≥])", formula)
    try:
        d = val(a, x=x, **v) - val(b, x=x, **v)
    except ZeroDivisionError:
        return False
    return ug(d, 0) if ug(d, 0) and o in "≤≥" else (d < 0) == (o in "<≤") and not ug(d, 0)


def stessi(s, prova, punti=None):
    return all(dentro(s, x) == prova(x) for x in punti or GRIGLIA + LONTANI)


def coefficienti(f, n):
    """Polinomio di grado n, dal grado più alto: coefficienti dalle derivate in 0 calcolate con differenze finite."""
    xs = [mpf(i) for i in range(n + 1)]
    c, t = [], [f(x) for x in xs]
    for j in range(n + 1):
        c.append(t[0])
        t = [(b - a) / (j + 1) for a, b in zip(t, t[1:], strict=False)]
    p = [mpf(0)]
    for j in range(n, -1, -1):  # Horner sulla forma di Newton
        p = [a + b for a, b in zip([*p, 0], [0, *[-xs[j] * k for k in p]], strict=True)]
        p[-1] += c[j]
    while len(p) > 1 and abs(p[0]) < mpf(10) ** -25:
        p = p[1:]
    return p


def radici(f, n):
    """Radici reali distinte di un polinomio di grado al massimo n."""
    R = []
    for z in polyroots(coefficienti(f, n), maxsteps=400, extraprec=400):
        z = mpc(z)
        if abs(z.imag) < mpf(10) ** -12 and not any(abs(z.real - r) < mpf(10) ** -10 for r in R):
            R.append(z.real)
    return R


def vicini(A, B):
    return len(A) == len(B) and all(any(abs(a - b) < mpf(10) ** -9 for b in B) for a in A)


def analitica(q, t, F, c):  # noqa: C901
    d, G = q["id"], c.get("giusta")
    P = [] if "($a$; $b$)" in t else punti(t)
    if d == "salita":
        p = re.search(r"pendenza del (\d+)%", t)
        o = re.search(r"di (\d+) m in orizzontale", t)
        h = re.search(r"(?:sale|sale di|si sale di) (\d+) m", t) or re.search(r"sale di (\d+) m", t)
        if p and o:
            return ug(val(G), mpf(p[1]) * mpf(o[1]) / 100)
        return ug(val(G), mpf(h[1]) * 100 / mpf(p[1])) if p else ug(val(G), mpf(h[1]) * 100 / mpf(o[1]))
    if d == "intercette":
        x, y = campi(q)
        return passa(F[0], (x, 0), (0, y))
    if d == "implicita":
        return prop(lineare(F[0]), lineare(G)) and "/" not in G and G.endswith("=0")
    if d == "triangolo-assi":
        a, b, k = lineare(F[0])
        return ug(val(G), abs(k / a * k / b) / 2)
    if d == "due-punti":
        return passa(G, *P) and P[0] != P[1]
    if d == "fascio":
        k = val(G)
        E = F[1].replace("k", f"({G})")
        if "passa" in t:
            return passa(E, *P)
        a, b, _ = lineare(E)
        u, v, _ = lineare(F[2])
        return ug(a * v, b * u) if "parallela" in t else ug(a * u + b * v, 0) and k != 0
    if d == "perpendicolare":
        a, b = par(G)
        u, v = par(F[-1])
        return passa(G, *P) and (ug(a * u + b * v, 0) if "perpendicolare" in t else ug(a * v, b * u))
    if d == "asse":
        a, b, k = lineare(G)
        Q = [(x, (k - a * x) / b) for x in (mpf(0), mpf(7))]
        return all(ug(dist2(z, P[0]), dist2(z, P[1])) for z in Q)
    if d == "distanza":
        return ug(val(G) ** 2, dist2(*P)) and val(G) > 0
    if d == "area":
        a, b, e = (sqrt(dist2(P[i], P[j])) for i, j in ((0, 1), (1, 2), (0, 2)))
        s = (a + b + e) / 2  # Erone
        return ug(val(G) ** 2, s * (s - a) * (s - b) * (s - e))
    if d in ("centro-raggio", "trova-errore"):
        a, b, r = campi(q)
        x, y, r2 = cerchio(next(f for f in F if "^2" in f))
        return ug(a, x) and ug(b, y) and ug(r * r, r2) and r > 0
    if d == "circonferenza":
        x, y, r2 = cerchio(G)
        if "diametro" in t:
            return all(ug(4 * dist2((x, y), p), dist2(*P)) for p in P) and ug(4 * r2, dist2(*P))
        return ug(x, P[0][0]) and ug(y, P[0][1]) and ug(r2, dist2(*P))
    if d == "retta-circonferenza":
        S = [tuple(val(v) for v in p) for p in c["giusti"]]
        x, y, r2 = cerchio(F[1])
        a, b, k = lineare(F[0])
        n2 = (a * x + b * y - k) ** 2 / (a * a + b * b)
        n = 1 if ug(n2, r2) else 2 if n2 < r2 else 0
        return len(set(S)) == n and all(passa(e, *S) for e in F[:2])
    if d == "tangente":
        x, y, r2 = cerchio(F[0])
        a, b, k = lineare(G)
        return passa(G, *P) and passa(F[0], *P) and ug((a * x + b * y - k) ** 2, r2 * (a * a + b * b))
    if d == "distanza-retta":
        a, b, k = lineare(F[-1])
        x, y = P[0]
        s = (k - a * x - b * y) / (a * a + b * b)  # piede della perpendicolare
        H = (x + a * s, y + b * s)
        return passa(F[-1], H) and ug(val(G) ** 2, dist2(H, P[0])) and val(G) >= 0
    if d == "tangenti":
        x, y, r2 = cerchio(F[-1])
        S = sol(q)
        for k in S:
            a, b, m = lineare(F[1].replace("k", f"({k})") if k >= 0 else F[1].replace("+k", f"-{-k}"))
            if not ug((a * x + b * y - m) ** 2, r2 * (a * a + b * b)):
                return False
        return S[0] < S[1] and len(S) == 2
    if d == "parametriche":
        X, Y = (f.split("=")[1] for f in F[:2])
        return passa(G, *[(val(X, t=s), val(Y, t=s)) for s in (0, 1, 5)])
    raise ValueError(d)


def funzioni(q, t, F, c):  # noqa: C901
    d, G = q["id"], c.get("giusta")
    corpo = [f.split("=", 1)[1] for f in F if re.match(r"(f\(x\)|g\(x\)|y|p\(x\))=", f)]

    def uguali(f, g, xs=PROVE):
        return all(ug(f(x), g(x)) for x in xs)

    if d == "sostituire":
        a = re.search(r"quanto fa \$f\((.*)\)\$", t)[1]
        return uguali(lambda x: val(corpo[0], x=val(a, x=x)), lambda x: val(G, x=x))
    if d == "dominio":

        def esiste(x):
            try:
                return not isinstance(val(corpo[0], x=x), mpc)
            except ZeroDivisionError:
                return False

        return stessi(G, esiste)
    if d == "traslare":
        h, u, k, v = re.search(r"di (\d+) verso (destra|sinistra) e di (\d+) verso (l’alto|il basso)", t).groups()
        h, k = mpf(h) * (1 if u == "destra" else -1), mpf(k) * (1 if v == "l’alto" else -1)
        return uguali(lambda x: val(corpo[0], x=x) + k, lambda x: val(G, x=x + h))
    if d == "punto":
        # una parabola qualunque che passa per il punto dato fa da f
        (x, y), (X, Y) = punti(t)[0], campi(q)
        a, arg, k = re.match(r"(-?\d*)f\((.*)\)([+-]\d+)$", corpo[-1]).groups()
        a = mpf({"": 1, "-": -1}.get(a, a))
        return all(ug(a * (y + s * (val(arg, x=X) - x) + (val(arg, x=X) - x) ** 2) + mpf(k), Y) for s in (1, 3))
    if d == "simmetria":
        s = -1 if "dispari" in t else 1
        return uguali(lambda x: s * val(corpo[0], x=-x), lambda x: val(G, x=x))
    if d in ("valore-assoluto", "due-assoluti"):
        S = sol(q)
        A, B = (re.findall(r"abs\(([^)]*)\)|(-?\d+)$", m)[0] for m in F[0].split("="))
        f = val(A[0], x=1) - val(A[0], x=0), val(A[0], x=0)
        g = (val(B[0], x=1) - val(B[0], x=0), val(B[0], x=0)) if B[0] else (0, mpf(B[1]))
        if g[0] == 0 and g[1] < 0:
            return not S
        V = [(s * g[1] - f[1]) / (f[0] - s * g[0]) for s in (1, -1)]
        return S == sorted(S) and insieme(V, S) and all(ug(dif(F[0], x=x), 0) for x in S)
    if d == "composta":
        f, g = corpo
        if "g(f(x))" in F[-1]:
            f, g = g, f
        return uguali(lambda x: val(f, x=val(g, x=x)), lambda x: val(G, x=x))
    if d in ("inversa", "inversa-parabola"):
        m = re.search(r"\$x([≤≥])(-?\d+)\$", t)
        xs = (
            [mpf("11.3"), mpf("7.7"), mpf("23.1")]
            if not m
            else [mpf(m[2]) + (1 if m[1] == "≥" else -1) * s for s in (mpf("0.5"), 2, 7)]
        )
        return all(ug(val(G, x=val(corpo[0], x=x)), x) for x in xs)
    if d == "divisione":
        Q, r = (z["giusta"] for z in c["campi"])
        return uguali(lambda x: val(F[0], x=x), lambda x: val(F[1], x=x) * val(Q, x=x) + val(r))
    if d == "resto":
        D = next(f for f in F if re.match(r"x[+-]\d+$", f))
        a = -val(D, x=0)
        return ug(val(next(f for f in F if "x^3" in f), x=a, k=val(G)), val(F[-1]) if "resto" in t else 0)
    if d == "radici":
        S = sol(q)
        return S == sorted(S) and vicini(radici(lambda x: dif(F[0], x=x), 3), S)
    if d == "dal-grafico":
        r, s, y = (
            val(re.search(p, t)[1])
            for p in (r"attraversa l’asse \$x\$ in \$x=([^$]+)", r"attraversarlo in \$x=([^$]+)", r"in \$y=([^$]+)")
        )
        C = coefficienti(lambda x: val(G, x=x), 3)

        def f(x):
            return val(G, x=x)

        return len(C) == 4 and ug(f(r), 0) and ug(f(s), 0) and ug(f(0), y) and abs(diff(f, s)) < mpf(10) ** -15
    if d == "asintoti":
        v, o = campi(q)
        N, D = re.match(r"\((.*)\)/\((.*)\)$", corpo[0]).groups()
        return (
            ug(val(D, x=v), 0) and not ug(val(N, x=v), 0) and abs(val(corpo[0], x=mpf(10) ** 30) - o) < mpf(10) ** -25
        )
    if d == "buco":
        h, k, v = campi(q)
        N, D = re.match(r"\((.*)\)/\((.*)\)$", corpo[0]).groups()
        z = mpf(10) ** -20
        return (
            ug(val(N, x=h), 0)
            and vicini(radici(lambda x: val(D, x=x), 2), [h, v])
            and not ug(val(N, x=v), 0)
            and abs(val(corpo[0], x=h + z) - k) < mpf(10) ** -15
        )
    if d in ("segni", "fratta", "trova-errore"):
        return stessi(G, lambda x: vera(F[0], x))
    raise ValueError(d)


def derivate(q, t, F, c):  # noqa: C901
    d, G = q["id"], c.get("giusta")
    corpo = next((f.split("=", 1)[1] for f in F if re.match(r"[fs]\([xt]\)=", f)), None)
    eps = mpf(10) ** -15

    def f(x):
        return val(corpo, x=x)

    def der(x, n=1):
        return diff(f, x, n)

    if d == "rapporto":
        a = re.search(r"-f\((.*?)\)\)/h", t)[1]
        return all(ug((f(val(a) + h) - f(val(a))) / h, val(G, h=h)) for h in map(mpf, ("0.3", "-1.7", "2")))
    if d in ("polinomio", "potenze", "prodotto", "quoziente", "catena", "trova-errore"):
        xs = [x for x in map(mpf, ("0.37", "1.21", "2.3", "3.9"))]
        buoni = [x for x in xs if not isinstance(f(x), mpc)]
        return len(buoni) > 1 and all(abs(der(x) - val(G, x=x)) < eps * max(1, abs(der(x))) for x in buoni)
    if d == "tangente":
        x = val(F[1])
        m = val(G, x=1) - val(G, x=0)
        return ug(val(G, x=x), f(x)) and abs(m - der(x)) < eps and ug(val(G, x=5), 5 * m + val(G, x=0))
    if d == "parallela":
        m = val(F[-1])
        return vicini(radici(lambda x: der(x) - m, 2), sol(q))
    if d == "raccordo":
        a, b = campi(q)
        x = val(re.search(r"per \$x≤([^$]+)\$", t)[1])
        g = F[0]
        return ug(val(g, x=x), a * x + b) and abs(diff(lambda z: val(g, x=z), x) - a) < eps
    if d == "carrello":
        S = sol(q)
        return min(S) >= 0 and vicini(radici(lambda x: diff(lambda z: val(corpo, t=z), x), 2), S)
    if d == "lagrange":
        a, b = (val(v) for v in re.search(r"da \$([^$]+)\$ a \$([^$]+)\$", t).groups())
        k = val(G)
        return a < k < b and abs(der(k) - (f(b) - f(a)) / (b - a)) < eps
    if d == "crescente":
        s = -1 if "decrescente" in t else 1
        return all(dentro(G, x) == (s * der(x) > 0) for x in GRIGLIA + LONTANI if abs(der(x)) > eps)
    if d == "convessa":
        s = -1 if "concava" in t else 1
        return all(dentro(G, x) == (s * der(x, 2) > 0) for x in GRIGLIA[::2] if abs(der(x, 2)) > mpf(10) ** -8)
    if d == "massimi":
        x, y, z, w = campi(q)
        h = mpf("0.01")
        return (
            ug(f(x), y)
            and ug(f(z), w)
            and abs(der(x)) < eps
            and abs(der(z)) < eps
            and f(x) > max(f(x - h), f(x + h))
            and f(z) < min(f(z - h), f(z + h))
        )
    if d == "assoluto":
        a, b = (val(v) for v in re.search(r"\$(-?\d+)≤x≤(-?\d+)\$", t).groups())
        V = [f(a + mpf(i) / 12) for i in range(int((b - a) * 12) + 1)]
        v = max(V) if "più grande" in t else min(V)
        return ug(v, val(G))
    if d == "hopital":
        x = mpf(10) ** -12
        v = (val(F[0], x=x) + val(F[0], x=-x)) / 2
        return abs(v - val(G)) < mpf(10) ** -9
    if d == "scatola":
        n = [mpf(v) for v in re.findall(r"(\d+) cm", t)]
        a, b = (n * 2)[:2]
        x = val(G)
        V = [(a - 2 * s) * (b - 2 * s) * s for s in (x, *[a / 2 * i / 300 for i in range(301)])]
        return 0 < x < a / 2 and V[0] >= max(V) and abs(diff(lambda s: (a - 2 * s) * (b - 2 * s) * s, x)) < eps
    raise ValueError(d)


if __name__ == "__main__":
    controlla({"ANALITICA1": analitica, "S17": funzioni, "ANALISI2": derivate})
