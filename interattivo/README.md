# Pagine interattive

`build.js` trasforma un capitolo tradotto in una sola pagina HTML con le figure interattive, le soluzioni sotto ogni esercizio e i richiami degli altri capitoli. Le formule diventano SVG con MathJax, quindi la pagina non carica librerie.

```sh
H=../../math3-handbook
npm install && mkdir -p out
uv run mhb number --root $H --volume all > out/tutti; awk -F "\t" '{print > ("out/num-" $1 ".txt")}' out/tutti
node build.js $H/i18n/it/S19-trigonometry/07-waves S19-07-waves out out/onde.html
npx playwright install chromium
node S19-07-waves/prova.js playwright out/onde.html
```

Per ogni capitolo, una cartella con `figure.js` (le figure), `template.html`, `richiami.json` (gli enunciati citati da altri capitoli, riassunti) e `prova.js` (i controlli). Per ora `build.js` conosce solo il capitolo 7 di S19: i nomi dei file e delle figure sono scritti nel programma.

## Un volume intero

`volume.js` trasforma un volume tradotto in un sito: una pagina per capitolo, le figure originali e, al loro posto, quelle interattive quando ci sono. Le figure interattive stanno in `<VOLUME>/figure.js` e prendono il nome della figura del libro (`piano('ppl-turn', ...)` sostituisce `fig:ppl-turn`). `comune/` contiene lo stile, il disegno in SVG e il piano cartesiano con i punti da trascinare. I capitoli non ancora tradotti sono saltati.

```sh
uv run mhb number --root ../math3-handbook --volume S14 > interattivo/out/num-S14.txt
node volume.js ../../math3-handbook S14-linear-functions out /tmp/sito14
node prova-volume.js /tmp/sito14 /tmp/immagini
```

`prova-volume.js` apre ogni pagina a 1280 e 375 pixel, muove cursori, punti e pulsanti, e segnala errori, ancore rotte e pagine troppo larghe.

### Una raccolta di capitoli scelti

Un libro può contenere solo alcuni capitoli di un volume dell'autore. La sua cartella, per esempio `ANALISI1/`, ha in `libro.json` il volume di partenza (`"da":"N1-calculus"`), il titolo e i capitoli; `commenti` traduce i commenti dei programmi. La cartella `inizio/` contiene le pagine iniziali: gli enunciati presi dai capitoli lasciati fuori conservano lì la loro etichetta, così i rimandi del testo li trovano. I capitoli conservano il numero dell'opera completa. Gli enunciati che stanno in un altro volume pronto si aprono in un richiamo, che nel sito ha anche il collegamento alla pagina.

Se i capitoli vengono da più volumi, per esempio in `ANALISI4/`, `libro.json` ha `"fonti"`, un elenco di `{"da", "capitoli"}`. I capitoli prendono un numero nuovo, 1, 2, 3, e i rimandi ai capitoli lasciati fuori dicono anche il volume: «Teorema 7.12 di N1».

Di un capitolo si può prendere solo una parte. In una voce di `"fonti"`, `"senza": {"06": ["05"]}` lascia fuori la sezione 5 del capitolo 6 e `"solo": {"06": ["05", "exercises"]}` tiene solo le pagine nominate. Le sezioni tenute si numerano di seguito. `"togli"` elenca gli esercizi da lasciare fuori; `"tieni"` elenca i soli esercizi da tenere, nelle pagine in cui stanno. `"titoli": {"G2-06": "Titolo nuovo"}` cambia il titolo del capitolo. Una pagina riscritta per la raccolta, per esempio l'inizio del capitolo o il riepilogo, sta in `testi/G2-06/` con lo stesso nome del file e vale al posto di quella del volume. Un esempio è `ANALITICA2/`.

Se i capitoli hanno già le loro figure interattive in altre cartelle, per esempio in `ANALITICA1/`, `libro.json` le nomina in `"figure"`: `["S14", "S16", "S23"]`. Il file `figure.js` della raccolta, se c'è, aggiunge le figure nuove.

```sh
node volume.js ../../math3-handbook ANALISI1-limiti out /tmp/analisi1
```

### I volumi della primaria

`"kit":"piccoli.js"` in `libro.json` mette davanti alle figure del volume i disegni di `comune/piccoli.js`: tabella del dieci, mazzi di bastoncini, torri, linea dei numeri, orologio, dadi e oggetti da contare. Lì ci sono anche tre tipi di figura da toccare: `gioco` (disegno libero con zone da toccare), `conta` (tocca e conta gli oggetti) e `domande` (una domanda con i tasti delle risposte, poi un'altra). Un esempio è `S1/`. Con `"stampa":true` la figura a riquadri del libro resta sotto quella interattiva, in un richiamo chiuso: il testo nomina i riquadri (a) e (b). Per i calcoli ci sono i blocchi in base dieci (`blocchi`, `tabella`), le operazioni in colonna un passo alla volta (`incolonna`), la linea dei numeri vuota (`vuota`), gli schemi a barre (`barra`, `graffa`), i soldi (`soldi`), il righello e il gioco `memory`. Per moltiplicare e dividere ci sono i piatti e i sacchetti (`piatti`), gli schieramenti (`schiera`), i quadretti (`quadri`, `carta4`), la tabella del cento (`cento`), il grafico a barre (`grafico`) e il triangolo di una famiglia di operazioni (`triangolo`): un esempio è `S3/`. Per i numeri grandi ci sono la tabella delle classi, il cubo grande, la linea con il punto medio e i calcoli in colonna passo per passo: `molt` per la moltiplicazione e `dividi` per la divisione, scritta come nel libro o come a scuola in Italia. Per le frazioni ci sono la striscia (`striscia`), gli interi divisi in parti (`interi`), il quadrato a caselle (`caselle`), la torta (`torta`) e la linea dei numeri con le frazioni (`lineaF`); nel testo sotto la figura `fz` e `mx` scrivono frazioni e numeri misti. Un esempio è `S5/`.

## Il sito con tutti i volumi

`sito/` contiene la pagina iniziale, la veste grafica e il programma che chiama `volume.js` per ogni volume pronto.

```sh
npm ci --prefix interattivo
interattivo/sito/costruisci.sh ../math3-handbook /tmp/sito
```

Per aggiungere un volume finito si mette `"pronto":true` alla sua voce in `sito/volumi.json`: compare nella pagina iniziale, nella ricerca e, se ha una `curva`, tra le curve da provare.

La pagina iniziale porta a quattro sezioni, fatte da `sito/sezioni.js` a partire dai volumi costruiti:

- `libri.html`, lo scaffale;
- `applicazioni.html`, le figure scelte a mano in `sito/sezioni.json` (`v` è il volume, `id` il nome della figura), ognuna con una pagina sua;
- `problemi.html`, gli esercizi di tutti i volumi per capitolo e livello, trovati da soli;
- `problemi-interattivi.html`, le figure `domande` e `memory`, trovate da sole.

Scuola e argomento vengono da `volumi.json` e dal colore in `copertine.js`. Le sezioni ancora vuote si nominano in `"preparazione"`. I disegni delle schede stanno in `sito/anteprime.json`: quando cambiano le figure scelte si rifanno con `node sito/anteprime.js SITO` e poi si ricostruisce il sito.

Nello scaffale i volumi pronti si vedono di copertina, gli altri di costa. Colore e disegno della copertina stanno in `sito/copertine.js`; senza una voce lì il volume ha la copertina generica.

Il terzo argomento, facoltativo, è un file JSON con `immagine`, `alt`, `curatore` e `diritti`: aggiunge la testata e la riga di chi cura l'edizione. `sito/testata/testata.json` contiene quella del Liceo Scientifico «Leonardo da Vinci» di Trento. Il logo appartiene al liceo e non è compreso nella licenza dei testi: chi riusa il sito toglie quella cartella.

Con la variabile `LIBRI`, un file JSON con nome, peso e indirizzo dei file da scaricare, la pagina di ogni volume mostra i pulsanti PDF ed ePub: solo per i file `<pagina>.pdf` e `<pagina>.epub` che ci sono. `sito/da-rifare.js` elenca i volumi pronti i cui file mancano o sono vecchi, confrontando una firma del testo e degli strumenti. I file stanno nella release `libri` di MaX-Research-Hub/matematica, e il workflow `libri.yml` di quel repository li rifà ogni notte quando serve.

Il sito esce da un repository a parte, MaX-Research-Hub/matematica: il suo workflow prende `main` di questo repository e il ramo `it/S19-onde` di math3-handbook, costruisce le pagine e le pubblica su GitHub Pages.

## Il PDF da stampare e l'ePub

```sh
interattivo/stampa/stampa.sh ../math3-handbook /tmp/stampa S14
```

Il terzo argomento è il codice di un volume pronto in `sito/volumi.json`, anche una raccolta di capitoli (`ANALISI1`). Nella cartella di uscita restano `<pagina>.pdf` e `<pagina>.epub`; se qualcosa non riesce il comando esce con un errore.

`stampa/` contiene la copertina (`copertina.js`, con il disegno dello scaffale) e i testi dell'edizione (`edizione.yaml`). Il resto lo fa `mhb build --edition`: PDF in A4 con la virgola decimale e un codice QR accanto alle figure che sul sito sono interattive, ePub con le formule come testo o immagini, perché molte app di lettura non leggono MathML. Una figura aggiunta con `dopo` in `libro.json` diventa una riga con il suo collegamento. Il codice sta in `mhb/edition.py`, `mhb/collection.py` (le raccolte, anche da più volumi), `mhb/epubmath.py` e `tex/edition.sty`.

Che cosa serve su Ubuntu 24.04:

- da apt: `texlive-xetex texlive-latex-extra texlive-pictures texlive-fonts-extra texlive-lang-italian texlive-lang-chinese poppler-utils fonts-cabin fonts-freefont-otf`;
- pandoc, l'archivio per Linux da github.com/jgm/pandoc come in `.github/workflows/ci.yml` (provato con pandoc 3.14): quello di apt è troppo vecchio;
- `uv` (Python e pacchetti vengono da `uv.lock`) e Node 22, con `npm ci` in `interattivo/`;
- Chromium per la copertina: `npx playwright install --with-deps chromium` in `interattivo/`, oppure `CHROMIUM=/percorso/di/chrome` per usarne uno già installato, per esempio `/usr/bin/google-chrome`.

Non serve Tectonic: se non c'è, `mhb` usa XeLaTeX. Un volume richiede da uno a tre minuti.

## I problemi interattivi del liceo

`problemi/` contiene i problemi in cui lo studente scrive la risposta. C'è un file per volume (`S14.js`, `S15.js`, `S17.js`, `S18.js`, `S19.js`, `ANALITICA1.js`, `ANALISI2.js`): il sito ne fa una pagina, per esempio `problemi-interattivi/secondo-grado.html`, e una scheda per ogni problema nel catalogo.

- `motore.js` legge le formule scritte dallo studente (`(-3±√5)/2`, `x²-5x+6`, `log_2 5`, `4·sin 50°`, `3π/4`), le confronta con la risposta giusta in qualunque forma equivalente e riconosce gli errori tipici. Legge anche equazioni di rette e circonferenze in qualunque forma (tipo `eqz`) e insiemi scritti con le disuguaglianze, come `x<-2 o 1≤x<3` (tipo `ins`). Funziona anche in Node.
- I file dei volumi descrivono i problemi: le varianti dei dati (un elenco finito, in un ordine fisso), il testo, la risposta, i passaggi guidati, gli aiuti, la soluzione. Per ogni errore tipico c'è la spiegazione da mostrare.
- `pagina.js` e `problemi.css` disegnano la pagina. L'indirizzo `#formula-37` apre il problema «formula» con i dati n. 37.

Prima di pubblicare si controllano tutte le varianti: `prova.js` prova le risposte giuste in più forme, gli errori tipici e le uguaglianze scritte nei testi; `verifica.py` (S15, con SymPy) e `verifica_numeri.py` (S14, S18, S19, con mpmath) e `verifica_analisi.py` (ANALITICA1, S17, ANALISI2, con mpmath) ricalcolano ogni risposta partendo solo dal testo stampato; `prova-pagina.js` risolve ogni problema nel browser, anche a 360 pixel con il testo ingrandito.

`VOL='S14 S18'` limita `prova.js` ad alcuni volumi, `SOLO='S14-tabella'` limita `prova-pagina.js` ad alcuni problemi.

```sh
node problemi/prova.js /tmp/dati.json
uv run --with sympy python problemi/verifica.py /tmp/dati.json
uv run --with mpmath python problemi/verifica_numeri.py /tmp/dati.json
uv run --with mpmath python problemi/verifica_analisi.py /tmp/dati.json
node problemi/privata.js S14,S18,S19 /tmp/pagina.html   # una pagina sola, per una prova privata
node problemi/prova-pagina.js /tmp/pagina.html
```
