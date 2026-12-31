"""Prima stesura italiana con Qwen: traduce i volumi degli elenchi (liceo, medie, primaria, resto) un file
alla volta e ritraduce i capoversi in cui formule, rimandi o numeri non coincidono con l'inglese.

Uso, in una cartella di lavoro con Ollama in ascolto: python pipeline.py S20-sequences-and-series S21-...
Le bozze vanno in math3-it/, le descrizioni delle figure in alt-<volume>.json.
"""

import json
import re
import sys
import time
import urllib.error
import urllib.request
from collections import Counter
from pathlib import Path

QUI = Path(__file__).parent
OLLAMA = "http://127.0.0.1:11500/api/chat"
MODELLO = "qwen4:35b-a3b"
INGLESE = "https://raw.githubusercontent.com/MaX-Research-Hub/math3-handbook/it/S19-onde/content/"
BOZZE = Path("math3-it")
ELENCHI = ("liceo.json", "medie.json", "primaria.json", "resto.json")

FORMULA = re.compile(r"\$\$.*?\$\$|\$[^$]+\$", re.S)
RIMANDO = re.compile(r"@[a-z]+:[\w-]+|\[@[^\]]+\]|^:::+ \w+ [\w:-]+", re.M)
INGLESI = re.compile(r"\b(the|and|of|with|which|angle|is|are|from)\b")
STRANIERI = re.compile(r"[\u0400-\u04ff\u3000-\u9fff\uac00-\ud7af]")
ATTRIBUTI = re.compile(r"\{[^}]*=[^}]*\}|\{#[^}]*\}|\[\[[^\]|]*")
GRAVI = {"mancante", "formule", "rimandi", "righe", "caratteri", "numeri"}


def istruzioni(glossario: str) -> str:
    """Il messaggio di sistema: regole comuni, glossario del volume, avvertenze sulla lingua."""
    parti = json.loads((QUI / "istruzioni.json").read_text())
    return "\n".join([parti["regole"], glossario or parti["trigonometria"], parti["attenzione"]])


def chiedi(testo: str, sistema: str, temperatura: float = 0.2) -> str:
    corpo = {
        "model": MODELLO,
        "stream": False,
        "think": False,
        "options": {"num_ctx": 16384, "num_predict": 10000, "temperature": temperatura},
        "messages": [{"role": "system", "content": sistema}, {"role": "user", "content": testo}],
    }
    richiesta = urllib.request.Request(OLLAMA, json.dumps(corpo).encode(), {"Content-Type": "application/json"})
    senza_proxy = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    risposta = json.load(senza_proxy.open(richiesta, timeout=900))["message"]["content"]
    # il modello a volte chiude tutto il file in un blocco di codice
    return re.sub(r"\A```\w*\n(.*?)\n?```\s*\Z", r"\1", risposta.strip(), flags=re.S)


def prepara(inglese: str) -> str:
    """Toglie gli attributi delle righe :::, che rimette norm.py, e dà alle intercette il nome senza la lettera."""
    testo = re.sub(r"^(:::+ .*?) \{.*\}$", r"\1", inglese, flags=re.M)
    testo = re.sub(r"\$[yw]\$-intercept", "vertical intercept", testo)
    return re.sub(r"\$[xtd]\$-intercept", "horizontal intercept", testo)


def numeri(testo: str) -> Counter[str]:
    trovati = re.findall(r"\d[\d.,]*", FORMULA.sub(" ", testo))
    return Counter(x.replace(",", ".").rstrip(".") for x in trovati)


def difetti(inglese: str, italiano: str) -> list[str]:
    """Che cosa non coincide tra il frammento inglese e la sua traduzione."""
    trovati = []
    for nome, modello in (("formule", FORMULA), ("rimandi", RIMANDO)):
        a, b = modello.findall(inglese), modello.findall(italiano)
        if a != b:
            trovati.append(nome if Counter(a) != Counter(b) else f"ordine {nome}")
    if inglese.strip().count("\n") != italiano.strip().count("\n"):
        trovati.append("righe")
    if STRANIERI.search(italiano):
        trovati.append("caratteri")
    if numeri(inglese) != numeri(italiano):
        trovati.append("numeri")
    if ATTRIBUTI.findall(FORMULA.sub(" ", inglese)) != ATTRIBUTI.findall(FORMULA.sub(" ", italiano)):
        trovati.append("attributi")
    if len(INGLESI.findall(FORMULA.sub(" ", italiano))) >= 2:
        trovati.append("inglese")
    return trovati


def peso(errori: list[str]) -> tuple[int, int]:
    return sum(e in GRAVI for e in errori), len(errori)


def traduci(inglese: str, sistema: str) -> tuple[str, list[tuple[int, list[str]]]]:
    """Traduce un file intero, poi ritenta i capoversi difettosi. Restituisce anche i difetti rimasti."""
    originali = inglese.strip().split("\n\n")
    try:
        tradotti: list[str | None] = list(chiedi(inglese.strip(), sistema).split("\n\n"))
    except urllib.error.HTTPError:  # il file intero non passa: si traduce un capoverso alla volta
        tradotti = [None] * len(originali)
    if len(tradotti) != len(originali):
        tradotti = [None] * len(originali)
    segnalati = []
    finali = []
    for i, (a, b) in enumerate(zip(originali, tradotti, strict=True)):
        errori = ["mancante"] if b is None else difetti(a, b)
        migliore, restano = b or "", errori
        for temperatura in (0.2, 0.5, 0.8, 1.0):
            if not restano:
                break
            avviso = f"\nIl tentativo precedente aveva questi errori: {', '.join(errori)}. Evitali."
            domanda = "Traduci solo questo frammento del file, senza aggiungere nulla:\n\n" + a
            try:
                prova = chiedi(domanda, sistema + avviso, temperatura)
            except urllib.error.HTTPError:
                continue
            nuovi = difetti(a, prova)
            if restano == ["mancante"] or peso(nuovi) < peso(restano):
                migliore, restano = prova, nuovi
        finali.append(migliore)
        if restano:
            segnalati.append((i, restano))
    return "\n\n".join(finali) + "\n", segnalati


def volume(nome: str, file: list[str], sistema: str) -> None:
    """Traduce i file che mancano. Un file già presente resta com'è, così il lavoro si può riprendere."""
    registro = BOZZE / nome / "segnalati.json"
    segnalati = json.loads(registro.read_text()) if registro.exists() else {}
    for k, f in enumerate(file, 1):
        uscita = BOZZE / f
        if uscita.exists():
            continue
        inizio = time.time()
        try:
            inglese = urllib.request.urlopen(INGLESE + f, timeout=60).read().decode()
            italiano, segnalati[f] = traduci(prepara(inglese), sistema)
        except (OSError, KeyError, ValueError) as errore:
            print("ERRORE", f, errore, flush=True)
            continue
        uscita.parent.mkdir(parents=True, exist_ok=True)
        uscita.write_text(italiano)
        print(k, f, round(time.time() - inizio), "s", segnalati[f] or "ok", flush=True)
    registro.parent.mkdir(parents=True, exist_ok=True)
    registro.write_text(json.dumps(segnalati))


def descrizioni(nome: str, figure: dict[str, dict[str, str]], sistema: str) -> None:
    """Traduce le descrizioni che mancano; quelle già tradotte restano come sono."""
    domanda = (
        "Traduci solo questa descrizione di una figura, per chi non la vede. "
        "Rispondi solo con la traduzione, senza virgolette e senza formule in LaTeX:\n\n"
    )
    uscita = Path(f"alt-{nome.split('-')[0]}.json")
    tradotte = json.loads(uscita.read_text()) if uscita.exists() else {}
    for k, v in figure.items():
        if k in tradotte:
            continue
        try:
            tradotte[k] = {**v, "it": chiedi(domanda + v["en"], sistema)}
        except (OSError, KeyError, ValueError) as errore:
            print("ERRORE", k, errore, flush=True)
    uscita.write_text(json.dumps(tradotte, ensure_ascii=False))


def main() -> None:
    volumi = {}
    for elenco in ELENCHI:
        volumi |= json.loads((QUI / elenco).read_text())
    for nome in sys.argv[1:]:
        sistema = istruzioni(volumi[nome]["glossario"])
        volume(nome, volumi[nome]["file"], sistema)
        descrizioni(nome, volumi[nome]["alt"], sistema)


if __name__ == "__main__":
    main()
