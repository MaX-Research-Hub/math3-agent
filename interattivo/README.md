# Pagine interattive

`build.js` trasforma un capitolo tradotto in una sola pagina HTML con le figure interattive, le soluzioni sotto ogni esercizio e i richiami degli altri capitoli. Le formule diventano SVG con MathJax, quindi la pagina non carica librerie.

```sh
H=../../math3-handbook
npm install && mkdir -p out
for v in S17 S19; do uv run mhb number --root $H --volume $v > out/num-$v.txt; done
node build.js $H/i18n/it/S19-trigonometry/07-waves S19-07-waves out out/onde.html
npx playwright install chromium
node S19-07-waves/prova.js playwright out/onde.html
```

Per ogni capitolo, una cartella con `figure.js` (le figure), `template.html`, `richiami.json` (gli enunciati citati da altri capitoli, riassunti) e `prova.js` (i controlli). Per ora `build.js` conosce solo il capitolo 7 di S19: i nomi dei file e delle figure sono scritti nel programma.
