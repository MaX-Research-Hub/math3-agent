#!/bin/sh
# Il PDF in A4 e l'ePub di un volume. uso: interattivo/stampa/stampa.sh HANDBOOK OUT CODICE
# CODICE è quello di sito/volumi.json (S14, ANALISI1). In OUT restano <pagina>.pdf e <pagina>.epub, e in OUT/lavoro i file
# intermedi. Se qualcosa non riesce esce con un errore. I programmi che servono sono nel README di interattivo.
set -eu
[ $# = 3 ] || { sed -n 2p "$0" >&2; exit 2; }
RADICE=$(cd "$(dirname "$0")/../.." && pwd)
HB=$(cd "$1" && pwd)
mkdir -p "$2/lavoro"
OUT=$(cd "$2" && pwd)
V=$3
cd "$RADICE"
PAGINA=$(node -e 'const v=require("./interattivo/sito/volumi.json").gradi.flatMap(g=>g.volumi).find(v=>v.v==process.argv[1]);
if(!v||!v.pagina||!v.pronto){console.error("volume non pronto in volumi.json: "+process.argv[1]);process.exit(1)}console.log(v.pagina)' "$V")
node interattivo/stampa/copertina.js "$V" "$OUT/lavoro/copertine"
uv run -q mhb build --root "$HB" --volume "$V" --lang it --out "$OUT/lavoro" --version stampa \
  --edition interattivo/stampa/edizione.yaml --covers "$OUT/lavoro/copertine"
mv "$OUT/lavoro/$PAGINA.pdf" "$OUT/lavoro/$PAGINA.epub" "$OUT/"
