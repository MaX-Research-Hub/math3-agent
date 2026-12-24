# yaml_cap.py VOLUME < righe "cartella => titolo": crea chapter.yaml tradotto con hash dell'originale
import hashlib
import pathlib
import re
import sys

R = pathlib.Path("/home/user/math3-handbook")
for l in sys.stdin.read().split("\n"):
    if " => " not in l:
        continue
    c, t = l.split(" => ", 1)
    p = f"content/{sys.argv[1]}/{c}/chapter.yaml"
    b = (R / p).read_bytes()
    s = re.sub(
        r"^title:.*$", lambda _, t=t: "title: '" + t.replace("'", "''") + "'", b.decode(), count=1, flags=re.M
    ).rstrip("\n")
    s += f'\nsource: {p}\nsource_hash: "{hashlib.sha256(b).hexdigest()[:8]}"\ntranslator: agent\nreviewed_by: ""\n'
    o = R / "i18n/it" / sys.argv[1] / c
    o.mkdir(parents=True, exist_ok=True)
    (o / "chapter.yaml").write_text(s)
