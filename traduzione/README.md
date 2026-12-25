# Traduzione italiana dei volumi

Qwen fa la prima stesura, poi ogni capitolo viene riletto e corretto.

1. `pipeline.py`: traduce i volumi indicati con Ollama, un file alla volta, e ritraduce i capoversi in cui formule, rimandi o numeri non coincidono con l'inglese.
2. `liceo.json`, `medie.json` (da S9 a S13), `primaria.json` (da S1 a S8) e `resto.json` (tutti gli altri scaffali): per ogni volume l'elenco dei file, le descrizioni inglesi delle figure e il glossario dato al modello. Le regole comuni a tutti sono in `istruzioni.json`; i glossari di primaria e resto, uno per scaffale, vengono da `glossari.json`. `coda.sh` mette in fila molti volumi e riprende i file saltati.
3. `rev.py`, `norm.py`, `fix.py`: installano le bozze in `i18n/it`, applicano le correzioni ricorrenti e quelle della rilettura (`go.sh` e `leggi.sh` le mettono in fila).
4. `yaml_cap.py`, `lab.py`, `alt.py`: titoli dei capitoli, etichette e descrizioni delle figure.
5. `shim/tectonic`: permette a `mhb figs` di usare xelatex.

Controllo finale: `mhb check --lang it --volume S14 --no-web`.
