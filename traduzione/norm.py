# norm.py CARTELLA: correzioni ricorrenti sulle bozze di Qwen
import pathlib
import re
import sys

H = pathlib.Path("/home/user/math3-handbook")
MATH = re.compile(r"(\$\$.*?\$\$|\$[^$]+\$)", re.S)
TX = {
    "or": "oppure",
    "and": "e",
    "when": "quando",
    "so": "quindi",
    "if": "se",
    "for": "per",
    "where": "dove",
    "opposite": "cateto opposto",
    "adjacent": "cateto adiacente",
    "hypotenuse": "ipotenusa",
    "area": "area",
    "opposite side": "cateto opposto",
    "adjacent side": "cateto adiacente",
    "radian": "radiante",
    "radians": "radianti",
    "rise": "variazione verticale",
    "run": "variazione orizzontale",
    "slope": "pendenza",
    "rate": "tasso",
    "total": "totale",
}
TI = {
    "Check yourself": "Verifica se hai capito",
    "Exercises": "Esercizi",
    "Goals": "Obiettivi",
    "History": "Storia",
    "Other books": "Altri libri",
    "Symbols": "Simboli",
    "Talk about it": "Parliamone",
    "What you need": "Che cosa ti serve",
    "Where it goes": "Dove porta",
    "Summary": "Riepilogo",
    "Notes": "Note",
    "Solutions": "Soluzioni",
}
R = [
    (r"Taleto", "Talete"),
    (r"\bDa' ", "Indica "),
    (r"\bda' ", "indica "),
    (r"\b([Cc])apitol([oi]) (?=\d)", r"Capitol\2 "),
    (r"\bsezion([ei]) (?=\d)", r"Sezion\1 "),
    (r"\bcapitoli da (?=\d)", "Capitoli da "),
    (r"\b([Dd])alla (?=S\d)", lambda m: m[1] + "a "),
    (r"\bdella (?=S\d)", "di "),
    (r"\b([Nn])ella (?=S\d)", lambda m: ("I" if m[1] == "N" else "i") + "n "),
    (r"\bla (?=S\d)", ""),
    (r"\balla (?=S\d)", "a "),
    (r"\be di (?=S\d)", "e di "),
    (r"(cateto|lato) (opposto|adiacente)(\*\*)? di (?=\$[A-Z]\$)", lambda m: f"{m[1]} {m[2]}{m[3] or ''} @@ "),
    (r"@@ (?=\$A)", "ad "),
    (r"@@ ", "a "),
    (r"«(Mettiti alla prova|Verifica te stesso|Controlla te stesso|Mettiti alla prova!)»", "«Verifica se hai capito»"),
    (r"(?<=\d),(?=\d)", "."),
    (r"perímetr", "perimetr"),
    (r"perímetr", "perimetr"),
    (r"\bangoli speciali\b", "angoli notevoli"),
    (r"\bspeciali della Sezione (1\d)\b", r"notevoli di S\1"),
    (r"\bdella Sezione (1[3-9]|2\d)\b", r"di S\1"),
    (r"\bSezione (1[3-9]|2\d)\b", r"S\1"),
    (r"\b([Gg]li angoli[^.;:$]*?) sommano a\b", r"\1 hanno somma"),
    (r"\b([Ii])l semiretta", lambda m: ("L" if m[1] == "I" else "l") + "a semiretta"),
    (r"\bal semiretta", "alla semiretta"),
    (r"\bdel semiretta", "della semiretta"),
    (r"\bun' (?=\w)", "un'"),
    (r"\bed? explica", "e spiega"),
    (r"\bun (?=(colonna|figura|retta|semiretta|circonferenza)\b)", "una "),
    (r"(?<=\d) %", "%"),
    (r"\bSSS\b", "LLL"),
    (r"\bSAS\b", "LAL"),
    (r"\bASA\b", "ALA"),
    (r"\bAAS\b", "AAL"),
    (r"\bSSA\b", "LLA"),
    (r"\bobtusangol", "ottusangol"),
    (r"\bPropositione\b", "Proposizione"),
    (r"\bSappiendo\b", "Sapendo"),
    (r"\bfattorizza\b", "scomponi"),
    (r"\bquadrilatero ciclico", "quadrilatero inscrittibile"),
    (r"\bquadrilateri ciclici", "quadrilateri inscrittibili"),
    (r"\b(asse) positivo (?=delle|\$)", r"semiasse positivo "),
    (r"\bleave\b", "lasciano"),
    (r"\bcube\b", "cubo"),
    (r"\b([Dd])al (?=S\d)", lambda m: m[1] + "a "),
    (r"\bdel (?=S\d)", "di "),
    (r"\bnel (?=S\d)", "in "),
    (r"\bNel (?=S\d)", "In "),
    (r"\bal (?=S\d)", "a "),
    (r"\b[Ii]l (?=[aeiou]\w)", lambda m: "L'" if m[0][0] == "I" else "l'"),
    (r"\b(de|a|da|ne|su)l (?=[aeiou]\w)", lambda m: m[1] + "ll'"),
    (r"Dopo questo capitolo (potrai|sarai in grado di|sai):", "Dopo questo capitolo saprai:"),
    (r"formula risolutiva di seconda? grado", "formula risolutiva delle equazioni di secondo grado"),
]
BASE = {"il": "il", "la": "la", **{x + a: x for x in ("de", "ne", "da", "a", "su") for a in ("l", "lla")}}


def art(m):
    w = m[1] + m[2]
    b = BASE.get(w.lower())
    k = m[3][1:-1]
    if b is None:
        return m[0]
    g = "v" if k in ("exr", "ex", "eq") else "m" if k in ("thm", "cor", "lem") else "f"
    r = {
        "v": "l'" if b in ("il", "la") else b + "ll'",
        "m": "il " if b in ("il", "la") else b + "l ",
        "f": "la " if b in ("il", "la") else b + "lla ",
    }[g]
    return (r[0].upper() + r[1:] if w[0].isupper() else r) + m[3]


N = r"(?=[A-Z]\d{1,2}\b)"
R2 = [
    (r"\b([Aa])l-Khwarizmi\b", r"\1l-Khwārizmī"),
    (r"\bPropositione\b", "Proposizione"),
    (r"\bPropositioni\b", "Proposizioni"),
    (r"\bPon (?=\$)", "Poni "),
    (r"\bquadratini (?:unitari|unità)\b", "quadratini"),
    (r"\bquadratino unitario\b", "quadratino"),
    (r"\bpiastrelle\b", "tessere"),
    (r"^## Cosa ti serve$", "## Che cosa ti serve"),
    (r"\b([Rr])accogli i termini simili", r"\1iduci i termini simili"),
    (
        r"\b(Ciascun|Ogni) numero è la somma dei due numeri sopra di esso",
        "Ogni numero interno è la somma dei due numeri sopra di lui",
    ),
    (r"\b([Ll])egge (?=del (?:prodotto|quoziente)\b)", lambda m: ("P" if m[1] == "L" else "p") + "roprietà "),
    (r"\bdi annullamento del prodotto", "di annullamento del prodotto"),
    (r"\blegge del rapporto", "proprietà del quoziente"),
    (r"\b([Rr])adici quadratiche", r"\1adici quadrate"),
    (r"\b([Rr])adice quadratica", r"\1adice quadrata"),
    (r"\bpanello", "pannello"),
    (r"\b[Cc]oefficienti di massimo grado", "coefficienti direttori"),
    (r"\bcoefficiente di massimo grado", "coefficiente direttore"),
    (r"\bAl-Khwarizmi", "al-Khwārizmī") if 0 else (r"\bforma nidificata", "forma annidata"),
    (r"\bterza media \[", "terza media ["),
    (r"\bmodello ad area", "modello dell'area"),
    (r"\bdivisibilità per 9\b", "divisibilità per 9"),
    (r"\bCosa noti", "Che cosa noti"),
    (r"\b([Ss])piega cosa\b", "\\1piega che cosa"),
    (r"\bcriterio del nove", "prova del nove"),
    (r"\b([Rr])accoglie(re|ndo) i termini simili", "\\1idu\\2 i termini simili"),
    (r"\b([Rr])accogliamo i termini simili", "\\1iduciamo i termini simili"),
    (r"\bRiduere", "Ridurre"),
    (r"\briduere", "ridurre"),
    (r"\b([Rr])idundo", "\\1iducendo"),
    (r"\b([Cc])oefficient([ei]) (?:principal[ei]|direttiv[oi]|direttor[ei])\b", r"\1oefficient\2 direttor\2"),
    (r"\bal più\b(?! (?:grande|piccol|alt|bass|lung|cort|vicin|presto|tardi))", "al massimo"),
    (r"\b(gli|dei|ai|due) contrari dei\b", r"\1 opposti dei"),
    (r"\bti dico\b", "ti dico"),
    (r"in forma ridotta del radicale", "in forma semplificata"),
    (r"forma ridotta del radicale", "forma semplificata"),
    (r"\bretcola", "griglia"),
    (r"\b([Uu])na ipotesi", "\\1n'ipotesi"),
    (r"\bun surd\b", "un radicale"),
    (r"^## Dove porta$", "## Dove porta questo capitolo"),
    (r"\bdire cosa\b", "dire che cosa"),
    (r"\b([Ss])piega perché per ciascuno", "\\1piega perché, caso per caso"),
    (r"\bretta numerica\b", "retta dei numeri"),
    (r"avanti l\'era comune", "a.C."),
    (
        r"(?:libro giapponese (?:di|per la)|libro scolastico giapponese per la) "
        r"(?:nona classe|classe nona|terza media)",
        "libro giapponese per la terza media",
    ),
    (r"(?<=\d)–(?=\d)", "-"),
    (r"\b(?:[Nn]el|[Nn]ella|[Nn]ello) " + N, lambda m: "In " if m[0][0] == "N" else "in "),
    (r"\b(?:il|la|lo) " + N, ""),
    (r"\b(?:Il|La) " + N, ""),
    (r"\b([Dd])(?:al|alla) " + N, lambda m: m[1] + "a "),
    (r"\b(?:del|della) " + N, "di "),
    (r"(?<= )coterminal(?=[ ,.;])", "coterminale"),
    (r"\b([Ss])implific", lambda m: m[1] + "emplific"),
    (r"\bterzo secolo a\.C\.", "III secolo a.C."),
    (r"\bsecondo secolo d\.C\.", "II secolo d.C."),
    (r"\bun angolo centrale\b", "un angolo al centro"),
    (r"\bUn angolo centrale\b", "Un angolo al centro"),
    (
        r"\b([Ii]dentità|[Ee]quazion[ei]|[Ee]spression[ei]|[Ff]unzion[ei]|[Dd]isequazion[ei]|[Dd]isuguaglianz[ae])"
        r"( \S+)? trigonometric",
        lambda m: m[1] + (m[2] or "") + " goniometric",
    ),
    (r"\bsono definite;", "sono definite;"),
    (r"\bsi cancellano\b", "si annullano"),
    (r"\b([Mm]embro) sinistro\b", lambda m: m[1] + " di sinistra"),
    (r"\b([Mm]embro) destro\b", lambda m: m[1] + " di destra"),
    (r"([Ll])'insieme immagine\b", lambda m: m[1] + "'immagine"),
    (r"\bdi due tali numeri", "di due numeri di questo tipo"),
    (r"\bdall.antichità\b", "dall'antichità"),
    (r"\bmovimento rigido", "isometria"),
    (r"\bsommano a (?=\$)", "hanno somma "),
    (r"\binsiemi immagine\b", "immagini"),
    (r"(?<=[\w,] )insieme immagine\b", "immagine"),
    (r"\bLe limitanti\b", "I limiti"),
    (r"^(Così|Dunque) (?=[\$a-z])", lambda m: "Quindi "),
    (r"(?<=\. )(Così|Dunque) (?=[\$a-z])", lambda m: "Quindi "),
    (r"\bcirconferenza unitaria\b", "circonferenza goniometrica"),
    (r"\bper (\$[a-z] = -?\d+\$) a (?=\$?-?\d)", r"da \1 a "),
    (r"\b([Pp])on (?=\$)", r"\1oni "),
    (r"\bdell (?=\w)", "del "),
    (r"\bimmagin([ei]) specular[ei]\b", lambda m: "immagin" + m[1] + " simmetric" + ("a" if m[1] == "e" else "he")),
    (r"\bequivalente seconda elementare\b", "seconda media"),
    (r"\bIn questa Sezione\b", "In questa sezione"),
    (r"\bnella Sezione (precedente|successiva)", r"nella sezione \1"),
    (r"\bdella Sezione (precedente|successiva)", r"della sezione \1"),
    (r"\b[Rr]ipidezza\b", lambda m: m[0][0] + "ipidità"),
    (r"\b([Dd]ue|[Tt]re) rette si intersecano", "\\1 rette si intersecano"),
    (r"\bkilogramm", "chilogramm"),
    (r"\bEspandi\b", "Sviluppa"),
    (r"\bespandi\b", "sviluppa"),
    (r"\b[Ii]nfinitissim", "infinit"),
    (r"\bpunto di bollore\b", "punto di ebollizione"),
    (r"\bin (?=@(?:exr|ex|eq):)", "nell'"),
    (r"\bIn (?=@(?:exr|ex|eq):)", "Nell'"),
    (r"\bin (?=@(?:prop|def|fig):)", "nella "),
    (r"\bIn (?=@(?:prop|def|fig):)", "Nella "),
    (r"\bin (?=@(?:thm|cor|lem):)", "nel "),
    (r"\bIn (?=@(?:thm|cor|lem):)", "Nel "),
    (r"\b([Uu])na equazione\b", r"\1n'equazione"),
    (r"\bquelle(?= vecchie equazioni)", "quelle"),
    (r"\bcarta millimetrata\b", "carta quadrettata"),
    (r"\bSustitu", "Sostitu"),
    (r"\bsustitu", "sostitu"),
    (r"\besattamente quando ", "esattamente quando "),
]


def mil(x, T):
    for t in sorted(T, key=len, reverse=True):
        for v in (t.replace("{,}", "."), t.replace("{,}", "")):
            x = re.sub(r"(?<![\d.,}])" + re.escape(v) + r"(?![\d{])", lambda _, t=t: t, x)
    return x


def testo(x, T):
    for t in sorted(T, key=len, reverse=True):
        w = t.replace(",", "") if len(t) == 5 else t.replace(",", "\u00a0")
        x = re.sub(r"(?<![\d.,])(" + re.escape(t) + "|" + re.escape(t.replace(",", ".")) + r")(?!\d)", w, x)
    return x


def etichette(t):
    return re.findall(r"^::: \w+ [\w:-]+|@[a-z]+:[\w-]+", t, re.M)


def grassetti(t):
    return len(re.findall(r"\*\*[^*]+\*\*", t))


def norm(p):
    rel = p.relative_to(H / "i18n/it")
    en = (H / "content" / rel).read_text()
    s = p.read_text()
    fm, body = re.match(r"(---\n.*?\n---\n)(.*)", s, re.S).groups()
    te = re.search(r'^title: *"?(.*?)"?$', en, re.M)[1]
    if te in TI:
        fm = re.sub(r"^title:.*", f"title: {TI[te]}", fm, flags=re.M)
    fm = re.sub(r"(?m)^(title:.*)oefficiente (?:principale|direttivo)", r"\1oefficiente direttore", fm)
    he = re.findall(r"^(#+) (.*)", en, re.M)
    i = iter(he)

    def h(m):
        e = next(i, None)
        return f"{m[1]} {TI[e[1]]}" if e and e[1] in TI else m[0]

    body = re.sub(r"^(#+) (.*)", h, body, flags=re.M)
    # migliaia: nelle formule 4{,}000 come in inglese, nel testo 4000 e 24 000 (il punto resta decimale)
    TM = set(re.findall(r"\d{1,3}(?:\{,\}\d{3})+", en))
    TP = set(re.findall(r"(?<![\d.,])\d{1,3}(?:,\d{3})+(?!\d)", en))
    out = []
    for j, x in enumerate(MATH.split(body)):
        if j % 2:
            x = mil(x, TM)
            x = re.sub(r"\\text\{( *)([a-z ]*?)( *)\}", lambda m: "\\text{" + m[1] + TX.get(m[2], m[2]) + m[3] + "}", x)
        else:
            x = testo(x, TP | {t.replace("{,}", ",") for t in TM})
        out.append(x)
    body = "".join(out)
    # fuori dalle formule: segnaposto
    F = []
    b = re.sub(
        MATH.pattern + r"|^::: \w+ [\w:-]+|\[?@[\w:; @-]+\]?|\{[^}\n]*\}|\]\([^)]*\)|\[\[[^\]|]*\|",
        lambda m: (F.append(m[0]), f"\x00{len(F) - 1}\x01")[1],
        body,
        flags=re.S | re.M,
    )
    # le regole che guardano la lettera dopo hanno bisogno della formula
    b = re.sub(r"\x00(\d+)\x01", lambda m: F[int(m[1])] if re.fullmatch(r"\$[A-Z]\$", F[int(m[1])]) else m[0], b)
    for a, c in R:
        b = re.sub(a, c, b)
    b = re.sub(r"\x00(\d+)\x01", lambda m: F[int(m[1])], b)
    E = re.findall(r"\[\[([^\]|]*)(\|[^\]]*)?\]\]", en)
    k = iter(E)

    def voce(m):
        e = next(k, None)
        if not e:
            return m[0]
        t = (m[2] or "|" + m[1])[1:]
        return f"[[{e[0]}|{t}]]"

    if len(E) == len(re.findall(r"\[\[[^\]]*\]\]", b)):
        b = re.sub(r"\[\[([^\]|]*)(\|[^\]]*)?\]\]", voce, b)
    else:
        print("collegamenti", rel)
    b = re.sub(
        r"\b([DdNnAaSsd]?[a-z]{0,2}?)(ella|alla|il|del|nel|al|dal|sul|la) "
        r"(@(?:thm|cor|lem|def|prop|fig|sec|exr|ex|eq):)",
        art,
        b,
    )
    for a, c in R2:
        b = re.sub(a, c, b)
    b = re.sub(
        r"\b([Ii])ntercett([ae])(\*\*)? (?:\(ordinat[ae](?: all'origine)?\)|sulle \$y\$|sull'asse \$y\$|\$y\$)",
        r"\1ntercett\2 vertical\2\3",
        b,
    )
    b = (
        re.sub(
            r"\b([Ii])ntercett([ae])(\*\*)? (?:\(asciss[ae](?: all'origine)?\)|sulle \$x\$|sull'asse \$x\$|\$x\$)",
            r"\1ntercett\2 orizzontal\2\3",
            b,
        )
        .replace("ntercetta verticala", "ntercetta verticale")
        .replace("ntercette verticale", "ntercette verticali")
        .replace("ntercetta orizzontala", "ntercetta orizzontale")
        .replace("ntercette orizzontale", "ntercette orizzontali")
    )
    # le righe ::: riprendono dall'inglese gli attributi, e il titolo solo se c'è
    EL = re.findall(r"^:::+ .*", en, re.M)
    BL = re.findall(r"^:::+ .*", b, re.M)
    if len(EL) == len(BL):
        z = iter(EL)

        def f(m):
            e = next(z)
            x = m[0]
            ae = re.search(r" \{.*\}$", e)
            x = re.sub(r" \{.*\}$", "", x)
            if "(" not in re.sub(r" \{.*\}$", "", e):
                x = re.sub(r" \(.*\)$", "", x)
            return x + (ae[0] if ae else "")

        b = re.sub(r"^:::+ .*", f, b, flags=re.M)
    else:
        print("RIQUADRI", rel, len(EL), len(BL))
    p.write_text(fm + b)
    if sorted(etichette(en)) != sorted(etichette(b)):
        print("ETICHETTE", rel, set(etichette(en)) ^ set(etichette(b)))
    if grassetti(en.split("---\n", 2)[2]) != grassetti(b):
        print("GRASSETTI", rel, grassetti(en.split("---\n", 2)[2]), grassetti(b))
    for w in set(re.findall(r"\\text\{[^}]*\}", b)):
        if w in en and re.search("[a-z]{3}", w):
            print("text", rel, w)


if __name__ == "__main__":
    for q in sorted((H / "i18n/it" / sys.argv[1]).rglob("*.md")):
        norm(q)
