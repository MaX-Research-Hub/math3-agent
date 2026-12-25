#!/bin/sh
# Il PDF in A4 e l'ePub di uno o più volumi. uso: interattivo/stampa/stampa.sh HANDBOOK OUT S14 [S15 ...]
# Servono: pandoc 3.9, poppler, il carattere Cabin, Chromium per Playwright (o CHROMIUM=percorso), e Tectonic oppure
# XeLaTeX con texlive-latex-extra, texlive-pictures, texlive-fonts-extra e texlive-lang-italian.
set -eu
RADICE=$(cd "$(dirname "$0")/../.." && pwd)
HB=$(cd "$1" && pwd)
mkdir -p "$2"
OUT=$(cd "$2" && pwd)
shift 2
cd "$RADICE"
for v in "$@"; do node interattivo/stampa/copertina.js "$v" "$OUT/copertine"; done
VOL=$(echo "$*" | tr ' ' ,)
uv run -q mhb build --root "$HB" --volume "$VOL" --lang it --out "$OUT" --version stampa \
  --edition interattivo/stampa/edizione.yaml --covers "$OUT/copertine"
