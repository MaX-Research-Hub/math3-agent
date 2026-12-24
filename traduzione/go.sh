# go.sh REF cartella...: installa, normalizza, controlla e stampa
cd /home/user/q; python3 rev.py /tmp/claude-tool-results/*/project-files/$1.tgz; shift
for d in "$@"; do python3 norm.py $d; done
