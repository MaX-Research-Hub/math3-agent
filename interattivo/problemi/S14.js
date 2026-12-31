// Problemi interattivi di S14, «Funzioni lineari»: uno o due per capitolo. La forma dei problemi è spiegata in S15.js.
(function(M){
const {pol,fr,conPar:p,mescola,da,num,mcd}=M;
const seg=s=>(''+s).startsWith('-')?''+s:'+'+s,opp=s=>s=='0'?s:s.startsWith('-')?s.slice(1):'-'+s;
const val=(s,x)=>{const[a,b=1]=(''+s).split('/').map(Number);return a*x/b};
// retta con pendenza e termine noto scritti come testi: lin('-2/3','5') → "-2/3x+5"
const lin=(m,b)=>(m=='0'?'':m=='1'?'x':m=='-1'?'-x':m+'x')+(b=='0'?(m=='0'?'0':''):m=='0'?b:seg(b));
const eq=(a,b,c)=>{const y=pol([b,0],'y');return(a?pol([a,0])+(b>0?'+':''):'')+y+'='+c};
const sis=(A,B)=>`<span class="sis"><span>$${A}$</span><span>$${B}$</span></span>`,pt=(x,y,n='')=>`${n}($${x}$; $${y}$)`;
const P=[],Y='$y$ =';

P.push({id:'tabella',cap:1,livello:1,nome:'Dalla tabella alla regola',che:'Trovare una funzione lineare da quattro valori',mini:'y=3x-2',
 varianti(){const L=[];for(const m of da(-4,5))for(const b of da(-7,9))for(const h of[2,3,4,5])for(const x0 of[-3,-1,1,2,3])if(m&&b&&m*x0+b!=b*1&&Math.abs(m*(x0+3*h)+b)<=70)L.push({m,b,h,x0});return mescola(L,200)},
 crea({m,b,h,x0}){const X=[0,1,2,3].map(i=>x0+i*h),V=X.map(x=>m*x+b),d=m*h,R=pol([m,b]);
  return{testo:'La tabella viene da una funzione lineare. Trova la regola che dà $y$ a partire da $x$.',tabella:[['$x$',...X],['$y$',...V]],
   finale:{tipo:'esp',prima:Y,giusta:R,forma:'sviluppata',errori:[[pol([d,b]),`$y$ cambia di $${d}$ quando $x$ aumenta di ${h}, non di 1.`],[pol([d,V[0]]),`Il passo $${d}$ vale per ${h} unità di $x$, e il termine noto è il valore di $y$ per $x=0$, non il primo della tabella.`],[pol([m,V[0]]),`Il termine noto è il valore di $y$ per $x=0$. La tabella comincia da $x=${x0}$.`],[pol([-m,b]),`Guarda se $y$ cresce o cala quando $x$ aumenta.`],[pol([d,V[0]-d*x0]),`Con questa regola il primo valore torna, gli altri no: $y$ cambia di $${d}$ ogni ${h} unità di $x$.`]]},
   passi:[{domanda:'Di quanto cambia $y$ da una colonna alla successiva?',campo:{tipo:'num',giusta:''+d,errori:[[''+-d,'Fai il valore dopo meno quello prima.']]},aiuto:`$${V[1]}-${p(V[0])}$.`,fatto:`A ogni colonna $y$ cambia di $${d}$`},
    {domanda:`Nello stesso passo $x$ aumenta di ${h}. Di quanto cambia $y$ quando $x$ aumenta di 1?`,campo:{tipo:'num',giusta:''+m,errori:[[''+d,`Questo è il cambiamento per ${h} unità di $x$.`],[fr(h,d),'È al contrario: cambiamento di $y$ diviso cambiamento di $x$.']]},aiuto:`Dividi $${d}$ per ${h}.`,fatto:`$m=${d}/${h}=${m}$`},
    {domanda:'Quanto vale $y$ per $x=0$?',campo:{tipo:'num',giusta:''+b,errori:[[''+V[0],`Questo è il valore per $x=${x0}$.`],[''+(V[0]+m*x0),'Controlla il segno: da che parte ti sposti per arrivare a 0?']]},aiuto:`Per $x=${x0}$ la regola dà $${V[0]}$: quindi $${p(m)}·${p(x0)}+b=${V[0]}$.`,fatto:`$b=${b}$`}],
   aiuti:['La regola ha la forma $y=mx+b$: $m$ è il cambiamento di $y$ quando $x$ aumenta di 1.',`$y$ cambia di $${d}$ ogni ${h} unità di $x$: quindi $m=${m}$.`,`Ora usa una colonna: per $x=${x0}$ deve venire $${V[0]}$.`],
   soluzione:[`$m=${p(d)}/${h}=${m}$`,`Con la prima colonna: $b=${V[0]}-${p(m)}·${p(x0)}=${b}$`,`$y=${R}$`],
   chiusura:`Controlla sempre con un’altra colonna: per $x=${X[3]}$ la regola dà $${p(m)}·${p(X[3])}${seg(b)}=${V[3]}$.`}}});

P.push({id:'pendenza',cap:2,livello:1,nome:'La pendenza tra due punti',che:'Quanto sale e quanto va avanti',mini:'m=(y₂-y₁)/(x₂-x₁)',
 varianti(){const L=[];for(const a of da(-6,6))for(const b of da(-6,6))for(const c of da(-6,6))for(const d of da(-6,6)){const u=c-a,v=d-b;if(u&&v&&Math.abs(u)!=Math.abs(v)&&Math.abs(u)>1&&(a<0||b<0||c<0||d<0))L.push({a,b,c,d})}return mescola(L,220)},
 crea({a,b,c,d}){const u=c-a,v=d-b,m=fr(v,u);
  return{testo:`Trova la pendenza della retta che passa per ${pt(a,b,'$A$ ')} e ${pt(c,d,'$B$ ')}.`,
   finale:{tipo:'num',giusta:m,errori:[[fr(u,v),'È al contrario: la variazione verticale sta sopra, quella orizzontale sotto.'],[fr(-v,u),'Le due differenze vanno prese nello stesso ordine: $B$ meno $A$ sopra e $B$ meno $A$ sotto.'],...(c+a?[[fr(v,c+a),`Sotto serve la differenza: $${c}-${p(a)}=${u}$.`],[fr(d+b,c+a),'Servono le differenze delle coordinate, non le somme.']]:[]),[fr(d+b,u),`Sopra serve la differenza: $${d}-${p(b)}=${v}$.`]]},
   passi:[{domanda:'Da $A$ a $B$, quanto vale la variazione orizzontale?',campo:{tipo:'num',giusta:''+u,errori:[[''+-u,'Vai da $A$ a $B$: ascissa di $B$ meno ascissa di $A$.'],[''+(a+c),'Serve la differenza, non la somma.'],[''+v,'Questa è la variazione verticale.']]},aiuto:`$${c}-${p(a)}$.`,fatto:`Variazione orizzontale: $${u}$`},
    {domanda:'E la variazione verticale?',campo:{tipo:'num',giusta:''+v,errori:[[''+-v,'Vai da $A$ a $B$: ordinata di $B$ meno ordinata di $A$.'],[''+(b+d),'Serve la differenza, non la somma.']]},aiuto:`$${d}-${p(b)}$.`,fatto:`Variazione verticale: $${v}$`}],
   aiuti:['La pendenza è variazione verticale fratto variazione orizzontale.',`Da $A$ a $B$ la $x$ passa da $${a}$ a $${c}$ e la $y$ da $${b}$ a $${d}$.`,`Le variazioni sono $${u}$ in orizzontale e $${v}$ in verticale.`],
   soluzione:[`Variazione orizzontale: $${c}-${p(a)}=${u}$`,`Variazione verticale: $${d}-${p(b)}=${v}$`,`$m=${p(v)}/${p(u)}${m==`${v}/${u}`?'':'='+m}$`],
   grafico:{curve:[x=>b+v/u*(x-a)],nome:'Grafico della retta',punti:[[a,b],[c,d]],finestra:fin([a,c,0],[b,d,0])},
   chiusura:v/u>0?'La pendenza è positiva: verso destra la retta sale.':'La pendenza è negativa: verso destra la retta scende.'}}});
function fin(X,V,k=1.5){const a=Math.min(...X),b=Math.max(...X),c=Math.min(...V),d=Math.max(...V);return[a-k,b+k,c-k,d+k]}

P.push({id:'allineati',cap:2,livello:2,nome:'Tre punti in fila',che:'Usare la stessa pendenza due volte',mini:'(k-2)/6=3/4',
 varianti(){const L=[];for(const[q,v]of[[1,2],[1,3],[2,1],[3,1],[2,3],[3,2],[4,3],[1,-2],[2,-1],[3,-2],[2,-3],[1,-3],[4,-3]])for(const a of da(-4,4))for(const b of da(-4,4))for(const s of[1,2])for(const t of[3,4,5,-1,-2])for(const w of['x','y']){const X=a+t*q,Z=b+t*v;if(Math.abs(X)<=20&&Math.abs(Z)<=20&&X&&Z)L.push({a,b,q:q*s,v:v*s,X,Z,w})}return mescola(L,220)},
 crea({a,b,q,v,X,Z,w}){const c=a+q,d=b+v,m=fr(v,q),k=w=='y'?Z:X,u=w=='y'?X-a:Z-b,r=w=='y'?Z-b:X-a;
  return{testo:`I punti ${pt(a,b,'$A$ ')}, ${pt(c,d,'$B$ ')} e ${w=='y'?pt(X,'k','$C$ '):pt('k',Z,'$C$ ')} stanno sulla stessa retta. Quanto vale $k$?`,
   finale:{tipo:'num',giusta:''+k,errori:[[''+r,`Questa è la variazione da $A$ a $C$: aggiungila alla coordinata di $A$.`],[fr(w=='y'?b*v+u*q:a*q+u*v,w=='y'?v:q),'Hai scambiato i due spostamenti: la pendenza è verticale fratto orizzontale.'],[''+(w=='y'?b-r:a-r),'Controlla il segno della variazione da $A$ a $C$.'],[''+(w=='y'?d+r:c+r),'Hai contato da $A$ ma aggiunto a $B$.']]},
   passi:[{domanda:'Qual è la pendenza della retta $AB$?'.replace('$AB$','per $A$ e $B$'),campo:{tipo:'num',giusta:m,errori:[[fr(q,v),'La variazione verticale sta sopra.'],[fr(-v,q),'Prendi le differenze nello stesso ordine.']]},aiuto:`Da $A$ a $B$: $${q}$ in orizzontale e $${v}$ in verticale.`,fatto:`$m=${m}$`},
    w=='y'?{domanda:'Quanto vale la variazione orizzontale da $A$ a $C$?',campo:{tipo:'num',giusta:''+u,errori:[[''+-u,'Ascissa di $C$ meno ascissa di $A$.'],[''+(X-c),'Questa è la variazione da $B$: parti da $A$.']]},aiuto:`$${X}-${p(a)}$.`,fatto:`Da $A$ a $C$: $${u}$ in orizzontale`}
     :{domanda:'Quanto vale la variazione verticale da $A$ a $C$?',campo:{tipo:'num',giusta:''+u,errori:[[''+-u,'Ordinata di $C$ meno ordinata di $A$.'],[''+(Z-d),'Questa è la variazione da $B$: parti da $A$.']]},aiuto:`$${Z}-${p(b)}$.`,fatto:`Da $A$ a $C$: $${u}$ in verticale`},
    {domanda:`Con la stessa pendenza $${m}$, quanto vale l’altra variazione da $A$ a $C$?`,campo:{tipo:'num',giusta:''+r,errori:[[''+-r,'Controlla il segno.'],[w=='y'?fr(u*q,v):fr(u*v,q),w=='y'?'Verticale = pendenza per orizzontale.':'Orizzontale = verticale diviso pendenza.']]},aiuto:w=='y'?`$${p(m)}·${p(u)}$.`:`Un numero che moltiplicato per $${m}$ dà $${u}$.`,fatto:`L’altra variazione è $${r}$`}],
   aiuti:['Su una retta la pendenza è la stessa tra due punti qualsiasi.',`Da $A$ a $B$ la pendenza è $${m}$: deve essere uguale da $A$ a $C$.`,`Da $A$ a $C$ la variazione ${w=='y'?'orizzontale':'verticale'} è $${u}$, quindi l’altra è $${r}$.`],
   soluzione:[`Pendenza tra $A$ e $B$: $${p(v)}/${p(q)}${m==`${v}/${q}`?'':'='+m}$`,w=='y'?`$k=${b}+${p(m)}·${p(u)}=${k}$`:`$k=${a}+${p(u)}:${p(m)}=${k}$`],
   grafico:{curve:[x=>b+v/q*(x-a)],nome:'Grafico della retta',punti:[[a,b],[c,d],[X,Z]],finestra:fin([a,c,X,0],[b,d,Z,0])}}}});

P.push({id:'esplicita',cap:3,livello:1,nome:'Ricavare la y',che:'Da un’equazione in x e y alla forma y = mx + b',mini:'2x+3y=6',
 varianti(){const L=[];for(const a of da(-6,6))for(const b of[-5,-4,-3,-2,2,3,4,5])for(const c of da(-12,12))if(a&&c&&mcd(mcd(a,b),c)==1&&Math.abs(a)!=Math.abs(b))L.push({a,b,c});return mescola(L,220)},
 crea({a,b,c}){const m=fr(-a,b),q=fr(c,b),R=lin(m,q),E=eq(a,b,c),ax=pol([a,0]),by=pol([b,0],'y'),d=pol([-a,c]);
  return{testo:`Scrivi l’equazione $${E}$ nella forma $y=mx+b$.`,
   finale:{tipo:'esp',prima:Y,giusta:R,forma:'sviluppata',errori:[[lin(opp(m),q),`Quando $${ax}$ passa a destra cambia segno.`],[lin(m,''+c),`Devi dividere per $${b}$ tutti i termini, anche $${c}$.`],[lin(''+-a,q),`Devi dividere per $${b}$ tutti i termini, anche quello con la $x$.`],[d,`Devi ancora dividere per $${b}$.`],...(b<0?[[lin(opp(m),opp(q)),`Stai dividendo per un numero negativo, $${b}$: tutti i segni cambiano.`],[lin(m,opp(q)),`Controlla il segno di $${c}$ diviso $${b}$.`]]:[])]},
   passi:[{domanda:`Lascia a sinistra solo $${by}$. Che cosa c’è a destra?`,campo:{tipo:'esp',giusta:d,forma:'sviluppata',errori:[[pol([a,c]),`$${ax}$ passa dall’altra parte: cambia segno.`]]},aiuto:`Togli $${ax}$ da tutti e due i membri.`,fatto:`$${by}=${d}$`},
    {domanda:`Dividi per $${b}$. Quanto vale il coefficiente di $x$?`,campo:{tipo:'num',giusta:m,errori:[[opp(m),'Controlla il segno.'],[fr(b,-a),'È al contrario.']]},aiuto:`$${-a}$ diviso $${b}$.`,fatto:`$m=${m}$`}],
   aiuti:[`Isola $${by}$: porta il termine con la $x$ dall’altra parte.`,`$${by}=${d}$.`,`Ora dividi per $${b}$ ogni termine a destra.`],
   soluzione:[`$${by}=${d}$`,`$y=${R}$`],
   chiusura:`La retta ha pendenza $${m}$ e taglia l’asse $y$ in $${q}$.`}}});

P.push({id:'disegna',cap:3,livello:1,nome:'Disegna la retta',che:'Spostare due punti fino alla retta giusta',mini:'y=-2x+3',
 varianti(){const L=[];for(const[v,q]of[[1,1],[2,1],[3,1],[1,2],[3,2],[1,3],[2,3],[-1,1],[-2,1],[-3,1],[-1,2],[-3,2],[-1,3],[-2,3]])for(const b of da(-5,5)){if(v==1&&q==1&&!b)continue;const n=da(-6,6).filter(x=>x%q==0&&Math.abs(v*x/q+b)<=7).length;if(n>2&&Math.abs(b+v)<=7)L.push({v,q,b})}return mescola(L,130)},
 crea({v,q,b}){const m=fr(v,q),R=lin(m,''+b);
  return{testo:`Sposta i due punti in modo che la retta sia $y=${R}$.`,
   finale:{tipo:'grafico',curva:'retta',m:v/q,b,mosse:[[0,b],[q,b+v]]},
   passi:[{domanda:'In quale punto la retta taglia l’asse $y$? Scrivi la sua ordinata.',campo:{tipo:'num',giusta:''+b,errori:[[m,'Quella è la pendenza.'],[''+-b,'Il segno davanti al numero fa parte del numero.']]},aiuto:'Metti $x=0$ nell’equazione.',fatto:`La retta passa per ${pt(0,b)}`},
    {domanda:`Da lì vai a destra di ${q}. Di quanto sali? Se scendi, scrivi un numero negativo.`,campo:{tipo:'num',giusta:''+v,errori:[[''+-v,'Guarda il segno della pendenza.'],...(q>1?[[m,`Questo vale per 1 a destra. Qui vai a destra di ${q}.`]]:[])]},aiuto:`La pendenza è $${m}$: moltiplicala per ${q}.`,fatto:`La retta passa anche per ${pt(q,b+v)}`}],
   aiuti:['Metti il punto rosso dove la retta taglia l’asse $y$: è il valore per $x=0$.',`Il punto rosso va in ${pt(0,b)}. La pendenza è $${m}$.`,`Dal punto rosso vai a destra di ${q} e ${v>0?'sali':'scendi'} di ${Math.abs(v)}: lì va il punto blu.`],
   soluzione:[`Per $x=0$ si ha $y=${b}$: un punto è ${pt(0,b)}`,`La pendenza è $${m}$: a destra di ${q} e ${v>0?'in alto':'in basso'} di ${Math.abs(v)}`,`Un altro punto è ${pt(q,b+v)}`],
   chiusura:'Due punti qualsiasi della retta vanno bene: la retta che li unisce è la stessa.'}}});

const PEND=[[1,1],[2,1],[3,1],[1,2],[3,2],[1,3],[2,3],[-1,1],[-2,1],[-3,1],[-1,2],[-3,2],[-1,3],[-2,3],[4,1],[-4,1]];
P.push({id:'due-punti',cap:4,livello:2,nome:'La retta per due punti',che:'Prima la pendenza, poi il termine noto',mini:'y-y₁=m(x-x₁)',
 varianti(){const L=[];for(const[v,q]of PEND)for(const b of da(-9,9))for(const i of da(-3,3))for(const j of[i+1,i+2,i+3]){const[x,z]=[i*q,j*q],[y,w]=[v*i+b,v*j+b];if(b&&x&&z&&y&&w&&Math.abs(x)<=8&&Math.abs(z)<=8&&Math.abs(y)<=10&&Math.abs(w)<=10)L.push({x,y,z,w})}return mescola(L,220)},
 crea({x,y,z,w}){const u=z-x,v=w-y,m=fr(v,u),b=y-v/u*x,R=lin(m,''+b),mi=fr(u,v);
  return{testo:`Trova l’equazione della retta che passa per ${pt(x,y)} e ${pt(z,w)}.`,
   finale:{tipo:'esp',prima:Y,giusta:R,forma:'sviluppata',errori:[[lin(m,''+y),`$${y}$ è la $y$ per $x=${x}$, non per $x=0$.`],[lin(m,''+w),`$${w}$ è la $y$ per $x=${z}$, non per $x=0$.`],[lin(m,fr(y*u+v*x,u)),`Il termine noto è $${y}-${p(m)}·${p(x)}$: controlla il segno.`],[lin(mi,fr(y*v-u*x,v)),'La pendenza è al contrario: la variazione verticale va sopra.'],[lin(opp(m),fr(y*u+v*x,u)),'La pendenza ha il segno opposto: prendi le differenze nello stesso ordine.']]},
   passi:[{domanda:'Qual è la pendenza?',campo:{tipo:'num',giusta:m,errori:[[mi,'La variazione verticale va sopra.'],[opp(m),'Prendi le differenze nello stesso ordine.']]},aiuto:`$(${w}-${p(y)})/(${z}-${p(x)})$.`,fatto:`$m=${m}$`},
    {domanda:`Metti nell’equazione $y=${lin(m,'0')}+b$ le coordinate di ${pt(x,y)}. Quanto vale $b$?`,campo:{tipo:'num',giusta:''+b,errori:[[''+y,`Manca la parte $${p(m)}·${p(x)}$.`],[fr(y*u+v*x,u),'Controlla il segno.']]},aiuto:`$${y}=${p(m)}·${p(x)}+b$.`,fatto:`$b=${b}$`}],
   aiuti:['Comincia dalla pendenza: variazione verticale fratto variazione orizzontale.',`La pendenza è $${m}$. L’equazione è $y=${lin(m,'0')}+b$, con $b$ da trovare.`,`Sostituisci un punto: per $x=${x}$ deve venire $y=${y}$.`],
   soluzione:[`$m=(${w}-${p(y)})/(${z}-${p(x)})=${m}$`,`$b=${y}-${p(m)}·${p(x)}=${b}$`,`$y=${R}$`],
   grafico:{curve:[t=>b+v/u*t],nome:'Grafico della retta',punti:[[x,y],[z,w]],finestra:fin([x,z,0],[y,w,b,0])},
   chiusura:`Controlla con l’altro punto: per $x=${z}$ l’equazione dà $${p(m)}·${p(z)}${seg(b)}=${w}$.`}}});

P.push({id:'perpendicolare',cap:5,livello:2,nome:'Parallela o perpendicolare',che:'La retta per un punto con la direzione giusta',mini:'m₁·m₂=-1',
 varianti(){const L=[];for(const[v,q]of PEND)if(Math.abs(v)!=q)for(const c of da(-5,5))for(const t of['par','per'])for(const x of da(-6,6))for(const y of da(-6,6)){const[V,Q]=t=='par'?[v,q]:[-q,v],b=y-V*x/Q;if(c&&x&&y&&Number.isInteger(b)&&Math.abs(b)<=12&&b!=c&&v*x/q+c!=y)L.push({t,v,q,c,x,y})}return mescola(L,220)},
 crea({t,v,q,c,x,y}){const m=fr(v,q),r=fr(-q,v),n=t=='par'?m:r,B=k=>fr(...((a,b)=>[y*b-a*x,b])(...(k.split('/').map(Number).concat(1).slice(0,2)))),b=B(n),R=lin(n,b),D=lin(m,''+c);
  return{testo:`Trova la retta ${t=='par'?'parallela':'perpendicolare'} a $y=${D}$ che passa per ${pt(x,y)}.`,
   finale:{tipo:'esp',prima:Y,giusta:R,forma:'sviluppata',errori:t=='par'?[[lin(m,''+c),'Questa è la retta di partenza, che non passa per il punto dato.'],[lin(r,B(r)),'Questa è la perpendicolare. Due rette parallele hanno la stessa pendenza.'],[lin(m,''+y),`$${y}$ è la $y$ per $x=${x}$, non per $x=0$.`]]:[[lin(m,B(m)),'Questa è la parallela. Per la perpendicolare la pendenza cambia.'],[lin(opp(m),B(opp(m))),'Non basta cambiare il segno della pendenza: va anche capovolta.'],[lin(opp(r),B(opp(r))),'Hai capovolto la pendenza, ma manca il cambio di segno: il prodotto delle due pendenze deve fare $-1$.'],[lin(r,''+c),'La pendenza è giusta. Il termine noto però va calcolato con il punto dato.'],[lin(r,''+y),`$${y}$ è la $y$ per $x=${x}$, non per $x=0$.`]]},
   passi:[{domanda:`La retta data ha pendenza $${m}$. Qual è la pendenza di quella che cerchi?`,campo:{tipo:'num',giusta:n,errori:t=='par'?[[r,'Questa è la pendenza della perpendicolare.']]:[[m,'Con la stessa pendenza le rette sono parallele.'],[opp(m),'Devi anche capovolgere la frazione.'],[opp(r),'Devi anche cambiare il segno.']]},aiuto:t=='par'?'Due rette parallele hanno la stessa pendenza.':'Capovolgi la pendenza e cambia il segno: il prodotto delle due deve fare $-1$.',fatto:`La pendenza è $${n}$`},
    {domanda:`La retta è $y=${lin(n,'0')}+b$ e passa per ${pt(x,y)}. Quanto vale $b$?`,campo:{tipo:'num',giusta:b,errori:[[''+y,`Manca la parte $${p(n)}·${p(x)}$.`],[opp(b),'Controlla il segno.']]},aiuto:`$${y}=${p(n)}·${p(x)}+b$.`,fatto:`$b=${b}$`}],
   aiuti:[t=='par'?'Rette parallele: stessa pendenza.':'Rette perpendicolari: il prodotto delle pendenze è $-1$.',`La pendenza che ti serve è $${n}$.`,`Metti il punto in $y=${lin(n,'0')}+b$: $${y}=${p(n)}·${p(x)}+b$.`],
   soluzione:[t=='par'?`La pendenza è la stessa: $${n}$`:`La pendenza è l’opposto del reciproco: $${p(m)}·${p(n)}=-1$`,`$b=${y}-${p(n)}·${p(x)}=${b}$`,`$y=${R}$`],
   chiusura:t=='par'?'Le due rette hanno la stessa pendenza e termini noti diversi: non si incontrano mai.':'Le due rette si incontrano formando un angolo retto.'}}});

P.push({id:'parametro',cap:6,livello:2,nome:'Un sistema con il parametro',che:'Nessuna soluzione o infinite soluzioni?',mini:'2x+3y=5',
 varianti(){const L=[];for(const a of da(1,5))for(const b of da(-5,5))for(const c of da(-7,7))for(const n of[2,3,4,-1,-2])if(b&&c&&Math.abs(b)!=a&&mcd(mcd(a,b),c)==1)for(const t of['no','inf']){if(t=='inf')L.push({t,a,b,c,n});else for(const d of[c*n+1,c*n-2,c*n+5])if(d)L.push({t,a,b,c,n,d})}return mescola(L,220)},
 crea({t,a,b,c,n,d}){const no=t=='no',k=no?n*a:n*c,E=eq(a,b,c),F=no?`kx${seg(pol([n*b,0],'y'))}=${d}`:eq(n*a,n*b,'k');
  return{testo:`Per quale valore di $k$ il sistema ${no?'non ha soluzioni':'ha infinite soluzioni'}? ${sis(E,F)}`,
   finale:{tipo:'num',giusta:''+k,errori:no?[[''+a,`Le $y$ hanno coefficienti $${b}$ e $${n*b}$: per avere rette parallele i coefficienti devono essere in proporzione, non uguali.`],[''+-n*a,'Controlla il segno del numero per cui è moltiplicata la prima equazione.'],[fr(d*a,c),`Hai usato i termini noti. Guarda i coefficienti di $y$: $${b}$ e $${n*b}$.`]]:[[''+c,`La seconda equazione è la prima moltiplicata per $${n}$: anche $${c}$ va moltiplicato.`],[''+-n*c,'Controlla il segno.']]},
   passi:[{domanda:'Per quale numero devi moltiplicare il coefficiente di $y$ della prima equazione per avere quello della seconda?',campo:{tipo:'num',giusta:''+n,errori:[[fr(1,n),'È al contrario: dalla prima alla seconda.'],[''+-n,'Controlla il segno.'],[''+(n*b-b),'Non chiederti quanto aggiungere, ma per quanto moltiplicare.']]},aiuto:`$${b}$ per quanto fa $${n*b}$?`,fatto:`Il fattore è $${n}$`},
    {domanda:no?'Se anche i coefficienti di $x$ seguono questo fattore, ma i termini noti no, le rette sono parallele e diverse. Quante soluzioni ha allora il sistema?':'Se tutti i termini seguono questo fattore, le due equazioni danno la stessa retta. Quante soluzioni ha allora il sistema?',campo:{tipo:'scelta',opzioni:[['Nessuna',no||'La retta è una sola: tutti i suoi punti vanno bene.'],['Una','Una sola soluzione si ha quando le rette si tagliano in un punto.'],['Infinite',!no||'Due rette parallele diverse non hanno punti in comune.']]},aiuto:'Ogni soluzione è un punto che sta su tutte e due le rette.',fatto:no?'Rette parallele: nessuna soluzione':'Stessa retta: infinite soluzioni'}],
   aiuti:[no?'Il sistema non ha soluzioni quando le due rette sono parallele e diverse.':'Il sistema ha infinite soluzioni quando le due equazioni danno la stessa retta.',`Confronta i coefficienti di $y$: $${b}·${p(n)}=${n*b}$.`,no?`Anche il coefficiente di $x$ deve essere moltiplicato per $${n}$.`:`Anche il termine noto deve essere moltiplicato per $${n}$.`],
   soluzione:[`Da $${b}$ a $${n*b}$ si moltiplica per $${n}$`,no?`$k=${p(a)}·${p(n)}=${k}$`:`$k=${p(c)}·${p(n)}=${k}$`,no?`I termini noti non seguono lo stesso fattore: $${p(c)}·${p(n)}=${c*n}$, e non $${d}$. Le rette sono parallele e diverse`:'Le due equazioni hanno le stesse soluzioni'],
   chiusura:no?'Per tutti gli altri valori di $k$ le rette si tagliano e la soluzione è una sola.':'Per tutti gli altri valori di $k$ le rette sono parallele e il sistema non ha soluzioni.'}}});

const xy=(x,y,ex=[],ey=[])=>({tipo:'multi',campi:[{nome:'$x$',giusta:''+x,errori:[...ex,...(x!=y?[[''+y,'questo è il valore di $y$.']]:[]),[''+-x,'controlla il segno.']]},{nome:'$y$',giusta:''+y,errori:[...ey,...(x!=y?[[''+x,'questo è il valore di $x$.']]:[]),[''+-y,'controlla il segno.']]}]});
P.push({id:'sostituzione',cap:7,livello:1,nome:'Il metodo di sostituzione',che:'Mettere un’equazione dentro l’altra',mini:'3x-2(x+4)=1',
 varianti(){const L=[];for(const m of[-3,-2,-1,1,2,3])for(const x of da(-5,5))for(const y of da(-6,6))for(const a of da(-4,5))for(const b of[-3,-2,2,3]){const q=y-m*x;if(a&&x&&y&&q&&x!=y&&a+b*m&&Math.abs(q)<=9&&Math.abs(a*x+b*y)<=25)L.push({m,q,a,b,x,y})}return mescola(L,220)},
 crea({m,q,a,b,x,y}){const r=a*x+b*y,k=a+b*m,G=pol([m,q]),E=eq(a,b,r),S=`${pol([a,0])}${seg(b)}(${G})`,T=pol([k,b*q]);
  return{testo:`Risolvi il sistema. ${sis(`y=${G}`,E)}`,
   finale:xy(x,y),
   passi:[{domanda:`Nella seconda equazione metti $${G}$ al posto di $y$. A sinistra ottieni $${S}$: sviluppa e riduci.`,campo:{tipo:'esp',giusta:T,forma:'sviluppata',errori:[[pol([k,q]),`$${b}$ moltiplica tutta la parentesi, anche $${q}$.`],[pol([k,-b*q]),`Controlla il segno di $${p(b)}·${p(q)}$.`],[pol([a-b*m,b*q]),`Controlla il segno di $${p(b)}·${p(pol([m,0]))}$.`]]},aiuto:`$${p(b)}·${p(pol([m,0]))}=${pol([b*m,0])}$ e $${p(b)}·${p(q)}=${b*q}$.`,fatto:`$${T}=${r}$`},
    {domanda:'Quanto vale $x$?',campo:{tipo:'num',giusta:''+x,errori:[[fr(r+b*q,k),`Quando $${b*q}$ passa a destra cambia segno.`]]},aiuto:`$${pol([k,0])}=${r-b*q}$.`,fatto:`$x=${x}$`}],
   aiuti:['La prima equazione dice già quanto vale $y$: usala nella seconda.',`Metti la parentesi: $${S}=${r}$.`,`Dopo i calcoli resta $${pol([k,0])}=${r-b*q}$. Trovata $x$, la $y$ viene dalla prima equazione.`],
   soluzione:[`$${S}=${r}$`,`$${T}=${r}$, quindi $x=${x}$`,`$y=${p(m)}·${p(x)}${seg(q)}=${y}$`],
   grafico:{curve:[t=>m*t+q,t=>(r-a*t)/b],nome:'Le due rette del sistema',punti:[[x,y]],finestra:fin([x-2,x+2,0],[y-3,y+3,0])},
   chiusura:`Controlla nella seconda equazione: $${p(a)}·${p(x)}+${p(b)}·${p(y)}=${r}$. Il punto ${pt(x,y)} sta su tutte e due le rette.`}}});

P.push({id:'trova-errore',cap:7,livello:2,nome:'Trova l’errore',che:'Tre modi tipici di sbagliare un sistema',mini:'5x-2(x+3)=9',guidato:true,
 varianti(){const A=[],B=[],C=[];for(const x of da(-5,6))for(const y of da(-5,6)){if(!x||!y||x==y)continue;for(const a of da(3,6))for(const b of[2,3])for(const m of[1,2]){const q=y-m*x;if(q>0&&q<=9&&a-b*m>0)A.push({t:'parentesi',x,y,a,b,m,q})}
   for(const a of da(1,4))for(const b of da(3,6))for(const d of da(1,2))B.push({t:'sottrai',x,y,a,b,d});for(const a of[1,2])for(const b of[1,3])for(const n of[2,3])for(const d of da(3,7))if(d!=a*n&&a!=b)C.push({t:'moltiplica',x,y,a,b,n,d})}
  return[A,B,C].flatMap(L=>mescola(L,60)).filter(Boolean)},
 crea(v){const{t,x,y,a,b}=v;let S,righe,k,perche,chi,sol;const Q='Questo passaggio segue bene da quello prima: l’errore è già successo.',I='Questa riga usa bene le equazioni del sistema.';let buone;
  if(t=='parentesi'){const{m,q}=v,r=a*x-b*y,G=pol([m,q]);S=[`y=${G}`,eq(a,-b,r)];righe=[`$${a}x-${b}(${G})=${r}$`,`$${a}x-${pol([b*m,0])}+${b*q}=${r}$`,`$${pol([a-b*m,0])}=${r-b*q}$`];k=1;buone=[I,0,Q];perche=`Il meno davanti alla parentesi cambia tutti i segni: $-${b}·${q}=-${b*q}$, non $+${b*q}$.`;
   chi=['La sostituzione va bene. Sviluppa di nuovo la parentesi.',`$-${b}(${G})=${pol([-b*m,-b*q])}$.`,`Ottieni $${pol([a-b*m,0])}=${r+b*q}$.`];sol=[`$${a}x-${b}(${G})=${r}$`,`$${pol([a-b*m,-b*q])}=${r}$, quindi $x=${x}$`,`$y=${p(m)}·${p(x)}+${q}=${y}$`]}
  if(t=='sottrai'){const{d}=v,c=a*x+b*y,f=a*x-d*y,by=pol([b,0],'y'),dy=pol([d,0],'y');S=[eq(a,b,c),eq(a,-d,f)];righe=['Le due equazioni hanno lo stesso termine con la $x$: le sottraggo',`$${by}-${dy}=${c}-${p(f)}$`,`$${pol([b-d,0],'y')}=${c-f}$`];k=1;buone=['L’idea è buona: sottraendo, la $x$ sparisce.',0,Q];perche=`Si toglie $-${dy}$, e togliere un numero negativo vuol dire aggiungere: $${by}+${dy}$.`;
   chi=['Metti tra parentesi l’equazione che sottrai.',`$${by}-(-${dy})=${by}+${dy}$.`,`Ottieni $${pol([b+d,0],'y')}=${c-f}$. Trovata $y$, sostituiscila nella prima equazione.`];sol=[`$${by}+${dy}=${c}-${p(f)}$`,`$${pol([b+d,0],'y')}=${c-f}$, quindi $y=${y}$`,`$${pol([a,0])}=${c}-${p(b)}·${p(y)}=${c-b*y}$, quindi $x=${x}$`]}
  if(t=='moltiplica'){const{n,d}=v,c=a*x+b*y,f=d*x+n*b*y,E=eq(n*a,n*b,c);S=[eq(a,b,c),eq(d,n*b,f)];righe=[`Moltiplico la prima equazione per ${n}, così le $y$ hanno lo stesso coefficiente`,`$${E}$`,`Sottraggo dalla seconda: $${pol([d-n*a,0])}=${f}-${p(c)}$`];k=1;buone=['L’idea è buona: poi le $y$ si eliminano.',0,Q];perche=`Anche il secondo membro va moltiplicato per ${n}: diventa $${n*c}$, non $${c}$.`;
   chi=[`Moltiplica per ${n} ogni termine della prima equazione.`,`$${eq(n*a,n*b,n*c)}$.`,`Sottraendo dalla seconda ottieni $${pol([d-n*a,0])}=${f-n*c}$.`];sol=[`$${eq(n*a,n*b,n*c)}$`,`Sottraendo dalla seconda: $${pol([d-n*a,0])}=${f-n*c}$, quindi $x=${x}$`,`$${pol([b,0],'y')}=${c}-${p(a)}·${p(x)}=${c-a*x}$, quindi $y=${y}$`]}
  return{testo:`Questa soluzione del sistema contiene un errore. Trovalo, poi risolvi tu il sistema. ${sis(...S)}`,
   finale:{...xy(x,y),domanda:'Ora risolvi tu il sistema.'},
   passi:[{domanda:'In quale riga si sbaglia? Toccala.',campo:{tipo:'scelta',righe:true,opzioni:righe.map((r,i)=>[r,i==k||buone[i]])},aiuto:'Rifai ogni passaggio e controlla i segni e tutti e due i membri.',fatto:perche}],
   aiuti:chi,soluzione:sol,chiusura:'Sostituisci la coppia trovata in tutte e due le equazioni: così un errore si vede subito.'}}});

P.push({id:'riduzione',cap:8,livello:2,nome:'Il metodo di riduzione',che:'Eliminare un’incognita',mini:'2(3x+2y)=2·7',
 varianti(){const L=[];for(const a of da(2,6))for(const b of da(-5,5))for(const c of da(2,6))for(const d of da(-5,5))for(const x of da(-5,5))for(const y of da(-5,5)){if(Math.abs(b)<2||Math.abs(d)<2||Math.abs(b)==Math.abs(d)||!x||!y||x==y)continue;if(a*d-b*c&&a!=c&&Math.abs(a*x+b*y)<=30&&Math.abs(c*x+d*y)<=30&&mcd(mcd(a,b),a*x+b*y)==1&&mcd(mcd(c,d),c*x+d*y)==1)L.push({a,b,c,d,x,y})}return mescola(L,220)},
 crea({a,b,c,d,x,y}){const e=a*x+b*y,f=c*x+d*y,g=mcd(b,d),n=Math.abs(d)/g,k=Math.abs(b)/g,som=b*d<0,s=som?1:-1,A=n*a+s*k*c,N=n*e+s*k*f;
  const E1=eq(n*a,n*b,n*e),E2=eq(k*c,k*d,k*f),mol=(n,q)=>n==1?`lascia la ${q} com’è`:`moltiplica la ${q} per ${n}`;
  return{testo:`Risolvi il sistema. ${sis(eq(a,b,e),eq(c,d,f))}`,finale:xy(x,y),
   passi:[{domanda:`Per eliminare la $y$, ${mol(n,'prima equazione')} e ${mol(k,'seconda')}. Poi ${som?'somma':'sottrai la seconda dalla prima'}. Quale equazione resta?`,campo:{tipo:'multi',campi:[{nome:'coefficiente di $x$'.replace('$x$','x'),giusta:''+A,errori:[[''+(n*a-s*k*c),som?'qui le equazioni si sommano.':'qui le equazioni si sottraggono.']]},{nome:'secondo membro',giusta:''+N,errori:[[''+(n*e-s*k*f),som?'anche i secondi membri si sommano.':'attento ai segni quando sottrai.'],[''+(e+s*f),'anche i secondi membri vanno moltiplicati.']]}]},aiuto:`Le due equazioni diventano $${E1}$ e $${E2}$.`,fatto:`$${pol([A,0])}=${N}$`},
    {domanda:'Quanto vale $x$?',campo:{tipo:'num',giusta:''+x},aiuto:`Dividi $${N}$ per $${A}$.`,fatto:`$x=${x}$`}],
   aiuti:[`I coefficienti di $y$ sono $${b}$ e $${d}$: falli diventare ${som?'opposti':'uguali'}.`,`Ottieni $${E1}$ e $${E2}$.`,`${som?'Somma':'Sottrai'}: $${pol([A,0])}=${N}$. Poi metti la $x$ in una delle due equazioni.`],
   soluzione:[`$${E1}$ e $${E2}$`,`${som?'Sommando':'Sottraendo'}: $${pol([A,0])}=${N}$, quindi $x=${x}$`,`$${pol([b,0],'y')}=${e}-${p(a)}·${p(x)}=${b*y}$, quindi $y=${y}$`],
   chiusura:`Controlla nella seconda equazione: $${p(c)}·${p(x)}+${p(d)}·${p(y)}=${f}$.`}}});

P.push({id:'biglietti',cap:8,livello:2,nome:'Quanti biglietti?',che:'Un problema con due incognite',mini:'x+y=120',
 varianti(){const L=[];for(const a of[8,9,10,12,15])for(const b of[4,5,6,7])for(const x of da(20,95,5))for(const y of da(15,80,5))if(a-b>1&&x!=y)L.push({a,b,x:x+(x*y)%4,y:y+(a*x)%3});return mescola(L.filter(v=>v.x!=v.y),120)},
 crea({a,b,x,y}){const N=x+y,T=a*x+b*y;
  return{testo:`Per uno spettacolo si vendono ${N} biglietti: quelli interi costano ${a} €, quelli ridotti ${b} €. L’incasso è di ${T} €. Quanti biglietti di ciascun tipo sono stati venduti?`,
   finale:{tipo:'multi',campi:[{nome:'Interi',giusta:''+x,errori:[[''+y,'questi sono i ridotti.'],[''+N/2,'i due tipi non sono in parti uguali.']]},{nome:'Ridotti',giusta:''+y,errori:[[''+x,'questi sono gli interi.'],[''+N/2,'i due tipi non sono in parti uguali.']]}]},
   passi:[{domanda:`Chiama $x$ gli interi e $y$ i ridotti: $x+y=${N}$. Scrivi l’incasso usando $x$ e $y$.`,campo:{tipo:'fun',lettere:['x','y'],giusta:`${a}x+${b}y`,errori:[[`${b}x+${a}y`,'Hai scambiato i due prezzi.'],['x+y','Questo è il numero di biglietti: ogni biglietto va moltiplicato per il suo prezzo.'],[`${a+b}(x+y)`,'Ogni biglietto ha un prezzo solo: intero o ridotto.']]},aiuto:`$x$ biglietti da ${a} € danno $${a}x$ euro.`,fatto:`$${a}x+${b}y=${T}$`},
    {domanda:`Se tutti i ${N} biglietti fossero ridotti, quanti euro mancherebbero per arrivare a ${T}?`,campo:{tipo:'num',giusta:''+(T-b*N),errori:[[''+b*N,'Questo è l’incasso con tutti i biglietti ridotti: quanto manca?']]},aiuto:`$${T}-${b}·${N}$.`,fatto:`Mancherebbero $${T-b*N}$ euro: ogni intero ne aggiunge $${a-b}$`}],
   aiuti:['Ci sono due informazioni, il numero di biglietti e l’incasso: scrivi un’equazione per ciascuna.',`$x+y=${N}$ e $${a}x+${b}y=${T}$.`,`Moltiplica la prima per ${b} e sottraila dalla seconda: resta $${a-b}x=${T-b*N}$.`],
   soluzione:[`$x+y=${N}$ e $${a}x+${b}y=${T}$`,`Sottraendo ${b} volte la prima: $${a-b}x=${T-b*N}$, quindi $x=${x}$`,`$y=${N}-${x}=${y}$`],
   chiusura:`Controllo: $${a}·${x}+${b}·${y}=${T}$.`}}});

const RUM=[[1,-1,0],[-1,2,-1],[0,1,-1],[1,0,-1],[-1,0,1],[2,-1,-1]],XS=[[1,2,3,5,6,7],[0,2,4,6,8,10],[1,3,5,7,8,9],[2,3,4,8,10,12]];
P.push({id:'tendenza',cap:9,livello:2,nome:'La retta di tendenza',che:'Il metodo dei due gruppi',mini:'y=1.5x+4',
 varianti(){const L=[];for(const i of da(0,3))for(const m of['1','2','3','-1','-2','1/2','3/2','-1/2'])for(const b of da(1,20))for(const r of da(0,5)){const s=(r+b)%6,X=XS[i],g=[0,1].map(k=>(X[3*k]+X[3*k+1]+X[3*k+2])/3),V=g.map(x=>val(m,x)+b);if(V.every(y=>Number.isInteger(y)&&y>=3&&y<=30)&&r!=s)L.push({i,m,b,r,s})}return mescola(L,200)},
 crea({i,m,b,r,s}){const X=XS[i],g=[0,1].map(k=>(X[3*k]+X[3*k+1]+X[3*k+2])/3),[u,v]=g.map(x=>val(m,x)+b),D=X.map((x,j)=>j<3?u+RUM[r][j]:v+RUM[s][j-3]),R=lin(m,''+b),md=(a,k)=>a.slice(3*k,3*k+3).join('+');
  return{testo:'La tabella contiene sei misure. Trova la retta di tendenza con il metodo dei due gruppi: i primi tre punti formano un gruppo, gli ultimi tre l’altro, e la retta passa per i due punti delle medie.',tabella:[['$x$',...X],['$y$',...D]],
   finale:{tipo:'esp',prima:Y,giusta:R,forma:'sviluppata',errori:[[lin(m,''+u),`$${u}$ è la $y$ media del primo gruppo, non il valore per $x=0$.`],[lin(fr(...((a,c)=>[c,a])(...m.split('/').map(Number).concat(1).slice(0,2))),''+b),'La pendenza è al contrario.'],[lin(fr(D[5]-D[0],X[5]-X[0]),fr(D[0]*(X[5]-X[0])-(D[5]-D[0])*X[0],X[5]-X[0])),'Hai usato il primo e l’ultimo dato. Usa i punti delle medie dei due gruppi.']]},
   passi:[{domanda:'Calcola il punto delle medie del primo gruppo.',campo:xy(g[0],u),aiuto:`$(${md(X,0)})/3$ e $(${md(D,0)})/3$.`,fatto:`Primo gruppo: ${pt(g[0],u)}`},
    {domanda:'E quello del secondo gruppo.',campo:xy(g[1],v),aiuto:`$(${md(X,1)})/3$ e $(${md(D,1)})/3$.`,fatto:`Secondo gruppo: ${pt(g[1],v)}`},
    {domanda:'Qual è la pendenza della retta per questi due punti?',campo:{tipo:'num',giusta:m,errori:[[fr(g[1]-g[0],v-u),'La variazione verticale va sopra.'],[opp(m),'Controlla il segno.']]},aiuto:`$(${v}-${u})/(${g[1]}-${g[0]})$.`,fatto:`$m=${m}$`}],
   aiuti:['Per ogni gruppo fai la media delle $x$ e la media delle $y$: ottieni due punti.',`I due punti delle medie sono ${pt(g[0],u)} e ${pt(g[1],v)}.`,`La pendenza è $${m}$. Per il termine noto usa uno dei due punti.`],
   soluzione:[`Punti delle medie: ${pt(g[0],u)} e ${pt(g[1],v)}`,`$m=(${v}-${u})/(${g[1]}-${g[0]})=${m}$`,`$b=${u}-${p(m)}·${g[0]}=${b}$`,`$y=${R}$`],
   grafico:{curve:[x=>val(m,x)+b],nome:'I dati e la retta di tendenza',punti:X.map((x,j)=>[x,D[j]]),libero:true,finestra:fin(X,[...D,0],1)},
   chiusura:`Con questa retta puoi fare una stima: per $x=${X[3]-1}$ dà $y=${fr(...((a,c)=>[a*(X[3]-1)+b*c,c])(...m.split('/').map(Number).concat(1).slice(0,2)))}$.`}}});

const STORIE=[{chi:'Due abbonamenti a una piscina',u:'ingresso',cosa:'ingressi in un mese',f:'al mese'},{chi:'Due tariffe per una bici a noleggio',u:'ora',cosa:'ore di noleggio',f:'fissi'},{chi:'Due corrieri per una spedizione',u:'kg',cosa:'chilogrammi del pacco',f:'fissi'},{chi:'Due noleggi di un furgone',u:'chilometro',cosa:'chilometri percorsi',f:'fissi'}];
P.push({id:'tariffa',cap:10,livello:2,nome:'Quale tariffa conviene?',che:'Confrontare due rette e trovare da dove cambia',mini:'5+3x>17+x',
 varianti(){const L=[];for(const s of da(0,3))for(const a of da(2,7))for(const b of da(1,5))for(const f of da(0,12,2))for(const x of da(3,15))for(const t of['A','B'])if(a-b>0&&f+(a-b)*x<=60)L.push({s,a,b,f,x,t});return mescola(L,200)},
 crea({s,a,b,f,x,t}){const S=STORIE[s],F=f+(a-b)*x,A=pol([a,f]),B=pol([b,F]),op=t=='A'?'<':'>',nome=(f,a)=>`${f?`${f} € ${S.f} più `:''}${a} € per ogni ${S.u}`;
  return{testo:`${S.chi}. La tariffa A costa ${nome(f,a)}${f?'':', senza quota fissa'}; la tariffa B costa ${nome(F,b)}. Chiama $x$ ${S.cosa=='ingressi in un mese'||S.cosa=='chilogrammi del pacco'||S.cosa=='chilometri percorsi'?'i ':'le '}${S.cosa}`.replace('i ingressi','gli ingressi')+`. Per quali $x$ conviene la tariffa ${t}?`,
   finale:{tipo:'dis',lettera:'x',op,giusta:''+x,errori:[[fr(F+f,a-b),'Le due quote fisse vanno sottratte, non sommate.'],[fr(F-f,a+b),'I due costi unitari vanno sottratti, non sommati.'],[''+(F-f),`Questa è la differenza tra le quote fisse: dividila per la differenza dei costi unitari.`]],numero:'Il numero non è giusto. Trova prima per quale $x$ le due tariffe costano lo stesso.',verso:`Il numero è giusto, il verso no. Prova con $x=${x+1}$: A costa $${a*(x+1)+f}$ euro, B costa $${b*(x+1)+F}$ euro.`,uguale:`Per $x=${x}$ le due tariffe costano uguale: nessuna delle due conviene.`},
   passi:[{domanda:'Scrivi il costo in euro con la tariffa A.',campo:{tipo:'esp',giusta:A,forma:'sviluppata',errori:[[pol([f,a]),'Hai scambiato la quota fissa e il costo per unità.']]},aiuto:'Costo per unità per $x$, più la quota fissa.',fatto:`A costa $${A}$`},
    {domanda:'E con la tariffa B.',campo:{tipo:'esp',giusta:B,forma:'sviluppata',errori:[[pol([F,b]),'Hai scambiato la quota fissa e il costo per unità.']]},aiuto:'Costo per unità per $x$, più la quota fissa.',fatto:`B costa $${B}$`},
    {domanda:'Per quale $x$ le due tariffe costano uguale?',campo:{tipo:'num',giusta:''+x,errori:[[fr(F+f,a-b),'Portando la quota fissa dall’altra parte cambia segno.']]},aiuto:`$${A}=${B}$, cioè $${pol([a-b,0])}=${F-f}$.`,fatto:`Costano uguale per $x=${x}$`}],
   aiuti:['Scrivi i due costi come funzioni di $x$ e confrontali.',`A costa $${A}$, B costa $${B}$.`,`Costano uguale per $x=${x}$. Prova con un valore più grande per vedere quale conviene dopo.`],
   soluzione:[`A costa $${A}$, B costa $${B}$`,`$${A}=${B}$ per $x=${x}$`,`La tariffa A cresce più in fretta: conviene prima, la B dopo. Quindi $x${op}${x}$`],
   grafico:{curve:[z=>a*z+f,z=>b*z+F],nome:'I costi delle due tariffe',punti:[[x,a*x+f]],assi:['x','€'],finestra:[-x*.08,x*2,-(a*x+f)*.12,(a*2*x+f)*1.02]},
   chiusura:'Ha la quota fissa più bassa la tariffa A, il costo unitario più basso la B: per questo a un certo punto si scambiano.'}}});

P.push({id:'regione',cap:11,livello:3,nome:'La scelta migliore',che:'Il massimo in una regione del piano',mini:'x+y≤8',
 varianti(){const L=[];for(const a of[2,3,4])for(const X of da(1,7))for(const Z of da(1,12))if(Z%a==0)for(const c of da(1,6))for(const d of da(1,6)){const V=[c*(X+Z/a),c*X+d*Z,d*(X+Z)];const m=Math.max(...V);if(V.filter(v=>v==m).length==1&&new Set(V).size==3&&(m==V[1]||(X+Z+c)%3==0))L.push({a,X,Z,c,d})}return mescola(L,200)},
 crea({a,X,Z,c,d}){const s=X+Z,k=a*X+Z,G=`${pol([c,0])}+${pol([d,0],'y')}`,W=[[k/a,0],[X,Z],[0,s]],V=W.map(([x,y])=>c*x+d*y),m=Math.max(...V),i=V.indexOf(m),ORA=`${a}x+y`;
  return{testo:`I numeri $x$ e $y$ soddisfano insieme quattro condizioni: $x≥0$, $y≥0$, $x+y≤${s}$ e $${ORA}≤${k}$. Qual è il valore più grande che può avere $${G}$?`,
   finale:{tipo:'num',giusta:''+m,errori:[...[0,1,2].filter(j=>j!=i).map(j=>[''+V[j],`Questo è il valore nel vertice ${pt(...W[j])}: in un altro vertice è più grande.`]),[''+c*s,`Il punto ${pt(s,0)} non va bene: $${ORA}$ supera $${k}$.`],[''+d*k,`Il punto ${pt(0,k)} non va bene: $x+y$ supera $${s}$.`]].filter(([v],j,L)=>+v!=m&&L.findIndex(e=>e[0]==v)==j)},
   passi:[{domanda:`Trova il vertice in cui si incontrano le rette $x+y=${s}$ e $${ORA}=${k}$.`,campo:xy(X,Z),aiuto:`Sottrai la prima dalla seconda: $${pol([a-1,0])}=${k-s}$.`,fatto:`Un vertice è ${pt(X,Z)}`},
    {domanda:`Gli altri vertici, oltre a ${pt(0,0)}, stanno sugli assi. Fino a quale $x$ puoi arrivare con $y=0$?`,campo:{tipo:'num',giusta:''+k/a,errori:[[''+s,`Per $x=${s}$ la condizione $${ORA}≤${k}$ non vale.`]]},aiuto:`Con $y=0$ le condizioni sono $x≤${s}$ e $${a}x≤${k}$: vale la più stretta.`,fatto:`Un vertice è ${pt(k/a,0)}`},
    {domanda:'E fino a quale $y$ con $x=0$?',campo:{tipo:'num',giusta:''+s,errori:[[''+k,`Per $y=${k}$ la condizione $x+y≤${s}$ non vale.`]]},aiuto:`Con $x=0$ le condizioni sono $y≤${s}$ e $y≤${k}$.`,fatto:`Un vertice è ${pt(0,s)}`}],
   aiuti:['Le quattro condizioni formano un poligono: il valore più grande si trova in un vertice.',`Due vertici stanno sugli assi: ${pt(k/a,0)} e ${pt(0,s)}. Un altro è l’incontro delle due rette.`,`Le rette si incontrano in ${pt(X,Z)}. Calcola $${G}$ nei tre vertici.`],
   soluzione:[`I vertici sono ${pt(0,0)}, ${pt(k/a,0)}, ${pt(X,Z)} e ${pt(0,s)}`,...W.map(([x,y],j)=>`In ${pt(x,y)}: $${c}·${x}+${d}·${y}=${V[j]}$`),`Il valore più grande è $${m}$`],
   grafico:{curve:[x=>s-x,x=>k-a*x],nome:'Le due rette che limitano la regione',punti:[[0,0],...W],libero:true,finestra:[-1,s+1.5,-1.5,s+2]},
   chiusura:`Il massimo si ha per $x=${W[i][0]}$ e $y=${W[i][1]}$.`}}});

const V={v:'S14',titolo:'Funzioni lineari',problemi:P};
if(typeof module!='undefined')module.exports=V;else(window.PROBLEMI_I=V);
})(typeof module!='undefined'?require('./motore.js'):MOTORE);
