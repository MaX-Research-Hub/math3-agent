# coda.py: continua dal kernel in cui è già stato eseguito pipeline.py. Traduce i volumi elencati in liceo.json.
AG='https://raw.githubusercontent.com/MaX-Research-Hub/math3-agent/it/pagine-interattive/traduzione/'
L=json.load(urllib.request.urlopen(AG+'liceo.json',timeout=60))
def prepara(en):
    # gli attributi delle righe ::: li rimette norm.py; le intercette cambiano nome e perdono la lettera
    en=re.sub(r'^(:::+ .*?) \{.*\}$',r'\1',en,flags=re.M)
    return re.sub(r'\$[xtd]\$-intercept','horizontal intercept',re.sub(r'\$[yw]\$-intercept','vertical intercept',en))
def volume(v,files):
    D=pathlib.Path('math3-it')/v; D.mkdir(parents=True,exist_ok=True); R={}
    for k,f in enumerate(files):
        o=pathlib.Path('math3-it')/f
        if o.exists(): continue
        t=time.time()
        try: en=prepara(urllib.request.urlopen(RAW+f,timeout=60).read().decode()); it,rep=traduci(en)
        except Exception as e: print('ERRORE',f,e,flush=True); continue
        o.parent.mkdir(parents=True,exist_ok=True); o.write_text(it); R[f]=rep
        print(k+1,f,round(time.time()-t),'s',rep or 'ok',flush=True)
    json.dump(R,open(D/'segnalati.json','w'))
def descrizioni(v):
    A=L[v]['alt']; c=v.split('-')[0]; R={}
    for n,a in A.items():
        x=ask2('Traduci solo questa descrizione di una figura, per chi non la vede. Rispondi solo con la traduzione, senza virgolette e senza formule in LaTeX:\n\n'+a['en']).strip()
        R[n]={'file':a['file'],'en':a['en'],'it':x}
    json.dump(R,open(f'alt-{c}.json','w'),ensure_ascii=False); print('descrizioni',c,len(R),flush=True)
def tutto(v):
    global SYS2
    SYS2=SYS+GEN+(L[v]['glossario'] or ALG.get(v,''))
    print(v,len(L[v]['file']),'file',flush=True); volume(v,L[v]['file']); descrizioni(v)
