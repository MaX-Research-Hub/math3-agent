# leggi.sh CARTELLA file...: stampa senza intestazione, righe vuote e chiusure
cd /home/user/math3-handbook/i18n/it/$1; shift
for f in "$@"; do echo "=== $f $(sed -n 2p $f)"; tail -n +9 $f | grep -v '^$\|^:::$'; done
