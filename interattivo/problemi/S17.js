// Problemi interattivi di S17, «Funzioni e grafici». La forma dei problemi è spiegata in S15.js.
(function(M){
const {pol,fr,conPar:p,mescola,da,mcd,num}=M;
const seg=s=>(''+s).startsWith('-')?''+s:'+'+s,opp=s=>s=='0'?s:s.startsWith('-')?s.slice(1):'-'+s,ab=Math.abs;
const mono=(k,l,primo)=>k?(k<0?'-':primo?'':'+')+(ab(k)==1?'':ab(k))+l:'';
const bi=(r,l='x')=>r?`(${l}${seg(''+-r)})`:l,nu=(r,l='x')=>r?`${l}${seg(''+-r)}`:l; // x-r con e senza parentesi
const mul=(P,Q)=>{const R=Array(P.length+Q.length-1).fill(0);P.forEach((a,i)=>Q.forEach((b,j)=>R[i+j]+=a*b));return R},som=(P,Q)=>{const n=Math.max(P.length,Q.length),z=A=>[...Array(n-A.length).fill(0),...A];const a=z(P),b=z(Q);return a.map((x,i)=>x+b[i])};
const comp=(P,Q)=>P.reduce((R,c)=>som(mul(R,Q),[c]),[0]),ev=(P,x)=>P.reduce((s,c)=>s*x+c,0),meno=P=>P.map(c=>-c||0);
const pt=(x,y,n='')=>`${n?`$${n}$ `:''}($${x}$; $${y}$)`,pq=P=>{const s=pol(P);return/^-|[+-]/.test(s)?`(${s})`:s};
// somma di un numero davanti a un'espressione tra parentesi
const volte=(k,s)=>k==1?s:k==-1?'-'+s:k+s;
function fin(X,V,k=1.5){const a=Math.min(...X),b=Math.max(...X),c=Math.min(...V),d=Math.max(...V);return[a-k,b+k,c-k,d+k]}
const P=[];

P.push({id:'sostituire',cap:1,livello:1,nome:'Un’espressione nella macchina',che:'Mettere x + 2 al posto di x',mini:'f(x+2)',
 varianti(){const L=[];for(const a of[1,-1,2,-2,3])for(const b of da(-5,5))for(const c of da(-6,6))for(const h of da(-4,4))if(b&&c&&h&&(a*3+b*5+c+h*7)%3==0)L.push({a,b,c,h});return mescola(L,200)},
 crea({a,b,c,h}){const F=[a,b,c],A=[1,h],R=comp(F,A),x2=h*h;
  return{testo:`Se $f(x)=${pol(F)}$, quanto fa $f(${pol(A)})$? Sviluppa e riduci.`,
   finale:{tipo:'esp',prima:`$f(${pol(A)})$ =`,giusta:pol(R),forma:'sviluppata',errori:[[pol([a,b,c+h]),`Questa è $f(x)${seg(h)}$: il numero va messo dentro, al posto della $x$.`],[pol([a,b,a*x2+b*h+c]),`Nel quadrato $(${pol(A)})^2$ manca il doppio prodotto.`],[pol([a,2*a*h+b,a*x2+c]),`Anche la seconda $x$ diventa $${pol(A)}$: il coefficiente $${b}$ moltiplica tutta la parentesi.`],[pol(som(F,[a*x2+b*h+c])),`In generale $f(a+b)$ non è $f(a)+f(b)$.`],[pol(comp(F,[1,-h])),`Hai messo $${pol([1,-h])}$ al posto di $${pol(A)}$.`]]},
   passi:[{domanda:`Quanto fa $(${pol(A)})^2$?`,campo:{tipo:'esp',giusta:pol(mul(A,A)),forma:'sviluppata',errori:[[pol([1,0,x2]),'Manca il doppio prodotto.'],[pol([1,h,x2]),'Il prodotto va preso due volte.']]},aiuto:`Il doppio prodotto è $2·x·${p(h)}$.`,fatto:`$(${pol(A)})^2=${pol(mul(A,A))}$`},
    {domanda:`E quanto fa $${b==1?'':b==-1?'-':b}(${pol(A)})$?`,campo:{tipo:'esp',giusta:pol([b,b*h]),forma:'sviluppata',errori:[[pol([b,h]),`$${b}$ moltiplica anche $${h}$.`]]},aiuto:`Moltiplica tutti e due i termini per $${b}$.`,fatto:`$${b==1?'':b==-1?'-':b}(${pol(A)})=${pol([b,b*h])}$`}],
   aiuti:[`Scrivi $f$ con una parentesi vuota al posto di ogni $x$, poi riempi le parentesi con $${pol(A)}$.`,`$f(${pol(A)})=${volte(a,`(${pol(A)})^2`)}${b>0?'+':''}${volte(b,`(${pol(A)})`)}${seg(c)}$.`,`$(${pol(A)})^2=${pol(mul(A,A))}$. Ora moltiplica e riduci.`],
   soluzione:[`$${volte(a,`(${pol(A)})^2`)}${b>0?'+':''}${volte(b,`(${pol(A)})`)}${seg(c)}$`,`$${a==1?pol(mul(A,A)):`${volte(a,`(${pol(mul(A,A))})`)}`}$ $${seg(pol([b,b*h]))}${seg(c)}$`,`$${pol(R)}$`],
   chiusura:`Controlla con $x=0$: $f(${h})=${ev(F,h)}$, e anche la tua espressione vale $${ev(R,0)}$.`}}});

P.push({id:'dominio',cap:1,livello:2,nome:'Per quali x esiste?',che:'Il dominio naturale di una formula',mini:'√(6-2x)',
 varianti(){const L=[];for(const a of[-3,-2,-1,1,2,3,4])for(const k of da(-6,6))if(k&&a*k)for(const t of['radice','sotto'])L.push({t,a,k});for(const r of da(-5,4))for(const s of da(r+1,6))for(const t of['fuori','dentro'])L.push({t,r,s});return['radice','sotto','fuori','dentro'].flatMap(t=>mescola(L.filter(d=>d.t==t),t=='radice'||t=='sotto'?40:55))},
 crea(d){const{t}=d;let F,G,er,c1,sol,q,zer;if(t=='radice'||t=='sotto'){const{a,k}=d,A=[a,-a*k],o=t=='radice'?'>=':'>',no={'>=':'<=','>':'<'};F=t=='radice'?`√(${pol(A)})`:`1/√(${pol(A)})`;const v=a>0?o:no[o];G=`x${v}${k}`;zer=''+k;
    er=[[`x${a>0?no[o]:o}${k}`,a<0?`Dividendo per $${a}$, che è negativo, il verso cambia.`:'Il radicando deve essere positivo, non negativo.'],[`x${v[0]}${t=='radice'?'':'='}${k}`,t=='radice'?`Per $x=${k}$ la radice è $√0=0$: va bene.`:`Per $x=${k}$ il denominatore è 0: va escluso.`],[`x${v}${-k}`,'Controlla il segno del numero.']];
    q=`${pol(A)}${t=='radice'?'≥':'>'}0`;c1=`La condizione è $${q}$.`;sol=[`$${q}$`,...(a==1?[]:[`$${pol([a,0])}${t=='radice'?'≥':'>'}${a*k}$`]),`$${G}$`]}
   else{const{r,s}=d,f=t=='fuori',A=mul([1,-r],[1,-s]),B=f?A:meno(A);F=`√(${pol(B)})`;G=f?`x<=${r} o x>=${s}`:`${r}<=x<=${s}`;zer=r+';'+s;q=`${pol(B)}≥0`;
    er=[[f?`${r}<=x<=${s}`:`x<=${r} o x>=${s}`,f?'Tra i due zeri il radicando è negativo: prova con un valore in mezzo.':'Fuori dai due zeri il radicando è negativo: prova con un valore grande.'],[f?`x<${r} o x>${s}`:`${r}<x<${s}`,'Negli zeri la radice vale 0: vanno compresi.'],[f?`x>=${s}`:`x<=${s}`,f?'C’è anche una parte a sinistra dello zero più piccolo.':`Controlla anche a sinistra di $${r}$.`],...(r+s?[[f?`x<=${-s} o x>=${-r}`:`${-s}<=x<=${-r}`,'Controlla i segni delle radici del trinomio.']]:[])];
    c1=`La condizione è $${q}$: trova gli zeri del trinomio.`;sol=[`$${q}$`,`Gli zeri sono $${r}$ e $${s}$`,`Il radicando è positivo ${f?'fuori dai':'tra i'} due zeri: $${f?`x≤${r}$ oppure $x≥${s}`:`${r}≤x≤${s}`}$`]}
  return{testo:`Trova il dominio naturale di $f(x)=${F}$. Scrivilo con i segni di disuguaglianza${t=='fuori'?'; se i pezzi sono due, uniscili con «o»':''}.`,
   finale:{tipo:'ins',giusta:G,errori:er},
   passi:[{domanda:'Quale condizione serve?',campo:{tipo:'scelta',opzioni:[['radicando maggiore o uguale a 0',t!='sotto'||'La radice sta al denominatore: non può valere 0.'],['radicando maggiore di 0',t=='sotto'||'La radice di 0 esiste e vale 0.'],['radicando diverso da 0','La radice quadrata di un numero negativo non è un numero reale.']]},aiuto:t=='sotto'?'Due condizioni: la radice esiste, e il denominatore non è 0.':'Per quali numeri esiste la radice quadrata?',fatto:`Deve essere $${q}$`},
    ...(t=='fuori'||t=='dentro'?[{domanda:'Per quali valori il radicando vale 0?',campo:{tipo:'sol',giuste:zer.split(';'),errori:[[zer.split(';').map(opp),'I segni sono scambiati.']]},aiuto:`Scomponi: $${t=='dentro'?'-':''}${bi(d.r)}${bi(d.s)}$.`,fatto:`Zeri: $${d.r}$ e $${d.s}$`}]:[{domanda:'Per quale valore il radicando vale 0?',campo:{tipo:'num',giusta:zer,errori:[[opp(zer),'Controlla il segno.']]},aiuto:'Risolvi l’equazione di primo grado.',fatto:`Il radicando si annulla per $x=${zer}$`}])],
   aiuti:['Il dominio naturale è l’insieme delle $x$ per cui la formula dà un numero reale.',c1,t=='fuori'||t=='dentro'?`Gli zeri sono $${d.r}$ e $${d.s}$. Prova un valore in mezzo, per vedere il segno.`:`Il radicando si annulla per $x=${zer}$. Da quale parte è positivo?`],
   soluzione:sol}}});

const BASI={quadrato:{f:'x^2',g:z=>z=='x'?'x^2':`(${z})^2`},cubo:{f:'x^3',g:z=>z=='x'?'x^3':`(${z})^3`}};
P.push({id:'traslare',cap:2,livello:1,nome:'Il grafico si sposta',che:'Dalla traslazione alla formula',mini:'y=(x-3)^2+1',
 varianti(){const L=[];for(const b in BASI)for(const s of[1,-1])for(const h of da(-6,6))for(const k of da(-7,7))if(h&&k)L.push({b,s,h,k});return mescola(L,180)},
 crea({b,s,h,k}){const B=BASI[b],S=s<0?'-':'',R=(h,k,s=1)=>`${s<0?'-':''}${B.g(nu(h))}${k?seg(k):''}`,a=(n,x,y)=>`di ${ab(n)} ${n>0?x:y}`;
  return{testo:`Il grafico di $y=${S}${B.f}$ si sposta ${a(h,'verso destra','verso sinistra')} e ${a(k,'verso l’alto','verso il basso')}. Qual è la nuova equazione?`,
   finale:{tipo:'esp',prima:'$y$ =',giusta:R(h,k,s),errori:[[R(-h,k,s),`Per andare ${h>0?'a destra':'a sinistra'} di ${ab(h)} si scrive $${nu(h)}$: il segno è opposto a quello che viene in mente.`],[R(h,-k,s),`${k>0?'Verso l’alto si aggiunge':'Verso il basso si toglie'} ${ab(k)}.`],[R(k,h,s),'Hai scambiato i due spostamenti: quello orizzontale sta dentro la parentesi.'],[`${S}${B.f}${seg(h)}${seg(k)}`,'Lo spostamento orizzontale va fatto dentro la potenza, al posto della $x$.'],...(s<0?[[R(h,k),'Hai perso il meno davanti.']]:[])]},
   passi:[{domanda:`Solo lo spostamento orizzontale: che cosa metti al posto di $x$?`,campo:{tipo:'esp',giusta:nu(h),errori:[[nu(-h),`Prova con $x=${h}$: nella nuova funzione deve succedere quello che prima succedeva in 0.`]]},aiuto:`La nuova funzione deve fare in $x=${h}$ quello che la vecchia fa in $x=0$.`,fatto:`Al posto di $x$ metto $${nu(h)}$`}],
   aiuti:['Lo spostamento orizzontale cambia la $x$, quello verticale si aggiunge alla fine.',`Il punto che stava nell’origine va in ${pt(h,k)}.`,`Al posto di $x$ metti $${nu(h)}$, poi ${k>0?'aggiungi':'togli'} ${ab(k)}.`],
   soluzione:[`In orizzontale: $y=${S}${B.g(nu(h))}$`,`In verticale: $y=${R(h,k,s)}$`],
   grafico:{curve:[x=>s*(b=='cubo'?(x-h)**3:(x-h)**2)+k,x=>s*(b=='cubo'?x**3:x*x)],nome:'Il grafico spostato e quello di partenza',punti:[[h,k],[0,0]],finestra:fin([0,h],[0,k],3)},
   chiusura:`L’origine si è spostata in ${pt(h,k)}.`}}});

P.push({id:'punto',cap:2,livello:2,nome:'Dove finisce il punto?',che:'Una trasformazione seguita su un punto',mini:'y=-2f(x-3)+1',
 varianti(){const L=[];for(const a of[-3,-2,-1,2,3])for(const b of[1,2])for(const h of da(-5,5))for(const k of da(-6,6))for(const x of[-6,-4,-2,2,4,6])for(const y of da(-4,5))if(h&&k&&y&&(a+h*3+k*5+x+y*7)%7==0)L.push({a,b,h,k,x,y});return mescola(L,200)},
 crea({a,b,h,k,x,y}){const X=x/b+h,Y=a*y+k,arg=b==1?nu(h):`2(${nu(h)})`,E=`${a==-1?'-':a}f(${arg})${seg(k)}`;
  return{testo:`Il punto ${pt(x,y)} sta sul grafico di $y=f(x)$. Quale punto gli corrisponde sul grafico di $y=${E}$?`,
   finale:{tipo:'multi',campi:[{nome:'$x$',giusta:''+X,errori:[[fr(x-b*h,b),`Con $${nu(h)}$ il grafico va ${h>0?'a destra':'a sinistra'}.`],...(b==2?[[''+(2*x+h),'Con $f(2x)$ il grafico si stringe: le ascisse si dimezzano.'],[fr(x+h,2),'Prima si dimezza l’ascissa, poi si sposta.'],[''+(x+h),'Manca l’effetto del 2 dentro la parentesi.']]:[])]},{nome:'$y$',giusta:''+Y,errori:[[''+a*(y+k),`Prima si moltiplica per $${a}$, poi si ${k>0?'aggiunge':'toglie'} ${ab(k)}.`],[''+(-a*y+k),'Controlla il segno del prodotto.'],[''+(y+k),`Manca il fattore $${a}$.`],[''+a*y,`Alla fine manca $${k}$.`]]}]},
   passi:[{domanda:`Per quale $x$ l’argomento $${arg}$ vale $${x}$?`,campo:{tipo:'num',prima:'$x$ =',giusta:''+X,errori:[[fr(x-b*h,b),'Controlla il segno.']]},aiuto:`Risolvi $${arg}=${x}$.`,fatto:`$x=${X}$`},
    {domanda:`Lì $f$ vale $${y}$. Quanto vale $y$?`,campo:{tipo:'num',giusta:''+Y,errori:[[''+a*(y+k),'Prima il prodotto, poi la somma.']]},aiuto:`$${a}·${p(y)}${seg(k)}$.`,fatto:`$y=${a}·${p(y)}${seg(k)}=${Y}$`}],
   aiuti:[`Sai che $f(${x})=${y}$. Cerca la $x$ che mette $${x}$ dentro $f$.`,`Deve essere $${arg}=${x}$.`,`Poi calcola $${a}·${p(y)}${seg(k)}$.`],
   soluzione:[`$${arg}=${x}$, quindi $x=${X}$`,`$y=${a}·${p(y)}${seg(k)}=${Y}$`,`Il punto è ${pt(X,Y)}`],chiusura:'Quello che sta dentro la parentesi agisce sull’ascissa, quello che sta fuori sull’ordinata.'}}});

P.push({id:'simmetria',cap:3,livello:2,nome:'L’altra metà del grafico',che:'Funzioni pari e dispari',mini:'f(-x)=-f(x)',
 varianti(){const L=[];for(const t of['pari','dispari'])for(const a of[-3,-2,-1,1,2,3])for(const b of da(-7,7))for(const c of da(-6,6))if(b&&(t=='pari'?c:!c))L.push({t,a,b,c});return['pari','dispari'].flatMap(t=>mescola(L.filter(d=>d.t==t),t=='pari'?110:80))},
 crea({t,a,b,c}){const F=[a,b,c],S=[a,-b,c],G=t=='pari'?S:meno(S);
  return{testo:`La funzione $f$ è ${t}. Per $x≥0$ vale $f(x)=${pol(F)}$. Qual è la formula per $x<0$?`,
   finale:{tipo:'esp',prima:'$f(x)$ =',giusta:pol(G),forma:'sviluppata',errori:[[pol(F),'Questa è la formula per $x≥0$: dall’altra parte i segni cambiano.'],[pol(meno(G)),t=='pari'?'Questa formula dà una funzione dispari.':'Questa formula dà una funzione pari: serve anche il meno davanti a tutto.'],[pol(meno(F)),'Qui hai cambiato segno al valore, ma non alla $x$.'],[pol([-a,-b,c]),'Ricorda: $(-x)^2=x^2$.'],[pol([-a,b,c]),'Ricorda: $(-x)^2=x^2$.']]},
   passi:[{domanda:`Calcola $f(-x)$ con la formula data, mettendo $-x$ al posto di $x$.`,campo:{tipo:'esp',giusta:pol(S),forma:'sviluppata',errori:[[pol([-a,-b,c]),'$(-x)^2=x^2$: il quadrato non cambia segno.']]},aiuto:`$${volte(a,'(-x)^2')}${b>0?'+':''}${volte(b,'(-x)')}${c?seg(c):''}$.`,fatto:`Con $-x$ la formula dà $${pol(S)}$`},
    {domanda:`La funzione è ${t}: quale regola usi?`,campo:{tipo:'scelta',opzioni:[['$f(x)=f(-x)$',t=='pari'||'Questa vale per le funzioni pari.'],['$f(x)=-f(-x)$',t=='dispari'||'Questa vale per le funzioni dispari.']]},aiuto:'Pari: lo specchio è l’asse $y$. Dispari: mezzo giro attorno all’origine.',fatto:t=='pari'?'$f(x)=f(-x)$':'$f(x)=-f(-x)$'}],
   aiuti:['Se $x<0$, allora $-x>0$: per $-x$ puoi usare la formula data.',`Con $-x$ al posto di $x$ la formula dà $${pol(S)}$.`,t=='pari'?'In una funzione pari $f(x)=f(-x)$.':'In una funzione dispari $f(x)=-f(-x)$.'],
   soluzione:[`Per $x<0$: $f(-x)=${pol(S)}$`,t=='pari'?`$f(x)=f(-x)=${pol(G)}$`:`$f(x)=-f(-x)=${pol(G)}$`],
   grafico:{curve:[x=>ev(x<0?G:F,x)],nome:`Grafico della funzione ${t}`,punti:[[-1,ev(G,-1)],[1,ev(F,1)]],finestra:fin([-4,4],[0,c,ev(F,1),ev(G,-1),ev(F,-b/(2*a)>0&&-b/(2*a)<4?-b/(2*a):2)],1.5)},
   chiusura:t=='pari'?'Il grafico è simmetrico rispetto all’asse $y$.':'Il grafico è simmetrico rispetto all’origine.'}}});

P.push({id:'valore-assoluto',cap:4,livello:1,nome:'Due casi, non uno',che:'Un’equazione con il valore assoluto',mini:'abs(2x-3)=7',
 varianti(){const L=[];for(const a of[1,2,3,4,5])for(const b of da(-9,9))for(const c of da(-2,11))if(b&&mcd(a,b)==1&&c&&(c<0?(a+b)%3==0:(c-b)%a==0||(c+b)%a==0))L.push({a,b,c});return mescola(L,200)},
 crea({a,b,c}){const E=`abs(${pol([a,b])})=${c}`,G=c<0?[]:[fr(-c-b,a),fr(c-b,a)].sort((x,y)=>num(x)-num(y));
  return{testo:`Risolvi $${E}$.`,
   finale:{tipo:'sol',giuste:G,nessuna:'Il secondo membro è positivo: l’equazione ha soluzioni.',vuote:'Un valore assoluto non è mai negativo.',verifica:x=>{const v=ab(a*x+b);return`Sostituendo, il primo membro vale ${M.vicino(v,Math.round(v))?Math.round(v):'circa '+String(+v.toFixed(2)).replace('.',',')}, non ${String(c).replace('-','−')}.`},errori:c<0?[]:[[[fr(c-b,a),fr(b-c,a)],'Il secondo caso è argomento uguale a $'+-c+'$, non il numero opposto al primo risultato.'],[[fr(c+b,a),fr(-c+b,a)],`Quando $${b}$ passa dall’altra parte cambia segno.`]].filter(([e])=>e[0]!=e[1])},
   passi:[{domanda:`Quanti numeri hanno valore assoluto $${c}$?`,campo:{tipo:'scelta',opzioni:[['nessuno',c<0||'Per esempio il numero stesso.'],['uno',c<0?'Un valore assoluto non è mai negativo.':'C’è anche il suo opposto.'],['due',c>0||'Un valore assoluto non è mai negativo.']]},aiuto:'Il valore assoluto è una distanza da 0.',fatto:c<0?'Nessun numero ha valore assoluto negativo':`L’argomento vale $${c}$ oppure $${-c}$`},
    ...(c>0?[{domanda:`Risolvi $${pol([a,b])}=${c}$.`,campo:{tipo:'num',prima:'$x$ =',giusta:fr(c-b,a),errori:[[fr(c+b,a),'Controlla il segno.']]},aiuto:`$${pol([a,0])}=${c-b}$.`,fatto:`Primo caso: $x=${fr(c-b,a)}$`}]:[])],
   aiuti:['Il valore assoluto è la distanza da 0: non è mai negativo.',c<0?`Guarda il secondo membro: $${c}$.`:`Se $${E}$, l’argomento vale $${c}$ oppure $${-c}$.`,c<0?'Esiste un numero che ha una distanza negativa da 0?':`Risolvi $${pol([a,b])}=${c}$ e $${pol([a,b])}=${-c}$.`],
   soluzione:c<0?[`$${c}$ è negativo, un valore assoluto no: nessuna soluzione`]:[`$${pol([a,b])}=${c}$: $x=${fr(c-b,a)}$`,`$${pol([a,b])}=${-c}$: $x=${fr(-c-b,a)}$`],
   grafico:{curve:[x=>ab(a*x+b),()=>c],nome:'La V del valore assoluto e una retta orizzontale',punti:G.map(g=>[num(g),c]),finestra:fin([-b/a-(ab(c)+1)/a,-b/a+(ab(c)+1)/a,0],[0,c],1)}}}});

P.push({id:'due-assoluti',cap:4,livello:2,nome:'Due valori assoluti',che:'Uguali oppure opposti',mini:'abs(x-1)=abs(2x+4)',
 varianti(){const L=[];for(const a of[1,2,3])for(const c of[1,2,3,4,5])for(const b of da(-8,8))for(const d of da(-8,8))if(b&&d&&a!=c&&(d-b)%(a-c)==0&&b*c!=a*d&&((b+d)%(a+c)==0||(b+d+a)%4==0))L.push({a,b,c,d});return mescola(L,200)},
 crea({a,b,c,d}){const A=pol([a,b]),C=pol([c,d]),x1=fr(d-b,a-c),x2=fr(-d-b,a+c),G=[x1,x2].sort((x,y)=>num(x)-num(y));
  return{testo:`Risolvi $abs(${A})=abs(${C})$.`,
   finale:{tipo:'sol',giuste:G,nessuna:'Due numeri hanno lo stesso valore assoluto quando sono uguali oppure opposti: due casi da risolvere.',verifica:x=>{const t=v=>M.vicino(v,Math.round(v))?''+Math.round(v):'circa '+String(+v.toFixed(2)).replace('.',',');return`Sostituendo, il primo membro vale ${t(ab(a*x+b))} e il secondo ${t(ab(c*x+d))}.`},errori:[[[x1,opp(x2)],'Nel secondo caso controlla i segni quando porti i termini da una parte all’altra.'],[[x1,fr(d-b,a+c)],`Nel secondo caso il meno cambia tutti i segni di $${C}$.`]].filter(([e])=>e[0]!=e[1])},
   passi:[{domanda:`Primo caso: $${A}=${C}$. Quanto vale $x$?`,campo:{tipo:'num',giusta:x1,errori:[[opp(x1),'Controlla i segni.']]},aiuto:`$${pol([a-c,0])}=${d-b}$.`,fatto:`Argomenti uguali: $x=${x1}$`},
    {domanda:`Secondo caso: $${A}=-(${C})$. Quanto vale $x$?`,campo:{tipo:'num',giusta:x2,errori:[[fr(d-b,a+c),'Il meno cambia tutti i segni della parentesi.'],[opp(x2),'Controlla i segni.']]},aiuto:`$${pol([a+c,0])}=${-d-b}$.`,fatto:`Argomenti opposti: $x=${x2}$`}],
   aiuti:['Due numeri hanno lo stesso valore assoluto se sono uguali oppure opposti.',`Primo caso: $${A}=${C}$.`,`Secondo caso: $${A}=${pol([-c,-d])}$.`],
   soluzione:[`$${A}=${C}$: $x=${x1}$`,`$${A}=${pol([-c,-d])}$: $x=${x2}$`],
   grafico:{curve:[x=>ab(a*x+b),x=>ab(c*x+d)],nome:'I grafici dei due valori assoluti',punti:G.map(g=>[num(g),ab(a*num(g)+b)]),finestra:fin([...G.map(num),0,-b/a,-d/c],[0,...G.map(g=>ab(a*num(g)+b))],1.2)},
   chiusura:'I due grafici a V si incontrano in due punti.'}}});

P.push({id:'composta',cap:5,livello:1,nome:'Una macchina dopo l’altra',che:'La composizione e il suo ordine',mini:'g(f(x))',
 varianti(){const L=[];for(const a of[-3,-2,-1,2,3])for(const b of da(-5,5))for(const c of[1,-1,2])for(const d of da(-5,5))for(const e of da(-5,5))for(const o of['gf','fg'])if(b&&e&&d&&(a+b*3+c+d*5+e*7)%5==0)L.push({a,b,c,d,e,o});return mescola(L,200)},
 crea({a,b,c,d,e,o}){const F=[a,b],G=[c,d,e],gf=comp(G,F),fg=comp(F,G),R=o=='gf'?gf:fg,N=o=='gf'?'g(f(x))':'f(g(x))',sq=mul(F,F),I=o=='gf'?F:G;
  return{testo:`Con $f(x)=${pol(F)}$ e $g(x)=${pol(G)}$, calcola $${N}$. Sviluppa e riduci.`,
   finale:{tipo:'esp',prima:`$${N}$ =`,giusta:pol(R),forma:'sviluppata',errori:[[pol(o=='gf'?fg:gf),`Questa è $${o=='gf'?'f(g(x))':'g(f(x))'}$: l’ordine conta.`],[pol(mul(F,G)),'Questo è il prodotto delle due funzioni: qui una va messa dentro l’altra.'],...(o=='gf'?[[pol(som(R,[-2*c*a*b,0])),`Nel quadrato di $${pol(F)}$ manca il doppio prodotto.`]]:[[pol([a*c,a*d,e+b]),`$${a}$ moltiplica tutti i termini di $g(x)$, anche $${e}$.`],[pol([a*c,d,e+b]),`$${a}$ moltiplica tutti i termini di $g(x)$.`]])]},
   passi:[{domanda:'Quale funzione lavora per prima?',campo:{tipo:'scelta',opzioni:[['$f$',o=='gf'||'Parti dalla parentesi più interna.'],['$g$',o=='fg'||'Parti dalla parentesi più interna.']]},aiuto:'La più interna riceve la $x$.',fatto:`Prima $${o[1]}$, poi $${o[0]}$`},
    o=='gf'?{domanda:`Quanto fa $(${pol(F)})^2$?`,campo:{tipo:'esp',giusta:pol(sq),forma:'sviluppata',errori:[[pol([a*a,0,b*b]),'Manca il doppio prodotto.'],[pol([a,2*a*b,b*b]),`Il quadrato di $${pol([a,0])}$ è $${pol([a*a,0,0])}$.`]]},aiuto:`Il doppio prodotto è $2·${p(pol([a,0]))}·${p(b)}$.`,fatto:`$(${pol(F)})^2=${pol(sq)}$`}:{domanda:`Quanto fa $${a==-1?'-':a}(${pol(G)})$?`,campo:{tipo:'esp',giusta:pol(G.map(t=>a*t)),forma:'sviluppata',errori:[[pol([a*c,d,e]),'Moltiplica tutti i termini.']]},aiuto:'Moltiplica ogni termine.',fatto:`$${a==-1?'-':a}(${pol(G)})=${pol(G.map(t=>a*t))}$`}],
   aiuti:[`In $${N}$ la $x$ entra prima in $${o[1]}$. Il risultato entra in $${o[0]}$.`,`Metti $${pol(I)}$ al posto di ogni $x$ in $${o[0]}(x)$.`,o=='gf'?`$${volte(c,`(${pol(F)})^2`)}${d>0?'+':''}${volte(d,`(${pol(F)})`)}${seg(e)}$.`:`$${volte(a,`(${pol(G)})`)}${seg(b)}$.`],
   soluzione:[o=='gf'?`$${volte(c,`(${pol(F)})^2`)}${d>0?'+':''}${volte(d,`(${pol(F)})`)}${seg(e)}$`:`$${volte(a,`(${pol(G)})`)}${seg(b)}$`,`$${pol(R)}$`],
   chiusura:`Controlla con $x=1$: $${o[1]}(1)=${ev(I,1)}$ e $${o[0]}(${ev(I,1)})=${ev(R,1)}$.`}}});

P.push({id:'inversa',cap:6,livello:2,nome:'Tornare indietro',che:'La funzione inversa di una frazione',mini:'f^-1(x)',
 varianti(){const L=[];for(const a of da(-4,5))for(const b of da(-6,6))for(const d of da(-5,5))if(b&&d&&a*d!=b&&ab(a*d-b)>1&&a!=-d)L.push({a,b,d});return mescola(L,200)},
 crea({a,b,d}){const A=pol([a,b]),D=pol([1,d]),N=pol([-d,b]),Z=pol([1,-a]),R=a?`(${N})/(${Z})`:`(${N})/x`,Fx=a?`(${A})/(${D})`:`${b}/(${D})`;
  return{testo:`Trova l’inversa di $f(x)=${Fx}$.`,
   finale:{tipo:'fun',prima:'$f^-1(x)$ =',giusta:R,larga:true,errori:[[a?`(${D})/(${A})`:`(${D})/${p(b)}`,'Questo è il reciproco $1/f(x)$. L’inversa è la funzione che torna indietro.'],[a?`(${pol([d,b])})/(${Z})`:`(${pol([d,b])})/x`,`$${d}y$ passa dall’altra parte e cambia segno.`.replace(/\$-?1y\$/,d==1?'$y$':'$-y$')],...(a?[[`(${N})/(${pol([1,a])})`,'Raccogliendo la $x$, controlla il segno nel denominatore.'],[`(${pol([-d,-b])})/(${Z})`,`Controlla il segno di $${b}$.`]]:[[`${p(b)}/x+${d}`.replace('+-','-'),`Alla fine $${d}$ cambia segno.`]])]},
   passi:[{domanda:`Scrivi $y=${Fx}$ e togli il denominatore. Raccogli a sinistra i termini con la $x$: da che cosa è moltiplicata la $x$?`,campo:{tipo:'esp',lettera:'y',giusta:pol([1,-a],'y'),errori:[...(a?[[pol([1,a],'y'),`$${pol([a,0])}$ passa a sinistra e cambia segno.`]]:[])]},aiuto:`$xy${mono(d,'y')}=${A}$.`,fatto:`$x·${a?`(${pol([1,-a],'y')})`:'y'}=${pol([-d,b],'y')}$`}],
   aiuti:['Scrivi $y=f(x)$ e ricava $x$.',`Togliendo il denominatore: $xy${mono(d,'y')}=${A}$.`,`Porta a sinistra i termini con la $x$: $x·${a?`(${pol([1,-a],'y')})`:'y'}=${pol([-d,b],'y')}$. Alla fine scrivi $x$ al posto di $y$.`],
   soluzione:[`$xy${mono(d,'y')}=${A}$`,`$x·${a?`(${pol([1,-a],'y')})`:'y'}=${pol([-d,b],'y')}$`,`$x=(${pol([-d,b],'y')})/${a?`(${pol([1,-a],'y')})`:'y'}$`,`$f^-1(x)=${R}$`],
   chiusura:(x=>`Controlla con un numero: $f(${x})=${fr(a*x+b,x+d)}$, e l’inversa manda $${fr(a*x+b,x+d)}$ in $${x}$.`)([0,1,2,-1,3].find(x=>x+d&&a*x+b))}}});

P.push({id:'inversa-parabola',cap:6,livello:3,nome:'Metà parabola e la sua inversa',che:'Restringere il dominio per tornare indietro',mini:'(x-3)^2+1',
 varianti(){const L=[];for(const h of da(-6,6))for(const k of da(-6,6))for(const s of[1,-1])if(h&&k)L.push({h,k,s});return mescola(L,140)},
 crea({h,k,s}){const R=`${h}${s>0?'+':'-'}√(${nu(k)})`,F=`(${nu(h)})^2${seg(k)}`;
  return{testo:`La funzione $f(x)=${F}$ è definita per $x${s>0?'≥':'≤'}${h}$. Trova la sua inversa.`,
   finale:{tipo:'fun',prima:'$f^-1(x)$ =',giusta:R,larga:true,da:7,errori:[[`${h}${s>0?'-':'+'}√(${nu(k)})`,`Il dominio è $x${s>0?'≥':'≤'}${h}$: quale delle due radici scegli?`],[`${-h}${s>0?'+':'-'}√(${nu(k)})`,`$${-h}$ passa dall’altra parte e cambia segno.`],[`${h}${s>0?'+':'-'}√(${nu(-k)})`,`Controlla il segno di $${k}$ sotto la radice.`],[`√(${nu(k)}${seg(h)})`,`$${h}$ si aggiunge dopo la radice, non sotto.`]]},
   passi:[{domanda:`Da $y=${F}$ ricava $(${nu(h)})^2$.`,campo:{tipo:'esp',lettera:'y',giusta:nu(k,'y'),errori:[[nu(-k,'y'),'Controlla il segno.']]},aiuto:`Porta $${k}$ a sinistra.`,fatto:`$(${nu(h)})^2=${nu(k,'y')}$`},
    {domanda:`Nel dominio dato, che segno ha $${nu(h)}$?`,campo:{tipo:'scelta',opzioni:[['positivo o nullo',s>0||`Prova con un numero minore di $${h}$.`],['negativo o nullo',s<0||`Prova con un numero maggiore di $${h}$.`]]},aiuto:`Il dominio è $x${s>0?'≥':'≤'}${h}$.`,fatto:`$${nu(h)}=${s>0?'':'-'}√(${nu(k,'y')})$`}],
   aiuti:['Scrivi $y=f(x)$ e ricava $x$: a un certo punto serve una radice.',`$(${nu(h)})^2=${nu(k,'y')}$.`,`Nel dominio $${nu(h)}$ è ${s>0?'positivo':'negativo'}: davanti alla radice va il ${s>0?'più':'meno'}.`],
   soluzione:[`$(${nu(h)})^2=${nu(k,'y')}$`,`$${nu(h)}=${s>0?'':'-'}√(${nu(k,'y')})$, perché $x${s>0?'≥':'≤'}${h}$`,`$f^-1(x)=${R}$`],
   grafico:{curve:[x=>s*(x-h)>=0?(x-h)**2+k:NaN,x=>x>=k?h+s*Math.sqrt(x-k):NaN],nome:'La mezza parabola e la sua inversa',punti:[[h,k],[k,h]],finestra:fin([h,k,0],[h,k,0],3.5)},
   chiusura:'I due grafici sono simmetrici rispetto alla retta $y=x$.'}}});

P.push({id:'divisione',cap:7,livello:2,nome:'Dividere due polinomi',che:'Quoziente e resto',mini:'p=(x-2)·q+r',
 varianti(){const L=[];for(const a of[-4,-3,-2,-1,1,2,3,4])for(const q of[1,2,3])for(const m of da(-5,5))for(const n of da(-5,5))for(const r of da(-6,6))if(m&&n&&r&&(a+q*3+m*5+n*7+r)%9==0)L.push({a,q,m,n,r});return mescola(L,200)},
 crea({a,q,m,n,r}){const Q=[q,m,n],D=[1,-a],N=som(mul(Q,D),[r]),[,B,C,E]=N;const sb=[q,B-a*q,C-a*(B-a*q)];
  return{testo:`Dividi $${pol(N)}$ per $${pol(D)}$. Scrivi il quoziente $q(x)$ e il resto $r$.`,
   finale:{tipo:'multi',campi:[{nome:'$q(x)$',tipo:'esp',giusta:pol(Q),forma:'sviluppata',errori:[[pol(sb),`Hai usato $${-a}$: per dividere per $${pol(D)}$ si usa $${a}$.`],[pol([q,m,n,0]),'Il quoziente ha un grado in meno del polinomio di partenza.']]},{nome:'$r$',giusta:''+r,errori:[[''+-r,'Controlla il segno del resto.'],[''+(E-a*sb[2]),`Questo è il resto della divisione per $${pol([1,a])}$.`],[''+E,'Questo è il termine noto del polinomio di partenza.']]}]},
   passi:[{domanda:'Con quale monomio comincia il quoziente?',campo:{tipo:'esp',giusta:pol([q,0,0]),errori:[[pol([q,0,0,0]),'Dividi per $x$: il grado scende di uno.']]},aiuto:`Dividi $${pol([q,0,0,0])}$ per $x$.`,fatto:`Il quoziente comincia con $${pol([q,0,0])}$`},
    {domanda:`Togli $${pol([q,0,0])}·(${pol(D)})$. Quanto vale il nuovo coefficiente di $x^2$?`,campo:{tipo:'num',giusta:''+m,errori:[[''+(B-a*q),'Attento: stai togliendo un termine con il meno.']]},aiuto:`$${B}+${p(a*q)}$.`,fatto:`Il secondo termine del quoziente è $${pol([m,0])}$`}],
   aiuti:[`Puoi usare la divisione in colonna, oppure lo schema di Ruffini con $${a}$.`,`Nello schema: $${q}$; poi $${B}+${p(a)}·${p(q)}=${m}$.`,`Poi $${C}+${p(a)}·${p(m)}=${n}$. Manca il resto.`],
   soluzione:[`Primo coefficiente: $${q}$`,`$${B}+${p(a)}·${p(q)}=${m}$`,`$${C}+${p(a)}·${p(m)}=${n}$`,`Resto: $${E}+${p(a)}·${p(n)}=${r}$`,`Quoziente $${pol(Q)}$, resto $${r}$`],
   chiusura:`Controlla: $(${pol(D)})(${pol(Q)})${seg(r)}$ deve dare il polinomio di partenza.`}}});

P.push({id:'resto',cap:8,livello:2,nome:'Il resto senza dividere',che:'Trovare un coefficiente con il teorema del resto',mini:'p(2)=0',
 varianti(){const L=[];for(const a of[-3,-2,-1,1,2,3])for(const k of da(-7,7))for(const c of da(-9,9))for(const r of[0,0,-4,-2,3,5])for(const g of['x2','x'])if(k&&c){const A=a**3,b=da(-6,6).find(b=>b&&A+(g=='x2'?k*a*a+b*a:b*a*a+k*a)+c==r);if(b)L.push({a,k,b,c,r,g})}const S=new Set();return mescola(L.filter(d=>!S.has(JSON.stringify(d))&&S.add(JSON.stringify(d))),180)},
 crea({a,k,b,c,r,g}){const q=g=='x2',E=`x^3+kx${q?'^2':''}${mono(b,q?'x':'x^2')}${seg(c)}`.replace(/^x\^3\+kx([+-].*x\^2)(.*)$/,'x^3$1+kx$2'),co=q?a*a:a,re=a**3+(q?b*a:b*a*a)+c,T=pol([co,re],'k'),f=fr(r-re,co),val=x=>{const z=q?x*x:x,w=x**3+(q?b*x:b*x*x)+c;return fr(r-w,z)};
  return{testo:r?`Per quale valore di $k$ il resto della divisione di $${E}$ per $${pol([1,-a])}$ è $${r}$?`:`Per quale valore di $k$ il polinomio $${E}$ è divisibile per $${pol([1,-a])}$?`,
   finale:{tipo:'num',prima:'$k$ =',giusta:f,errori:[[val(-a),`Il divisore è $${pol([1,-a])}$: si annulla per $x=${a}$, non per $x=${-a}$.`],[opp(f),'Controlla i segni nell’ultima equazione.'],...(r?[[fr(-re,co),`Così il resto è 0, non $${r}$.`]]:[])]},
   passi:[{domanda:'In quale valore di $x$ devi calcolare il polinomio?',campo:{tipo:'num',giusta:''+a,errori:[[''+-a,'È il valore che annulla il divisore.']]},aiuto:`Risolvi $${pol([1,-a])}=0$.`,fatto:`Il resto è $p(${a})$`},
    {domanda:`Scrivi $p(${a})$, in funzione di $k$.`,campo:{tipo:'esp',lettera:'k',giusta:T,forma:'sviluppata'},aiuto:`$${p(a)}^3=${a**3}$ e $${p(a)}^2=${a*a}$.`,fatto:`$p(${a})=${T}$`}],
   aiuti:[`Il resto della divisione per $${pol([1,-a])}$ è il valore del polinomio per $x=${a}$.`,`Per $x=${a}$ il polinomio vale $${T}$.`,`Deve essere $${T}=${r}$.`],
   soluzione:[`$p(${a})=${T}$`,`$${T}=${r}$`,`$k=${f}$`],chiusura:r?'Il teorema del resto evita tutta la divisione.':`Con questo valore $${a}$ è una radice del polinomio.`}}});

P.push({id:'radici',cap:9,livello:2,nome:'A caccia di radici',che:'Un’equazione di terzo grado con le radici intere',mini:'x^3-7x+6=0',
 varianti(){const L=[];for(const a of da(-4,4))for(const b of da(a+1,5))for(const c of da(b+1,6))if(a&&b&&c&&(ab(a)<=2||ab(b)<=2||ab(c)<=2))L.push({a,b,c});return mescola(L,150)},
 crea({a,b,c}){const N=mul(mul([1,-a],[1,-b]),[1,-c]),G=[a,b,c].map(String),r=[1,-1,2,-2].find(t=>[a,b,c].includes(t)),al=[a,b,c].filter(t=>t!=r),Q=mul([1,-al[0]],[1,-al[1]]),t=N[3];
  return{testo:`Trova tutte le soluzioni di $${pol(N)}=0$.`,
   finale:{tipo:'sol',max:3,giuste:G,nessuna:'Un’equazione di terzo grado ha sempre almeno una soluzione reale.',manca:true,verifica:x=>{const v=ev(N,x);return`Sostituendo, il primo membro vale ${M.vicino(v,Math.round(v))?String(Math.round(v)).replace('-','−'):'circa '+String(+v.toFixed(2)).replace('.',',').replace('-','−')}, non 0.`},errori:[[G.map(opp),'I segni sono scambiati: il fattore $x-a$ si annulla per $x=a$.']]},
   passi:[{domanda:`Le radici intere dividono il termine noto $${t}$. Prova $1$, $-1$, $2$ e $-2$: quale numero è una radice? Scrivi la prima che trovi, in quest’ordine.`,campo:{tipo:'num',giusta:''+r,errori:al.filter(z=>ab(z)<=2).map(z=>[''+z,'È una radice anche questa, ma nell’ordine ce n’è una prima.'])},aiuto:`Metti il numero al posto di $x$ e guarda se viene 0.`,fatto:`$${r}$ è una radice, quindi $${pol([1,-r])}$ è un fattore`},
    {domanda:`Dividi $${pol(N)}$ per $${pol([1,-r])}$. Qual è il quoziente?`,campo:{tipo:'esp',giusta:pol(Q)},aiuto:`Usa lo schema di Ruffini con $${r}$.`,fatto:`Resta $${pol(Q)}=0$`}],
   aiuti:[`Se c’è una radice intera, divide il termine noto $${t}$. Comincia con $1$, $-1$, $2$ e $-2$.`,`$${r}$ è una radice: dividi per $${pol([1,-r])}$.`,`Resta $${pol(Q)}=0$.`],
   soluzione:[`Per $x=${r}$ il polinomio vale 0`,`$${pol(N)}=(${pol([1,-r])})(${pol(Q)})$`,`$${pol(Q)}=0$: $x=${al[0]}$ oppure $x=${al[1]}$`],
   grafico:{curve:[x=>ev(N,x)],nome:'Grafico del polinomio di terzo grado',punti:G.map(g=>[+g,0]),finestra:(X=>{const V=da(0,40).map(i=>ev(N,a+(c-a)*i/40)),m=Math.max(...V.map(ab));return[a-1,c+1,-m*1.4,m*1.4]})()},
   chiusura:`Il prodotto delle tre radici è $${a*b*c}$, l’opposto del termine noto.`}}});

P.push({id:'dal-grafico',cap:10,livello:2,nome:'Dal grafico alla formula',che:'Radici semplici e radici doppie',mini:'a·(x+1)·(x-2)^2',
 varianti(){const L=[];for(const a of[-2,-1,1,2,3,'1/2','-1/2'])for(const r of da(-4,4))for(const s of da(-4,4))if(r!=s&&r&&s){const q=num(a)*(0-r)*s*s;if(Number.isInteger(q)&&ab(q)<=40)L.push({a:''+a,r,s,q})}return mescola(L,160)},
 crea({a,r,s,q}){const A=num(a),F=x=>A*(x-r)*(x-s)**2,R=(a,r,s)=>`${a=='1'?'':a=='-1'?'-':a=='1/2'||a=='-1/2'?`(${a})·`:a}${bi(r)}${bi(s)}^2`,m=(2*r+s)/3,V=[0,q,F(m)];
  return{testo:`Il grafico di un polinomio di terzo grado attraversa l’asse $x$ in $x=${r}$, lo tocca senza attraversarlo in $x=${s}$ e taglia l’asse $y$ in $y=${q}$. Scrivi il polinomio. Va bene anche come prodotto.`,
   figura:{curve:[F],nome:'Grafico del polinomio',punti:[[r,0],[s,0],[0,q]],finestra:(()=>{const h=Math.max(...V.map(ab))*.35+1;return[Math.min(r,s,0)-1,Math.max(r,s,0)+1,Math.min(...V)-h,Math.max(...V)+h]})()},
   finale:{tipo:'esp',larga:true,prima:'$p(x)$ =',giusta:R(a,r,s),errori:[[R(fr(q,-s*r*r),s,r),'Dove il grafico tocca l’asse senza attraversarlo la radice è doppia.'],[R('1',r,s),`Le radici vanno bene, ma per $x=0$ deve venire $${q}$: serve un fattore davanti.`],[R(opp(a),r,s),'Le radici vanno bene, ma il fattore davanti ha il segno sbagliato.'],[R(a,-r,-s),'I segni nelle parentesi sono scambiati: $x-a$ si annulla per $x=a$.'],[`${p(fr(q,r*s))}${bi(r)}${bi(s)}`,'Questo polinomio è di secondo grado: una delle radici è doppia.']]},
   passi:[{domanda:'Quale radice è doppia?',campo:{tipo:'num',giusta:''+s,errori:[[''+r,'In una radice semplice il segno cambia: il grafico attraversa l’asse.']]},aiuto:'In una radice doppia il segno non cambia.',fatto:`Il polinomio è $a·${bi(r)}${bi(s)}^2$`},
    {domanda:`Per $x=0$ deve venire $${q}$. Quanto vale il fattore $a$?`,campo:{tipo:'num',prima:'$a$ =',giusta:a,errori:[[fr(-r*s*s,q),'È al contrario.'],[opp(a),'Controlla il segno.']]},aiuto:`$a·${p(-r)}·${p(-s)}^2=${q}$.`,fatto:`$a=${a}$`}],
   aiuti:['A ogni radice corrisponde un fattore. Dove il grafico tocca l’asse senza attraversarlo, il fattore è al quadrato.',`Il polinomio è $a·${bi(r)}${bi(s)}^2$, con $a$ da trovare.`,`Per $x=0$: $a·${p(-r)}·${p(-s)}^2=${q}$.`],
   soluzione:[`$p(x)=a·${bi(r)}${bi(s)}^2$`,`$a·${p(-r*s*s)}=${q}$, quindi $a=${a}$`,`$p(x)=${R(a,r,s)}$`]}}});

P.push({id:'asintoti',cap:11,livello:1,nome:'I due asintoti',che:'Le rette a cui l’iperbole si avvicina',mini:'(2x+1)/(x-3)',
 varianti(){const L=[];for(const a of da(-5,6))for(const b of da(-7,7))for(const c of[1,2,3])for(const d of da(-7,7))if(a&&b&&d&&a*d-b*c&&mcd(mcd(a,b),mcd(c,d))==1&&(a*3+b+c+d*5)%3==0)L.push({a,b,c,d});return mescola(L,200)},
 crea({a,b,c,d}){const v=fr(-d,c),o=fr(a,c),E=`(${pol([a,b])})/(${pol([c,d])})`,V=-d/c,O=a/c,w=.035*12,k=Math.sqrt(ab(a*d-b*c))/c;
  return{testo:`Trova l’asintoto verticale e l’asintoto orizzontale di $y=${E}$.`,
   finale:{tipo:'multi',campi:[{nome:'$x$',giusta:v,errori:[[opp(v),'Controlla il segno: il denominatore deve valere 0.'],[fr(-b,a),'Questo valore annulla il numeratore: lì la curva taglia l’asse $x$.'],[fr(-c,d),'È al contrario.']]},{nome:'$y$',giusta:o,errori:[[fr(b,d),'Questo è il valore per $x=0$.'],[fr(c,a),'È al contrario: il coefficiente del numeratore sta sopra.'],['0',`Numeratore e denominatore hanno lo stesso grado: l’asintoto non è $y=0$.`]]}]},
   passi:[{domanda:'Per quale $x$ il denominatore vale 0?',campo:{tipo:'num',giusta:v,errori:[[opp(v),'Controlla il segno.']]},aiuto:`Risolvi $${pol([c,d])}=0$.`,fatto:`Asintoto verticale: $x=${v}$`},
    {domanda:'Per $x$ molto grande, quali termini contano? Scrivi il rapporto dei loro coefficienti.',campo:{tipo:'num',giusta:o,errori:[[fr(b,d),'Per $x$ grande contano i termini con la $x$, non i numeri.'],[fr(c,a),'È al contrario.']]},aiuto:`$${pol([a,0])}$ sopra e $${pol([c,0])}$ sotto.`,fatto:`Asintoto orizzontale: $y=${o}$`}],
   aiuti:['L’asintoto verticale sta dove il denominatore vale 0. Quello orizzontale si vede con $x$ molto grande.',`Risolvi $${pol([c,d])}=0$.`,`Per $x$ grande la frazione è quasi uguale a $${p(pol([a,0]))}/(${pol([c,0])})$.`],
   soluzione:[`$${pol([c,d])}=0$: $x=${v}$`,`Rapporto dei coefficienti di $x$: $y=${a==+o?o:`${a}/${c}`}${c>1&&o!=`${a}/${c}`?'='+o:''}$`],
   grafico:{curve:[x=>ab(x-V)<k*.12?NaN:(a*x+b)/(c*x+d),()=>O],libero:true,nome:'L’iperbole e il suo asintoto orizzontale',punti:[],finestra:[V-4*k-1,V+4*k+1,O-3*k-1,O+3*k+1]},
   chiusura:`Il centro di simmetria dell’iperbole è ${pt(v,o)}.`}}});

P.push({id:'buco',cap:11,livello:3,nome:'Un buco nel grafico',che:'Quando un fattore si semplifica',mini:'(x^2-1)/(x^2+x-2)',
 varianti(){const L=[];for(const h of da(-4,4))for(const a of da(-5,5))for(const b of da(-5,5))if(h!=a&&h!=b&&a!=b&&h&&(a||b))L.push({h,a,b});return mescola(L,180)},
 crea({h,a,b}){const N=mul([1,-h],[1,-a]),D=mul([1,-h],[1,-b]),y=fr(h-a,h-b);
  return{testo:`Il grafico di $y=(${pol(N)})/(${pol(D)})$ ha un buco e un asintoto verticale. Trova le coordinate del buco ($h$; $k$) e l’asintoto $x=v$.`,
   finale:{tipo:'multi',campi:[{nome:'$h$',giusta:''+h,errori:[[''+b,'Questo valore annulla il denominatore anche dopo la semplificazione: lì c’è l’asintoto.'],[''+a,'Questo valore annulla solo il numeratore.'],[''+-h,'Controlla il segno.']]},{nome:'$k$',giusta:y,errori:[['0','Sostituisci nella frazione semplificata, non in quella di partenza.'],[fr(h-b,h-a),'La frazione è al contrario.'],['1','Semplifica solo il fattore comune, non gli altri.']]},{nome:'$v$',giusta:''+b,errori:[[''+h,'Qui il fattore si semplifica: è il buco.'],[''+-b,'Controlla il segno.']]}]},
   passi:[{domanda:'Scomponi il numeratore.',campo:{tipo:'esp',giusta:`${bi(h)}${bi(a)}`,...(a?{forma:'scomposta'}:{})},aiuto:a?`Due numeri con somma $${-h-a}$ e prodotto $${h*a}$.`:'Raccogli $x$.',fatto:`$${pol(N)}=${bi(h)}${bi(a)}$`.replace(/(\))x\$$/,'$1·x$')},
    {domanda:'Scomponi il denominatore.',campo:{tipo:'esp',giusta:`${bi(h)}${bi(b)}`,...(b?{forma:'scomposta'}:{})},aiuto:b?`Due numeri con somma $${-h-b}$ e prodotto $${h*b}$.`:'Raccogli $x$.',fatto:`Il fattore comune è $${bi(h)}$`}],
   aiuti:['Scomponi numeratore e denominatore e cerca il fattore comune.',`Il fattore comune è $${nu(h)}$: per $x=${h}$ la funzione non esiste, ma il grafico ha solo un buco.`,`Dopo la semplificazione resta $(${nu(a)})/(${nu(b)})$. Metti $x=${h}$ per trovare $k$.`],
   soluzione:[`Fattore comune: $${nu(h)}$, quindi $h=${h}$`,`Resta $(${nu(a)})/(${nu(b)})$: per $x=${h}$ vale $${y}$`,`Il denominatore che resta si annulla per $x=${b}$: è l’asintoto`],
   chiusura:'Il buco non si vede in un disegno fatto al computer: lo trovi solo scomponendo.'}}});

P.push({id:'segni',cap:12,livello:2,nome:'Lo schema dei segni',che:'Una disequazione con tre fattori',mini:'(x+1)(x-2)(x-5)>0',
 varianti(){const L=[];for(const a of da(-5,3))for(const b of da(a+1,5))for(const c of da(b+1,7))for(const o of['<','>','<=','>='])for(const d of[0,1])if((a+b*3+c*5+o.length+d)%3==0)L.push({a,b,c,o,d});return mescola(L,200)},
 crea({a,b,c,o,d}){const e=o.length==2?'=':'',O={'<':'<','>':'>','<=':'≤','>=':'≥'}[o],mag=o[0]=='>',F=d?[a,a,b]:[a,b,c],sx=d?`${bi(a)}^2${bi(b)}`:`${bi(a)}${bi(b)}${bi(c)}`;// d: radice doppia in a
  let G,er;const l=(s,x)=>`x${s}${e}${x}`,tra=(x,y)=>`${x}<${e}x<${e}${y}`;
  if(!d){G=mag?`${tra(a,b)} o ${l('>',c)}`:`${l('<',a)} o ${tra(b,c)}`;const no=mag?`${l('<',a)} o ${tra(b,c)}`:`${tra(a,b)} o ${l('>',c)}`;er=[[no,`Queste sono le zone in cui il prodotto è ${mag?'negativo':'positivo'}.`],[mag?l('>',c):l('<',a),'C’è anche un’altra zona: due fattori negativi danno un prodotto positivo.'],[G.replace(/([<>])(=?)/g,(_,s,t)=>s+(t?'':'=')),e?'Con il segno di uguale anche gli zeri sono soluzioni.':'Negli zeri il prodotto vale 0: vanno esclusi.'],[mag?`${tra(-b,-a)} o ${l('>',-a)}`:`${l('<',-c)} o ${tra(-b,-a)}`,'Controlla i segni degli zeri.']]}
  else{const A=a,B=b;G=mag?(e?`x=${A} o x>=${B}`:`x>${B}`):(e?`x<=${B}`:`x<${A} o ${A}<x<${B}`);er=mag?(e?[[`x>=${B}`,`Per $x=${A}$ il prodotto vale 0: anche questo valore va bene.`],[`x>${B}`,'Con il segno di uguale anche gli zeri sono soluzioni.']]:[[`x>=${B}`,`Per $x=${B}$ il prodotto vale 0: va escluso.`],[`x<${A} o x>${B}`,'Il fattore al quadrato non cambia segno.'],[`x>${A}`,'Il fattore al quadrato non cambia segno.']]):(e?[[`${A}<=x<=${B}`,'Il fattore al quadrato non cambia segno: prova a sinistra di $'+A+'$.'],[`x<${B}`,'Con il segno di uguale anche gli zeri sono soluzioni.']]:[[`x<${B}`,`Per $x=${A}$ il prodotto vale 0: va escluso.`],[`${A}<x<${B}`,'Il fattore al quadrato non cambia segno: prova a sinistra di $'+A+'$.']])}
  const sc=G.replace(/<=/g,'≤').replace(/>=/g,'≥').split(' o ').map(t=>`$${t}$`).join(' oppure '),Z=d?[a,b]:[a,b,c],pr=d?b+1:c+1;
  return{testo:`Risolvi $${sx}${O}0$. Scrivi l’insieme delle soluzioni con i segni di disuguaglianza.`,
   finale:{tipo:'ins',giusta:G,errori:er},
   passi:[{domanda:'In quali valori il prodotto vale 0?',campo:{tipo:'sol',max:3,giuste:Z.map(String),errori:[[Z.map(z=>''+-z),'I segni sono scambiati.']],manca:true,verifica:()=>'Questo valore non annulla nessun fattore.'},aiuto:'Un prodotto vale 0 quando un fattore vale 0.',fatto:`Zeri: ${Z.map(z=>`$${z}$`).join(', ')}`},
    {domanda:`Per $x=${pr}$, a destra di tutti gli zeri, che segno ha il prodotto?`,campo:{tipo:'scelta',opzioni:[['positivo',true],['negativo','A destra di tutti gli zeri ogni fattore è positivo.']]},aiuto:'Guarda il segno di ogni fattore.',fatto:d?`A destra è positivo. In $${b}$ il segno cambia, in $${a}$ no`:'A destra è positivo, poi cambia a ogni zero'}],
   aiuti:['Segna gli zeri dei fattori sulla retta: il segno può cambiare solo lì.',`Gli zeri sono ${Z.map(z=>`$${z}$`).join(', ')}. A destra dell’ultimo il prodotto è positivo.`,d?`In $${b}$ il segno cambia. In $${a}$ no, perché il fattore è al quadrato.`:'Andando verso sinistra, il segno cambia a ogni zero.'],
   soluzione:[`Zeri: ${Z.map(z=>`$${z}$`).join(', ')}`,d?`Il quadrato è sempre positivo, tranne in $${a}$: il segno è quello di $${nu(b)}$`:'Segni da destra a sinistra: più, meno, più, meno',`Soluzioni: ${sc}`],
   chiusura:d?'Una radice con esponente pari non cambia il segno.':'Ogni zona si può controllare con un solo numero di prova.'}}});

P.push({id:'fratta',cap:12,livello:3,nome:'Mai moltiplicare alla cieca',che:'Una disequazione con la x al denominatore',mini:'(x+5)/(x-1)<=3',
 varianti(){const L=[];for(const b of da(-5,5))for(const k of[2,3,4,-1,-2])for(const z of da(-6,8))for(const o of['<','>','<=','>=']){const a=-(1-k)*z-k*b;/* (x+a)/(x-b)-k = ((1-k)x+a+kb)/(x-b) */if(z!=b&&a&&a!=-b&&b&&ab(a)<=12&&(b+k*3+z*5+o.length)%2==0)L.push({a,b,k,z,o})}return mescola(L,200)},
 crea({a,b,k,z,o}){const O={'<':'<','>':'>','<=':'≤','>=':'≥'}[o],e=o.length==2?'=':'',m=1-k,c=a+k*b,N=[m,c],tra=(z>b?`${b}<x<${e}${z}`:`${z}<${e}x<${b}`),fuori=z>b?`x<${b} o x>${e}${z}`:`x<${e}${z} o x>${b}`;
  const dentroPos=m<0,mag=o[0]=='>',G=mag==dentroPos?tra:fuori,alt=G==tra?fuori:tra,agg=G==tra?(z>b?`${b}<=x<${e}${z}`:`${z}<${e}x<=${b}`):(z>b?`x<=${b} o x>${e}${z}`:`x<${e}${z} o x>=${b}`),mol=(mag==(m>0))?`x>${e}${z}`:`x<${e}${z}`;
  const sc=G.replace(/<=/g,'≤').replace(/>=/g,'≥').split(' o ').map(t=>`$${t}$`).join(' oppure '),E=`(${pol([1,a])})/(${nu(b)})`;
  return{testo:`Risolvi $${E}${O}${k}$. Scrivi l’insieme delle soluzioni con i segni di disuguaglianza.`,
   finale:{tipo:'ins',giusta:G,errori:[[mol,`Non puoi moltiplicare per $${nu(b)}$ senza sapere il suo segno: se è negativo, il verso cambia.`],[alt,'Queste sono le zone in cui la disequazione è falsa.'],[agg,`Per $x=${b}$ il denominatore vale 0: va sempre escluso.`]]},
   passi:[{domanda:`Porta $${k}$ a sinistra e fai una sola frazione. Qual è il numeratore?`,campo:{tipo:'esp',giusta:pol(N),forma:'sviluppata',errori:[[pol([m,a-k*b]),`$${-k}$ moltiplica tutta la parentesi $${nu(b)}$.`],[pol([1,a-k]),`$${k}$ va scritto con il denominatore $${nu(b)}$.`]]},aiuto:`$${pol([1,a])}${seg(''+-k)}(${nu(b)})$.`,fatto:`$(${pol(N)})/(${nu(b)})${O}0$`},
    {domanda:'Per quale valore si annulla il numeratore?',campo:{tipo:'num',giusta:''+z,errori:[[''+-z,'Controlla il segno.']]},aiuto:`Risolvi $${pol(N)}=0$.`,fatto:`Zeri da segnare: $${z}$ per il numeratore, $${b}$ per il denominatore`}],
   aiuti:[`Non moltiplicare per $${nu(b)}$: può essere negativo. Porta $${k}$ a sinistra.`,`Ottieni $(${pol(N)})/(${nu(b)})${O}0$.`,`I valori da segnare sono $${z}$ e $${b}$. Prova un numero in ogni zona; $${b}$ va sempre escluso.`],
   soluzione:[`$${E}${seg(''+-k)}${O}0$`,`$(${pol(N)})/(${nu(b)})${O}0$`,`Numeratore zero in $${z}$, denominatore zero in $${b}$`,`Soluzioni: ${sc}`],
   grafico:{curve:[x=>ab(x-b)<.12?NaN:(x+a)/(x-b),()=>k],libero:true,nome:'La funzione e la retta orizzontale da confrontare',punti:[[z,k]],finestra:fin([z,b],[k,1],4)},
   chiusura:`Nel grafico: le zone in cui la curva sta ${mag?'sopra':'sotto'} la retta $y=${k}$.`}}});

P.push({id:'trova-errore',cap:12,livello:2,nome:'Trova l’errore',che:'Tre modi tipici di sbagliare una disequazione',mini:'x^2>9',guidato:true,
 varianti(){const A=[],B=[],C=[];for(const n of da(2,12))for(const o of['>','<'])for(const c of[1,2,3])A.push({t:'quadrato',n,o,c});for(const r of da(1,9))for(const o of['>','<'])for(const c of[1,-1])B.push({t:'dividi',r:r*c,o});for(const a of da(2,6))for(const k of da(-6,6))for(const o of['>','<'])if(k)C.push({t:'verso',a,k,o});return[A,B,C].flatMap(L=>mescola(L,45))},
 crea(d){const{t,o}=d,mag=o=='>';let E,righe,k,perche,G,er,ai,sol;const Q='Questo passaggio segue bene da quello prima: l’errore è già successo.',J='Questo passaggio è giusto.';
  if(t=='quadrato'){const{n,c}=d;E=`${pol([c,0,-c*n*n])}${o}0`;righe=[`$${pol([c,0,0])}${o}${c*n*n}$`,`$x^2${o}${n*n}$`,`$x${o}${n}$`];k=2;G=mag?`x<-${n} o x>${n}`:`-${n}<x<${n}`;perche=`Estraendo la radice si perdono i numeri negativi: conta il valore assoluto, $abs(x)${o}${n}$.`;er=[[`x${o}${n}`,'È lo stesso errore: pensa anche ai numeri negativi.'],[mag?`-${n}<x<${n}`:`x<-${n} o x>${n}`,'Prova con $x=0$.']];
   ai=['Prova un numero negativo grande, poi prova 0.',`La condizione è $abs(x)${o}${n}$.`,mag?`$x$ dista da 0 più di ${n}: da una parte o dall’altra.`:`$x$ dista da 0 meno di ${n}.`];sol=[`$x^2${o}${n*n}$`,`$abs(x)${o}${n}$`]}
  if(t=='dividi'){const{r}=d;E=`x^2${o}${pol([r,0])}`;righe=['Divido i due membri per $x$',`$x${o}${r}$`,`Le soluzioni sono i numeri ${mag?'maggiori':'minori'} di $${r}$`];k=0;const[u,v]=[Math.min(0,r),Math.max(0,r)];G=mag?`x<${u} o x>${v}`:`${u}<x<${v}`;perche='Non si può dividere per $x$: se $x$ è negativo il verso cambia, e $x$ può essere 0.';er=[[`x${o}${r}`,'È lo stesso errore: non dividere per $x$.'],[mag?`${u}<x<${v}`:`x<${u} o x>${v}`,'Le zone sono scambiate: prova un numero.']];
   ai=['Porta tutto a sinistra e raccogli $x$.',`$x${bi(r)}${o}0$.`,`Gli zeri sono $0$ e $${r}$. Prova un numero in ogni zona.`];sol=[`$${pol([1,-r,0])}${o}0$`,`$x${bi(r)}${o}0$`,`Zeri: $0$ e $${r}$`]}
  if(t=='verso'){const{a,k:z}=d,c=a*2+1,N=-a*z;E=`${pol([-a,c])}${o}${N+c}`;righe=[`$${pol([-a,0])}${o}${N}$`,`$x${o}${z}$`,`Le soluzioni sono i numeri ${mag?'maggiori':'minori'} di $${z}$`];k=1;G=`x${mag?'<':'>'}${z}`;perche=`Dividendo per $${-a}$, che è negativo, il verso cambia.`;er=[[`x${o}${z}`,'È lo stesso errore: il verso deve cambiare.'],[`x${mag?'<':'>'}${-z}`,'Il verso va bene, il segno del numero no.']];
   ai=[`Da $${pol([-a,0])}${o}${N}$ devi dividere per un numero negativo.`,'Quando dividi per un numero negativo il verso cambia.',`$${N}$ diviso $${-a}$ fa $${z}$.`];sol=[`$${pol([-a,0])}${o}${N}$`,`Divido per $${-a}$ e cambio il verso`]}
  const sc=G.split(' o ').map(s=>`$${s}$`).join(' oppure ');
  return{testo:`Questa soluzione di $${E}$ contiene un errore. Trovalo, poi risolvi tu la disequazione.`,
   finale:{tipo:'ins',giusta:G,errori:er,domanda:'Ora scrivi tu le soluzioni, con i segni di disuguaglianza.'},
   passi:[{domanda:'In quale riga si sbaglia? Toccala.',campo:{tipo:'scelta',righe:true,opzioni:righe.map((s,i)=>[s,i==k||(i<k?J:Q)])},aiuto:'Prova un numero che soddisfa una riga e non la successiva.',fatto:perche}],
   aiuti:ai,soluzione:[...sol,`Soluzioni: ${sc}`],chiusura:'Per controllare, prova sempre un numero dentro e uno fuori dalla tua risposta.'}}});

const V={v:'S17',titolo:'Funzioni e grafici',tasti:['<','≤','>','≥','o'],problemi:P};
if(typeof module!='undefined')module.exports=V;else(window.PROBLEMI_I=V);
})(typeof module!='undefined'?require('./motore.js'):MOTORE);
