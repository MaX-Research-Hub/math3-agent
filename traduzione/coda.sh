#!/usr/bin/env bash
# Tiene in moto la prima stesura: aspetta il processo in corso, poi traduce i volumi dati, un volume alla volta.
# Fa più passate, perché un file saltato per un errore si riprende alla passata dopo.
# Uso, nella cartella di lavoro: nohup setsid bash coda.sh PID VOLUME... >> coda.log 2>&1 &
set -u
attesa=$1
shift
while kill -0 "$attesa" 2>/dev/null; do sleep 20; done
for passata in 1 2 3; do
  for volume in "$@"; do
    echo "== $volume, passata $passata, $(date -u +%FT%TZ)"
    python3 pipeline.py "$volume" || { echo "ERRORE $volume si riprende alla prossima passata"; sleep 30; }
  done
done
echo "== coda finita $(date -u +%FT%TZ)"
