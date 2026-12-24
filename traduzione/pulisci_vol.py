"""pulisci_vol.py CARTELLA_DEL_VOLUME [capitoli da saltare]: corregge gli errori ricorrenti delle bozze.

Molte regole sono nate per la geometria (S16).
"""

import pathlib
import re
import sys

V = sys.argv[1]
skip = sys.argv[2:]
D = pathlib.Path("/home/user/math3-handbook/i18n/it") / V
n = 0
M = re.compile(r"(\$\$.*?\$\$|\$[^$]+\$|\[@[^\]]*\]|@[a-z]+:[\w-]+|\{[^}]*\}|(?m:^::: \w+ [\w:-]+))", re.S)
R = [
    (
        r"\bEss[oaie] (è|si|incontra|hanno|usa|sono|non|divide|dividono|passa|interseca|sposta|osserva|"
        r"lo|insiste|forma|formano|dice|contiene|tagliano|taglia|provengono|colmano|ci|intersecano|"
        r"incontrano|traccia|suddivide|richiede|mostra|fornisce|dà|danno|ha|dimostra)\b",
        lambda m: m[1][0].upper() + m[1][1:],
    ),
    (r"\b[Dd]alla Sezione 12 (?=Geom)", lambda m: m[0][0] + "a S12 "),
    (
        r"\b([Nn])ella Sezione (1[0-9]|[789]), Capitolo",
        lambda m: ("In" if m[1] == "N" else "in") + f" S{m[2]}, Capitolo",
    ),
    (r"\bSezione (1[0-9]|[789]), Capitolo", r"S\1, Capitolo"),
    (r"\bnella S(\d+)", r"in S\1"),
    (r"\bdalla S(\d+)", r"da S\1"),
    (r"\bdella S(\d+)", r"di S\1"),
    (r"\bampiezza (?=dell?[ao\x27’]\s?angol|di un angol|degli angol)", "misura "),
    (r"\bampiezze\b", "misure"),
    (r"\bpassaggio (\d)", r"passo \1"),
    (r"\bpassaggi\b", "passi"),
    (r"\bpassaggio\b", "passo"),
    (r"\bconsta di\b", "è formato da"),
    (r"\bgiace\b", "sta"),
    (r"\bgiacciono\b", "stanno"),
    (r"\bragioni\b", "motivi"),
    (r"\bmotivazioni\b", "motivi"),
    (r"\buna ragione\b", "un motivo"),
    (r"\buna motivazione\b", "un motivo"),
    (r"\bla ragione\b", "il motivo"),
    (r"\bLa ragione\b", "Il motivo"),
    (r"\bla motivazione\b", "il motivo"),
    (r"\bRHS\b", "IC"),
    (r"\bLLR\b", "IC"),
    (r"\bSAS\b", "LAL"),
    (r"\bSSS\b", "LLL"),
    (r"\bASA\b", "ALA"),
    (r"\bAAS\b", "AAL"),
    (r"\bLAA\b", "AAL"),
    (r"\| [Dd]at[oi] \|", "| ipotesi |"),
    (r"^(\d+)\. Prorunga", r"\1. Prolunga"),
    (r"\b([Pp])rorung", r"\1rolung"),
    (r"\bPappus\b", "Pappo"),
    (r"Dopo questo capitolo tu sai:", "Dopo questo capitolo saprai:"),
    (r"Dopo questo capitolo sai:", "Dopo questo capitolo saprai:"),
    (r"\bteorema degli angoli alla base\b", "teorema sugli angoli alla base"),
    (r"\bgratuitamente\b", "senza altro lavoro"),
    (r"\bMarca\b", "Segna"),
    (r"\bcornice\b", "telaio"),
    (r"([Dd])allo stesso lato di", r"\1alla stessa parte di"),
    (r"su lati opposti (di|della)", r"da parti opposte \1"),
    (r"([Dd])a lati opposti (di|della)", r"\1a parti opposte \2"),
    (r"([Ss])u lati diversi (di|della)", r"da parti diverse \2"),
    (r"\bangoli angoli interni dallo stesso lato rispetto alla trasversale\b", "angoli coniugati interni"),
    (r"\bl'angolo angoli interni dallo stesso lato rispetto alla trasversale\b", "l'angolo coniugato interno"),
    (r"\bco-interni\b", "coniugati interni"),
    (r"\bco-interno\b", "coniugato interno"),
    (
        r"angoli interni dal medesimo lato|angoli interni dal lato della trasversale|"
        r"angoli interni dalla stessa parte(?= con)|angoli concavi dalla stessa parte della trasversale",
        "angoli coniugati interni",
    ),
    (r"\bpostulado\b", "postulato"),
    (r"\bobtus([oi])\b", r"ottus\1"),
    (r"\b([Ll])e motivi\b", lambda m: "I motivi" if m[1] == "L" else "i motivi"),
    (r"\b([dDnasS])[a-z]*lle motivi\b", "dei motivi"),
    (r"contradizione", "contraddizione"),
    (r"\bombreggiat", "colorat"),
    (r"\badatt[io] a un club", "adatti a un gruppo di matematica"),
    (r"\bnon appartenente a una retta\b", "che non sta su una retta"),
    (r"\bstanno ai lati opposti\b", "stanno da parti opposte"),
    (r"\b(sommano|sommerebbero) a\b", lambda m: "hanno somma" if m[1] == "sommano" else "avrebbero somma"),
    (r"in proporzione(?= $)", "nel rapporto"),
    (r"\bcerchi massimi|massime circonferenze|grandi circonferenze\b", "circonferenze massime"),
    (r"\b([Uu])n assurdo\b", "\\1na contraddizione"),
    (r"\benuciò\b", "enunciò"),
    (r"Lobacevskij", "Lobačevskij"),
    (r"\bsubstantially\b", "in sostanza"),
    (r"\b[Rr]ichiede una motivazione\b", "richiede un motivo"),
    (r"addizione degli angoli|additività degli angoli", "somma degli angoli"),
    (r"\bCRL\b", "IC"),
    (r"\bAIA\b", "ALA"),
    (r"\bLCC\b", "LLA"),
    (r"[Cc]ateto-ipotenusa(-cateto|-lato)?\b", "IC"),
    (r"\b(il )?criterio (lato-angolo-lato|lato–angolo–lato)", "\\1criterio LAL"),
    (r"criterio lato-lato-lato", "criterio LLL"),
    (r"[Ii]l suo teorema inverso", lambda m: m[0][0] + "l suo inverso"),
    (r"un teorema inverso", "un inverso"),
    (r"dei perpendicolari", "delle perpendicolari"),
    (r"[Ss]ono proiezioni di perpendicolari", "sono piedi di perpendicolari"),
    (r"\bbisichi(no)?\b", lambda m: "dividono a metà" if m[1] else "divide a metà"),
    (r"\bbiseca\b", "divide a metà"),
    (r"\bbisecano\b", "dividono a metà"),
    (
        r"\b(nell'interno|[Ii]nternamente) (dell'|del |all'|al )",
        lambda m: (
            ("All'interno " if m[1][0] == "I" else "all'interno ") + {"all'": "dell'", "al ": "del "}.get(m[2], m[2])
        ),
    ),
    (r"\ba parole tue\b", "con parole tue"),
    (r"\bnon appartenente alla? (retta|circonferenza)\b", lambda m: "che non sta sulla " + m[1]),
    (r"non appartenente a \$", "che non sta su $"),
    (r"\bestremità\b(?= del segmento)", "estremi"),
    (r"\bdue qualsiasi (lati|angoli|punti|rette)\b", "due \\1 qualsiasi"),
    (r"[Rr]iferisciti alla", "guarda la"),
    (r"un'imbo(sca|cca)tura|un ripiegamento", "una rientranza"),
    (r"imboscatura|ripiegamento", "rientranza"),
    (r"\b([Ll])a telaio", lambda m: m[1].replace("l", "i").replace("L", "I") + "l telaio"),
    (r"\bdella telaio", "del telaio"),
    (r"\b([Uu])na telaio", r"\1n telaio"),
    (r"LL retto|LLAngoli", "LAL"),
    (r"\bdal lato di \$", "dalla parte di $"),
    (r"\b(su|ai) lati opposti\b", "da parti opposte"),
    (r"\bdallo stesso lato\b", "dalla stessa parte"),
    (r"\bPropositions? (\d)", r"Proposizione \1"),
    (r"\b([Tt])est \(([a-d])\)", lambda m: ("C" if m[1] == "T" else "c") + "riterio (" + m[2] + ")"),
    (r"\b([Ii])l test\b", r"\1l criterio"),
    (r"[Ss]ommano \$180|somma a \$180", lambda m: "hanno somma $180"),
    (r"\b([Nn])ell'interno di\b", lambda m: "interno a" if m[1] == "n" else "All'interno di"),
    (r"\bsegment[oi] (mediano|medio|dei punti medi)\b", "corda dei punti medi"),
    (r"\bsegmenti medi\b", "corde dei punti medi"),
    (r"\b(un|il) corda", lambda m: "una corda" if m[1] == "un" else "la corda"),
    (r"\b[Ii]l suo viceversa", "il suo inverso"),
    (r"[Pp]iazza il righello", lambda m: ("A" if m[0][0] == "P" else "a") + "ppoggia la riga"),
    (r"si dividono a metà a vicenda|si dividono a vicenda( in (due )?parti uguali)?", "si dimezzano a vicenda"),
    (r"si dividano a vicenda", "si dimezzino a vicenda"),
    (r"\bdividersi a vicenda", "dimezzarsi a vicenda"),
    (r"\besiste un solo tale punto", "esiste un solo punto così"),
    (r"quadrilatero concavo", "quadrilatero concavo"),
    (r"\bIl corda", "La corda"),
    (r"\bI corde", "Le corde"),
    (r"\b(per|Per) il (LAL|LLL|ALA|AAL)\b", r"\1 \2"),
    (
        r"teorema sulle intercette uguali|teorema delle intercette uguali|teorema dei segmenti uguali",
        "teorema del fascio di parallele",
    ),
    (r"le intercette uguali", "il fascio di parallele"),
    (r"[Ii]l LLA\b", lambda m: "LLA"),
    (r"\b(lo|Lo) fosse, il ", r"se \1 fosse, il "),
    (r"\bparalleli (tagliate|\$)", r"parallele \1"),
    (r"\bstessa proporzione\b", "stessa proporzione"),
    (r"abbinamento", "accoppiamento"),
    (r"[Gg]li terzi", "I terzi"),
    (r"\bsimilarly\b", "allo stesso modo"),
    (r"stanno in piedi perpendicolari", "sono perpendicolari al terreno"),
    (
        r"[Pp]ossiamo denominar(e i triangoli|li)",
        lambda m: "possiamo dare i nomi " + ("ai triangoli" if "e" == m[1][0] else ""),
    ),
    (r"\bPer il terzo lato", "Per il terzo lato"),
    (r"[Ll]obache?vski[j]?", "Lobačevskij"),
    (r"problemi per competizioni", "problemi di gara"),
    (r"lunul[ae]\b", lambda m: "lune" if m[0][-1] == "e" else "luna"),
    (r"\bdal lato di", "dalla parte di"),
    (r"congruenti lato-angolo-lato", "congruenti per LAL"),
    (r"\bun spigolo", "uno spigolo"),
    (r"\b([Uu])n schermo", r"\1no schermo"),
    (r"diagonale spaziale", "diagonale interna"),
    (r"diagonale dello spazio", "diagonale interna"),
    (r"sono in un unico rapporto|stanno in un unico rapporto", "stanno nello stesso rapporto"),
    (r"teorema inverso di Pitagora", "inverso del teorema di Pitagora"),
    (r"Teorema inverso di Pitagora", "Inverso del teorema di Pitagora"),
    (r"Teorema inverso del", "Inverso del"),
    (r"criterio LAL retto", "criterio IC"),
    (r"\bun perpendicolare\b", "una perpendicolare"),
    (r"\bdal @(sec|cor|thm)", "dal @\\1"),
    (r"[Nn]ella @sec:", lambda m: m[0]),
    (r"\bin @(sec|fig):", r"nella @\1:"),
    (r"\bdi @(fig):", r"della @\1:"),
    (r"[Cc]ordes", lambda m: m[0][0] + "orde"),
    (r"\bCorda uguali", "Corde uguali"),
    (r"\b([Ll]e|due|alle|delle) corda\b", r"\1 corde"),
    (r"\btangenze\b", "tangenti"),
    (r"\bsull'arco stesso\b", "sullo stesso arco"),
    (r"\bl'arco stesso\b", "lo stesso arco"),
    (r"\bcriterio CAT\b", "criterio IC"),
    (r"angolo in un semicerchio", "angolo in una semicirconferenza"),
    (r"\bdal lato opposto (a|di|della)\b(?! \\$BC)", r"dalla parte opposta \1"),
    (r"\b[Cc]arpentere\b|\b[Cc]arpentiere\b", "falegname"),
    (r"\bUn tale punto\b", "Un punto di questo tipo"),
    (r"[Ff]urnisci|\bfornisci\b", "dai"),
    (r"\blikewise\b", "allo stesso modo"),
    (r"\bequidista da essi", "è equidistante da loro"),
    (r"\b([Ee])quidista\b", lambda m: "è equidistante"),
    (r"\bequidista(n|t)*o\b", "sono equidistanti"),
    (r"argomento con", "ragionamento con"),
    (r"\bestremità\b", "estremi"),
    (r"le cui quattro vertici", "i cui quattro vertici"),
    (r"\blinea di vista", "linea dello sguardo"),
    (r"Viceversa \|", "Inverso |"),
    (r"giacciano su", "stiano su"),
    (r"[Cc]orde incidenti", lambda m: m[0][0] + "orde che si intersecano"),
    (r"angoli interni dalla stessa parte", "angoli coniugati interni"),
    (r"[Dd]enominiamo i punti", lambda m: m[0][0].replace("D", "D").replace("d", "d") + "iamo i nomi ai punti"),
    (r"\b([Ll])e tre asse del segmento\b", r"\1e tre assi"),
    (r"\bL([ea]) ass([ei]) del segmento\b", "Gli assi del segmento"),
    (r"\bLe assi\b", "Gli assi"),
    (r"\ble assi\b", "gli assi"),
    (r"\ble asse\b", "gli assi"),
    (r"\ba entrambe gli assi\b", "a entrambi gli assi"),
    (r"\btriangoli acutangioli, rettangioli e ottusangioli", "triangoli acutangoli, rettangoli e ottusangoli"),
    (r"\ble piede\b", "i piedi"),
    (r"\bL'ragionamento", "Il ragionamento"),
    (r"\bl'ragionamento", "il ragionamento"),
    (r"\bpiegature\b", "pieghe"),
    (r"\bpiegatura\b", "piega"),
    (r"raggio circoscritto", "raggio della circonferenza circoscritta"),
    (r"raggio inscritto", "raggio della circonferenza inscritta"),
    (r"\bda parti opposte\b(?= (formano))", "ai lati opposti"),
    (r"[Dd]enominiamo i vertici", lambda m: m[0][0] + "iamo i nomi ai vertici"),
    (r"\bsta pure da\b", "sta anche da"),
    (r"\bè pure un\b", "è anche un"),
    (r"alle estensioni", "ai prolungamenti"),
    (r"\bsulle estensioni\b", "sui prolungamenti"),
    (r"(?<!di )\bpendenza\b", "coefficiente angolare"),
    (r"\bil stagno", "lo stagno"),
    (r"\bdel stagno", "dello stagno"),
    (r"\bgiaccia\b", "stia"),
    (r"\bcosicché\b", "quindi"),
    (
        r"\b([Nn]el|[Dd]el|[Dd]al|[Aa]l|[Ss]ul|[Ii]l|[Pp]er il|[Cc]on il) @(rem|exr|ex):",
        lambda m: (
            (
                m[1] + "l'"
                if m[1][-2:] != "il" and m[1] != "Il" and m[1] != "il"
                else m[1][:-2] + ("L'" if m[1] == "Il" else "l'")
            )
            + "@"
            + m[2]
            + ":"
        ),
    ),
    (r"\(per (il|la) (@[a-z]+:[a-z-]+)\)", r"(\2)"),
    (r"smacchiamenti", "suddivisioni"),
    (r"(uno|ogni) smacchamento", lambda m: {"uno": "una", "ogni": "ogni"}[m[1]] + " suddivisione"),
    (r"[Ii]nnanzitutto,", "Per prima cosa,"),
    (r"\bseziona\b", "taglia"),
    (r"\bl'argomento è lo stesso", "il ragionamento è lo stesso"),
    (r"\bdi stess([oa]) (area|volume)", lambda m: "con l" + ("a stessa " if m[1] == "a" else "o stesso ") + m[2]),
    (r"\bquadrato unità\b", "quadrato unitario"),
    (r"\bottono\b", "ottagono"),
    (r"\bpoligono con rientri\b", "poligono con rientranze"),
    (r"\b([Pp]oligoni) con rientri\b", r"\1 con rientranze"),
    (r"\bincavatura\b", "rientranza"),
    (r"dall'introduzione", "dalla pagina iniziale"),
    (r"dell'introduzione", "della pagina iniziale"),
    (r"\btale che \$BD : DC", "è tale che $BD : DC"),
    (r"\b([Aa]lla|[Dd]alla|[Ss]ulla|[Dd]ella) sua estremi", r"\1 sua estremità"),
    (r"\bestremi (sinistra|destra)", r"estremità \1"),
    (r"\bsi dividono a metà in\b", "si dimezzano a vicenda in"),
    (r"\bbisecat([oaie])\b", r"diviso a metà"),
    (r"\b[Bb]isecare\b", lambda m: "Dividere a metà" if m[0][0] == "B" else "dividere a metà"),
    (r"\bBiseca (?=\$)", "Dividi a metà "),
    (r"\bsu un lato qualsiasi di \$AB\$", "dalla parte di $AB$ che preferisci"),
    (
        r"\buno su ciascun lato (del?l?a?|di)\b",
        lambda m: "uno per parte rispetto " + {"di": "ad", "della": "alla", "del": "al", "dell": "all"}.get(m[1], "a"),
    ),
    (r"\bsu ciascun lato della retta\b", "da ciascuna parte della retta"),
    (r"\bsu ciascun lato di \$", "da ciascuna parte di $"),
    (r"\briga gradua?ta\b", "riga con le tacche"),
    (r"riga tacata", "riga con le tacche"),
    (r"\b(\d+)-gono\b", r"poligono regolare di \1 lati"),
    (r"\bsemicerchio\b", "semicirconferenza"),
    (r"\bun semicirconferenza\b", "una semicirconferenza"),
    (r"\bsegmento tangente\b", "segmento di tangente"),
    (r"\bsegmenti tangenti\b", "segmenti di tangente"),
    (r"\bda parti diverse d", "da parti opposte d"),
    (r"Meneacco|Meneamo", "Menecmo"),
    (r"segmento unità", "segmento unitario"),
    (r"lato unità", "lato unitario"),
    (r"angolo al vertice", "angolo al vertice"),
    (r"\b([Nn]ella|[Dd]ella|[Dd]alla|[Aa]lla|[Ll]a) @(rem|exr|ex):", lambda m: m[1][:-1] + "'@" + m[2] + ":"),
    (r"\b([Nn]el|[Dd]el|[Dd]al|[Aa]l|[Ii]l)la @pit:", r"\1 @pit:"),
    (r"\bla @pit:", "il @pit:"),
    (r"\b(triangol[oi]) di coefficiente angolare", r"\1 di pendenza"),
    (r"\bstessa coefficiente angolare", "stesso coefficiente angolare"),
    (r"\balcuna coefficiente angolare", "alcun coefficiente angolare"),
    (
        r"\b([Ll])a (sua )?coefficiente angolare",
        lambda m: ("I" if m[1] == "L" else "i") + "l " + ("suo " if m[2] else "") + "coefficiente angolare",
    ),
    (r"\bè la coefficiente", "è il coefficiente"),
    (r"\bpendenze\b", "coefficienti angolari"),
    (
        r"\b([Ll])e (loro )?coefficienti angolari",
        lambda m: m[1].replace("L", "I").replace("l", "i") + " " + ("loro " if m[2] else "") + "coefficienti angolari",
    ),
    (r"\bdalle coefficienti", "dai coefficienti"),
    (r"\bdelle coefficienti", "dei coefficienti"),
    (r"\bsulle coefficienti", "sui coefficienti"),
    (r"\bcon le coefficienti", "con i coefficienti"),
    (r"\ble coefficienti", "i coefficienti"),
    (r"\b[Ee]ntrambe i coefficienti", lambda m: m[0][0] + "ntrambi i coefficienti"),
    (r"\$x\$-asse", "asse $x$"),
    (r"\$y\$-asse", "asse $y$"),
    (
        r"\b([Ii]l|[Dd]el|[Aa]l|[Nn]el|[Ss]ul|[Dd]al) asse \$",
        lambda m: (
            (m[1][:-2] + ("L" if m[1][0] == "I" else "l") if m[1][:2] in ("Il", "il") else m[1] + "l") + "'asse $"
        ),
    ),
    (r"\bposizionamento\b", "collocazione"),
    (
        r"\b([Ii]l|[Uu]n|[Dd]el|[Qq]uesto|[Ss]tesso|[Tt]uo) collocazione",
        lambda m: (
            {"il": "la", "un": "una", "del": "della", "questo": "questa", "stesso": "stessa", "tuo": "tua"}[
                m[1].lower()
            ].replace("la", "La" if m[1] == "Il" else "la", 1)
            + " collocazione"
        ),
    ),
    (r"\bper (@(eq|ex|exr|rem):)", r"per l'\1"),
    (r"\bPer (@(eq|ex|exr|rem):)", r"Per l'\1"),
    (r"\b[Ii]n (@(sec|def|prop):)", lambda m: ("Nella " if m[0][0] == "I" else "nella ") + m[1]),
    (r"\b[Ii]n (@(pit|thm|lem|cor):)", lambda m: ("Nel " if m[0][0] == "I" else "nel ") + m[1]),
    (r"\b[Dd]i (@(thm|cor|lem|pit):)", r"del \1"),
    (r"\bda (@(sec|def|prop):)", r"dalla \1"),
    (r"\bformula (della|di) sezione( @)?", lambda m: "formula di divisione di un segmento" + (" @" if m[2] else "")),
    (r"dislocazione orizzontale", "spostamento orizzontale"),
    (r"\bquantità di modi", "modi"),
    (r"(\. |^)(nell|poni)(?=[' ])", lambda m: m[1] + m[2].capitalize()),
]
# Fuori dalla geometria si tiene «pendenza», come in S14.
if not V.startswith("S16"):
    R = [
        (x, y)
        for x, y in R
        if "coefficient" not in x
        and not (isinstance(y, str) and "coefficient" in y)
        and "collocazione" not in x
        and y not in ("collocazione", "telaio", "| ipotesi |", "Inverso |")
    ]
S = (
    r"[Uu]n|[Oo]gni|[Qq]ualche|[Nn]essun|[Qq]ualsiasi|[Ss]tesso|[Ss]olo|"
    r"[Pp]roprio|[Nn]uovo|[Ss]uo|[Pp]rimo|[Ss]econdo|[Aa]lcun"
)
R += [
    (r"\b([Ii]n|[Dd]i|[Dd]a|[Cc]on|[Cc]ome) input solo\b", r"\1 un solo ingresso"),
    (r"\b(" + S + r") input\b", r"\1 ingresso"),
    (r"\b([Ll]|[Dd]ell|[Aa]ll|[Dd]all|[Ss]ull|[Nn]ell)'input\b", r"\1'ingresso"),
    (r"\binput\b", "ingressi"),
    (r"\bInput\b", "Ingressi"),
    (r"\b([Uu])n output\b", r"\1n'uscita"),
    (r"\b([Ll]|[Dd]ell|[Aa]ll|[Dd]all|[Ss]ull|[Nn]ell)'output\b", r"\1'uscita"),
    (r"\b[Ll]o stesso output\b", lambda m: m[0][0] + "a stessa uscita"),
    (
        r"\b(stesso|solo|suo|alcun|nessun) output\b",
        lambda m: (
            {"stesso": "stessa", "solo": "sola", "suo": "sua", "alcun": "alcuna", "nessun": "nessuna"}[m[1]] + " uscita"
        ),
    ),
    (r"\b([Oo]gni) output\b", r"\1 uscita"),
    (r"\bGli output\b", "Le uscite"),
    (r"\bgli output\b", "le uscite"),
    (
        r"\b([DdAaSs])(egl|gl|ugl)i output\b",
        lambda m: m[1] + {"egl": "elle", "gl": "lle", "ugl": "ulle"}[m[2]] + " uscite",
    ),
    (r"\bquesti output\b", "queste uscite"),
    (r"\boutput diversi\b", "uscite diverse"),
    (r"\boutput uguali\b", "uscite uguali"),
    (r"\boutput\b", "uscite"),
    (r"\bal più un\b", "al più un"),
    (r"\b([Tt])ue motivazioni\b", r"\1uoi motivi"),
    (r"\b([Ss])ue motivazioni\b", r"\1uoi motivi"),
    (r"\b([Ll])e (tuoi|suoi) motivi", lambda m: ("I" if m[1] == "L" else "i") + " " + m[2] + " motivi"),
    (r"proprietà del prodotto nullo", "legge di annullamento del prodotto"),
    (r"\bequazion([ei]) quadratic(a|he)\b", r"equazion\1 di secondo grado"),
    (r"\bfunzion([ei]) quadratic(a|he)\b", r"funzion\1 di secondo grado"),
    (r"\bintercetta (delle )?\$y\$|\bintercetta y\b", "intercetta verticale"),
    (
        r"\bfattorizza(re|no|ta|to|ndo)?\b",
        lambda m: {
            "re": "scomporre",
            "no": "scompongono",
            "ta": "scomposta",
            "to": "scomposto",
            "ndo": "scomponendo",
            None: "scomponi",
        }[m[1]],
    ),
    (r"\bguardarTi dal cadere ci\b", "evitarlo"),
    (r"\bfattorizzazion[ei]\b", "scomposizione"),
    (r"\bde' ", "dei "),
    (r"\bdegli insiemi\b", "degli insiemi"),
    (r"\bfunzione inversa\b", "funzione inversa"),
    (r"\b([Uu])n'entrata\b", r"\1n ingresso"),
    (r"\b[Ee]ntrate divers[ei]\b", lambda m: ("I" if m[0][0] == "E" else "i") + "ngressi diversi"),
    (r"\bbiquadratic(a|he)\b", lambda m: "biquadrat" + ("a" if m[1] == "a" else "e")),
    (r"\bragnatelo\b|\bdiagramm([ai]) a ragno\b", lambda m: f"diagramm{m[1]} a ragnatela" if m[1] else "ragnatela"),
    (r"^## Dove porta$", "## Dove porta questo capitolo"),
    (r"\b[Pp]unt([oi]) apert[oi]\b", r"punt\1 vuot\1"),
    (r"\bin stile di gara\b", "del tipo delle gare"),
    (r"\bregole di cancellazione\b", "regole di annullamento"),
    (r"\bal più una volta\b", "al più una volta"),
    (r"\bstesso segno opposto\b", "segno opposto"),
]
for p in sorted(D.rglob("*.md")):
    if any(p.parent.name.startswith(s) for s in skip):
        continue
    s = p.read_text()
    a = M.split(s)
    for i in range(0, len(a), 2):
        for x, y in R:
            a[i], k = re.subn(x, y, a[i], flags=re.M)
            n += k
    t = "".join(a)
    if t != s:
        p.write_text(t)
print(n)
