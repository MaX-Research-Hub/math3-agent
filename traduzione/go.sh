# go.sh REF cartella...: installa, normalizza, controlla e stampa
cd /home/user/q; python3 rev.py /tmp/claude-tool-results/*/project-files/$1.tgz; shift
for d in $(cd ../math3-handbook/i18n/it; ls -d "$@" 2>/dev/null || (for x in "$@"; do ls -d $x; done)); do python3 norm.py $d; done
