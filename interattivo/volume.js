// Trasforma un volume tradotto in un sito: una pagina per capitolo, con le figure interattive dove ci sono.
// uso: node volume.js HANDBOOK S14-linear-functions NUMERI OUT
// Una raccolta di capitoli scelti (per esempio ANALISI1-limiti) ha in libro.json "da" (il volume dell'autore), "titolo" e "capitoli";
// la sua cartella inizio/ contiene le pagine iniziali, con gli enunciati richiamati dai capitoli lasciati fuori.
// Se i capitoli vengono da più volumi, al posto di "da" e "capitoli" c'è "fonti", un elenco di {"da","capitoli"}: i capitoli prendono
// un numero nuovo, 1, 2, 3, e i rimandi ai capitoli lasciati fuori dicono anche il volume, per esempio «Teorema 7.12 di N1».
const fs=require('fs'),path=require('path');
const {mathjax}=require('mathjax-full/js/mathjax.js'),{TeX}=require('mathjax-full/js/input/tex.js'),{SVG}=require('mathjax-full/js/output/svg.js'),{liteAdaptor}=require('mathjax-full/js/adaptors/liteAdaptor.js'),{RegisterHTMLHandler}=require('mathjax-full/js/handlers/html.js'),{AllPackages}=require('mathjax-full/js/input/tex/AllPackages.js');
const leggi=f=>fs.readFileSync(f,'utf8'),esiste=fs.existsSync;
const [,,HB,LIBRO,NUM,OUT]=process.argv,DATI=path.join(__dirname,LIBRO.split('-')[0]),COM=path.join(__dirname,'comune');
const conf=esiste(DATI+'/libro.json')?JSON.parse(leggi(DATI+'/libro.json')):{};
const fontiDi=c=>c.fonti||(c.da?[{da:c.da,capitoli:c.capitoli}]:null),RAC=!!fontiDi(conf),MULTI=!!conf.fonti,FONTI=fontiDi(conf)||[{da:LIBRO}];
// il volume dell'autore da cui viene il capitolo in lavorazione
let VOLDIR,V,SRC;const passa=x=>{VOLDIR=x;V=x.split('-')[0];SRC=path.join(HB,'i18n/it',x)};passa(FONTI[0].da);
const cartella=d=>RAC&&d=='00-front'?DATI+'/inizio':path.join(SRC,d);
const ad=liteAdaptor();RegisterHTMLHandler(ad);let svgOut,doc,cache;
const nuovaPagina=()=>{svgOut=new SVG({fontCache:'global'});doc=mathjax.document('',{InputJax:new TeX({packages:AllPackages}),OutputJax:svgOut});cache={}};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const errs=[],avvisi=new Set();
// convenzioni italiane solo in stampa: virgola decimale, 4000 e 24 000, punto e virgola tra coordinate decimali
function stampa(t){t=t.trim();
  if(/\d\.\d/.test(t)&&/^\([^()]*, [^()]*\)$/.test(t))t=t.replace(', ',';');
  // elenco di numeri con qualche decimale: 4; 2,5; −0,2
  if(/\d\.\d/.test(t)&&/^-?[\d.]+(?:, (?:-?[\d.]+|\\[lc]?dots))+$/.test(t))t=t.replace(/, -/g,';\\ {-}').replace(/, /g,';\\ ');
  t=t.replace(/\d{1,3}(?:\{,\}\d{3})+/g,n=>{const c=n.split('{,}');return c.length==2&&c[0].length==1?c.join(''):c.join('\\,')});
  return t.replace(/(\d)\.(\d)/g,'$1{,}$2').replace('\\text{and}','\\text{e}')}
function tex(t,display){t=stampa(t);const k=display+t;
  if(!cache[k]){const h=ad.innerHTML(doc.convert(t,{display}));if(/data-mml-node="merror"|data-mjx-error/.test(h))errs.push(t);
    cache[k]=h.replace(/^<svg /,`<svg role="img" aria-label="${esc(t)}" `).replace(/ xmlns(:xlink)?="[^"]*"/g,'').replace(/xlink:href/g,'href').replace(/ focusable="false"/,'').replace(/ data-mml-node="[^"]*"/g,'').replace(/ data-c="[^"]*"/g,'').replace(/ role="img" focusable="false"/,'')}
  return cache[k]}
const W={definition:'Definizione',theorem:'Teorema',proposition:'Proposizione',lemma:'Lemma',corollary:'Corollario',remark:'Osservazione',example:'Esempio',exercise:'Esercizio',figure:'Figura',pitfall:'Attenzione',algorithm:'Algoritmo',check:'Verifica se hai capito',proof:'Dimostrazione',solution:'Soluzione',answer:'Risposte',hint:'Suggerimento',equation:'Equazione',section:'Sezione'};
const NOTA={teachers:'Per i docenti e i genitori',parents:'Per i genitori',history:'Lo sapevi?'};
const id=l=>l.replace(/:/g,'-');
// numeri ufficiali calcolati da mhb, di questo volume e degli altri presenti nella cartella
const num={};for(const f of fs.readdirSync(NUM).filter(f=>/^num-.*\.txt$/.test(f)))for(const l of leggi(path.join(NUM,f)).split('\n')){const a=l.split('\t');if(a.length>4&&a[1])num[a[1]]={v:a[0],k:a[2],n:a[3],f:a[4].replace(/:\d+$/,'').replace(/^content\//,'')}}
// l'etichetta di ogni sezione, dal suo file
const sezioneDi={};for(const k in num)if(num[k].k=='section')sezioneDi[num[k].f]??=k;
// posto di un capitolo in una raccolta da più volumi: 1, 2, 3; 0 se non c'è
const posto=(c,f)=>{const[a,d]=f.split('/');return c.fonti.flatMap(x=>x.capitoli.map(k=>x.da+'/'+k)).indexOf(a+'/'+d.slice(0,2))+1};
const pagDi=(k,f)=>{const c=f.split('/')[1].slice(0,2);return c=='00'?'inizio.html':c=='99'?'fine.html':`cap${k.fonti?String(posto(k,f)).padStart(2,'0'):c}.html`},pag=f=>pagDi(conf,f);
// Una stringa di YAML: tra virgolette doppie le barre rovesciate sono raddoppiate, tra apici lo sono gli apici.
const yaml=s=>/^"/.test(s)?JSON.parse(s.trim()):/^'/.test(s)?s.trim().slice(1,-1).replace(/''/g,"'"):s;
// il dollaro come simbolo dentro una formula diventa un carattere, così non chiude la formula
function file(f){const s=leggi(f).replace(/\\\$/g,"\\unicode{x24}"),m=s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);return{t:yaml(m[1].match(/^title: *(.*)$/m)[1]),l:m[2].split('\n')}}
// in una raccolta: capitoli presenti, ed enunciati riportati nelle pagine iniziali (etichetta -> file)
// "solo" e "senza" nella fonte: le pagine di un capitolo da prendere o da lasciare, per esempio {"06":["05"]}
const tenuta=(x,d,p)=>{const k=d.slice(0,2),c=l=>l.some(y=>p.startsWith(y));return!p||p=='chapter.yaml'||p=='solutions.md'||!(x.solo?.[k]&&!c(x.solo[k]))&&!(x.senza?.[k]&&c(x.senza[k]))};
const contiene=(c,f)=>{const[a,d,p]=f.split('/');return fontiDi(c).some(x=>x.da==a&&x.capitoli.includes(d.slice(0,2))&&tenuta(x,d,p))};
// una pagina riscritta per la raccolta sta in testi/VOLUME-CAPITOLO e vale al posto di quella del volume
const pagina=(D,f)=>{const q=RAC&&path.join(DATI,'testi',`${V}-${path.basename(D).slice(0,2)}`,f);return q&&esiste(q)?q:path.join(D,f)};
const presente=f=>!RAC||contiene(conf,f),RIPRESI={};
const numero=r=>MULTI&&r.n&&presente(r.f)?r.n.replace(/^\d+/,posto(conf,r.f)):r.n;
// « di N1» dopo il nome di ciò che sta in un altro volume
const delVolume=r=>(MULTI?presente(r.f):r.v==V)?'':' di '+r.v,estero=(l,r)=>MULTI?!presente(r.f)&&!RIPRESI[l]:r.v!=V;
if(RAC)for(const f of fs.readdirSync(DATI+'/inizio'))for(const m of leggi(DATI+'/inizio/'+f).matchAll(/^::: \w+ (\w+:[\w-]+)|\{#(eq:[\w-]+)\}/gm))RIPRESI[m[1]||m[2]]=DATI+'/inizio/'+f;
// altre raccolte: i loro enunciati si aprono in un richiamo, e nel sito con il collegamento
const SORELLE=RAC?fs.readdirSync(__dirname).filter(d=>path.join(__dirname,d)!=DATI&&esiste(path.join(__dirname,d,'libro.json'))).map(d=>({v:d,...JSON.parse(leggi(path.join(__dirname,d,'libro.json')))})).filter(fontiDi):[];
const sorella=f=>SORELLE.find(c=>contiene(c,f)&&(!PRONTI||PRONTI.includes(c.v)));
// se un enunciato sta sia nel volume intero sia in una raccolta, si apre il libro dello stesso grado di scuola di questo
function altrove(l){const r=num[l],gradi=PRONTI?JSON.parse(leggi(__dirname+'/sito/volumi.json')).gradi:[],sito=gradi.flatMap(g=>g.volumi),s=sorella(r.f),volS=s&&sito.find(x=>x.v==s.v),grado=v=>v&&gradi.findIndex(g=>g.volumi.includes(v)),
  volI=sito.find(x=>x.v==r.v&&PRONTI.includes(x.v)),qui=grado(sito.find(x=>x.v==LIBRO.split('-')[0])),intero=volS&&volI&&grado(volS)==qui&&grado(volI)!=qui?null:volI,c=intero?{}:s,v=intero||volS;
  return v?`<a class="vai" href="../${v.pagina}/${pagDi(c,r.f)}#${id(l)}">Apri «${v.titolo}»</a>`:`<p>Dal volume ${c?`«${c.titolo}»`:r.v}, Capitolo ${c&&c.fonti?posto(c,r.f):+r.f.split('/')[1].slice(0,2)}.</p>`}
// un blocco ::: con il suo contenuto (i blocchi possono stare uno dentro l'altro)
const APRE=/^::: ?(\w+) ?([\w:-]*)\s*(?:\((.*)\))?\s*(\{.*\})?$/;
function fineBlocco(L,i){let d=1,j=i+1;for(;j<L.length;j++){if(L[j]===':::'){if(!--d)return j}else if(/^::: ?\w/.test(L[j]))d++}throw Error('blocco aperto '+L[i])}
// VOLUMI_PRONTI (facoltativo, per il sito): gli enunciati degli altri volumi, forse ancora in bozza, non si mostrano
const PRONTI=process.env.VOLUMI_PRONTI?.split(' ');
function enunciato(l){const r=num[l],qua=RIPRESI[l]||(MULTI||r.v==V)&&presente(r.f);if(!qua&&!sorella(r.f)&&(PRONTI?!PRONTI.includes(r.v):!MULTI&&r.v==V))return null;const f=RIPRESI[l]||path.join(HB,'i18n/it',r.f);if(!esiste(f))return null;const L=file(f).l;for(let i=0;i<L.length;i++){const o=L[i].match(APRE);if(o&&o[2]==l){return{t:o[3],b:L.slice(i+1,fineBlocco(L,i))}}}return null}
let qui='',usati,cap,FIG,DOPO;
// il numero di una sezione è il suo posto tra quelle tenute, senza buchi
const nsez=f=>{const[v,d,p]=f.split('/');return MULTI&&presente(f)?fs.readdirSync(path.join(HB,'content',v,d)).filter(x=>/^\d\d-.*\.md$/.test(x)&&x<=p&&presente(`${v}/${d}/${x}`)).length:+p.slice(0,2)};
function nomeRef(l){const r=num[l];if(!r)return null;if(r.k=='section'&&/chapter\.yaml$/.test(r.f))return`Capitolo ${MULTI&&presente(r.f)?posto(conf,r.f):+r.f.match(/\/(\d\d)-[^/]*\/chapter/)[1]}`;if(r.k=='section'){const f=path.join(HB,'i18n/it',r.f),m=r.f.match(/\/(\d\d)-[^/]*\/(\d\d)-/);const n=m&&m[1]!='00'&&m[1]!='99'?`${MULTI&&presente(r.f)?posto(conf,r.f):+m[1]}.${nsez(r.f)}`:'';return n?`Sezione ${n}`:`«${esiste(f)?file(f).t:l}»`}if(r.k=='pitfall'||r.k=='check')return`riquadro «${W[r.k]}»`;return`${W[r.k]}${r.n?' '+numero(r):''}`}
function ref(l){const r=num[l],n=nomeRef(l);if(!n)throw Error('rimando '+l);
  if(estero(l,r)){const e=['definition','theorem','proposition','lemma','corollary','example','algorithm'].includes(r.k)&&enunciato(l);if(e){usati.add(l);return`<button type="button" class="rc" data-r="${id(l)}">${n}${delVolume(r)}</button>`}return n+delVolume(r)}
  if(!presente(r.f)&&!RIPRESI[l]){if(r.k=='section'||r.k=='figure'||!enunciato(l))return n;usati.add(l);return`<button type="button" class="rc" data-r="${id(l)}">${n}</button>`}
  if(/chapter\.yaml$/.test(r.f))return`<a href="${pag(r.f)}">${n}</a>`;
  const P=RIPRESI[l]?'inizio.html':pag(r.f);if(P==qui||r.k=='section'||r.k=='figure'||!enunciato(l))return`<a href="${P==qui?'':P}#${id(l)}">${n}${delVolume(r)}</a>`;
  usati.add(l);return`<button type="button" class="rc" data-r="${id(l)}">${n}${delVolume(r)}</button>`}
const bib={};function cita(c){if(!bib[c]){const s=leggi(path.join(HB,'refs',c+'.yaml')),g=k=>{const m=s.match(new RegExp(`^${k}: *(.*)$`,'m'));return m?m[1].replace(/^(["'])(.*)\1$/,'$2').replace(/\\"/g,'"'):''};
    const a=g('authors').replace(/^\[|\]$/g,'').split(/, (?=[^,]+)/).filter(Boolean),co=a.map(x=>x.replace(/["']$/,'').split(' ').pop());
    bib[c]={breve:(co.length>2?co[0]+' e altri':co.join(' e ')||g('publisher'))+' '+g('year'),a,t:g('title'),e:g('journal')||g('publisher'),y:g('year'),u:g('url')}}
  opere.add(c);return bib[c].breve}
let opere;
function spezza(t){
  if(t.length<30)return[t];
  const r=[];let d=0,k=0;
  for(const m of t.matchAll(/\\left(?![a-z])|\\right(?![a-z])|\\[a-zA-Z]+|\\.|[{}]| = /g)){
    if(m[0]=='\\left'||m[0]=='{')d++;else if(m[0]=='\\right'||m[0]=='}')d--;
    else if(m[0]==' = '&&!d&&m.index-k>14&&!aperte(t.slice(0,m.index))){r.push(t.slice(k,m.index));k=m.index+1}}
  r.push(t.slice(k));return r.map((x,i)=>i?'{}'+x:x)}
// Parentesi tonde semplici ancora aperte.
function aperte(t){return t.split('(').length!=t.split(')').length}
// nelle raccolte da più volumi, i capitoli nominati a parole: il numero nuovo se ci sono, altrimenti il volume da cui vengono
let voce='';
function capitoli(s){return!MULTI||!voce?s:s.replace(/(?<![A-Z]\d{1,2}, |@[\w-]+, )\bCapitol([oi]) ((?:da )?\d+(?:(?:, | e | o | a |-)\d+)*)(?![-\d]| di [A-Z]\d)/g,(t,_,n)=>{const f=FONTI.find(x=>x.da.split('-')[0]==voce),q=n.match(/\d+/g).map(x=>x.padStart(2,'0'));
  return f&&q.every(x=>f.capitoli.includes(x))?t.replace(/\d+/g,x=>posto(conf,f.da+'/'+x.padStart(2,'0'))):t+' di '+voce})}
// codice tra uno o più apici inversi: ``` ``Nat.Prime ``` contiene due apici
const CODICE=/(?<!`)(`+)(?!`)(.+?)(?<!`)\1(?!`)/g;
const RIMANDO=/(?<!\p{L})(?:Capitol[oi]|Sezion[ei]|Teorem[ai]|Lemm[ai]|Corollari?o?|Proposizion[ei]|Definizion[ei]|Osservazion[ei]|Esempi?o?|Esercizi?o?|Figur[ae]|Tabell[ae]|Equazion[ei]|Algoritm[oi]) (?:da )?\d+(?:\.\d+)*(?:(?:, | e | o | a |-)(?:da )?\d+(?:\.\d+)*)*/gu;
function inline(s){s=capitoli(s);const m=[],keep=h=>{m.push(h);return`\u0001${m.length-1}\u0002`};
  s=s.replace(/ *\$\$(.+?)\$\$(?: *\{#([\w:-]+)\})? */g,(_,t,e)=>keep(`<div class="dm"${e?` id="${id(e)}"`:''}>${tex(t.trim()+(e&&num[e]&&num[e].n?`\\qquad(${numero(num[e]).replace(".","{.}")})`:''),true)}</div>`)); // formula a sé dentro un elenco
  s=s.replace(/\$([^$]+)\$/g,(_,t)=>spezza(t).map(x=>keep(`<span class="m">${tex(x,false)}</span>`)).join(' '));
  s=s.replace(CODICE,(_,a,t)=>keep(`<code>${esc(t.replace(/^ (.*\S.*) $/,'$1'))}</code>`));
  s=s.replace(/\\([*&_#])/g,(_,c)=>String.fromCharCode(0xe000+c.charCodeAt())); // «debole\*»: il segno com'è, e non un corsivo
  s=s.replace(RIMANDO,x=>x.replace(/\./g,'\u0005')).replace(/\bGo 1\.(?=\d)/g,'Go 1\u0005'); // «Sezioni 4.7 e 10.6» sono numeri d'ordine e Go 1.26 una versione, non decimali
  s=s.replace(/(?<![IVX]\.|[\d.])\d+(?:\.\d+)+/g,n=>/^[1-9]\d{1,2}\.000$|\..*\./.test(n)?n:n.replace('.',',')); // restano 25.000 e 3.040.500, con i punti delle migliaia, e le versioni come 4.36.0
  s=s.replace(/[a-zàù]{26,}/g,p=>p.replace(/(mila|mille|cento)(?=[a-z])/g,'$1\u00ad')); // i numeri scritti in lettere vanno a capo
  s=s.replace(/\u0005/g,'.');
  s=esc(s);
  s=s.replace(/\[(@[\w-]+(?:, [^;\]]+)?(?:; *@[\w-]+(?:, [^;\]]+)?)*)\]/g,(_,c)=>'('+c.split(/; */).map(x=>{const [,k,dove]=x.match(/^@([\w-]+)(.*)$/s);const b=cita(k);return keep(`<a href="#cit-${k}">${esc(b).replace(/'/g,'’')}</a>`)+dove}).join('; ')+')');
  s=s.replace(/@((?:def|thm|prop|cor|lem|ex|fig|exr|chk|pit|eq|sec|rem|alg):[\w-]*\w)/g,(_,l)=>keep(ref(l)));
  // le parole del glossario, [[voce|testo]] o [[voce>|testo]], e quelle dell'indice, [testo]{.idx …}: resta il testo
  s=s.replace(/\[\[([\w-]+)(?:&gt;)?\|([^\]]+)\]\]/g,'$2').replace(/\[((?:[^[\]]|\[[^[\]]*\])+)\]\{\.idx[^}]*\}/g,'$1').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,(_,a,u)=>`${keep(`<a href="${u}">`)}${a}${keep('</a>')}`);
  s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*\s][^*]*)\*/g,'<em>$1</em>').replace(/'/g,'’').replace(/[\ue000-\ue07f]/g,c=>esc(String.fromCharCode(c.charCodeAt()-0xe000)));
  s=s.replace(/((?:[(«]|&quot;)?\u0001\d+\u0002[)\].,;:?»]+|[(«]\u0001\d+\u0002)/g,'<span class="nb">$1</span>');
  return s.replace(/\u0001(\d+)\u0002/g,(_,i)=>m[+i])}
function blocks(L){let h='',i=0;
  while(i<L.length){const l=L[i];
    if(!l.trim()){i++;continue}
    if(l.startsWith(':::')){const o=l.match(APRE);if(!o)throw Error(l);const j=fineBlocco(L,i);h+=box(o[1],o[2],o[3],o[4]||'',L.slice(i+1,j));i=j+1;continue}
    const t=l.match(/^(#+) (.*)/);if(t){const q=t[2].match(/\{#([\w:-]+)\}$/);h+=`<h3${q?` id="${id(q[1])}"`:''}>${inline(t[2].replace(/ \{#.*\}$/,''))}</h3>`;i++;continue}
    if(l.startsWith('$$')){let s=l;while(!/\$\$(?: *\{#([\w:-]+)\})?$/.test(s.slice(2))){s+='\n'+L[++i]}i++;const m=s.match(/^\$\$([\s\S]*)\$\$(?: *\{#([\w:-]+)\})?$/),e=m[2];h+=`<div class="dm"${e?` id="${id(e)}"`:''}>${tex(m[1]+(e&&num[e]&&num[e].n?`\\qquad(${numero(num[e]).replace(".","{.}")})`:''),true)}</div>`;continue}
    // programmi: i commenti tradotti stanno in libro.json, perché il testo tradotto conserva il codice dell'originale
    const re=l.match(/^( *)```/);if(re){const r=[],n=re[1].length;while(L[++i]!=re[1]+'```'){if(i>=L.length)throw Error('codice aperto '+l);r.push(L[i].slice(0,n).trim()?L[i]:L[i].slice(n))}i++;h+=`<pre class="codice"><code>${esc(r.join('\n').replace(/\/\/ (.*)/g,(m,c)=>conf.commenti&&conf.commenti[c]?'// '+conf.commenti[c]:m))}</code></pre>`;continue}
    if(l.startsWith('|')){let r=[];while(i<L.length&&L[i].startsWith('|'))r.push(L[i++]);
      const F=[],q=x=>x.replace(/`[^`]+`|\$[^$]+\$|\[\[[^\]]+\]\]/g,z=>{F.push(z);return`\u0003${F.length-1}\u0004`}).replace(/^\||\|\s*$/g,'').split('|').map(c=>inline(c.trim().replace(/\u0003(\d+)\u0004/g,(_,n)=>F[+n])));
      const T=r.slice(2).map(q),H=q(r[0]);h+=`<div class="scroll"><table><thead><tr>${H.map((c,n)=>`<th${n?'':' class="name"'}>${c}</th>`).join('')}</tr></thead><tbody>${T.map(x=>`<tr>${x.map((c,n)=>n?`<td>${c}</td>`:`<th class="name">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
    const lista=(re,tag)=>{const r=[];while(i<L.length&&(re.test(L[i])||(/^ {2,}\S/.test(L[i])&&r.length))){if(re.test(L[i]))r.push([L[i].replace(re,'')]);else r[r.length-1].push(L[i].trim());i++}return`<${tag}>${r.map(x=>{const k=x.findIndex((y,j)=>j&&/^\d+\. /.test(y)),t=k<0?x:x.slice(0,k);return`<li>${t[0]?inline(t.join(' ')):''}${k<0?'':`<ol>${x.slice(k).map(y=>`<li>${inline(y.replace(/^\d+\. /,''))}</li>`).join('')}</ol>`}</li>`}).join('')}</${tag}>`};
    if(/^\d+\. /.test(l)){const s=+l.match(/^\d+/)[0];h+=lista(/^\d+\. /,'ol').replace('<ol>',s>1?`<ol start="${s}">`:'<ol>');continue}
    if(/^- /.test(l)){h+=lista(/^- /,'ul');continue}
    h+=`<p>${inline(l)}</p>`;i++}
  return h}
let sol={},widgets=[];
const wid=w=>{widgets.push(w);return`<div class="w" id="w-${w}" data-w="${w}"></div>`};
const fogli=new Set();
// riquadro «In Lean»: nome ed enunciato presi da lean/book.json, con il collegamento alla dimostrazione
const LIB={};
function inLean(l){const LEAN=LIB[V]=LIB[V]||JSON.parse(leggi(path.join(HB,'lean/book.json'))).decls.filter(d=>d.volume==V);
  const D=LEAN.filter(d=>d.label==l);if(!D.length){avvisi.add('senza Lean '+l);return''}
  return`<details class="lean"><summary>In Lean</summary>${D.map(d=>`<p><a href="https://github.com/tamnd/math3-lean/blob/main/${d.file}#L${d.lines[0]}"><code>${esc(d.name.split('.').slice(2).join('.'))}</code></a></p><pre>${esc(d.statement)}</pre>`).join('')}</details>`}
function box(k,l,title,attr,body){
  const t=title?` <span class="tt">${inline(title)}</span>`:'',r=num[l]||{};
  if(k=='figure'){const w=l.replace('fig:',''),cp=`<figcaption><b>Figura ${numero(r)}.</b> ${inline(body.join(' '))}</figcaption>`;
    const a=attr.match(/fig=([\w-]+)/)[1],W0=+(attr.match(/width=([\d.]+)/)||[0,.6])[1];let f=`figs/${V}/${a}.it.svg`;if(!esiste(path.join(HB,f)))f=`figs/${V}/${a}.svg`;
    // un'immagine a punti, per esempio una fotografia compressa, è in PNG a 300 punti per pollice
    if(!esiste(path.join(HB,f)))f=`figs/${V}/${a}.png`;if(!FIG.has(w)||conf.stampa)fogli.add(f);
    const F=path.join(HB,f),wp=f.endsWith('.png')?fs.readFileSync(F).readUInt32BE(16)*.24:+leggi(F).match(/width="([\d.]+)pt"/)[1],ay=path.join(HB,`i18n/it/figs/${V}/${a}.yaml`);let alt='';if(esiste(ay)){const m=leggi(ay).match(/^alt:\s+(?:[\w-]+: )?(.*)$/m);if(m)alt=m[1].replace(/^(["'])(.*)\1$/,'$2')}
    const img=`<img src="figs/${path.basename(f)}" width="${Math.round(wp*1.75)}" loading="lazy" alt="${esc(alt||body.join(' ').replace(/\$/g,''))}">`;
    // con "stampa" in libro.json, la figura a riquadri (a), (b) del libro resta sotto quella interattiva, in un richiamo chiuso
    if(FIG.has(w))return`<figure id="${id(l)}">${wid(w)}${cp}${conf.stampa&&/\(a\)/.test(body.join(' '))?`<details class="doc"><summary>La figura del libro, con (a) e (b)</summary><div class="fig">${img}</div></details>`:''}</figure>`;
    return`<figure class="fissa" id="${id(l)}"><div class="fig">${img}</div>${cp}</figure>`}
  if(k=='note'){const m=(attr.match(/for=(\w+)/)||[])[1];return`<details class="doc"><summary>${NOTA[m]||'Nota'}</summary>${blocks(body)}</details>`}
  if(k=='lean')return inLean(l);
  if(k=='proof')return`<div class="proof"><p class="ph">Dimostrazione</p>${blocks(body)}</div>`;
  if(k=='answer'||k=='solution'||k=='hint')return'';
  const s=(sol[l]||[]).map(([kk,b])=>`<details><summary>${W[kk]}</summary>${blocks(b)}</details>`).join('');
  if(k=='exercise'){if(conf.togli?.includes(l)||conf.tieni&&!conf.tieni.includes(l)&&conf.tieni.some(x=>num[x].f==r.f))return'';if(!s)avvisi.add('senza soluzione '+l);const lv=+(attr.match(/level=(\d)/)||[0,1])[1];return`<section class="exr" id="${id(l)}"><h4>Esercizio ${numero(r)} <span class="st" role="img" aria-label="Livello ${lv} su 4">${'★'.repeat(lv)}</span>${t}</h4>${blocks(body)}${s}</section>`}
  if(k=='check')return`<section class="chk" id="${id(l)}"><h4>Verifica se hai capito</h4>${blocks(body)}${s}</section>`;
  const agg=(DOPO[l]||[]).map(w=>`<figure class="agg">${wid(w)}<figcaption>Figura aggiunta all’edizione italiana.</figcaption></figure>`).join('');
  if(k=='pitfall')return`<section class="pit" id="${id(l)}"><h4>Attenzione.${t}</h4>${blocks(body)}</section>`+agg;
  if(!W[k])throw Error(k+' '+l);
  if(k=='algorithm')body=body.map(x=>x.replace(/^(\d+\. )((?:\| )+)/,(_,n,b)=>n+'\u2003'.repeat(b.length/2)));
  return`<section class="st-${k}" id="${id(l)}"><h4>${W[k]} ${r.n?numero(r)+delVolume(r):''}.${t}</h4>${blocks(body)}</section>`+agg}
// ---- pagine ----
// "figure" in libro.json: cartelle di altri volumi di cui si riusano le figure; ciascuna resta in un blocco a sé, così i nomi non si scontrano
const kit=conf.kit?leggi(path.join(COM,conf.kit))+'\n':'',figjs=(conf.figure||[]).map(d=>`{\n${leggi(path.join(__dirname,d,'figure.js'))}}\n`).join('')+(esiste(DATI+'/figure.js')?leggi(DATI+'/figure.js'):'');
FIG=new Set([...figjs.matchAll(/^(?:figura|piano|foglio|geo|dividi|forma|macchina|ragna|molt|graf|largo|doppia|prova|schede|perc|tabella|cento|linea|scala|gett|due|reg|semi|pari|tempo|strati|dadi|pia|cpia|tab2|quad|dis|onda|spazio|proie|lav|bilancia|barre|gioco|scegli|tipa|alberi|dimo|passaggi|fasce|scatole|deriva|conta|domande|ore3|incolonna|strada|correggi|memory|arrotonda|bors|leggi|quiz|regi|ridu|turi|mappa|fila|cay|gri|pri|reticolo|blocchi|catalogo|galois|mondo|insegui|ordine|bipar|dopc|affi|fam4|lyng|radC|camT|coxD|sp3|[IFR])\('([\w-]+)'/gm)].map(m=>m[1]));DOPO=conf.dopo||{};
const vol=conf.titolo||leggi(SRC+'/volume.yaml').match(/^title: *(.*)$/m)[1].replace(/^(["'])(.*)\1$/,'$2');
const capt=(vd,d)=>{const mio=conf.titoli?.[vd.split('-')[0]+'-'+d.slice(0,2)];if(mio)return mio;const m=leggi(path.join(HB,'i18n/it',vd,d,'chapter.yaml')).match(/^title: *(.*)$/m)[1];return yaml(m)};
const dirs=FONTI.flatMap(({da,capitoli},i)=>fs.readdirSync(path.join(HB,'content',da)).filter(d=>/^\d\d-/.test(d)&&(!RAC||d=='00-front'&&!i||capitoli.includes(d.slice(0,2)))).map(d=>[da,d])).filter(([da,d])=>{passa(da);return esiste(cartella(d))&&(/^(00|99)/.test(d)||esiste(path.join(SRC,d,'solutions.md')))});
const titolo=([da,d])=>d.startsWith('00')?'Prima di iniziare':d.startsWith('99')?'Per finire':capt(da,d);
const ncap=([da,d])=>MULTI?posto(conf,da+'/'+d):+d.slice(0,2);
fs.mkdirSync(OUT+'/figs',{recursive:true});
const guscio=(tit,testa,nav,corpo,ric,opz='')=>`<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>${esc(tit)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">${opz}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="stile.css"></head><body>
<svg style="position:absolute;width:0;height:0" aria-hidden="true">${ad.outerHTML(svgOut.fontCache.getCache()).replace(/ data-c="[^"]*"/g,'')}</svg>
<header class="band">${testa}</header>
${nav?`<nav aria-label="Sezioni">${nav}</nav>`:''}
<main>${corpo}</main>
<footer><h2>Fonte e licenza</h2>
<p>Traduzione e adattamento di <a href="https://github.com/tamnd/math3-handbook">Math 3.0</a> di Duc-Tam Nguyen (<a href="https://math3.tamnd.com">math3.tamnd.com</a>). Distribuito, come l’originale, con licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">CC BY-NC-SA 4.0</a>: puoi copiarlo e modificarlo citando l’autore, senza scopo commerciale e con la stessa licenza.</p>
<p>Modifiche rispetto all’originale: il testo è tradotto in italiano con l’aiuto dell’IA, alcune figure sono ridisegnate e rese interattive, altre sono aggiunte, le soluzioni si aprono sotto ogni esercizio, i numeri usano la virgola decimale. L’autore dell’originale non ha partecipato a questa edizione.</p></footer>
<div id="pop" role="dialog" aria-label="Richiamo" hidden><div></div><button type="button">Chiudi</button></div>
${ric}
${widgets.length||ric?`<script src="base.js"></script>${widgets.length?'<script src="figure.js"></script>':''}<script src="richiami.js"></script>`:''}</body></html>`;
const ORD=['index.md','exercises.md','notes.md','summary.md','solutions.md'],stat=[],tuttiW=[];
dirs.forEach((x,n)=>{const[da,d]=x;passa(da);voce=d=='00-front'?'':V;nuovaPagina();usati=new Set();opere=new Set();widgets=[];sol={};qui=pag(VOLDIR+'/'+d);const D=cartella(d);
  const speciale=/^(00|99)/.test(d),ff=fs.readdirSync(D).filter(f=>/\.md$/.test(f)&&(speciale||presente(`${VOLDIR}/${d}/${f}`))),sez=ff.filter(f=>/^\d\d-/.test(f)).sort();
  const sf=speciale?sez.map(f=>path.join(D,f)):[D+'/solutions.md'];
  for(const f of sf){const L=file(f).l;for(let i=0;i<L.length;i++){const o=L[i].match(APRE);if(o&&['answer','solution','hint'].includes(o[1])){const j=fineBlocco(L,i);(sol[o[2]]=sol[o[2]]||[]).push([o[1],L.slice(i+1,j)]);i=j}}}
  let nav='',corpo='';const N=ncap(x),sec=f=>sezioneDi[`${VOLDIR}/${d}/${f}`]||f.replace('.md','');
  const metti=(f,pre)=>{const x=file(pagina(D,f)),b=blocks(x.l);if(!b.trim())return;const i=id(sec(f));nav+=`<a href="#${i}">${inline(x.t)}</a>`;corpo+=`<section class="cap" id="${i}"><h2>${pre?`<span class="n">${pre}</span> `:''}${inline(x.t)}</h2>${b}</section>`};
  if(!speciale)corpo+=`<div class="cap">${blocks(file(pagina(D,'index.md')).l)}</div>`;
  sez.forEach(f=>metti(f,speciale?'':`${N}.${nsez(`${VOLDIR}/${d}/${f}`)}`));if(!speciale)for(const f of['summary.md','exercises.md','notes.md'])if(ff.includes(f))metti(f,'');
  // prima gli enunciati richiamati: anche le loro citazioni vanno tra le opere citate
  let ric='';const fatti=new Set();while([...usati].some(l=>!fatti.has(l)))for(const l of[...usati])if(!fatti.has(l)){fatti.add(l);const e=enunciato(l),r=num[l],prima=voce;voce=r.v;ric+=`<template id="r-${id(l)}"><b>${nomeRef(l)}${delVolume(r)}.</b>${e.t?` <span class="tt">${inline(e.t)}</span>`:''} ${blocks(e.b)}${!MULTI&&r.v!=V?'':!presente(r.f)&&!RIPRESI[l]?altrove(l):`<a class="vai" href="${RIPRESI[l]?'inizio.html':pag(r.f)}#${id(l)}">Vai alla pagina</a>`}</template>`;voce=prima}
  if(opere.size)corpo+=`<section class="cap" id="opere"><h2>Opere citate</h2><ul>${[...opere].sort().map(c=>{const b=bib[c],q=s=>esc(s).replace(/'/g,'’');return`<li id="cit-${c}">${q(b.a.join(', '))}${b.a.length?', ':''}${b.u?`<a href="${esc(b.u)}"><i>${q(b.t)}</i></a>`:`<i>${q(b.t)}</i>`}${b.e?', '+q(b.e):''}${b.y?', '+b.y:''}.</li>`}).join('')}</ul></section>`;
  const P=dirs[n-1],S=dirs[n+1],lk=x=>pag(x.join('/')),nm=x=>/^(00|99)/.test(x[1])?titolo(x):`${ncap(x)}. ${inline(titolo(x))}`;
  corpo+=`<div class="pag">${P?`<a href="${lk(P)}">Indietro: ${nm(P)}</a>`:'<span></span>'}${S?`<a href="${lk(S)}">Avanti: ${nm(S)}</a>`:''}</div>`;
  const t=titolo(x);fs.writeFileSync(path.join(OUT,qui),guscio(`${speciale?'':N+'. '}${t}`,`<p class="libro"><a href="index.html">${esc(vol)}</a>${speciale?"":`, Capitolo ${N}`}</p><h1>${inline(t)}</h1>`,nav,corpo,ric));
  stat.push(`${qui} ${widgets.length} interattive`);tuttiW.push(...widgets)});
nuovaPagina();widgets=[];
fs.writeFileSync(OUT+'/index.html',guscio(vol,`<h1>${inline(vol)}</h1><p class="by">${conf.sottotitolo||''} Edizione italiana interattiva di Math 3.0, ${MULTI?'capitoli scelti dai volumi '+FONTI.map(x=>x.da.split('-')[0]).join(', ').replace(/, ([^,]*)$/,' e $1'):(RAC?'capitoli scelti dal volume ':'volume ')+V}.</p>`,'',`<ol class="indice">${dirs.map(x=>{const s=/^(00|99)/.test(x[1]);return`<li><a href="${pag(x.join('/'))}"><span>${s?'':ncap(x)}</span><div>${inline(titolo(x))}</div></a></li>`}).join('')}</ol>`,'',conf.descrizione?`\n<meta name="claude:search" content="${esc(conf.descrizione)}">`:''));
for(const f of fogli)fs.copyFileSync(path.join(HB,f),path.join(OUT,'figs',path.basename(f)));
for(const f of['stile.css','base.js','richiami.js'])fs.copyFileSync(path.join(COM,f),path.join(OUT,f));fs.writeFileSync(OUT+'/figure.js',kit+figjs);
if(errs.length)throw Error('TeX: '+errs.join(' | '));
console.log(stat.join('\n'));for(const a of avvisi)console.log(a);const mai=[...FIG].filter(w=>!tuttiW.includes(w)&&(!conf.figure||esiste(DATI+'/figure.js')&&leggi(DATI+'/figure.js').includes(`('${w}'`)));if(mai.length)console.log('figure non ancora usate:',mai.join(' '));
