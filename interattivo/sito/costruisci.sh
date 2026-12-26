#!/bin/sh
# Costruisce il sito completo. uso: interattivo/sito/costruisci.sh HANDBOOK OUT [TESTATA.json]
# Calcola prima i numeri di teoremi e figure di tutti i volumi, anche di quelli solo citati.
set -eu
RADICE=$(cd "$(dirname "$0")/../.." && pwd)
HB=$(cd "$1" && pwd)
NUM=$(mktemp -d)
cd "$RADICE"
uv sync -q
# mhb legge comunque tutto il catalogo: un solo giro per tutti i volumi, poi un file per volume
uv run -q mhb number --root "$HB" --volume all > "$NUM/tutti"
awk -F '\t' -v d="$NUM" '{print > (d "/num-" $1 ".txt")}' "$NUM/tutti"
rm "$NUM/tutti"
if [ $# -gt 2 ]; then node interattivo/sito/sito.js "$HB" "$NUM" "$2" "$3"; else node interattivo/sito/sito.js "$HB" "$NUM" "$2"; fi
rm -r "$NUM"
