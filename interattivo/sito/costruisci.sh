#!/bin/sh
# Costruisce il sito completo. uso: interattivo/sito/costruisci.sh HANDBOOK OUT [TESTATA.json]
# Calcola prima i numeri di teoremi e figure dei volumi pubblicati e di quelli che citano.
set -eu
RADICE=$(cd "$(dirname "$0")/../.." && pwd)
HB=$(cd "$1" && pwd)
NUM=$(mktemp -d)
cd "$RADICE"
uv sync -q
export HB NUM
printf '%s\n' $(seq -f 'S%g' 1 24) T1 F1 F2 F3 F4 F5 F6 F7 F9 D1 D2 D3 D12 G1 N1 N2 N3 N4 A1 A2 A3 A4 A5 A6 A8 G2 G3 G4 N5 N6 N7 N12 C1 C3 C4 P1 P2 P3 | xargs -P4 -I{} sh -c 'uv run -q mhb number --root "$HB" --volume {} > "$NUM/num-{}.txt"'
if [ $# -gt 2 ]; then node interattivo/sito/sito.js "$HB" "$NUM" "$2" "$3"; else node interattivo/sito/sito.js "$HB" "$NUM" "$2"; fi
rm -r "$NUM"
