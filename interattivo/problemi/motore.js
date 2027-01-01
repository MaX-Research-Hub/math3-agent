// Motore dei problemi interattivi: legge le formule scritte dallo studente, le corregge e disegna la pagina.
// La prima parte (lettura e correzione) funziona anche in Node: la usano prova.js e il catalogo del sito.
// Le formule dei problemi si scrivono nella stessa lingua dello studente: "x^2-5x+6=0", "(-3±√5)/2".
const MOTORE=(()=>{
// ---- leggere una formula ----
const APICI='⁰¹²³⁴⁵⁶⁷⁸⁹',REL='=<>≤≥≠',FINE={t:'fine'};
const FUN=/^(arcsin|arccos|arctan|sin|sen|cos|tan|tg|log|ln|abs)/i,PEDICI='₀₁₂₃₄₅₆₇₈₉';
const errore=m=>{const e=Error(m);e.lettura=true;return e};
function pezzi(s,grandi){const T=[];let i=0;
  s=s.replace(/radice\s*(quadrata\s*)?(di\s*)?|sqrt|rad/gi,'√').replace(/pi\s*greco|pi/gi,'π').replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/\+\s*[-−]|\+\/-/g,m=>m.includes('/')?'±':m).replace(/[−–—]/g,'-').replace(/[*×∙⋅]/g,'·').replace(/[÷:]/g,'/').replace(/\[/g,'(').replace(/\]/g,')');
  while(i<s.length){const c=s[i];let m;
    if(/\s/.test(c)){i++;continue}
    if(m=/^\d+(?:[.,]\d+)?/.exec(s.slice(i))){T.push({t:'n',s:m[0].replace(',','.')});i+=m[0].length;continue}
    if(m=FUN.exec(s.slice(i))){const n=m[1].toLowerCase(),F={t:'f',n:{sen:'sin',tg:'tan'}[n]||n};i+=n.length;
      // base del logaritmo: log_2(8), log_(1/2)(8), log₂(8), log2(8)
      if(n=='log'&&(m=/^_\s*(\([^()]*\)|\d+(?:[.,]\d+)?|[a-z])/i.exec(s.slice(i))||/^([₀-₉]+)/.exec(s.slice(i))||/^(\d+)(?=\s*\()/.exec(s.slice(i)))){F.b=leggi([...m[1]].map(k=>PEDICI.includes(k)?PEDICI.indexOf(k):k).join(''),grandi);if(F.b.t=='p')F.b=F.b.a;i+=m[0].length}
      T.push(F);continue}
    if(c=='π'||c=='e'||c=='E'&&!grandi){T.push({t:'c',s:c=='π'?c:'e'});i++;continue}
    if('∛∜'.includes(c)){T.push({t:'√',i:c=='∛'?3:4});i++;continue}
    if(c=='°'){T.push({t:c});i++;continue}
    if(c=='_')throw errore('Dopo il segno _ scrivi la base del logaritmo, per esempio log_2(8).');
    if(m=/^[a-zα-γ](?:[₁₂]|['’′]{1,2})?/i.exec(s.slice(i))){T.push({t:'x',s:m[0].length>1||grandi?m[0].replace(/['’]/g,'′'):c.toLowerCase()});i+=m[0].length;continue}
    if(APICI.includes(c)||c=='⁻'){let e='',neg=false;if(c=='⁻'){neg=true;i++}while(i<s.length&&APICI.includes(s[i]))e+=APICI.indexOf(s[i++]);if(!e)throw errore('Manca l’esponente.');T.push({t:'^'},...(neg?[{t:'-'}]:[]),{t:'n',s:e});continue}
    if('+-±·/^√()'.includes(c)||REL.includes(c)){T.push({t:c});i++;continue}
    throw errore(c==','||c=='.'?'C’è una virgola fuori posto.':`Non capisco il segno «${c}».`)}
  return T}
// grandi: distingue le maiuscole (nei testi sì, nelle risposte no: i telefoni le mettono da soli)
function leggi(s,grandi){const T=pezzi(s,grandi);let i=0;const qui=()=>T[i]||FINE,tipo=()=>qui().t;
  if(!T.length)throw errore('Scrivi una risposta.');
  const inizia=t=>t=='n'||t=='x'||t=='c'||t=='f'||t=='√'||t=='(';
  function somma(){let a;const u=tipo();
    if(u=='-'||u=='+'||u=='±'){i++;const b=prodotto();a=u=='-'?{t:'neg',a:b}:u=='±'?{t:'pmu',a:b}:b}else a=prodotto();
    while('+-±'.includes(tipo())){const o=T[i++].t;const s2=tipo();if('+-'.includes(s2)&&s2!='fine'){i++;const b=prodotto();a={t:o=='±'?'pm':o,a,b:{t:'p',a:s2=='-'?{t:'neg',a:b}:b}}}else a={t:o=='±'?'pm':o,a,b:prodotto()}}
    return a}
  function prodotto(){let a=potenza();
    for(;;){const t=tipo();
      if(t=='·'||t=='/'){i++;let b;if(tipo()=='-'){i++;b={t:'neg',a:potenza()};if(t=='·')b={t:'p',a:b}}else b=potenza();a=t=='/'?{t:'/',a,b}:{t:'*',a,b,k:'·'}}
      else if(inizia(t)){if(t=='n'){const p=T[i-1];if(p.t=='x')throw errore(`Hai scritto «${p.s}${qui().s}»: per un esponente usa ^ oppure il tasto x².`);if(p.t=='n')throw errore('Ci sono due numeri vicini senza un segno in mezzo.')}a={t:'*',a,b:potenza(),k:''}}
      else return a}}
  function potenza(){let a=atomo();while(tipo()=='°'){i++;a={t:'deg',a}}if(tipo()!='^')return a;i++;let b;if(tipo()=='-'){i++;b={t:'neg',a:atomo()}}else b=atomo();if(b.t=='p')b=b.a;return{t:'^',a,b}}
  function atomo(){const p=qui();i++;
    if(p.t=='n')return{t:'n',v:+p.s,s:p.s};if(p.t=='x')return{t:'x',n:p.s};if(p.t=='c')return{t:'c',n:p.s};
    // funzione: sin(x), sin 30°, sin^2 x, log_2 8. Senza parentesi l'argomento finisce al primo segno.
    if(p.t=='f'){let e=null,a;if(tipo()=='^'){i++;if(tipo()=='-')throw errore(p.n=='log'||p.n=='ln'?'Metti l’argomento tra parentesi prima dell’esponente.':`Per la funzione inversa scrivi arc${p.n}.`);e=atomo();if(e.t=='p')e=e.a}
      if(tipo()=='fine')throw errore(`Manca l’argomento di ${p.n}.`);if(tipo()=='(')a=atomo();else{if(!inizia(tipo()))throw errore(`Dopo ${p.n} scrivi l’argomento, tra parentesi.`);a=potenza();while(inizia(tipo())&&tipo()!='f'&&tipo()!='(')a={t:'*',a,b:potenza(),k:''}}
      const F={t:'f',n:p.n,a,...(p.b?{b:p.b}:{})};return e?{t:'^',a:F,b:e,k:'f'}:F}
    if(p.t=='√'){const a=atomo();return{t:'r',a:a.t=='p'?a.a:a,...(p.i?{i:p.i}:{})}}
    if(p.t=='('){const a=somma();if(tipo()!=')')throw errore('Manca una parentesi chiusa.');i++;return{t:'p',a}}
    if(p.t=='fine')throw errore('La formula finisce a metà.');
    if(p.t==')')throw errore('C’è una parentesi chiusa di troppo.');
    throw errore(`C’è un «${p.t=='-'?'−':p.t}» fuori posto.`)}
  let a=somma();while(REL.includes(tipo())&&tipo()!='fine'){const op=T[i++].t;a={t:'rel',op,a,b:somma()}}
  if(i<T.length)throw errore(tipo()==')'?'C’è una parentesi chiusa di troppo.':`C’è un «${tipo()}» fuori posto.`);
  return a}
// ---- valore di una formula; sg: segno da dare a ± ----
function val(a,E={},sg=1){const v=b=>val(b,E,sg);switch(a.t){case'n':return a.v;case'x':return a.n in E?E[a.n]:NaN;case'p':return v(a.a);case'neg':return-v(a.a);case'pmu':return sg*v(a.a);
  case'+':return v(a.a)+v(a.b);case'-':return v(a.a)-v(a.b);case'pm':return v(a.a)+sg*v(a.b);case'*':return v(a.a)*v(a.b);case'/':{const d=v(a.b);return d===0?NaN:v(a.a)/d}
  case'^':return Math.pow(v(a.a),v(a.b));case'r':{const x=v(a.a);return a.i==3?Math.cbrt(x):a.i==4?x**.25:Math.sqrt(x)}
  case'c':return a.n=='π'?Math.PI:Math.E;case'deg':return v(a.a)*Math.PI/180;case'f':{const x=v(a.a);if(a.n=='ln'||a.n=='log'){const b=a.b?v(a.b):10;return x>0&&b>0&&b!=1?Math.log(x)/(a.n=='ln'?1:Math.log(b)):NaN}if(a.n=='tan'&&Math.abs(Math.cos(x))<1e-12)return NaN;return Math[a.n.replace('arc','a')](x)}case'rel':return NaN}return NaN}
const figli=a=>[a.a,a.b].filter(b=>b&&typeof b=='object');
const cerca=(a,f)=>f(a)||figli(a).some(b=>cerca(b,f)),lettere=(a,S=new Set())=>{if(a.t=='x')S.add(a.n);figli(a).forEach(b=>lettere(b,S));return S};
const valori=a=>cerca(a,b=>b.t=='pm'||b.t=='pmu')?[val(a,{},1),val(a,{},-1)]:[val(a)];
const vicino=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b));
const num=s=>typeof s=='number'?s:val(leggi(s));
// lo studente ha scritto un decimale arrotondato al posto del valore esatto?
const arrotondato=(a,v,g)=>{let d=0;cerca(a,b=>{if(b.t=='n'&&b.s.includes('.'))d=Math.max(d,b.s.split('.')[1].length)});return d>0&&!vicino(g*1000,Math.round(g*1000))&&Math.abs(v-g)<=1.01*10**-d};
// coefficienti di un polinomio in una lettera, dal grado 0; null se non è un polinomio
function coef(a,l='x'){if(a.t!='x'&&!lettere(a).size){const v=val(a);return Number.isNaN(v)?null:[v]}const c=b=>coef(b,l),mul=(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((x,i)=>q.forEach((y,j)=>r[i+j]+=x*y));return r},som=(p,q,s)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]||0)+s*(q[i]||0));
  let p,q;const due=()=>(p=c(a.a))&&(q=c(a.b));
  switch(a.t){case'n':return[a.v];case'x':return a.n==l?[0,1]:null;case'p':return c(a.a);case'neg':return(p=c(a.a))&&p.map(x=>-x);case'+':return due()&&som(p,q,1);case'-':return due()&&som(p,q,-1);case'*':return due()&&mul(p,q);
    case'/':return due()&&grado(q)==0&&q[0]?p.map(x=>x/q[0]):null;case'^':{if(!due()||grado(q)>0||!Number.isInteger(q[0])||q[0]<0||q[0]>9)return null;let r=[1];for(let i=0;i<q[0];i++)r=mul(r,p);return r}
    case'r':return(p=c(a.a))&&grado(p)==0&&p[0]>=0?[Math.sqrt(p[0])]:null}return null}
const grado=p=>{let i=p.length-1;while(i>0&&Math.abs(p[i])<1e-9)i--;return i};
const stesso=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>vicino(p[i]||0,q[i]||0)).every(Boolean);
const nudo=a=>{while(a.t=='p')a=a.a;return a};
// addendi di una somma, con il segno
function addendi(a,s=1,L=[]){a=a.t=='p'&&'+-'.includes(nudo(a).t)?a:nudo(a);if(a.t=='+'||a.t=='-'){addendi(a.a,s,L);addendi(a.b,a.t=='-'?-s:s,L)}else if(a.t=='neg')addendi(a.a,-s,L);else L.push([s,a]);return L}
const fattori=(a,L=[])=>{a=nudo(a);if(a.t=='*'){fattori(a.a,L);fattori(a.b,L)}else if(a.t=='^'&&nudo(a.b).t=='n'&&nudo(a.b).v>0&&nudo(a.b).v<5&&nudo(a.a).t!='n')for(let i=0;i<nudo(a.b).v;i++)fattori(a.a,L);else if(a.t=='neg'){L.push({t:'n',v:-1,s:'-1'});fattori(a.a,L)}else L.push(a);return L};
// un polinomio è sviluppato e ridotto se è una somma di monomi di gradi diversi
function ridotto(a,l){const g=new Set();for(const[,m]of addendi(a)){if(cerca(m,b=>b.t=='p'&&'+-'.includes(nudo(b).t)))return'sviluppa';let n=0,x=0;const f=b=>{b=nudo(b);if(b.t=='*'){f(b.a);f(b.b)}else if(lettere(b).size)x++;else n++};f(m);if(n>1||x>1)return'riduci';const k=grado(coef(m,l));if(g.has(k))return'riduci';g.add(k)}return''}
const mcd=(a,b)=>b?mcd(b,a%b):Math.abs(a);
// ---- forme richieste: '' se va bene, altrimenti che cosa manca ----
const FORME={
  sviluppata:(a,l)=>({sviluppa:'Il valore è giusto, ma ci sono ancora parentesi da sviluppare.',riduci:'È giusto, ma puoi ancora sommare i termini simili.'})[ridotto(a,l)]||'',
  scomposta(a,l){const F=fattori(a),P=F.map(f=>coef(f,l));if(P.some(p=>!p))return'Scrivi il risultato come prodotto.';const G=P.filter(p=>grado(p)>0);if(G.some(p=>grado(p)>1)||G.length<2)return'Il valore è giusto, ma non è ancora un prodotto di fattori di primo grado.';
    for(const p of G){if(p.some(c=>!Number.isInteger(+c.toFixed(9))))return'È giusto, ma scrivi i fattori con coefficienti interi.';if(mcd(Math.round(p[0]),Math.round(p[1]||0))>1)return`È giusto, ma in un fattore puoi ancora raccogliere ${mcd(Math.round(p[0]),Math.round(p[1]))}.`}return''},
  quadrato(a,l){const L=addendi(a).filter(([,m])=>lettere(m).size),m=L.length==1&&nudo(L[0][1]);return m&&m.t=='^'&&nudo(m.b).v==2&&grado(coef(m.a,l)||[0])==1?'':'Il valore è giusto, ma serve la forma «quadrato più numero»: la $x$ deve comparire una volta sola, dentro la parentesi.'},
  calcolata:a=>cerca(a,b=>b.t=='f')?`Il valore è quello, ma va calcolato: scrivi il risultato senza ${cerca(a,b=>b.t=='f'&&/log|ln/.test(b.n))?'logaritmi':'seno, coseno e tangente'}.`:cerca(a,b=>b.t=='^')?'Il valore è quello, ma va calcolato: scrivi il risultato senza potenze.':'',
  radicale(a){const L=addendi(a);if(L.length>1)return'È giusto, ma puoi ancora sommare i radicali.';let brutto=false,radici=0;cerca(a,b=>{if(b.t=='r'){radici++;const n=nudo(b.a);if(n.t!='n'||!Number.isInteger(n.v))brutto=true;else for(let k=2;k*k<=n.v;k++)if(n.v%(k*k)==0)brutto=true}return false});return brutto||radici>1?'È giusto, ma dalla radice puoi ancora portare fuori un quadrato.':''}};
// ---- correzione: R è la risposta, C il campo; torna {ok, msg} ----
const pulita=s=>String(s??'').trim().replace(/^[a-z][₁₂]?\s*=\s*/i,'');
const senza=(s,u)=>u?s.replace(RegExp('\\s*'+u.replace('²','(?:²|\\^2|2)')+'\\s*$','i'),''):s;
// in un problema in gradi «sin(35)» vuol dire sin(35°)
const inGradi=a=>{if(!a||typeof a!='object')return a;const b={...a,a:inGradi(a.a),b:inGradi(a.b)};if(!b.a)delete b.a;if(!b.b)delete b.b;return b.t=='f'&&/^(sin|cos|tan)$/.test(b.n)&&!cerca(b.a,c=>c.t=='deg'||c.t=='c')?{...b,a:{t:'deg',a:b.a}}:b};
const esatto=g=>`È un valore arrotondato: scrivi quello esatto, ${/log|ln/.test(g)?'con il logaritmo':/π/.test(g)?'con π':'con la frazione o la radice'}.`;
const NO=msg=>({ok:false,msg}),SI={ok:true};
const it=x=>{const r=Math.round(x*1e4)/1e4;return(vicino(r,x)?'':'circa ')+`$${String(r)}$`};
function unNumero(C,s){let a=leggi(senza(pulita(s),C.unita));if(C.gradi)a=inGradi(a);if(lettere(a).size)return NO(C.lettera?'Qui serve un numero, senza lettere.':'Qui serve un numero.');if(cerca(a,b=>b.t=='rel'))return NO('Scrivi solo il risultato.');const V=valori(a);if(V.length>1)return NO('Qui serve un solo valore: togli il ±.');const v=V[0],g=num(C.giusta);
  if(Number.isNaN(v))return NO('Questa espressione non è un numero reale: c’è una divisione per zero o la radice di un numero negativo.');
  // risposta da arrotondare a C.dec decimali
  if(C.dec!==undefined){const u=10**-C.dec,c=(w,k)=>Math.abs(v-w)<=k*u*1.001;if(c(g,.5))return SI;for(const[e,m]of C.errori||[]){const w=num(e);if(!(Math.abs(w-g)<=6*u)&&c(w,.5))return NO(m)}if(c(g,6))return NO('Ci sei quasi: tieni tutte le cifre nei calcoli e arrotonda solo alla fine.');return NO(g&&c(-g,.5)?'Il numero va bene, il segno no.':C.male||'')}
  if(vicino(v,g)){const f=C.forma?FORME[C.forma](a):'';return f?NO(f):SI}
  for(const[e,m]of C.errori||[]){const w=num(e);if(!vicino(w,g)&&vicino(v,w))return NO(m)}
  if(arrotondato(a,v,g))return NO(esatto(C.giusta));
  if(g&&vicino(v,-g))return NO('Il numero va bene, il segno no.');return NO(C.male||'')}
function formula(C,s){const l=C.lettera||'x';let a=leggi(pulita(s).replace(/=\s*0$/,C.zero?'':'$&'));if(cerca(a,b=>b.t=='rel'))return NO(C.zero?'Scrivi solo il primo membro: il secondo è 0.':'Scrivi solo l’espressione, senza l’uguale.');
  const alt=[...lettere(a)].filter(x=>x!=l);if(alt.length)return NO(`Qui l’unica lettera è $${l}$.`);const p=coef(a,l),g=coef(leggi(C.giusta),l);
  const uguali=(p,q)=>{if(!p)return false;if(!C.zero)return stesso(p,q);const n=grado(q);if(grado(p)!=n)return false;const k=p[n]/q[n];return stesso(p,q.map(x=>x*k))};
  if(uguali(p,g)){const f=C.forma?FORME[C.forma](a,l):'';return f?NO(f):SI}
  for(const[e,m]of C.errori||[]){const w=coef(leggi(e),l);if(!uguali(w,g)&&uguali(p,w))return NO(m)}
  if(C.male)return NO(C.male);if(C.zero||!p)return NO('');
  const e=k=>p.reduce((t,c,i)=>t+c*k**i,0),h=k=>g.reduce((t,c,i)=>t+c*k**i,0),k=[1,2,-1,3,0].find(k=>!vicino(e(k),h(k)));
  return NO(`Controlla con un numero: per $${l}=${k}$ la tua espressione vale ${it(e(k))}, quella giusta ${it(h(k))}.`)}
// espressione qualsiasi in una o più lettere: si confrontano i valori in alcuni punti. C.max: quante funzioni può contenere
const PUNTI=[.37,.81,1.13,2.03,2.71,4.4];
function espressione(C,s){const L=C.lettere||['x'],a=leggi(pulita(s)),V=a=>PUNTI.map((_,i)=>val(a,Object.fromEntries(L.map((l,j)=>[l,PUNTI[(i+2*j)%6]+j*.1+(C.da||0)]))));if(cerca(a,b=>b.t=='rel'))return NO('Scrivi solo l’espressione, senza l’uguale.');
  const alt=[...lettere(a)].filter(x=>!L.includes(x));if(alt.length)return NO(L.length>1?`Qui le lettere sono solo ${L.map(l=>`$${l}$`).join(' e ')}.`:`Qui l’unica lettera è $${L[0]}$.`);const p=V(a),g=V(leggi(C.giusta)),ug=(p,q)=>p.some((x,i)=>!Number.isNaN(x)&&!Number.isNaN(q[i]))&&p.every((x,i)=>Number.isNaN(x)||Number.isNaN(q[i])||vicino(x,q[i]));
  if(ug(p,g)){let n=0;cerca(a,b=>{if(b.t=='f')n++;return false});return C.max!==undefined&&n>C.max?NO('È giusto, ma si può scrivere in modo più semplice.'):SI}
  for(const[e,m]of C.errori||[]){const w=V(leggi(e));if(!ug(w,g)&&ug(p,w))return NO(m)}return NO(C.male||'')}
// equazione di una retta o di una circonferenza, in x e y, scritta in qualunque forma. C.punti: [x,y,nome] da cui deve passare
const QUI=[[.3,1.7],[2.1,-.9],[-1.3,.6],[3.7,2.9],[-2.2,-3.1],[.8,-4.3],[5.1,.4],[-.7,2.3]];
function equazione(C,s){if(!String(s??'').trim())return NO('Scrivi una risposta.');const cosa=C.cosa||'retta',R=s=>{const a=leggi(s);return a.t=='rel'&&a.op=='='&&a.a.t!='rel'?a:null},a=R(s);if(!a)return NO('Scrivi un’equazione, con un solo segno di uguale.');
  const alt=[...lettere(a)].filter(l=>l!='x'&&l!='y');if(alt.length)return NO('Le lettere dell’equazione sono solo $x$ e $y$.');if(!lettere(a).size)return NO('Nell’equazione servono $x$ e $y$.');
  if(cerca(a,b=>b.t=='/'&&lettere(b.b).size))return NO('Scrivi l’equazione senza lettere al denominatore.');
  const F=a=>(x,y)=>val(a.a,{x,y})-val(a.b,{x,y}),V=f=>QUI.map(p=>f(...p)),f=F(a),p=V(f),ug=(p,q)=>{const i=q.findIndex(t=>Math.abs(t)>.05),k=p[i]/q[i];return Math.abs(k)>1e-9&&p.every((t,j)=>Math.abs(t-k*q[j])<=1e-8*Math.max(1,Math.abs(t),Math.abs(k*q[j])))},g=V(F(R(C.giusta)));
  if(p.some(Number.isNaN))return NO('Questa equazione non ha senso per tutti i punti.');
  if(ug(p,g)){if(C.forma=='intera'){if(cerca(a,b=>b.t=='/'||b.t=='n'&&b.s.includes('.')))return NO('L’equazione è giusta, ma i coefficienti devono essere interi: moltiplica tutto per il denominatore.');if(!(nudo(a.b).t=='n'&&nudo(a.b).v===0))return NO('L’equazione è giusta, ma a destra dell’uguale deve restare 0.')}return SI}
  for(const[e,m]of C.errori||[]){const w=V(F(R(e)));if(!ug(w,g)&&ug(p,w))return NO(m)}
  const fuori=(C.punti||[]).find(([x,y])=>!vicino(f(num(x),num(y)),0));if(fuori)return NO(`Controlla sostituendo: la tua ${cosa} non passa per ${fuori[2]?`$${fuori[2]}$ `:''}($${fuori[0]}$; $${fuori[1]}$).`);return NO(C.male||'')}
// C.liberi: gli estremi si possono comprendere o no (dove una funzione cresce)
// insieme di numeri scritto con disuguaglianze: «x<-2 o 1<=x<3». Si confrontano gli estremi e un punto in ogni intervallo
const pezziIns=s=>String(s).replace(/∞/g,'').split(/\s*(?:\boppure\b|∨|∪|;|(?<![a-z])o(?![a-z]))\s*/i);
function insiemi(s,l='x'){return pezziIns(s).map(t=>t.split(/\s+e\s+|∧/i).map(u=>{let a=leggi(u);const T=[],O=[];while(a.t=='rel'){T.unshift(a.b);O.unshift(a.op);a=a.a}T.unshift(a);if(!O.length)throw errore(`Scrivi la risposta con i segni di disuguaglianza, per esempio $${l}>3$.`);
    const k=T.findIndex(t=>nudo(t).t=='x'&&nudo(t).n==l);if(k<0||T.some((t,i)=>i!=k&&lettere(t).size))throw errore(`Scrivi ogni pezzo con $${l}$ da sola, per esempio $${l}>3$ oppure $1<${l}<4$.`);if(O.length>2||O.length==2&&(k!=1||O.some(o=>'=≠'.includes(o))||'<≤'.includes(O[0])!='<≤'.includes(O[1])))throw errore(`Due disuguaglianze insieme si scrivono così: $1<${l}<4$.`);
    return O.map((o,i)=>{const d=k==i,v=val(T[d?i+1:i]);if(Number.isNaN(v))throw errore('C’è un numero che non esiste: controlla radici e divisioni.');const op=d?o:{'<':'>','≤':'≥','>':'<','≥':'≤'}[o]||o;return[op,v]})}).flat())}
const dentro=(I,x)=>I.some(L=>L.every(([o,v])=>{const q=vicino(x,v);return o=='='?q:o=='≠'?!q:o=='≤'?q||x<v:o=='≥'?q||x>v:!q&&(o=='<'?x<v:x>v)}));
function diversi(A,B){const E=[];for(const[,v]of[...A,...B].flat())if(!E.some(w=>vicino(v,w)))E.push(v);E.sort((a,b)=>a-b);const bello=(a,b)=>{for(const d of[1,2,10,100]){const k=Math.floor(a*d)+1;if(k/d<b&&!vicino(k/d,b))return k/d}return(a+b)/2},M=[E[0]-1,...E.slice(1).map((b,i)=>bello(E[i],b)),E[E.length-1]+1].map(x=>vicino(x,Math.round(x*100)/100)?x:Math.abs(x)>2?Math.round(x):x);
  return{dentro:M.find(x=>dentro(A,x)!=dentro(B,x)),estremo:E.find(x=>dentro(A,x)!=dentro(B,x))}}
function intervalli(C,s){if(!String(s??'').trim())return NO('Scrivi una risposta.');const l=C.lettera||'x',A=insiemi(s,l),B=insiemi(C.giusta,l),d=diversi(A,B);if(d.dentro===undefined&&(C.liberi||d.estremo===undefined))return SI;
  for(const[e,m]of C.errori||[]){const W=insiemi(e,l),u=diversi(W,B),w=diversi(A,W);if((u.dentro!==undefined||u.estremo!==undefined)&&w.dentro===undefined&&(C.liberi||w.estremo===undefined))return NO(m)}
  if(d.dentro===undefined)return NO(`Gli intervalli sono giusti, ma controlla gli estremi: ${it(d.estremo)} ${dentro(B,d.estremo)?'va compreso':'va escluso'}.`);
  return NO(`Prova con $${l}$ uguale a ${it(d.dentro)}: ${dentro(B,d.dentro)?'va bene, ma nella tua risposta manca':'è nella tua risposta, ma non va bene'}.`)}
// insieme di soluzioni. R={n: quante, v: [testi]}; C.eq: coefficienti dal grado 2 al grado 0, per la verifica
const insieme=(A,B)=>A.length==B.length&&A.every(a=>B.some(b=>vicino(a,b)))&&B.every(b=>A.some(a=>vicino(a,b)));
function soluzioni(C,R){const G=C.giuste.map(num),l=C.lettera||'x';if(R.n===null||R.n===undefined)return NO('Scegli prima quante sono le soluzioni.');
  if(R.n===0)return G.length?NO(C.nessuna||'Qualche soluzione c’è. Calcola il discriminante e guardane il segno.'):SI;
  let V=[],A=[];for(const s of R.v)for(const q of String(s??'').split(';')){if(!q.trim())continue;const a=leggi(senza(pulita(q),C.unita));if(lettere(a).size||cerca(a,b=>b.t=='rel'))return NO('Nelle caselle scrivi solo numeri.');for(const v of valori(a)){if(Number.isNaN(v))return NO('Hai scritto la radice di un numero negativo, o una divisione per zero: non è un numero reale.');if(!V.some(w=>vicino(w,v))){V.push(v);A.push(a)}}}
  if(!V.length)return NO('Scrivi le soluzioni nelle caselle.');
  if(insieme(V,G))return SI;
  for(const[E,m]of C.errori||[]){const W=E.map(num);if(W.every(w=>!Number.isNaN(w))&&!insieme(W,G)&&insieme(V,W))return NO(m)}
  if(!G.length&&C.verifica)return NO(C.vuote||C.verifica(V[0]));
  if(!G.length)return NO(C.vuote||'Attenzione: il discriminante è negativo. Quante soluzioni reali ci sono?');
  const falsa=V.findIndex(v=>!G.some(g=>vicino(g,v)));
  if(falsa<0)return NO(C.manca||G.length-V.length>1?`Quello che hai scritto è giusto, ma mancano altre soluzioni.`:'Quello che hai scritto è giusto, ma manca una soluzione.');
  const vg=C.giuste.find(g=>arrotondato(A[falsa],V[falsa],num(g)));if(vg)return NO(esatto(vg));
  const buona=V.length>1&&V.some(v=>G.some(g=>vicino(g,v)));let m=buona?V.length>2||G.length>2?'Non tutte sono giuste. ':'Una soluzione è giusta, l’altra no. ':'';if(C.verifica)return NO(m+C.verifica(V[falsa]));
  if(C.eq){const[a,b,c]=C.eq.map(num),x=V[falsa],r=x*(a*x+b)+c;m+=`Prova a sostituire: per $${l}$ uguale a ${it(x)} il trinomio $${C.testoEq||pol(C.eq,l)}$ vale ${it(r)}, non 0.`}
  return NO(m)}
function punti(C,R){const G=C.giusti.map(p=>p.map(num));if(R.n===null||R.n===undefined)return NO('Scegli prima quanti sono i punti.');if(R.n===0)return G.length?NO('Qualche punto in comune c’è: guarda il segno del discriminante.'):SI;
  const P=[];for(const[x,y]of R.v){if(!String(x??'').trim()&&!String(y??'').trim())continue;if(!String(x??'').trim()||!String(y??'').trim())return NO('Ogni punto ha due coordinate: riempi tutte le caselle.');const q=[x,y].map(s=>num(pulita(s)));if(q.some(Number.isNaN))return NO('Nelle caselle scrivi solo numeri.');if(!P.some(p=>vicino(p[0],q[0])&&vicino(p[1],q[1])))P.push(q)}
  if(!P.length)return NO('Scrivi le coordinate.');if(!G.length)return NO('Attenzione: il discriminante è negativo. Quanti punti in comune ci sono?');
  const e=(p,g)=>vicino(p[0],g[0])&&vicino(p[1],g[1]);if(P.length==G.length&&P.every(p=>G.some(g=>e(p,g))))return SI;
  if(P.every(p=>G.some(g=>e(p,g))))return NO('Quello che hai scritto è giusto, ma manca un punto.');
  if(P.every(p=>G.some(g=>vicino(p[0],g[0]))))return NO('Le ascisse vanno bene. Ricalcola le ordinate: sostituisci ogni $x$ nell’equazione della retta.');
  if(P.every(p=>G.some(g=>vicino(p[1],g[0])&&vicino(p[0],g[1]))))return NO('Hai scambiato $x$ e $y$: la prima coordinata è la $x$.');
  const p=P.find(p=>!G.some(g=>e(p,g)));return NO(C.verifica?C.verifica(p):'')}
// curva disegnata con due punti: V rosso, P blu. Nell'onda 1 quadretto = 45°, V sta sulla linea media e P sulla cresta
const CURVE={retta:([a,b],[c,d])=>x=>b+(d-b)*(x-a)/(c-a),onda:([a,b],[c,d])=>x=>b+(d-b)*Math.sin(Math.PI/2*(x-a)/(c-a))};
const bersaglio=C=>C.curva=='retta'?x=>C.m*x+C.b:x=>C.D+C.A*Math.sin(C.B*(x-C.h)*Math.PI/4);
const DISEGNI={retta(C,V,P){const g=bersaglio(C),m=(P[1]-V[1])/(P[0]-V[0]),q=V[1]-m*V[0],fuori=[['rosso',V],['blu',P]].filter(([,p])=>!vicino(g(p[0]),p[1]));if(vicino(q,C.b)&&vicino(m,-C.m))return NO('Il punto sull’asse $y$ è giusto, ma la pendenza ha il segno opposto.');if(C.m&&vicino(q,C.b)&&vicino(m,1/C.m))return NO('Hai scambiato i due spostamenti: la pendenza è variazione verticale fratto variazione orizzontale.');
    if(vicino(m,C.m))return NO('La pendenza è giusta, ma la retta va spostata: guarda dove taglia l’asse $y$.');const[n,p]=fuori[0];return NO(`Il punto ${n} non sta sulla retta: per $x=${p[0]}$ l’equazione dà $y=${+g(p[0]).toFixed(2)}$.`)},
  onda(C,V,P){const q=2/C.B;if(V[1]!=C.D&&P[1]!=C.D+C.A)return NO(`Comincia dal punto rosso: la linea media è $y=${C.D}$.`);if(V[1]!=C.D)return NO(`La linea media è $y=${C.D}$: il punto rosso deve stare a quell’altezza.`);if(Math.abs(P[1]-V[1])!=C.A)return NO(`L’ampiezza è $${C.A}$: la cresta sta $${C.A}$ sopra la linea media.`);
    if(Math.abs(P[0]-V[0])!=q)return NO(`Il periodo è $360°/${C.B==.5?'(1/2)':C.B}=${360/C.B}°$. Dal punto sulla linea media alla cresta c’è un quarto di periodo: $${90/C.B}°$.`);return NO(C.h?`La forma è giusta, la posizione no: l’onda comincia a salire per $x=${C.h*45}°$.`:'La forma è giusta, la posizione no: per $x=0$ l’onda è sulla linea media e sta salendo.')}};
const CORRETTORI={num:unNumero,fun:espressione,esp:formula,eqz:equazione,ins:intervalli,sol:soluzioni,punti,
  scelta:(C,i)=>i===null||i===undefined?NO('Scegli una risposta.'):C.opzioni[i][1]===true?SI:NO(C.opzioni[i][1]||''),
  dis(C,R){if(!R.op)return NO('Scegli il segno.');const r=unNumero({giusta:C.giusta,errori:C.errori},R.v);if(!r.ok)return r.msg?r:NO(C.numero||'Il numero non è giusto. Trova prima il valore che annulla il discriminante.');if(R.op==C.op)return SI;
    const verso=o=>'<≤'.includes(o);return NO(verso(R.op)!=verso(C.op)?C.verso||'Il numero è giusto, il verso no: prova con un valore di $k$ e guarda se funziona.':C.uguale||'')},
  multi(C,R){for(const s of R)if(!String(s??'').trim())return NO('Riempi tutte le caselle.');if(C.scambio){const V=R.map(s=>num(senza(pulita(s),C.unita))),G=C.campi.map(c=>num(c.giusta));if(insieme(V,G)&&vicino(V[0]+V[1],G[0]+G[1]))return SI;return NO(C.dice?C.dice(V):'')}
    const X=C.campi.map((c,i)=>[c,CORRETTORI[c.tipo||'num'](c,R[i])]),k=X.filter(([,r])=>!r.ok);if(!k.length)return SI;return NO(k.map(([c,r])=>`${c.nome}: ${r.msg||'non è giusto.'}`).join(' '))},
  griglia(C,R){const k=[];C.celle.forEach((g,i)=>{if(!String(R[i]??'').trim())k.push([i,'vuota']);else{const r=formula({giusta:g,male:'no'},R[i]);if(!r.ok)k.push([i,r.msg=='no'?'':r.msg])}});if(!k.length)return SI;if(k.some(x=>x[1]=='vuota'))return{...NO('Riempi tutte le caselle.'),celle:[]};
    const[i]=k[0],g=coef(leggi(C.celle[i])),p=coef(leggi(R[i]));return{...NO(`${k.length==1?'Una casella non è giusta':k.length+' caselle non sono giuste'}. ${p&&stesso(p,g.map(x=>-x))?'Guarda il segno: ':'Rivedi '}$${C.righe[i/C.colonne.length|0]}$ per $${C.colonne[i%C.colonne.length]}$.`),celle:k.map(x=>x[0])}},
  grafico(C,R){const{a,h,k}=C,[u,v]=R.V,[x,y]=R.P;if(C.curva){if(u==x)return NO('I due punti devono avere ascisse diverse.');const f=CURVE[C.curva](R.V,R.P),g=bersaglio(C);return PUNTI.every(x=>vicino(f(x),g(x))&&vicino(f(-x),g(-x)))?SI:DISEGNI[C.curva](C,R.V,R.P)}if(u==x)return NO('Il punto blu deve avere un’ascissa diversa da quella del vertice.');if(u==h&&v==k){const g=a*(x-h)**2+k;return y==g?SI:NO(`Il vertice è giusto. Il punto blu no: per $x=${x}$ l’equazione dà $y=${g}$.`)}
    if(u==-h&&v==k)return NO('L’ascissa del vertice ha il segno sbagliato: è $-b/(2a)$, con il meno davanti.');if(u==h)return NO(`L’ascissa del vertice è giusta. Per l’ordinata sostituisci $x=${h}$ nell’equazione.`);if(u==2*h)return NO('L’ascissa del vertice è $-b/(2a)$: hai dimenticato il 2 al denominatore.');
    if(u==0&&v==a*h*h+k)return NO('Quello è il punto in cui la parabola taglia l’asse $y$, non il vertice.');return NO('Il vertice, il punto rosso, non è al posto giusto. La sua ascissa è $-b/(2a)$.')}};
function correggi(C,R){try{const r=CORRETTORI[C.tipo](C,R);return r.ok?r:{...r,msg:r.msg||'Non è giusto. Rileggi i passaggi o apri un aiuto.'}}catch(e){if(e.lettura)return NO(e.message);throw e}}
// ---- scrivere formule: pol([1,-5,6]) → "x^2-5x+6"; fr(6,4) → "3/2"; rad(72) → [6,2] ----
const segno=(n,primo)=>n<0?'-':primo?'':'+';
function pol(c,l='x'){let s='';c.forEach((k,i)=>{const g=c.length-1-i;if(!k)return;const m=Math.abs(k);s+=segno(k,!s)+(m==1&&g?'':m)+(g?l+(g>1?'^'+g:''):'')});return s||'0'}
const fr=(p,q=1)=>{const d=mcd(p,q)*(q<0?-1:1);p/=d;q/=d;return q==1?''+p:`${p<0?'-':''}${Math.abs(p)}/${q}`};
const rad=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)==0){n/=i*i;k*=i}return[k,n]};
const conPar=n=>/^-|\//.test(n)?`(${n})`:''+n;
// soluzioni esatte di ax²+bx+c=0 e la scrittura con ±
function radici(a,b,c){const D=b*b-4*a*c;if(D<0)return{D,x:[],pm:''};if(!D)return{D,x:[fr(-b,2*a)],pm:fr(-b,2*a)};const[k,m]=rad(D);if(m==1)return{D,x:[fr(-b-k,2*a),fr(-b+k,2*a)].sort((p,q)=>num(p)-num(q)),pm:`(${-b}±${k})/${conPar(2*a)}`};
  const s=a<0?-1:1,g=mcd(mcd(b,k),2*a),p=-b*s/g,q=k/g,d=2*a*s/g,r=(q==1?'':q)+'√'+m,f=o=>{const n=(p?p:'')+(o=='+'&&!p?'':o)+r;return d==1?n:`(${n})/${d}`};return{D,x:[f('-'),f('+')],pm:f('±')}}
// ---- formula → HTML e → parole per chi ascolta ----
const cifre=s=>{const[a,b]=s.split('.');return(a.length>4?a.replace(/\B(?=(\d{3})+$)/g,'\u202f'):a)+(b?','+b:'')};
const OP={'+':'+','-':'−',pm:'±','·':'·'};
function html(a){const h=html,op=(x,o)=>`${h(a.a)} <span class="op">${o}</span>\u00a0${h(a.b)}`;switch(a.t){case'n':return cifre(a.s);case'c':return a.n=='e'?'<i>e</i>':'π';case'deg':return h(a.a)+'°';case'f':if(a.n=='abs')return`<span class="nb">|${h(nudo(a.a))}|</span>`;return`<span class="nb">${a.n}${a.b?`<sub>${a.b.t=='/'?h(a.b.a)+'/'+h(a.b.b):h(a.b)}</sub>`:''}${a.a.t=='p'?'':'\u2009'}${h(a.a)}</span>`;
  case'x':return a.n.length>1?`<i>${a.n[0]}</i>${a.n[1]}`:`<i>${a.n}</i>`;case'neg':case'pmu':{const m=a.t=='neg'?'−':'±';return cerca(a.a,b=>'+-'.includes(b.t))?m+h(a.a):`<span class="nb">${m}${h(a.a)}</span>`}
  case'+':case'-':case'pm':return op(a,OP[a.t]);case'rel':return op(a,a.op.replace('<','&lt;').replace('>','&gt;'));case'*':{let b=a.b;while(b.t=='*'||b.t=='^')b=b.a;return a.k?`${h(a.a)}\u2009·\u2009${h(a.b)}`:h(a.a)+(b.t=='f'?'\u2009':a.a.t=='/'?'\u200a':'')+h(a.b)}
  case'/':return`<span class="fz"><span>${h(nudo(a.a))}</span><span>${h(nudo(a.b))}</span></span>`;case'^':if(a.k)return h({...a.a,a:{t:'n',s:'0'}}).replace(/(<sub>.*<\/sub>)?\u20090<\/span>$/,(_,b='')=>`<sup>${h(a.b)}</sup>${b}${a.a.a.t=='p'?'':'\u2009'}${h(a.a.a)}</span>`);return`<span class="nb">${h(a.a)}<sup>${h(a.b)}</sup></span>`;case'r':return`<span class="rd">${a.i?`<sup class="ind">${a.i}</sup>`:''}<span>√</span><span>${h(a.a)}</span></span>`;
  case'p':{const g=cerca(a,b=>b.t=='/')?' class="pg"':'';return`<span class="nb"><span${g}>(</span>${h(a.a)}<span${g}>)</span></span>`}}}
const voce=a=>{const v=voce;switch(a.t){case'n':return a.s.replace('.',',');case'c':return a.n=='e'?'e':'pi greco';case'deg':return v(a.a)+' gradi';case'f':return`${{sin:'seno',cos:'coseno',tan:'tangente',arcsin:'arcoseno',arccos:'arcocoseno',arctan:'arcotangente',ln:'logaritmo naturale',log:'logaritmo',abs:'valore assoluto'}[a.n]}${a.b?' in base '+v(a.b):''} di ${v(a.a)}`;case'x':return a.n.replace('₁',' uno').replace('₂',' due').replace('′′',' secondo').replace('′',' primo');case'neg':return'meno '+v(a.a);case'pmu':return'più o meno '+v(a.a);case'+':return`${v(a.a)} più ${v(a.b)}`;case'-':return`${v(a.a)} meno ${v(a.b)}`;case'pm':return`${v(a.a)} più o meno ${v(a.b)}`;
  case'rel':return`${v(a.a)} ${{'=':'uguale a','<':'minore di','>':'maggiore di','≤':'minore o uguale a','≥':'maggiore o uguale a','≠':'diverso da'}[a.op]} ${v(a.b)}`;case'*':return a.k?`${v(a.a)} per ${v(a.b)}`:`${v(a.a)} ${v(a.b)}`;case'/':return`${v(a.a)} fratto ${v(a.b)}`;case'^':return`${v(a.a)} alla ${v(a.b)}`;case'r':return`radice ${{3:'cubica ',4:'quarta '}[a.i]||''}di ${v(a.a)}`;case'p':return`aperta parentesi ${v(a.a)} chiusa parentesi`}};
const mf=s=>{const a=leggi(s,true);return`<span class="mf${s.length<=20&&!/=.*=/.test(s)?' nb':''}" role="math" aria-label="${voce(a)}">${html(a)}</span>`};
// anteprima di quello che scrive lo studente: anche più pezzi uniti da «o»
const anteprima=s=>/[<>≤≥≠]/.test(s)?pezziIns(s).filter(t=>t.trim()).map(mf).join(' oppure '):mf(s);
const testo=s=>String(s).replace(/\$([^$]+)\$([,.;:?!)»]*)/g,(_,f,p)=>p?`<span class="nb2">${mf(f)}${p}</span>`:mf(f));
// ---- varianti: un ordine fisso, uguale per tutti, così «dati n. 7» è lo stesso su ogni telefono ----
function mescola(L,max,seme=7){L=[...L];let s=seme;const r=()=>(s=(s*48271)%2147483647)/2147483647;for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L.slice(0,max)}
const da=(a,b,p=1)=>{const L=[];for(let i=a;i<=b;i+=p)L.push(i);return L};
return{leggi,val,num,coef,correggi,pol,fr,rad,radici,mcd,conPar,mf,testo,mescola,da,vicino,html,CURVE,bersaglio,anteprima,insiemi,dentro}})();
if(typeof module!='undefined')module.exports=MOTORE;
