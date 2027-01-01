// Problemi interattivi di «Rette e circonferenze» (ANALITICA1). La forma dei problemi è spiegata in S15.js.
(function(M){
const {pol,fr,conPar:p,mescola,da,mcd,rad}=M;
const seg=s=>(''+s).startsWith('-')?''+s:'+'+s,opp=s=>s=='0'?s:s.startsWith('-')?s.slice(1):'-'+s,ab=Math.abs;
const lin=(m,b)=>(m=='0'?'':m=='1'?'x':m=='-1'?'-x':m+'x')+(b=='0'?(m=='0'?'0':''):m=='0'?b:seg(b));
const mono=(k,l,primo)=>k?(k<0?'-':primo?'':'+')+(ab(k)==1?'':ab(k))+l:'';
// ax+by+c, con il primo termine senza segno +
const abc=(a,b,c)=>{let s=mono(a,'x',true);s+=mono(b,'y',!s);return s+(c?(c<0||!s?c:'+'+c):s?'':'0')};
const impl=(a,b,c)=>{const g=mcd(mcd(a,b),c)*(a<0||!a&&b<0?-1:1);return[a/g,b/g,c/g]};
const pt=(x,y,n='')=>`${n?`$${n}$ `:''}($${x}$; $${y}$)`,sis=(A,B)=>`<span class="sis"><span>$${A}$</span><span>$${B}$</span></span>`;
// quadrato di (x-a), e circonferenza
const qu=(l,a)=>a?`(${l}${seg(''+-a)})^2`:`${l}^2`,circ=(a,b,r2)=>`${qu('x',a)}+${qu('y',b)}=${r2}`,gen=(a,b,r2)=>{const f=a*a+b*b-r2;return`x^2+y^2${mono(-2*a,'x')}${mono(-2*b,'y')}${f?seg(''+f):''}=0`};
const radq=n=>{const[k,m]=rad(n);return m==1?''+k:(k==1?'':k)+'√'+m};
function fin(X,V,k=1.5){const a=Math.min(...X),b=Math.max(...X),c=Math.min(...V),d=Math.max(...V);return[a-k,b+k,c-k,d+k]}
// finestra con la stessa scala sui due assi, per le circonferenze (il grafico è largo 1/0.62 volte l'altezza)
function quadra(X,V,k=1){let[a,b,c,d]=fin(X,V,k);const w=b-a,h=d-c,R=1.68;if(w/h<R){const e=(h*R-w)/2;a-=e;b+=e}else{const e=(w/R-h)/2;c-=e;d+=e}return[a,b,c,d]}
const cer=(a,b,r2)=>[[a,b,Math.sqrt(r2)]];
const P=[];

P.push({id:'salita',cap:1,livello:1,nome:'La strada in salita',che:'Pendenza in percentuale e dislivello',mini:'12/100=h/d',
 varianti(){const L=[];for(const q of[4,5,6,8,10,12,15,18,20])for(const d of da(50,900,50))for(const t of['sale','avanti','percento']){const h=q*d/100;if(Number.isInteger(h)&&h!=q)L.push({t,q,d,h})}return mescola(L,150)},
 crea({t,q,d,h}){const m=fr(q,100),G={sale:h,avanti:d,percento:q}[t];
  return{testo:{sale:`Una strada sale con una pendenza del ${q}%. Quanto si sale, mentre si avanza di ${d} m in orizzontale?`,avanti:`Una strada sale con una pendenza del ${q}%. Di quanto si avanza in orizzontale, mentre si sale di ${h} m?`,percento:`Mentre si avanza di ${d} m in orizzontale, una strada sale di ${h} m. Qual è la sua pendenza, in percentuale?`}[t],
   finale:{tipo:'num',giusta:''+G,unita:t=='percento'?'%':'m',errori:{sale:[[''+q,`${q} m è la salita per ogni 100 m in orizzontale.`],[''+d*q,'Devi ancora dividere per 100.'],[`${d}/${q}`,'Il dislivello è la pendenza per il tratto orizzontale.']],avanti:[[`${h*q}/100`,'Questa sarebbe la salita se si avanzasse del dislivello: qui conosci il tratto verticale.'],[`${h}/${q}`,'Devi ancora moltiplicare per 100.']],percento:[[`${h}/${d}`,'Questa è la pendenza come numero: in percentuale va moltiplicata per 100.'],[`${d}/${h}`,'È al contrario: il tratto verticale sta sopra.']]}[t]},
   passi:[t=='percento'?{domanda:'Quanto vale la pendenza, come frazione o come decimale?',campo:{tipo:'num',giusta:`${h}/${d}`,errori:[[`${d}/${h}`,'È al contrario: il tratto verticale sta sopra.']]},aiuto:`$${h}/${d}$.`,fatto:`$m=${h}/${d}=${m}$`}:{domanda:`Scrivi ${q}% come frazione o come decimale.`,campo:{tipo:'num',giusta:m,errori:[[''+q,'Per cento vuol dire diviso 100.'],[fr(q,10),'Dividi per 100, non per 10.']]},aiuto:'Per cento vuol dire diviso 100.',fatto:`$m=${q}/100${m==`${q}/100`?'':'='+m}$`}],
   aiuti:['La pendenza è il tratto verticale fratto quello orizzontale.',`Una pendenza del 10% vuol dire: 10 m in alto ogni 100 m in orizzontale.`,{sale:`Il dislivello è $${q}/100·${d}$.`,avanti:`Il tratto orizzontale è ${h} diviso $${q}/100$.`,percento:`Calcola $${h}/${d}$ e moltiplica per 100.`}[t]],
   soluzione:[{sale:`$${q}/100·${d}=${h}$`,avanti:`$${h}·100/${q}=${d}$`,percento:`$${h}/${d}·100=${q}$`}[t]+(t=='percento'?'':' metri')],chiusura:'La pendenza non dipende dall’unità di misura, se i due tratti usano la stessa.'}}});

P.push({id:'intercette',cap:2,livello:1,nome:'Dove taglia gli assi',che:'Le intersezioni di una retta con gli assi',mini:'3x-2y=12',
 varianti(){const L=[];for(const a of da(1,7))for(const b of da(-7,7))for(const c of da(-24,24))if(b&&c&&ab(a)!=ab(b)&&mcd(mcd(a,b),c)==1&&(c%a==0||c%b==0))L.push({a,b,c});return mescola(L,200)},
 crea({a,b,c}){const X=fr(-c,a),Y=fr(-c,b),E=abc(a,b,c);
  return{testo:`La retta $${E}=0$ taglia l’asse $x$ in un punto e l’asse $y$ in un altro. Trova l’ascissa del primo e l’ordinata del secondo.`,
   finale:{tipo:'multi',campi:[{nome:'$x$',giusta:X,errori:[[Y,'Sull’asse $x$ vale $y=0$: metti 0 al posto della $y$.'],[opp(X),`$${seg(c).replace('+','')}$ passa dall’altra parte e cambia segno.`]]},{nome:'$y$',giusta:Y,errori:[[X,'Sull’asse $y$ vale $x=0$: metti 0 al posto della $x$.'],[opp(Y),b<0?`Attento ai segni: il coefficiente di $y$ è $${b}$.`:`$${c}$ passa dall’altra parte e cambia segno.`]]}]},
   passi:[{domanda:'Sull’asse $x$ quanto vale $y$?',campo:{tipo:'num',giusta:'0',male:'I punti dell’asse $x$ sono alti zero.'},aiuto:'Pensa a un punto dell’asse orizzontale.',fatto:`Con $y=0$ resta $${abc(a,0,c)}=0$`},
    {domanda:`Risolvi $${abc(a,0,c)}=0$.`,campo:{tipo:'num',giusta:X,prima:'$x$ =',errori:[[opp(X),'Controlla il segno.'],[fr(-a,c),'È al contrario: dividi per il coefficiente di $x$.']]},aiuto:`$${pol([a,0])}=${-c}$.`,fatto:`$x=${X}$`}],
   aiuti:['Un punto sull’asse $x$ ha $y=0$. Un punto sull’asse $y$ ha $x=0$.',`Con $y=0$ l’equazione diventa $${abc(a,0,c)}=0$.`,`Con $x=0$ l’equazione diventa $${abc(0,b,c)}=0$.`],
   soluzione:[`$y=0$: $${pol([a,0])}=${-c}$, quindi $x=${X}$`,`$x=0$: $${pol([b,0],'y')}=${-c}$, quindi $y=${Y}$`],
   grafico:{curve:[x=>(-c-a*x)/b],nome:'Grafico della retta',punti:[[-c/a,0],[0,-c/b]],finestra:fin([0,-c/a],[0,-c/b],1+Math.max(ab(c/a),ab(c/b))*.15)},
   chiusura:'Questi due punti bastano per disegnare la retta.'}}});

P.push({id:'implicita',cap:2,livello:1,nome:'Via le frazioni',che:'Dalla forma esplicita a quella implicita',mini:'y=2/3x-1',
 varianti(){const L=[];for(const q of[2,3,4,5,6])for(const n of da(-7,7))for(const r of[1,2,3,4,6])for(const k of da(-7,7))if(n&&k&&mcd(n,q)==1&&mcd(k,r)==1&&q*r/mcd(q,r)<=12)L.push({n,q,k,r});return mescola(L,200)},
 crea({n,q,k,r}){const m=fr(n,q),b=fr(k,r),D=q*r/mcd(q,r),A=n*D/q,C=k*D/r,R=impl(A,-D,C),T=abc(...R)+'=0';
  return{testo:`Scrivi la retta $y=${lin(m,b)}$ nella forma $ax+by+c=0$, con $a$, $b$ e $c$ interi.`,
   finale:{tipo:'eqz',giusta:T,forma:'intera',punti:[['0',b,'']],errori:[[abc(A,-D,0)+seg(b)+'=0',`Devi moltiplicare per ${D} tutti i termini, anche $${b}$.`],[abc(A,-1,C)+'=0',`Anche la $y$ va moltiplicata per ${D}.`],[abc(A,D,C)+'=0','Quando porti la $y$ dall’altra parte cambia segno.'],[abc(A,-D,-C)+'=0',`Controlla il segno del termine noto.`]]},
   passi:[{domanda:'Per quale numero conviene moltiplicare tutto? Scrivi il più piccolo che va bene.',campo:{tipo:'num',giusta:''+D,errori:[...(q*r!=D?[[''+q*r,'Funziona, ma ce n’è uno più piccolo.']]:[]),...(q!=D?[[''+q,`Così resta la frazione $${b}$.`]]:[]),...(r!=D&&r>1?[[''+r,`Così resta la frazione $${m}$.`]]:[])]},aiuto:r>1?`Serve un multiplo comune di ${q} e ${r}.`:`C’è solo il denominatore ${q}.`,fatto:`Moltiplico per ${D}`},
    {domanda:`Quanto diventa il secondo membro, dopo aver moltiplicato per ${D}?`,campo:{tipo:'esp',giusta:pol([A,C]),forma:'sviluppata',errori:[[lin(''+A,b),`Moltiplica anche $${b}$.`]]},aiuto:`$${D}·${p(m)}$ e $${D}·${p(b)}$.`,fatto:`$${D}y=${pol([A,C])}$`}],
   aiuti:['Moltiplica i due membri per uno stesso numero, in modo da togliere i denominatori.',`Moltiplicando per ${D} ottieni $${D}y=${pol([A,C])}$.`,'Ora porta tutto a sinistra: a destra deve restare 0.'],
   soluzione:[`$${D}y=${pol([A,C])}$`,`$${abc(A,-D,C)}=0$`,...(abc(A,-D,C)!=abc(...R)?[`Cambiando tutti i segni: $${T}$`]:[])],
   chiusura:`La pendenza si ritrova come $-a/b$: qui $-${p(R[0])}/${p(R[1])}=${m}$.`}}});

P.push({id:'triangolo-assi',cap:2,livello:2,nome:'Il triangolo con gli assi',che:'L’area chiusa tra una retta e gli assi',mini:'A=1/2·b·h',
 varianti(){const L=[];for(const a of da(1,6))for(const b of da(-6,6))for(const c of da(-36,36))if(b&&c&&mcd(mcd(a,b),c)==1&&c%a==0&&c%b==0&&ab(a)!=ab(b)&&ab(c/a)<=12&&ab(c/b)<=12)L.push({a,b,c});return mescola(L,150)},
 crea({a,b,c}){const X=-c/a,Y=-c/b,S=fr(ab(X*Y),2);
  return{testo:`La retta $${abc(a,b,c)}=0$ e gli assi cartesiani formano un triangolo. Quanto misura la sua area?`,
   finale:{tipo:'num',giusta:S,errori:[[''+ab(X*Y),'Questa è l’area del rettangolo: il triangolo è la metà.'],[fr(X*Y,2),'Un’area è positiva: usa le lunghezze dei lati, non le coordinate con il segno.'],[''+(ab(X)+ab(Y)),'Questa è la somma dei due cateti. Per l’area vanno moltiplicati, poi dimezzati.']]},
   passi:[{domanda:'In quale ascissa la retta taglia l’asse $x$?',campo:{tipo:'num',giusta:''+X,errori:[[''+Y,'Per l’asse $x$ devi mettere $y=0$.'],[''+-X,'Controlla il segno.']]},aiuto:`Metti $y=0$: $${abc(a,0,c)}=0$.`,fatto:`Primo punto: ${pt(X,0)}`},
    {domanda:'E in quale ordinata taglia l’asse $y$?',campo:{tipo:'num',giusta:''+Y,errori:[[''+X,'Per l’asse $y$ devi mettere $x=0$.'],[''+-Y,'Controlla il segno.']]},aiuto:`Metti $x=0$: $${abc(0,b,c)}=0$.`,fatto:`Secondo punto: ${pt(0,Y)}`}],
   aiuti:['Il triangolo è rettangolo: l’angolo retto è nell’origine e i cateti stanno sugli assi.',`La retta taglia gli assi in ${pt(X,0)} e ${pt(0,Y)}.`,`I cateti misurano ${ab(X)} e ${ab(Y)}.`],
   soluzione:[`Intersezioni con gli assi: ${pt(X,0)} e ${pt(0,Y)}`,`Cateti: ${ab(X)} e ${ab(Y)}`,`Area: $(${ab(X)}·${ab(Y)})/2=${S}$`],
   grafico:{curve:[x=>(-c-a*x)/b],nome:'Retta che forma un triangolo con gli assi',punti:[[X,0],[0,Y]],finestra:fin([0,X],[0,Y],1.5)}}}});

P.push({id:'due-punti',cap:3,livello:2,nome:'L’equazione da due punti',che:'Scrivere la retta nella forma che preferisci',mini:'y-y₁=m(x-x₁)',
 varianti(){const L=[];for(const a of da(-6,6))for(const b of da(-6,6))for(const c of da(-6,6))for(const d of da(-6,6)){const u=c-a,v=d-b;if(u>1&&v&&ab(v)!=u&&mcd(u,v)<ab(u)&&a*d-b*c&&(a<0||b<0))L.push({a,b,c,d})}return mescola(L,220)},
 crea({a,b,c,d}){const u=c-a,v=d-b,m=fr(v,u),q=fr(b*u-v*a,u),R='y='+lin(m,q),I=impl(v,-u,b*u-v*a),f=(k,x,y)=>`${y?`y${seg(''+-y)}`:'y'}=${p(k)}${x?`(x${seg(''+-x)})`:'x'}`;
  return{testo:`Scrivi un’equazione della retta che passa per ${pt(a,b,'A')} e ${pt(c,d,'B')}. Va bene in qualsiasi forma.`,
   finale:{tipo:'eqz',giusta:R,punti:[[''+a,''+b,'A'],[''+c,''+d,'B']],errori:[[f(fr(u,v),a,b),'La pendenza è al contrario: la variazione verticale sta sopra.'],[f(fr(-v,u),a,b),'La pendenza ha il segno sbagliato: le due differenze vanno prese nello stesso ordine.'],[f(m,b,a),'Hai scambiato le coordinate di $A$: alla $y$ si sottrae l’ordinata.'],[f(m,-a,-b),'Controlla i segni: nell’equazione si sottraggono le coordinate del punto.']]},
   passi:[{domanda:'Quanto vale la pendenza?',campo:{tipo:'num',giusta:m,errori:[[fr(u,v),'È al contrario: la variazione verticale sta sopra.'],[fr(-v,u),'Prendi le differenze nello stesso ordine.']]},aiuto:`Da $A$ a $B$: $${u}$ in orizzontale, $${v}$ in verticale.`,fatto:`$m=${m}$`}],
   aiuti:['Prima la pendenza, poi l’equazione $y-y₁=m(x-x₁)$ con uno dei due punti.',`La pendenza è $${v}/${u}${m==`${v}/${u}`?'':'='+m}$.`,`Con il punto $A$: $${f(m,a,b)}$.`],
   soluzione:[`Pendenza: $m=${m}$`,`Con il punto $A$: $${f(m,a,b)}$`,`Forma esplicita: $${R}$`,`Forma implicita: $${abc(...I)}=0$`],
   grafico:{curve:[x=>b+v/u*(x-a)],nome:'Grafico della retta',punti:[[a,b],[c,d]],finestra:fin([a,c,0],[b,d,0])},
   chiusura:'Con il punto $B$ l’equazione sembra diversa, ma la retta è la stessa.'}}});

P.push({id:'fascio',cap:3,livello:3,nome:'Quale retta del fascio?',che:'Scegliere il parametro giusto',mini:'kx+2y-3=0',
 varianti(){const L=[];for(const t of['punto','parallela','perpendicolare'])for(const k of da(-6,6))for(const s of[1,2])for(const b of da(-4,4))for(const c of da(-5,5)){if(!k||!b||!c)continue;
   if(t=='punto')for(const x of[-3,-2,2,3]){const y=-(s*k*x+c)/b;if(Number.isInteger(y)&&y&&ab(y)<=9)L.push({t,k,s,b,c,x,y})}
   else for(const[g,h]of[[1,2],[2,1],[3,1],[1,3],[2,3],[3,2],[1,-2],[2,-1],[3,-1],[2,-3],[3,-2]]){if(t=='parallela'?s*k*h==g*b:s*k*g==-b*h)L.push({t,k,s,b,c,g,h})}}
   return['punto','parallela','perpendicolare'].flatMap(t=>mescola(L.filter(d=>d.t==t),70))},
 crea(d){const{t,k,s,b,c}=d,ks=s==1?'k':s+'k',E=`${ks}x${mono(b,'y')}${seg(c)}=0`,mk=fr(-s*k,b),K=''+k,mf=`-${ks}/${p(b)}`;let testo,errori,passi,aiuti,sol;
  if(t=='punto'){const{x,y}=d,n=b*y+c,sx=s*x;testo=`Per quale valore di $k$ la retta $${E}$ passa per il punto ${pt(x,y)}?`;errori=[[fr(-n,-sx),'Il termine noto cambia segno quando passa dall’altra parte.'],[fr(-(b*x+c),s*y),'Hai scambiato le coordinate: la prima va al posto della $x$.']];
   passi=[{domanda:'Metti le coordinate del punto nell’equazione. Che cosa ottieni a sinistra dell’uguale?',campo:{tipo:'esp',lettera:'k',giusta:pol([sx,n],'k'),forma:'sviluppata',errori:[[pol([s*y,b*x+c],'k'),'Hai scambiato le coordinate.']]},aiuto:`$x=${x}$ e $y=${y}$.`,fatto:`$${pol([sx,n],'k')}=0$`}];
   aiuti=['Un punto sta su una retta se le sue coordinate rendono vera l’equazione.',`Sostituisci $x=${x}$ e $y=${y}$.`,`Ottieni $${pol([sx,n],'k')}=0$.`];sol=[`$${s==1?'k':s+'k'}·${p(x)}${seg(b)}·${p(y)}${seg(c)}=0$`,`$${pol([sx,n],'k')}=0$`,`$k=${K}$`]}
  else{const{g,h}=d,r=fr(-g,h),par=t=='parallela',F=abc(g,h,1),mt=par?r:fr(h,g);testo=`Per quale valore di $k$ la retta $${E}$ è ${t} alla retta $${F}=0$?`;const sb=(z,w)=>fr(-z*b,w*s);// k con pendenza z/w
   errori=par?[[sb(g,h),'Le due pendenze devono essere uguali, non opposte: controlla i segni.'],[sb(h,g),'Questa è la retta perpendicolare.']]:[[sb(-g,h),'Questa è la retta parallela.'],[sb(-h,g),'Il prodotto delle pendenze deve essere $-1$: una è l’opposto del reciproco dell’altra.'],[sb(g,h),'Serve il reciproco, oltre al segno opposto.']];
   passi=[{domanda:`Qual è la pendenza di $${F}=0$?`,campo:{tipo:'num',giusta:r,errori:[[opp(r),'La pendenza è $-a/b$, con il meno.'],[fr(-h,g),'È al contrario: il coefficiente di $y$ sta sotto.']]},aiuto:'Ricava $y$, oppure usa $-a/b$.',fatto:`Pendenza data: $${r}$`},
    {domanda:`Quale pendenza deve avere la retta cercata?`,campo:{tipo:'num',giusta:mt,errori:par?[[fr(h,g),'Questa serve per la perpendicolare.']]:[[r,'Questa serve per la parallela.'],[opp(mt),'Serve anche il segno opposto.'],[opp(r),'Serve anche il reciproco.']]},aiuto:par?'Rette parallele: stessa pendenza.':'Rette perpendicolari: il prodotto delle pendenze è $-1$.',fatto:`Pendenza cercata: $${mt}$`}];
   aiuti=[par?'Due rette sono parallele se hanno la stessa pendenza.':'Due rette sono perpendicolari se il prodotto delle pendenze è $-1$.',`La retta data ha pendenza $${r}$, quindi serve la pendenza $${mt}$.`,`La retta con il parametro ha pendenza $${mf}$.`];sol=[`Pendenza della retta data: $${r}$`,`Pendenza cercata: $${mt}$`,`$${mf}=${mt}$, quindi $k=${K}$`]}
  return{testo,finale:{tipo:'num',lettera:'k',prima:'$k$ =',giusta:K,errori},passi,aiuti,soluzione:sol,
   chiusura:`Con $k=${K}$ la retta è $${abc(s*k,b,c)}=0$.`}}});

P.push({id:'perpendicolare',cap:4,livello:2,nome:'Parallela e perpendicolare',che:'Da una retta in forma implicita',mini:'m₁·m₂=-1',
 varianti(){const L=[];for(const t of[0,1])for(const a of da(1,5))for(const b of da(-5,5))for(const c of da(-6,6))for(const x of da(-5,5))for(const y of da(-5,5))if(b&&c&&x&&y&&ab(a)!=ab(b)&&mcd(a,b)==1&&a*x+b*y+c&&(a*3+x*5+y*7+c)%6==0)L.push({t,a,b,c,x,y});return[0,1].flatMap(t=>mescola(L.filter(d=>d.t==t),110))},
 crea({t,a,b,c,x,y}){const r=fr(-a,b),m=t?fr(b,a):r,[A,B]=t?[b,-a]:[a,b],R=impl(A,B,-A*x-B*y),per=(A,B,X=x,Y=y)=>abc(A,B,-A*X-B*Y)+'=0',q=fr(-(-A*x-B*y),B);
  return{testo:`Scrivi un’equazione della retta che passa per ${pt(x,y,'P')} ed è ${t?'perpendicolare':'parallela'} alla retta $${abc(a,b,c)}=0$.`,
   finale:{tipo:'eqz',giusta:abc(...R)+'=0',punti:[[''+x,''+y,'P']],errori:t?[[per(a,b),'Questa è la parallela.'],[per(b,a),'Serve il reciproco con il segno cambiato: il prodotto delle pendenze deve essere $-1$.'],[per(a,-b),'Hai cambiato il segno, ma serve anche il reciproco.']]:[[per(b,-a),'Questa è la perpendicolare.'],[per(a,-b),'La pendenza di $ax+by+c=0$ è $-a/b$, con il meno.'],[abc(a,b,a*x+b*y)+'=0','La direzione è giusta. Controlla il segno del termine noto.'],[abc(a,b,c)+'=0',`Questa è la retta di partenza, che non passa per $P$.`]]},
   passi:[{domanda:'Qual è la pendenza della retta data?',campo:{tipo:'num',giusta:r,errori:[[opp(r),'La pendenza è $-a/b$, con il meno.'],[fr(-b,a),'È al contrario: il coefficiente di $y$ sta sotto.']]},aiuto:`Ricava $y$ da $${abc(a,b,c)}=0$.`,fatto:`Pendenza data: $${r}$`},
    {domanda:'Quale pendenza serve?',campo:{tipo:'num',giusta:m,errori:t?[[r,'Questa è la pendenza della parallela.'],[opp(m),'Il segno deve cambiare.'],[opp(r),'Serve anche il reciproco.']]:[[fr(b,a),'Questa serve per la perpendicolare.']]},aiuto:t?'L’opposto del reciproco.':'Rette parallele hanno la stessa pendenza.',fatto:`Pendenza cercata: $${m}$`}],
   aiuti:['Dalla retta data ricava la pendenza: è $-a/b$.',t?`La pendenza data è $${r}$: quella della perpendicolare è $${m}$.`:`La pendenza è $${r}$ per tutte e due.`,`Ora scrivi la retta per $P$ con pendenza $${m}$.`],
   soluzione:[`Pendenza data: $${r}$`,`Pendenza cercata: $${m}$`,`$y${seg(-y)}=${p(m)}(x${seg(-x)})$`,`$${abc(...R)}=0$`],
   chiusura:t?`I coefficienti di $x$ e $y$ si scambiano, e uno cambia segno.`:`Le rette parallele a questa hanno tutte i coefficienti di $x$ e $y$ nello stesso rapporto.`,
   grafico:{curve:[x0=>y+M.num(m)*(x0-x),x0=>(-c-a*x0)/b],nome:'La retta cercata e la retta data',punti:[[x,y]],finestra:quadra([x-4,x+4,0],[y-2,y+2,0],1)}}}});

P.push({id:'asse',cap:4,livello:2,nome:'L’asse di un segmento',che:'La retta dei punti equidistanti',mini:'PA=PB',
 varianti(){const L=[];for(const a of da(-6,6))for(const b of da(-6,6))for(const c of da(-6,6))for(const d of da(-6,6)){const u=c-a,v=d-b;if(u>0&&v&&u%2==0&&v%2==0&&ab(u)!=ab(v)&&(a+c)&&(b+d))L.push({a,b,c,d})}return mescola(L,200)},
 crea({a,b,c,d}){const u=c-a,v=d-b,x=(a+c)/2,y=(b+d)/2,m=fr(v,u),n=fr(-u,v),per=(A,B,X,Y)=>abc(...impl(A,B,-A*X-B*Y))+'=0',R=per(u,v,x,y);
  return{testo:`Scrivi un’equazione dell’asse del segmento di estremi ${pt(a,b,'A')} e ${pt(c,d,'B')}.`,
   finale:{tipo:'eqz',giusta:R,punti:[[''+x,''+y,'M']],errori:[[per(v,-u,a,b),'Questa è la retta per i due punti: l’asse è perpendicolare.'],[per(u,v,a,b),'La direzione è giusta, ma l’asse passa per il punto medio, non per $A$.'],[per(u,v,c,d),'La direzione è giusta, ma l’asse passa per il punto medio, non per $B$.'],[per(u,-v,x,y),'Passa per il punto medio, ma la pendenza ha il segno sbagliato.'],[per(v,u,x,y),'Passa per il punto medio, ma serve anche il reciproco della pendenza.'],[per(u,v,u/2,v/2),'Il punto medio si trova con la somma delle coordinate divisa per 2, non con la differenza.']]},
   passi:[{domanda:'Quali sono le coordinate del punto medio $M$?',campo:{tipo:'multi',campi:[{nome:'$x$',giusta:''+x,errori:[[''+u/2,'Si fa la somma diviso 2, non la differenza.'],[''+(a+c),'Dividi per 2.']]},{nome:'$y$',giusta:''+y,errori:[[''+v/2,'Si fa la somma diviso 2, non la differenza.'],[''+(b+d),'Dividi per 2.']]}]},aiuto:'È la media delle coordinate dei due estremi.',fatto:`Punto medio: ${pt(x,y,'M')}`},
    {domanda:'Qual è la pendenza dell’asse?',campo:{tipo:'num',giusta:n,errori:[[m,'Questa è la pendenza del segmento.'],[opp(n),'Il segno deve cambiare.'],[opp(m),'Serve anche il reciproco.']]},aiuto:`Il segmento ha pendenza $${m}$: l’asse è perpendicolare.`,fatto:`Pendenza dell’asse: $${n}$`}],
   aiuti:['L’asse passa per il punto medio ed è perpendicolare al segmento.',`Il punto medio è ${pt(x,y)}.`,`Il segmento ha pendenza $${m}$, quindi l’asse ha pendenza $${n}$.`],
   soluzione:[`Punto medio: ${pt(x,y,'M')}`,`Pendenza del segmento $${m}$, pendenza dell’asse $${n}$`,`$y${seg(-y)}=${p(n)}(x${seg(-x)})$`,`$${R}$`],
   grafico:{curve:[t=>y-u/v*(t-x),t=>t>=a&&t<=c?b+v/u*(t-a):NaN],nome:'Il segmento e il suo asse',punti:[[a,b],[c,d],[x,y]],finestra:quadra([a,c],[b,d],1)},
   chiusura:'Ogni punto dell’asse ha la stessa distanza da $A$ e da $B$.'}}});

P.push({id:'distanza',cap:5,livello:1,nome:'Quanto distano due punti?',che:'Il teorema di Pitagora con le coordinate',mini:'√(5^2+2^2)',
 varianti(){const L=[];for(const a of da(-7,7))for(const b of da(-7,7))for(const u of da(-8,8))for(const v of da(-8,8)){const[k,m]=rad(u*u+v*v);if(u&&v&&u!=v&&ab(a+u)<=9&&ab(b+v)<=9&&(a<0||b<0)&&(k>1)&&(a*3+b*5+u+v*7)%4==0)L.push({a,b,c:a+u,d:b+v})}return mescola(L,220)},
 crea({a,b,c,d}){const u=c-a,v=d-b,D=u*u+v*v,R=radq(D);
  return{testo:`Quanto distano i punti ${pt(a,b,'A')} e ${pt(c,d,'B')}? Scrivi il valore esatto.`,
   finale:{tipo:'num',giusta:R,forma:'radicale',errori:[[''+D,'Questo è il quadrato della distanza: manca la radice.'],[''+(ab(u)+ab(v)),'La radice di una somma non è la somma delle radici: prima si sommano i quadrati.'],['√'+((a+c)**2+(b+d)**2),'Dentro le parentesi vanno le differenze delle coordinate, non le somme.'],...(ab(u)!=ab(v)?[['√'+ab(u*u-v*v),'I due quadrati si sommano.']]:[])]},
   passi:[{domanda:'Di quanto differiscono le ascisse e le ordinate? Scrivi le lunghezze, senza segno.',campo:{tipo:'multi',campi:[{nome:'in orizzontale',giusta:''+ab(u),errori:[[''+ab(a+c),'Serve la differenza, non la somma.']]},{nome:'in verticale',giusta:''+ab(v),errori:[[''+ab(b+d),'Serve la differenza, non la somma.']]}]},aiuto:`$${c}-${p(a)}$ e $${d}-${p(b)}$.`,fatto:`Cateti: ${ab(u)} e ${ab(v)}`},
    {domanda:'Quanto vale il quadrato della distanza?',campo:{tipo:'num',giusta:''+D,errori:[[''+(ab(u)+ab(v))**2,'Prima i quadrati, poi la somma.'],[''+2*(ab(u)+ab(v)),'Il quadrato di un numero non è il suo doppio.']]},aiuto:`$${ab(u)}^2+${ab(v)}^2$.`,fatto:`$${ab(u)}^2+${ab(v)}^2=${D}$`}],
   aiuti:['Il segmento è l’ipotenusa di un triangolo rettangolo con i cateti paralleli agli assi.',`I cateti misurano ${ab(u)} e ${ab(v)}.`,`La distanza è $√(${ab(u)}^2+${ab(v)}^2)$.`],
   soluzione:[`$√(${ab(u)}^2+${ab(v)}^2)=√${D}$`,...(R!='√'+D?[`$√${D}=${R}$`]:[])],chiusura:'L’ordine dei punti non conta: le differenze sono elevate al quadrato.'}}});

P.push({id:'area',cap:5,livello:2,nome:'L’area dalle coordinate',che:'Il triangolo senza base e altezza',mini:'1/2·abs(pv-qu)',
 varianti(){const L=[];for(const a of da(-5,5))for(const b of da(-5,5))for(const[u,v]of[[4,1],[5,2],[3,-2],[6,1],[2,5],[-3,4],[5,-1],[7,3]])for(const[w,z]of[[1,4],[-2,3],[3,5],[-1,-4],[2,-3],[-4,2],[1,6]]){const D=u*z-v*w;if(ab(D)>4&&ab(a+u)<=8&&ab(b+v)<=8&&ab(a+w)<=8&&ab(b+z)<=8&&a&&b)L.push({a,b,c:a+u,d:b+v,e:a+w,f:b+z})}return mescola(L,200)},
 crea({a,b,c,d,e,f}){const u=c-a,v=d-b,w=e-a,z=f-b,D=u*z-v*w,S=fr(ab(D),2);
  return{testo:`Quanto misura l’area del triangolo di vertici ${pt(a,b,'A')}, ${pt(c,d,'B')} e ${pt(e,f,'C')}?`,
   finale:{tipo:'num',giusta:S,errori:[[''+ab(D),'Questa è l’area del parallelogramma: il triangolo è la metà.'],[fr(D,2),'L’area è positiva: prendi il valore assoluto.'],[fr(ab(u*z+v*w),2),'I due prodotti si sottraggono.'],[fr(ab(u*v-w*z),2),'I prodotti sono incrociati: la prima coordinata di uno spostamento per la seconda dell’altro.']]},
   passi:[{domanda:'Di quanto ti sposti da $A$ a $B$?',campo:{tipo:'multi',campi:[{nome:'$p$',giusta:''+u,errori:[[''+-u,'Coordinata di $B$ meno coordinata di $A$.']]},{nome:'$q$',giusta:''+v,errori:[[''+-v,'Coordinata di $B$ meno coordinata di $A$.']]}]},aiuto:`$${c}-${p(a)}$ e $${d}-${p(b)}$.`,fatto:`Da $A$ a $B$: ${pt(u,v)}`},
    {domanda:'E da $A$ a $C$?',campo:{tipo:'multi',campi:[{nome:'$u$',giusta:''+w,errori:[[''+-w,'Coordinata di $C$ meno coordinata di $A$.']]},{nome:'$v$',giusta:''+z,errori:[[''+-z,'Coordinata di $C$ meno coordinata di $A$.']]}]},aiuto:`$${e}-${p(a)}$ e $${f}-${p(b)}$.`,fatto:`Da $A$ a $C$: ${pt(w,z)}`},
    {domanda:'Quanto vale $pv-qu$?',campo:{tipo:'num',giusta:''+D,errori:[[''+-D,'I due prodotti sono scambiati.'],[''+(u*z+v*w),'I due prodotti si sottraggono.']]},aiuto:`$${p(u)}·${p(z)}-${p(v)}·${p(w)}$.`,fatto:`$${p(u)}·${p(z)}-${p(v)}·${p(w)}=${D}$`}],
   aiuti:['Parti da un vertice e scrivi gli spostamenti verso gli altri due.',`Da $A$ a $B$ lo spostamento è ${pt(u,v)}, da $A$ a $C$ è ${pt(w,z)}.`,'L’area è metà del valore assoluto di $pv-qu$.'],
   soluzione:[`Spostamenti: ${pt(u,v)} e ${pt(w,z)}`,`$${p(u)}·${p(z)}-${p(v)}·${p(w)}=${D}$`,`Area: $${ab(D)}/2${S==`${ab(D)}/2`?'':'='+S}$`],chiusura:'Se il risultato fosse 0, i tre punti sarebbero allineati.'}}});

const CENTRI=()=>{const L=[];for(const a of da(-5,5))for(const b of da(-5,5))for(const r of da(1,7))if(a&&b&&a*a+b*b!=r*r&&ab(a)!=ab(b))L.push({a,b,r});return L};
P.push({id:'centro-raggio',cap:5,livello:2,nome:'Centro e raggio nascosti',che:'Completare i quadrati in una circonferenza',mini:'x^2+y^2-4x=5',
 varianti(){return mescola(CENTRI(),220)},
 crea({a,b,r}){const f=a*a+b*b-r*r,E=gen(a,b,r*r);
  return{testo:`Trova il centro ($a$; $b$) e il raggio $r$ della circonferenza $${E}$.`,
   finale:{tipo:'multi',campi:[{nome:'$a$',giusta:''+a,errori:[[''+-a,'Il segno è opposto a quello che si legge nell’equazione.'],[''+-2*a,'Il coefficiente di $x$ va diviso per 2, e cambiato di segno.'],[''+2*a,'Devi ancora dividere per 2.']]},{nome:'$b$',giusta:''+b,errori:[[''+-b,'Il segno è opposto a quello che si legge nell’equazione.'],[''+-2*b,'Il coefficiente di $y$ va diviso per 2, e cambiato di segno.'],[''+2*b,'Devi ancora dividere per 2.']]},{nome:'$r$',giusta:''+r,errori:[[''+r*r,'Questo è il quadrato del raggio.'],[''+-r,'Un raggio è positivo.'],['√'+(a*a+b*b+f>0?a*a+b*b+f:3),'Controlla il segno del termine noto quando lo porti a destra.']]}]},
   passi:[{domanda:`Scrivi $x^2${mono(-2*a,'x')}$ come quadrato meno un numero.`,campo:{tipo:'esp',giusta:`${qu('x',a)}-${a*a}`,forma:'quadrato',errori:[[qu('x',a),`Il quadrato aggiunge $${a*a}$: devi toglierlo.`],[`${qu('x',-a)}-${a*a}`,'Il segno dentro la parentesi è sbagliato.'],[`${qu('x',a)}+${a*a}`,`$${a*a}$ va tolto, non aggiunto.`]]},aiuto:`La metà di $${-2*a}$ è $${-a}$.`,fatto:`$x^2${mono(-2*a,'x')}=${qu('x',a)}-${a*a}$`},
    {domanda:`Fai lo stesso con $y^2${mono(-2*b,'y')}$.`,campo:{tipo:'esp',lettera:'y',giusta:`${qu('y',b)}-${b*b}`,forma:'quadrato',errori:[[qu('y',b),`Il quadrato aggiunge $${b*b}$: devi toglierlo.`],[`${qu('y',-b)}-${b*b}`,'Il segno dentro la parentesi è sbagliato.']]},aiuto:`La metà di $${-2*b}$ è $${-b}$.`,fatto:`$y^2${mono(-2*b,'y')}=${qu('y',b)}-${b*b}$`},
    {domanda:'Porta i numeri a destra. Quanto vale $r^2$?',campo:{tipo:'num',giusta:''+r*r,errori:[...(f?[[''+(a*a+b*b+f),`Il termine noto $${f}$ cambia segno.`]]:[]),[''+-f,'Aggiungi anche i due numeri tolti dai quadrati.']]},aiuto:`$${a*a}+${b*b}${seg(-f)}$.`,fatto:`$r^2=${a*a}+${b*b}${seg(-f)}=${r*r}$`}],
   aiuti:['Riscrivi l’equazione nella forma $(x-a)^2+(y-b)^2=r^2$.',`Completa i quadrati: $x^2${mono(-2*a,'x')}=${qu('x',a)}-${a*a}$.`,`Ottieni $${circ(a,b,r*r)}$.`],
   soluzione:[`$${qu('x',a)}-${a*a}+${qu('y',b)}-${b*b}${seg(f)}=0$`,`$${circ(a,b,r*r)}$`,`Centro ${pt(a,b)}, raggio $${r}$`],
   grafico:{curve:cer(a,b,r*r),libero:true,nome:'Circonferenza con il suo centro',punti:[[a,b]],finestra:quadra([a-r,a+r],[b-r,b+r],.7)}}}});

P.push({id:'circonferenza',cap:5,livello:2,nome:'Scrivi la circonferenza',che:'Dal centro e un punto, o dal diametro',mini:'(x-2)^2+y^2=10',
 varianti(){const L=[];for(const t of[0,1])for(const a of da(-4,4))for(const b of da(-4,4))for(const u of da(-5,5))for(const v of da(-5,5))if(a&&b&&u&&v&&ab(a+u)<=8&&ab(b+v)<=8&&a+u&&b+v&&(a*2+b*3+u*5+v)%4==0)L.push({t,a,b,u,v});return[0,1].flatMap(t=>mescola(L.filter(d=>d.t==t),100))},
 crea({t,a,b,u,v}){const r2=u*u+v*v,R=circ(a,b,r2),[x,y]=[a+u,b+v],[z,w]=[a-u,b-v],rr=radq(r2);
  return{testo:t?`Un diametro di una circonferenza ha gli estremi ${pt(x,y,'A')} e ${pt(z,w,'B')}. Scrivi un’equazione della circonferenza.`:`Una circonferenza ha centro ${pt(a,b,'C')} e passa per ${pt(x,y,'P')}. Scrivi la sua equazione.`,
   finale:{tipo:'eqz',cosa:'circonferenza',giusta:R,punti:t?[[''+x,''+y,'A'],[''+z,''+w,'B']]:[[''+x,''+y,'P']],errori:[[circ(-a,-b,r2),'Il centro è giusto, ma nell’equazione le sue coordinate si sottraggono.'],[circ(a,b,rr),'A destra va il quadrato del raggio, non il raggio.'],...(t?[[circ(a,b,4*r2),'Hai usato il diametro: il raggio è la metà.']]:[[circ(x,y,r2),'Nelle parentesi va il centro, non il punto $P$.']]),[circ(a,b,r2*r2),'A destra va il quadrato del raggio: qui l’hai elevato due volte.']]},
   passi:[...(t?[{domanda:'Il centro è il punto medio del diametro. Quali sono le sue coordinate?',campo:{tipo:'multi',campi:[{nome:'$x$',giusta:''+a,errori:[[''+2*a,'Dividi per 2.'],[''+u,'Serve la somma diviso 2, non la differenza.']]},{nome:'$y$',giusta:''+b,errori:[[''+2*b,'Dividi per 2.'],[''+v,'Serve la somma diviso 2, non la differenza.']]}]},aiuto:'Fai la media delle ascisse e la media delle ordinate.',fatto:`Centro: ${pt(a,b,'C')}`}]:[]),
    {domanda:`Quanto vale $r^2$, il quadrato della distanza tra $C$ e $${t?'A':'P'}$?`,campo:{tipo:'num',giusta:''+r2,errori:[[rr,'Questo è il raggio: serve il suo quadrato.'],[''+(ab(u)+ab(v))**2,'Prima i quadrati, poi la somma.'],...(t?[[''+4*r2,'Questo è il quadrato del diametro.']]:[])]},aiuto:`Le differenze delle coordinate sono ${ab(u)} e ${ab(v)}.`,fatto:`$r^2=${ab(u)}^2+${ab(v)}^2=${r2}$`}],
   aiuti:['L’equazione è $(x-a)^2+(y-b)^2=r^2$, con il centro in ($a$; $b$).',t?`Il centro è il punto medio di $A$ e $B$: ${pt(a,b)}.`:`Il raggio è la distanza tra $C$ e $P$.`,`$r^2=${ab(u)}^2+${ab(v)}^2=${r2}$.`],
   soluzione:[...(t?[`Centro: ${pt(a,b)}`]:[]),`$r^2=${ab(u)}^2+${ab(v)}^2=${r2}$`,`$${R}$`,`Sviluppando: $${gen(a,b,r2)}$`],
   grafico:{curve:cer(a,b,r2),libero:true,nome:'La circonferenza',punti:t?[[a,b],[x,y],[z,w]]:[[a,b],[x,y]],finestra:quadra([a-r2**.5,a+r2**.5],[b-r2**.5,b+r2**.5],.7)},chiusura:'Vanno bene sia la forma con i quadrati sia quella sviluppata.'}}});

// punti interi sulle circonferenze, per avere intersezioni semplici
const INTERI={5:[[1,2],[2,1]],10:[[1,3],[3,1]],13:[[2,3],[3,2]],17:[[1,4],[4,1]],20:[[2,4],[4,2]],25:[[3,4],[4,3],[5,0],[0,5]]};
const tutti=r2=>{const S=new Map();for(const[x,y]of INTERI[r2])for(const s of[1,-1])for(const t of[1,-1])S.set(`${x*s},${y*t}`,[x*s||0,y*t||0]);return[...S.values()]};
P.push({id:'retta-circonferenza',cap:5,livello:2,nome:'Una retta e una circonferenza',che:'Trova i punti in comune',mini:'x^2+y^2=25',
 varianti(){const due=[],uno=[],no=[];for(const r2 of[5,10,13,17,20,25]){const T=tutti(r2);for(const A of T)for(const B of T){const u=B[0]-A[0],v=B[1]-A[1];if(u<=0||v%u)continue;const m=v/u,q=A[1]-m*A[0];if(m&&q)due.push({r2,m,q,X:[A,B]})}
   for(const[x,y]of T)if(y&&x%y==0&&x)uno.push({r2,m:-x/y,q:r2/y,X:[[x,y]]});for(const m of[-2,-1,1,2])for(const q of da(-12,12))if(q*q>r2*(1+m*m)&&q*q<2*r2*(1+m*m))no.push({r2,m,q,X:[]})}
   return[...mescola(due,100),...mescola(uno.filter(d=>Number.isInteger(d.q)),24),...mescola(no,26)]},
 crea({r2,m,q,X}){const A=1+m*m,B=2*m*q,C=q*q-r2,D=B*B-4*A*C,T=pol([A,B,C]),g=mcd(mcd(A,B),C),Ts=pol([A/g,B/g,C/g]),l=pol([m,q]),N=X.length;
  return{testo:`In quali punti la retta $y=${l}$ incontra la circonferenza $x^2+y^2=${r2}$?`,
   finale:{tipo:'punti',giusti:X.map(z=>z.map(String)),verifica:z=>{const s=z[0]**2+z[1]**2;return M.vicino(s,r2)?'Questo punto sta sulla circonferenza, ma non sulla retta.':'Controlla sostituendo: il tuo punto non sta sulla circonferenza.'}},
   passi:[{domanda:'Metti la retta nella circonferenza e porta tutto a sinistra. Quale trinomio ottieni?',campo:{tipo:'esp',giusta:T,zero:true,errori:[[pol([A,0,C]),`Nel quadrato di $${l}$ manca il doppio prodotto.`],[pol([A,B,q*q+r2]),`$${r2}$ passa a sinistra con il segno meno.`],[pol([1+m,B,C]),`$(${pol([m,0])})^2=${pol([m*m,0,0])}$.`]]},aiuto:`$x^2+(${l})^2=${r2}$.`,fatto:`$${T}=0$${g>1?`, cioè $${Ts}=0$`:''}`},
    {domanda:'Che segno ha il discriminante?',campo:{tipo:'scelta',opzioni:[['positivo',D>0||'Ricalcola $b^2-4ac$.'],['nullo',D==0||'Ricalcola $b^2-4ac$.'],['negativo',D<0||'Ricalcola $b^2-4ac$.']]},aiuto:`$${p(B/g)}^2-4·${A/g}·${p(C/g)}$.`,fatto:`Il discriminante di $${Ts}$ è $${D/g/g}$`}],
   aiuti:['I punti in comune soddisfano tutte e due le equazioni: metti la $y$ della retta nella circonferenza.',`Ottieni $x^2+(${l})^2=${r2}$.`,`In ordine: $${Ts}=0$. Trovate le $x$, ricava le $y$ dalla retta.`],
   soluzione:[`$x^2+(${l})^2=${r2}$`,`$${Ts}=0$`,N?`$x=${X.map(z=>z[0]).join('$ oppure $x=')}$`:`Il discriminante è $${D/g/g}$: nessuna soluzione reale`,...(N?[`Punti: ${X.map(z=>pt(...z)).join(' e ')}`]:[])],
   grafico:{curve:[...cer(0,0,r2),x=>m*x+q],libero:true,nome:'La circonferenza e la retta',punti:X,finestra:quadra([-(r2**.5),r2**.5],[-(r2**.5),r2**.5],1)},
   chiusura:N==2?'Due punti in comune: la retta è secante.':N?'Un solo punto in comune: la retta è tangente.':'Nessun punto in comune: la retta è esterna.'}}});

P.push({id:'tangente',cap:5,livello:3,nome:'La tangente in un punto',che:'Perpendicolare al raggio',mini:'px+qy=r^2',
 varianti(){const L=[];for(const a of da(-4,4))for(const b of da(-4,4))for(const r2 of[5,10,13,17,20,25])for(const[u,v]of tutti(r2))if(u&&v&&(a||b)&&a+u&&b+v)L.push({a,b,u,v});return mescola(L,200)},
 crea({a,b,u,v}){const r2=u*u+v*v,x=a+u,y=b+v,per=(A,B,X=x,Y=y)=>abc(...impl(A,B,-A*X-B*Y))+'=0',R=per(u,v),mr=fr(v,u),m=fr(-u,v);
  return{testo:`Scrivi un’equazione della retta tangente alla circonferenza $${circ(a,b,r2)}$ nel suo punto ${pt(x,y,'P')}.`,
   finale:{tipo:'eqz',giusta:R,punti:[[''+x,''+y,'P']],errori:[[per(v,-u),'Questa retta contiene il raggio: la tangente è perpendicolare al raggio.'],[per(u,-v),'Passa per $P$, ma la pendenza ha il segno sbagliato.'],[per(v,u),'Serve anche il reciproco della pendenza del raggio.'],[per(x,y),`Il centro non è l’origine: usa il raggio che va da ${pt(a,b)} a $P$.`],[per(u,v,a,b),'La direzione è giusta, ma questa retta passa per il centro.']]},
   passi:[{domanda:'Qual è il centro della circonferenza?',campo:{tipo:'multi',campi:[{nome:'$x$',giusta:''+a,errori:[[''+-a,'Il segno è opposto a quello nella parentesi.']]},{nome:'$y$',giusta:''+b,errori:[[''+-b,'Il segno è opposto a quello nella parentesi.']]}]},aiuto:'Confronta con $(x-a)^2+(y-b)^2=r^2$.',fatto:`Centro: ${pt(a,b,'C')}`},
    {domanda:'Qual è la pendenza del raggio che arriva in $P$?',campo:{tipo:'num',giusta:mr,errori:[[fr(u,v),'È al contrario: la variazione verticale sta sopra.'],[opp(mr),'Controlla il segno.']]},aiuto:`Da $C$ a $P$: $${u}$ in orizzontale, $${v}$ in verticale.`,fatto:`Pendenza del raggio: $${mr}$`},
    {domanda:'E la pendenza della tangente?',campo:{tipo:'num',giusta:m,errori:[[mr,'Questa è la pendenza del raggio.'],[opp(m),'Il segno deve cambiare.'],[opp(mr),'Serve anche il reciproco.']]},aiuto:'L’opposto del reciproco.',fatto:`Pendenza della tangente: $${m}$`}],
   aiuti:['La tangente è perpendicolare al raggio che arriva nel punto di contatto.',`Il centro è ${pt(a,b)}: il raggio ha pendenza $${mr}$.`,`La tangente passa per $P$ e ha pendenza $${m}$.`],
   soluzione:[`Centro ${pt(a,b)}, pendenza del raggio $${mr}$`,`Pendenza della tangente: $${m}$`,`$y${seg(-y)}=${p(m)}(x${seg(-x)})$`,`$${R}$`],
   grafico:{curve:[...cer(a,b,r2),t=>y-u/v*(t-x)],libero:true,nome:'La circonferenza e la sua tangente',punti:[[a,b],[x,y]],finestra:quadra([a-r2**.5,a+r2**.5],[b-r2**.5,b+r2**.5],1)}}}});

P.push({id:'trova-errore',cap:5,livello:2,nome:'Trova l’errore',che:'Tre modi tipici di sbagliare il raggio',mini:'(x+3)^2+(y-1)^2=4',guidato:true,
 varianti(){return['quadrati','segno','raggio'].flatMap((t,i)=>mescola(CENTRI().filter(d=>{const f=d.a**2+d.b**2-d.r**2;return f&&(t!='quadrati'||f<0)}),60,11+i).map(d=>({t,...d})))},
 crea({t,a,b,r}){const r2=r*r,f=a*a+b*b-r2,E=gen(a,b,r2),X=`x^2${mono(-2*a,'x')}`,Y=`y^2${mono(-2*b,'y')}`,Q='Questo passaggio segue bene da quello prima: l’errore è già successo.',J='Questo passaggio è giusto.';let righe,k,perche;
  if(t=='quadrati'){righe=[`$${X}+${Y}=${-f}$`,`$${circ(a,b,-f)}$`,`$r^2=${-f}$`];k=1;perche=`Completando i quadrati si aggiungono $${a*a}$ e $${b*b}$: vanno aggiunti anche a destra.`}
  if(t=='segno'){righe=[`$${X}+${Y}=${-f}$`,`$${circ(a,b,r2)}$`,`Centro ${pt(-a,-b)}, raggio $${r}$`];k=2;perche=`Nella forma $(x-a)^2+(y-b)^2=r^2$ le coordinate del centro si sottraggono: il centro è ${pt(a,b)}.`}
  if(t=='raggio'){righe=[`$${X}+${Y}=${-f}$`,`$${circ(a,b,r2)}$`,`Centro ${pt(a,b)}, raggio $${r2}$`];k=2;perche=`A destra c’è $r^2$: il raggio è $√${r2}=${r}$.`}
  return{testo:`Questa soluzione contiene un errore. Trovalo, poi scrivi tu il centro ($a$; $b$) e il raggio $r$ della circonferenza $${E}$.`,
   finale:{tipo:'multi',domanda:'Ora scrivi tu il centro e il raggio.',campi:[{nome:'$a$',giusta:''+a,errori:[[''+-a,'Il segno è opposto.']]},{nome:'$b$',giusta:''+b,errori:[[''+-b,'Il segno è opposto.']]},{nome:'$r$',giusta:''+r,errori:[[''+r2,'Questo è il quadrato del raggio.'],...(f<0?[['√'+-f,'Mancano i numeri aggiunti per completare i quadrati.']]:[])]}]},
   passi:[{domanda:'In quale riga si sbaglia? Toccala.',campo:{tipo:'scelta',righe:true,opzioni:righe.map((s,i)=>[s,i==k||(i<k?J:Q)])},aiuto:'Sviluppa i quadrati della seconda riga e confronta con la prima.',fatto:perche}],
   aiuti:['Scrivi la forma $(x-a)^2+(y-b)^2=r^2$.',`$${circ(a,b,r2)}$.`,'Il centro ha i segni opposti a quelli nelle parentesi. Il raggio è la radice del numero a destra.'],
   soluzione:[`$${X}+${Y}=${-f}$`,`Aggiungo $${a*a}$ e $${b*b}$ a tutti e due i membri: $${circ(a,b,r2)}$`,`Centro ${pt(a,b)}, raggio $${r}$`],chiusura:'Per controllare, sviluppa i quadrati: deve tornare l’equazione di partenza.'}}});

const TERNE=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]];
P.push({id:'distanza-retta',cap:6,livello:2,nome:'Un punto e una retta',che:'La distanza più corta',mini:'abs(3x+4y+c)/5',
 varianti(){const L=[];for(const[a0,b0,n]of TERNE)for(const s of[1,-1])for(const x of da(-6,6))for(const y of da(-6,6))for(const c of da(-15,15)){const N=a0*x+s*b0*y+c;if(mcd(mcd(a0,b0),c)>1||!x||!y||!c||!N||(x*5+y*3+c)%5)continue;if(N%n==0||ab(N)<n*3&&(c+x)%3==0)L.push({a:a0,b:s*b0,n,x,y,c})}return mescola(L,220)},
 crea({a,b,n,x,y,c}){const N=a*x+b*y+c,R=fr(ab(N),n);
  return{testo:`Quanto dista il punto ${pt(x,y,'P')} dalla retta $${abc(a,b,c)}=0$?`,
   finale:{tipo:'num',giusta:R,errori:[[fr(N,n),'Una distanza è positiva: prendi il valore assoluto.'],[''+ab(N),`Devi ancora dividere per $√(${a}^2+${p(b)}^2)$.`],[fr(ab(N),a+ab(b)),'La radice di una somma di quadrati non è la somma dei numeri.'],[fr(ab(N),n*n),'Al denominatore serve la radice.'],[fr(ab(a*x+b*y),n),`Hai dimenticato il termine noto $${c}$.`],[fr(ab(a*y+b*x+c),n),'Hai scambiato le coordinate del punto.']]},
   passi:[{domanda:`Metti le coordinate di $P$ in $${abc(a,b,c)}$. Quanto viene?`,campo:{tipo:'num',giusta:''+N,errori:[[''+(a*y+b*x+c),'Hai scambiato le coordinate.'],[''+(a*x-b*y+c),'Controlla il segno del termine con la $y$.']]},aiuto:`$${a}·${p(x)}${seg(b)}·${p(y)}${seg(c)}$.`,fatto:`$${a}·${p(x)}${seg(b)}·${p(y)}${seg(c)}=${N}$`},
    {domanda:`Quanto vale $√(${a}^2+${p(b)}^2)$?`,campo:{tipo:'num',giusta:''+n,forma:'calcolata',errori:[[''+(a+ab(b)),'Prima i quadrati, poi la somma, poi la radice.'],[''+n*n,'Manca la radice.']]},aiuto:`$${a*a}+${b*b}=${n*n}$.`,fatto:`$√(${a}^2+${p(b)}^2)=${n}$`}],
   aiuti:['La distanza di un punto da una retta è $abs(ax+by+c)/√(a^2+b^2)$, con le coordinate del punto.',`Al numeratore: $${a}·${p(x)}${seg(b)}·${p(y)}${seg(c)}=${N}$.`,`Al denominatore: $√(${a*a}+${b*b})=${n}$.`],
   soluzione:[`$abs(${a}·${p(x)}${seg(b)}·${p(y)}${seg(c)})/√(${a*a}+${b*b})=${ab(N)}/${n}$`,...(R!=`${ab(N)}/${n}`?[`$${ab(N)}/${n}=${R}$`]:[])],chiusura:'È la lunghezza del segmento perpendicolare alla retta: ogni altro percorso è più lungo.'}}});

P.push({id:'tangenti',cap:6,livello:3,nome:'Le due rette tangenti',che:'Distanza dal centro uguale al raggio',mini:'3x+4y+k=0',
 varianti(){const L=[];for(const[a,b0,n]of TERNE)for(const s of[1,-1])for(const x of da(-4,4))for(const y of da(-4,4))for(const r of[1,2,3,4,5])if(x&&y&&(n<13||r<4))L.push({a,b:s*b0,n,x,y,r});return mescola(L.filter(d=>mcd(d.a,d.b)==1),200)},
 crea({a,b,n,x,y,r}){const h=a*x+b*y,G=[-h-n*r,-h+n*r],I=`${a}x${mono(b,'y')}+k=0`,hk=pol([1,h],'k');
  return{testo:`Per quali valori di $k$ la retta $${I}$ è tangente alla circonferenza $${circ(x,y,r*r)}$?`,
   finale:{tipo:'sol',lettera:'k',quali:'valori',giuste:G.map(String),nessuna:'Due rette parallele alla direzione data toccano la circonferenza: qualche valore c’è.',manca:true,verifica:k=>{const d=ab(h+k)/n;return`Con questo valore la distanza della retta dal centro è ${Number.isInteger(d)?d:'circa '+String(+d.toFixed(2)).replace('.',',')}, mentre il raggio è ${r}.`},errori:[[[-h-r,-h+r].map(String),`Hai dimenticato di moltiplicare il raggio per $√(${a}^2+${p(b)}^2)=${n}$.`],[[h-n*r,h+n*r].map(String),`Quando porti $${h}$ dall’altra parte cambia segno.`],[[-h-n*r*r,-h+n*r*r].map(String),`Il raggio è $${r}$, non $${r*r}$.`]]},
   passi:[{domanda:'Quanto misura il raggio?',campo:{tipo:'num',giusta:''+r,errori:[[''+r*r,'Questo è $r^2$.']]},aiuto:`$r^2=${r*r}$.`,fatto:`Centro ${pt(x,y)}, raggio ${r}`},
    {domanda:`Metti le coordinate del centro in $${I.replace('=0','')}$. Che cosa ottieni?`,campo:{tipo:'esp',lettera:'k',giusta:hk,forma:'sviluppata',errori:[[pol([1,-h],'k'),'Il centro ha i segni opposti a quelli nelle parentesi.']]},aiuto:`$${a}·${p(x)}${seg(b)}·${p(y)}+k$.`,fatto:`La distanza dal centro è $abs(${hk})/${n}$`}],
   aiuti:['Una retta è tangente se la sua distanza dal centro è uguale al raggio.',`La distanza dal centro ${pt(x,y)} è $abs(${hk})/${n}$.`,`Deve essere $abs(${hk})=${n*r}$: ci sono due casi.`],
   soluzione:[`$abs(${hk})/${n}=${r}$`,`$${hk}=${-n*r}$ oppure $${hk}=${n*r}$`,`$k=${G[0]}$ oppure $k=${G[1]}$`],
   chiusura:'Le due tangenti sono parallele, una da una parte e una dall’altra del centro.',
   grafico:{curve:[...cer(x,y,r*r),...G.map(k=>t=>(-k-a*t)/b)],libero:true,nome:'La circonferenza e le due tangenti',punti:[[x,y]],finestra:quadra([x-r,x+r],[y-r,y+r],1)}}}});

P.push({id:'parametriche',cap:6,livello:2,nome:'Eliminare il parametro',che:'Dalle equazioni parametriche a una sola',mini:'x=1+3t',
 varianti(){const L=[];for(const a of da(-6,6))for(const b of da(-6,6))for(const u of da(-5,5))for(const v of da(-5,5))if(a&&b&&u>0&&v&&u!=ab(v)&&mcd(u,v)==1&&(a*3+b+u*5+v)%3==0)L.push({a,b,u,v});return mescola(L,200)},
 crea({a,b,u,v}){const per=(A,B,X=a,Y=b)=>abc(...impl(A,B,-A*X-B*Y))+'=0',R=per(v,-u),par=(k,d)=>`${k}${mono(d,'t')}`,t2=[a+u,b+v];
  return{testo:`Una retta ha equazioni parametriche ${sis(`x=${par(a,u)}`,`y=${par(b,v)}`)} Scrivi la sua equazione in $x$ e $y$, senza $t$.`,
   finale:{tipo:'eqz',giusta:R,punti:[[''+a,''+b,''],[''+t2[0],''+t2[1],'']],errori:[[per(u,-v),'La pendenza è al contrario: lo spostamento verticale sta sopra.'],[per(v,u),'La pendenza ha il segno sbagliato.'],[per(b,-a,u,v),'Hai scambiato il punto e la direzione: i numeri che moltiplicano $t$ danno la direzione.'],[per(u,v),'Questa è la retta perpendicolare.']]},
   passi:[{domanda:'Quale punto trovi con $t=0$?',campo:{tipo:'multi',campi:[{nome:'$x$',giusta:''+a,errori:[[''+u,'Questo è il numero che moltiplica $t$.']]},{nome:'$y$',giusta:''+b,errori:[[''+v,'Questo è il numero che moltiplica $t$.']]}]},aiuto:'Metti 0 al posto di $t$.',fatto:`Un punto della retta: ${pt(a,b)}`},
    {domanda:'Quando $t$ cresce di 1, di quanto cambiano $x$ e $y$? Scrivi la pendenza.',campo:{tipo:'num',giusta:fr(v,u),errori:[[fr(u,v),'È al contrario: la variazione di $y$ sta sopra.'],[fr(-v,u),'Controlla il segno.']]},aiuto:`$x$ cambia di $${u}$, $y$ di $${v}$.`,fatto:`Pendenza: $${fr(v,u)}$`}],
   aiuti:['Puoi ricavare $t$ da un’equazione e metterlo nell’altra, oppure trovare un punto e la pendenza.',`Con $t=0$ trovi il punto ${pt(a,b)}.`,`Quando $t$ cresce di 1, $x$ cambia di $${u}$ e $y$ di $${v}$: la pendenza è $${fr(v,u)}$.`],
   soluzione:[`Punto: ${pt(a,b)}`,`Pendenza: $${fr(v,u)}$`,`$y${seg(-b)}=${p(fr(v,u))}(x${seg(-a)})$`,`$${R}$`],chiusura:`Controlla con $t=1$: il punto ${pt(...t2)} deve soddisfare l’equazione.`}}});

const V={v:'ANALITICA1',titolo:'Rette e circonferenze',tasti:['y','='],problemi:P};
if(typeof module!='undefined')module.exports=V;else(window.PROBLEMI_I=V);
})(typeof module!='undefined'?require('./motore.js'):MOTORE);
