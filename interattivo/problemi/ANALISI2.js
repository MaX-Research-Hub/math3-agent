// Problemi interattivi di «Derivate» (ANALISI2). La forma dei problemi è spiegata in S15.js.
(function(M){
const {pol,fr,conPar:p,mescola,da,mcd,num,rad}=M;
const seg=s=>(''+s).startsWith('-')?''+s:'+'+s,opp=s=>s=='0'?s:s.startsWith('-')?s.slice(1):'-'+s,ab=Math.abs;
const nu=(r,l='x')=>r?`${l}${seg(''+-r)}`:l,ev=(P,x)=>P.reduce((s,c)=>s*x+c,0),der=P=>P.slice(0,-1).map((c,i)=>c*(P.length-1-i));
const pt=(x,y,n='')=>`${n?`$${n}$ `:''}($${x}$; $${y}$)`,lin=(m,b)=>(m=='0'?'':m=='1'?'x':m=='-1'?'-x':m+'x')+(b=='0'?(m=='0'?'0':''):m=='0'?b:seg(b));
// k davanti a un'espressione; seguito: con il segno, in mezzo a una somma
const volte=(k,s)=>k==1?s:k==-1?'-'+s:k+s,poi=(k,s)=>(k>0?'+':'')+volte(k,s);
const E=(a,b=0)=>{const s=pol([a,b]);return s=='x'?'e^x':`e^(${s})`};
function fin(X,V,k=1.5,j=k){const a=Math.min(...X),b=Math.max(...X),c=Math.min(...V),d=Math.max(...V);return[a-k,b+k,c-j,d+j]}
const fincubica=(F,X)=>{const a=Math.min(...X),b=Math.max(...X),l=(b-a||2)*.35+.4,V=[0,...da(0,40).map(i=>ev(F,a-l+(b-a+2*l)*i/40))],c=Math.min(...V),d=Math.max(...V);return[a-l,b+l,c,d+(d-c)*.1]};
const P=[];

P.push({id:'rapporto',cap:1,livello:1,nome:'Il rapporto incrementale',che:'La derivata prima delle regole',mini:'f(a+h)-f(a)',
 varianti(){const L=[];for(const a of[1,-1,2,-2,3])for(const b of da(-5,5))for(const c of da(-4,4))for(const x of[-3,-2,-1,1,2,3,4])if(b&&c&&2*a*x+b&&(a+b*3+c*5+x*7)%3==0)L.push({a,b,c,x});return mescola(L,200)},
 crea({a,b,c,x}){const F=[a,b,c],m=2*a*x+b,y=ev(F,x),R=pol([a,m],'h'),T=pol([a,m,y],'h'),ar=pol([1,x],'h').replace(/^h\+?(-?)(\d+)$/,(_,s,n)=>`${s}${n}+h`);
  return{testo:`Con $f(x)=${pol(F)}$, semplifica il rapporto incrementale $(f(${ar})-f(${x}))/h$.`,
   finale:{tipo:'esp',lettera:'h',giusta:R,errori:[[''+m,'Questo è il limite del rapporto, per $h$ che tende a 0: prima scrivi il rapporto con $h$.'],[pol([a,m,0],'h'),'Devi ancora dividere per $h$.'],[pol([a,b],'h'),`Nel quadrato $(${ar})^2$ manca il doppio prodotto.`],[pol([1,m],'h'),`$${a}$ moltiplica anche $h^2$.`]]},
   passi:[{domanda:`Quanto fa $f(${x})$?`,campo:{tipo:'num',giusta:''+y},aiuto:`Metti $${x}$ al posto di $x$.`,fatto:`$f(${x})=${y}$`},
    {domanda:`Sviluppa $f(${ar})$.`,campo:{tipo:'esp',lettera:'h',giusta:T,forma:'sviluppata',errori:[[pol([a,b,y],'h'),'Nel quadrato manca il doppio prodotto.'],[pol([a,b,c+a*x*x],'h'),`$${b}$ moltiplica anche $${x}$, e nel quadrato serve il doppio prodotto.`]]},aiuto:`$(${ar})^2=h^2${seg(2*x)}h+${x*x}$.`.replace(/([+-])1h/,'$1h'),fatto:`$f(${ar})=${T}$`}],
   aiuti:[`Calcola $f(${ar})$, mettendo $${ar}$ al posto di ogni $x$.`,`$f(${ar})=${T}$ e $f(${x})=${y}$.`,`La differenza è $${pol([a,m,0],'h')}$: ora dividi per $h$.`],
   soluzione:[`$f(${ar})=${T}$`,`$f(${ar})-f(${x})=${pol([a,m,0],'h')}$`,`Diviso $h$: $${R}$`],
   chiusura:`Quando $h$ tende a 0 il rapporto tende a $${m}$: quindi $f'(${x})=${m}$.`}}});

P.push({id:'polinomio',cap:1,livello:1,nome:'Derivare un polinomio',che:'L’esponente scende davanti',mini:'n·x^(n-1)',
 varianti(){const L=[];for(const n of[3,4,5])for(const a of[-3,-2,-1,1,2,3])for(const b of da(-5,5))for(const c of da(-7,7))for(const d of[-6,-4,-1,2,5,8])if(b&&c&&(n*3+a+b*5+c+d)%7==0)L.push({n,a,b,c,d});return mescola(L,200)},
 crea({n,a,b,c,d}){const F=Array(n+1).fill(0);F[0]=a;F[n-2]+=b;F[n-1]=c;F[n]=d;const D=der(F),s=[...F.slice(0,-1).map((t,i)=>t*(n-i)),0],q=F.slice(0,-1);
  return{testo:`Calcola la derivata di $f(x)=${pol(F)}$.`,
   finale:{tipo:'esp',larga:true,prima:"$f'(x)$ =",giusta:pol(D),forma:'sviluppata',errori:[[pol([...D.slice(0,-1),c+d]),'La derivata di una costante è 0: il termine noto sparisce.'],[pol(s),'Oltre a portare davanti l’esponente, devi abbassarlo di uno.'],[pol(q),'L’esponente, prima di scendere di uno, passa davanti come fattore.'],[pol([...D.slice(0,-1),0]),`La derivata di $${pol([c,0])}$ è $${c}$, non 0.`]]},
   passi:[{domanda:`Qual è la derivata di $${pol([a,...Array(n).fill(0)])}$?`,campo:{tipo:'esp',giusta:pol([a*n,...Array(n-1).fill(0)]),errori:[[pol([a*n,...Array(n).fill(0)]),'L’esponente deve scendere di uno.'],[pol([a,...Array(n-1).fill(0)]),`Manca il fattore ${n}.`]]},aiuto:`L’esponente ${n} va davanti e diventa ${n-1}.`,fatto:`Il primo termine dà $${pol([a*n,...Array(n-1).fill(0)])}$`},
    {domanda:`E la derivata di $${pol([c,d])}$?`,campo:{tipo:'num',giusta:''+c,errori:[[''+(c+d),'La derivata di una costante è 0.'],['0',`La derivata di $${pol([c,0])}$ non è 0.`]]},aiuto:'È una retta: la derivata è la pendenza.',fatto:`Gli ultimi due termini danno $${c}$`}],
   aiuti:['Si deriva un termine alla volta.','Per ogni potenza l’esponente va davanti come fattore, poi scende di uno.',`Il termine $${d}$ è costante: la sua derivata è 0.`],
   soluzione:[...[0,n-2,n-1].filter((i,j,L)=>L.indexOf(i)==j).map(i=>{const z=[F[i],...Array(n-i).fill(0)];return`Da $${pol(z)}$ viene $${pol(der(z))}$`}),`$f'(x)=${pol(D)}$`],chiusura:`La derivata ha un grado in meno: da ${n} a ${n-1}.`}}});

P.push({id:'potenze',cap:1,livello:2,nome:'Radici e frazioni',che:'Esponenti frazionari e negativi',mini:'√x=x^(1/2)',
 varianti(){const L=[];for(const a of da(-8,8))for(const b of da(-6,6))for(const n of[1,2,3])if(a&&b)L.push({a,b,n});return mescola(L,160)},
 crea({a,b,n}){const A=fr(a,2),B=-b*n,x1=n==1?'x':`x^${n}`,x2=`x^${n+1}`,fq=(k,d)=>{const[s,t]=k.split('/');return`${s}/${t?`(${t}${d})`:d}`},tA=fq(A,'√x'),R=(u,v,d=x2)=>`${u}${v<0?'-':'+'}${ab(v)}/${d}`,F=`${volte(a,'√x')}${b<0?'-':'+'}${ab(b)}/${x1}`;
  return{testo:`Calcola la derivata di $f(x)=${F}$, per $x>0$.`,
   finale:{tipo:'fun',prima:"$f'(x)$ =",giusta:R(tA,B),errori:[[R(tA,-B),`L’esponente di $1/${x1}$ è negativo: scendendo davanti porta un meno.`],[R(tA,B,n==1?'1':n==2?'x':'x^2'),`Da $-${n}$ l’esponente scende a $-${n+1}$, non sale.`],[R(fq(''+a,'√x'),B),'Manca il fattore $1/2$ della radice.'],[R(`${A}·√x`,B),`La derivata di $√x$ è $1/(2√x)$: la radice va al denominatore.`]]},
   passi:[{domanda:`Qual è la derivata di $${volte(a,'√x')}$?`,campo:{tipo:'fun',giusta:tA,errori:[[fq(''+a,'√x'),'Manca il fattore $1/2$.'],[`${A}·√x`,'L’esponente $1/2$ scende a $-1/2$: la radice va al denominatore.']]},aiuto:`$√x=x^(1/2)$, e $1/2-1=-1/2$.`,fatto:`La prima parte dà $${tA}$`},
    {domanda:`Qual è la derivata di $${b}/${x1}$?`,campo:{tipo:'fun',giusta:`${B}/${x2}`,errori:[[`${-B}/${x2}`,'L’esponente è negativo: serve un meno.']]},aiuto:`$1/${x1}=x^(-${n})$.`,fatto:`La seconda parte dà $${B}/${x2}$`}],
   aiuti:['Scrivi radici e frazioni come potenze, poi usa la regola delle potenze.',`$√x=x^(1/2)$ e $1/${x1}=x^(-${n})$.`,`La derivata di $√x$ è $1/(2√x)$, quella di $1/${x1}$ è $-${n}/${x2}$.`],
   soluzione:[`$f(x)=${volte(a,'x^(1/2)')}${poi(b,`x^(-${n})`)}$`,`$f'(x)=${R(tA,B)}$`]}}});

P.push({id:'prodotto',cap:1,livello:2,nome:'La regola del prodotto',che:'Due fattori, due addendi',mini:"f'g+fg'",
 varianti(){const T=[[],[],[],[]];for(const a of[-3,-2,-1,1,2,3,4])for(const b of da(-5,5))if(b){for(const k of[-2,-1,1,2,3])T[0].push({t:'exp',a,b,k});T[1].push({t:'sin',a,b});T[2].push({t:'cos',a,b})}for(const a of[-3,-2,-1,1,2,3,4,5])for(const n of[1,2,3,4])T[3].push({t:'ln',a,n});return T.flatMap((L,i)=>mescola(L,[70,45,45,32][i]))},
 crea({t,a,b,k,n}){const A=pol([a,b]),I=t=='ln'?volte(a,n==1?'x':`x^${n}`):`(${A})`,G=t=='exp'?E(k):t=='ln'?'ln x':t+' x',dF=t=='ln'?(n==1?''+a:`${a*n}${n==2?'x':`x^${n-1}`}`):''+a,dG=t=='exp'?volte(k,E(k)):t=='sin'?'cos x':t=='cos'?'-sin x':'1/x';
  const R={exp:`(${pol([a*k,a+b*k])})${G}`,sin:`${volte(a,'sin x')}+(${A})cos x`,cos:`${volte(a,'cos x')}-(${A})sin x`,ln:n==1?`${volte(a,'ln x')}${seg(a)}`:`${dF}·ln x${poi(a,n==2?'x':`x^${n-1}`)}`}[t],F=`${I}${G}`;
  const no={exp:[[`${volte(a*k,G)}`,'La derivata di un prodotto non è il prodotto delle derivate.'],...(k!=1?[[`(${pol([a,a+b])})${G}`,`La derivata di $${G}$ è $${dG}$: manca il fattore $${k}$.`]]:[]),[volte(a,G),`Manca il secondo addendo: il primo fattore per la derivata di $${G}$.`]],
   sin:[[volte(a,'cos x'),'La derivata di un prodotto non è il prodotto delle derivate.'],[`${volte(a,'sin x')}-(${A})cos x`,'La derivata di $sin x$ è $cos x$, con il più.'],[`(${A})cos x`,'Manca il primo addendo: la derivata del primo fattore per il secondo.']],
   cos:[[volte(-a,'sin x'),'La derivata di un prodotto non è il prodotto delle derivate.'],[`${volte(a,'cos x')}+(${A})sin x`,'La derivata di $cos x$ è $-sin x$, con il meno.'],[`-(${A})sin x`,'Manca il primo addendo: la derivata del primo fattore per il secondo.']],
   ln:[[`${dF}/x`,'La derivata di un prodotto non è il prodotto delle derivate.'],[`${dF}·ln x`,`Manca il secondo addendo: $${I}$ per la derivata di $ln x$.`],[`${dF}·ln x+1/x`,`$1/x$ va moltiplicato per $${I}$.`]]}[t];
  return{testo:`Calcola la derivata di $f(x)=${F}$${t=='ln'?', per $x>0$':''}.`,
   finale:{tipo:'fun',prima:"$f'(x)$ =",giusta:R,errori:no},
   passi:[{domanda:`Il primo fattore è $${I.replace(/^\((.*)\)$/,'$1')}$. Qual è la sua derivata?`,campo:{tipo:'fun',giusta:dF},aiuto:'È un polinomio.',fatto:`Derivata del primo fattore: $${dF}$`},
    {domanda:`Il secondo fattore è $${G}$. Qual è la sua derivata?`,campo:{tipo:'fun',giusta:dG,errori:t=='exp'&&k!=1?[[G,`Serve anche la derivata dell’esponente, $${k}$.`]]:t=='cos'?[['sin x','Il segno è meno.']]:t=='sin'?[['-cos x','Il segno è più.']]:[]},aiuto:{exp:`La derivata di $e^x$ è $e^x$. Qui l’esponente è $${pol([k,0])}$.`,sin:'Seno e coseno si scambiano.',cos:'Seno e coseno si scambiano, e compare un meno.',ln:'È una frazione.'}[t],fatto:`Derivata del secondo fattore: $${dG}$`}],
   aiuti:['La derivata di $f·g$ è derivata della prima per la seconda, più la prima per la derivata della seconda.',`Le due derivate sono $${dF}$ e $${dG}$.`,`$${dF}·${G}+${I}·(${dG})$.`],
   soluzione:[`$${dF}·${G}+${I}·(${dG})$`,`$f'(x)=${R}$`],chiusura:'Va bene qualunque forma equivalente: si può raccogliere oppure no.'}}});

P.push({id:'quoziente',cap:1,livello:2,nome:'La regola del quoziente',che:'L’ordine dei due prodotti conta',mini:"(f'g-fg')/g^2",
 varianti(){const A=[],B=[];for(const a of da(-4,5))for(const b of da(-5,5))for(const c of[1,2,3])for(const d of da(-5,5))if(a&&b&&d&&a*d-b*c&&mcd(a,b)==1&&mcd(c,d)==1)A.push({t:0,a,b,c,d});for(const a of da(-6,6))for(const b of da(-5,5))if(a&&b&&b*b!=-a)B.push({t:1,a,b});return[...mescola(A,110),...mescola(B,80)]},
 crea({t,a,b,c,d}){const N=t?[1,0,a]:[a,b],D=t?[1,b]:[c,d],dN=der(N),dD=der(D),mul=(P,Q)=>{const R=Array(P.length+Q.length-1).fill(0);P.forEach((x,i)=>Q.forEach((y,j)=>R[i+j]+=x*y));return R},S=mul(dN,D),U=mul(N,dD),T=S.length>=U.length?S.map((s,i)=>s-(U[i-(S.length-U.length)]||0)):U.map((u,i)=>(S[i-(U.length-S.length)]||0)-u),n=pol(N),q=pol(D),Q=`(${q})^2`,R=`(${pol(T)})/${Q}`,pu=pol(S.map((s,i)=>s+(U[i-(S.length-U.length)]||0)));
  return{testo:`Calcola la derivata di $f(x)=(${n})/(${q})$.`,
   finale:{tipo:'fun',prima:"$f'(x)$ =",giusta:R,errori:[[`(${pol(T.map(x=>-x))})/${Q}`,'I due prodotti sono nell’ordine sbagliato: prima la derivata del numeratore.'],[`(${pol(dN)})/(${pol(dD)})`,'La derivata di un quoziente non è il quoziente delle derivate.'],[`(${pol(T)})/(${q})`,'Il denominatore va al quadrato.'],[`(${pu})/${Q}`,'Al numeratore serve una differenza, non una somma.']]},
   passi:[{domanda:`Calcola la derivata di $${n}$ per $${q}$.`,campo:{tipo:'esp',giusta:pol(S)},aiuto:`La derivata di $${n}$ è $${pol(dN)}$.`,fatto:`Primo prodotto: $${pol(S)}$`},
    {domanda:`Togli $${n}$ per la derivata di $${q}$. Quale numeratore ottieni?`,campo:{tipo:'esp',giusta:pol(T),forma:'sviluppata',errori:[[pol(T.map(x=>-x)),'L’ordine è al contrario.']]},aiuto:`La derivata di $${q}$ è $${pol(dD)}$: metti tra parentesi quello che togli.`,fatto:`Numeratore: $${pol(T)}$`}],
   aiuti:["La regola è $(f'g-fg')/g^2$.",`La derivata del numeratore è $${pol(dN)}$, quella del denominatore è $${pol(dD)}$.`,`Al numeratore: $${pol(S)}-(${pol(U)})$.`],
   soluzione:[`Numeratore: $${pol(S)}-(${pol(U)})=${pol(T)}$`,`$f'(x)=${R}$`],chiusura:t?'Il denominatore è sempre positivo: il segno della derivata è quello del numeratore.':'Il numeratore è un numero: la derivata ha sempre lo stesso segno.'}}});

P.push({id:'catena',cap:1,livello:2,nome:'Una funzione dentro l’altra',che:'La regola della catena',mini:"f'(g(x))·g'(x)",
 varianti(){const T=[[],[],[],[],[]];for(const a of[-3,-2,2,3,4,5])for(const b of da(-5,5))if(b){for(const n of[3,4,5])T[0].push({t:'pot',a,b,n});T[1].push({t:'sin',a,b});T[1].push({t:'cos',a,b})}for(const a of[-3,-2,-1,1,2,3])for(const b of da(-4,4))if(b)T[2].push({t:'exp',a,b});for(const a of[1,2,3,4])for(const b of da(1,9)){T[3].push({t:'ln',a,b});T[4].push({t:'rad',a,b})}return T.flatMap((L,i)=>mescola(L,[50,50,35,30,30][i]))},
 crea({t,a,b,n}){const I=pol(t=='pot'||t=='sin'||t=='cos'?[a,b]:[a,0,b]),dI=pol(der(t=='pot'||t=='sin'||t=='cos'?[a,b]:[a,0,b])),
   O={pot:[`(${I})^${n}`,`${n}(${I})^${n-1}`,`${a*n}(${I})^${n-1}`,'$u^'+n+'$',`$${n}u^${n-1}$`],sin:[`sin(${I})`,`cos(${I})`,volte(a,`cos(${I})`),'$sin u$','$cos u$'],cos:[`cos(${I})`,`-sin(${I})`,volte(-a,`sin(${I})`),'$cos u$','$-sin u$'],exp:[`e^(${I})`,`e^(${I})`,`${pol([2*a,0])}·e^(${I})`,'$e^u$','$e^u$'],ln:[`ln(${I})`,`1/(${I})`,`${pol([2*a,0])}/(${I})`,'$ln u$','$1/u$'],rad:[`√(${I})`,`1/(2√(${I}))`,`${pol([a,0])}/√(${I})`,'$√u$','$1/(2√u)$']}[t];
  const altri={pot:[[`${n}(${dI})^${n-1}`,'Dentro la parentesi deve restare la funzione di partenza, non la sua derivata.'],[`${a*n}(${I})^${n}`,'L’esponente deve scendere di uno.']],sin:[[volte(-a,`cos(${I})`),'La derivata del seno è il coseno, con il più.']],cos:[[volte(a,`sin(${I})`),'La derivata del coseno è meno il seno.']],exp:[[`(${I})e^(${pol([a,0,b-1])})`,'La regola delle potenze non vale qui: la $x$ sta all’esponente.']],ln:[[`1/(${dI})`,'Al denominatore resta la funzione di partenza.']],rad:[[`${pol([2*a,0])}/√(${I})`,'Manca il fattore $1/2$ della radice.'],[`1/(2√(${dI}))`.replace(/√\(-.*/,'√x)'),'Sotto la radice resta la funzione di partenza.']]}[t];
  return{testo:`Calcola la derivata di $f(x)=${O[0]}$.`,
   finale:{tipo:'fun',prima:"$f'(x)$ =",giusta:O[2],errori:[[O[1],`Manca la derivata di quello che sta dentro: $${dI}$.`],...altri]},
   passi:[{domanda:`La funzione interna è $u=${I}$. Qual è la sua derivata?`,campo:{tipo:'esp',giusta:dI},aiuto:'È un polinomio.',fatto:`Derivata della funzione interna: $${dI}$`},
    {domanda:`La funzione esterna è ${O[3]}. Qual è la sua derivata, con $${I}$ al posto di $u$?`,campo:{tipo:'fun',giusta:O[1]},aiuto:`La derivata di ${O[3]} è ${O[4]}.`,fatto:`Derivata della funzione esterna: $${O[1]}$`}],
   aiuti:['Deriva la funzione esterna e lascia dentro quella interna. Poi moltiplica per la derivata di quella interna.',`La funzione interna è $${I}$, con derivata $${dI}$.`,`La funzione esterna è ${O[3]}, con derivata ${O[4]}.`],
   soluzione:[`$${O[1]}·${p(dI)}$`,`$f'(x)=${O[2]}$`]}}});

P.push({id:'tangente',cap:1,livello:2,nome:'La retta tangente',che:'Un punto e la derivata',mini:'y=mx+q',
 varianti(){const L=[];for(const a of[0,1])for(const b of[-2,-1,1,2,3])for(const c of da(-5,5))for(const d of da(-4,4))for(const x of[-2,-1,1,2])if(c&&d){const F=[a,b,c,d],m=ev(der(F),x),y=ev(F,x);if(m&&ab(m)<=12&&y&&ab(y)<=15&&(b*3+c+d*5+x)%3==0)L.push({a,b,c,d,x})}return mescola(L,200)},
 crea({a,b,c,d,x}){const F=a?[a,b,c,d]:[b,c,d],D=der(F),y=ev(F,x),m=ev(D,x),q=y-m*x,R=pol([m,q]);
  return{testo:`Trova la retta tangente al grafico di $f(x)=${pol(F)}$ nel punto di ascissa $${x}$.`,
   finale:{tipo:'esp',prima:'$y$ =',giusta:R,errori:[[pol([m,y]),`$${y}$ è l’ordinata del punto di tangenza, non il termine noto della retta.`],[pol([y,m-y*x]),`La pendenza è $f'(${x})$, non $f(${x})$.`],[pol([m,y+m*x]),`Attento ai segni: $y-${p(y)}=${p(m)}(${nu(x)})$.`],[pol([-m,y+m*x]),'Passa per il punto giusto, ma la pendenza ha il segno sbagliato.']]},
   passi:[{domanda:`Quanto vale $f(${x})$?`,campo:{tipo:'num',giusta:''+y,errori:[[''+m,'Questa è la derivata: qui serve la funzione.']]},aiuto:`Metti $${x}$ al posto di $x$.`,fatto:`Il punto è ${pt(x,y)}`},
    {domanda:"Calcola $f'(x)$.",campo:{tipo:'esp',prima:"$f'(x)$ =",giusta:pol(D)},aiuto:'Deriva un termine alla volta.',fatto:`$f'(x)=${pol(D)}$`},
    {domanda:'Qual è la pendenza della tangente?',campo:{tipo:'num',giusta:''+m,errori:[[''+y,'Questa è l’ordinata del punto.']]},aiuto:`$f'(${x})$.`,fatto:`$f'(${x})=${m}$`}],
   aiuti:['Servono un punto e una pendenza: il punto viene da $f$, la pendenza dalla derivata.',`Il punto è ${pt(x,y)} e $f'(x)=${pol(D)}$.`,`La pendenza è $f'(${x})=${m}$.`],
   soluzione:[`$f(${x})=${y}$`,`$f'(x)=${pol(D)}$, quindi $f'(${x})=${m}$`,`$y-${p(y)}=${p(m)}(${nu(x)})$`,`$y=${R}$`],
   grafico:{curve:[t=>ev(F,t),t=>m*t+q],nome:'La funzione e la sua tangente',punti:[[x,y]],finestra:[x-3,x+3,Math.min(0,y-6),Math.max(0,y+6)]}}}});

P.push({id:'parallela',cap:1,livello:2,nome:'Dove la pendenza è quella giusta',che:'Dalla derivata ai punti del grafico',mini:"f'(x)=m",
 varianti(){const L=[];for(const r of da(-4,4))for(const s of da(r+2,5,2))for(const m of da(-6,9))for(const d of[-3,1,4])if(m&&r+s)L.push({r,s,m,d});for(const r of da(-3,3))for(const m of da(-4,6))if(r&&m)L.push({r,s:r,m,d:2});return mescola(L,200)},
 crea({r,s,m,d}){const F=[1,-3*(r+s)/2,3*r*s+m,d],D=der(F),G=r==s?[''+r]:[''+r,''+s],T=[3,-3*(r+s),3*r*s],t1=[1,-(r+s),r*s];
  return{testo:`In quali valori di $x$ la tangente al grafico di $f(x)=${pol(F)}$ ha pendenza $${m}$?`,
   finale:{tipo:'sol',giuste:G,nessuna:`Risolvi $f'(x)=${m}$: qualche soluzione c’è.`,verifica:x=>{const v=ev(D,x);return`In questo punto la pendenza è ${M.vicino(v,Math.round(v))?String(Math.round(v)).replace('-','−'):'circa '+String(+v.toFixed(2)).replace('.',',').replace('-','−')}, non ${String(m).replace('-','−')}.`},errori:[[G.map(opp),'I segni sono scambiati.']].filter(([e])=>new Set(e).size==e.length)},
   passi:[{domanda:"Calcola $f'(x)$.",campo:{tipo:'esp',prima:"$f'(x)$ =",giusta:pol(D)},aiuto:'Deriva un termine alla volta.',fatto:`$f'(x)=${pol(D)}$`},
    {domanda:`Scrivi l’equazione $f'(x)=${m}$ con tutto a sinistra.`,campo:{tipo:'esp',zero:true,giusta:pol(T),errori:[[pol([3,-3*(r+s),3*r*s+2*m]),`$${m}$ passa a sinistra e cambia segno.`],[pol(D),`La derivata deve essere uguale a $${m}$, non a 0.`]]},aiuto:`$${pol(D)}=${m}$.`,fatto:`$${pol(t1)}=0$`}],
   aiuti:['La pendenza della tangente è la derivata.',`$f'(x)=${pol(D)}$.`,`Risolvi $${pol(D)}=${m}$, cioè $${pol(t1)}=0$.`],
   soluzione:[`$f'(x)=${pol(D)}$`,`$${pol(D)}=${m}$, cioè $${pol(t1)}=0$`,G.length>1?`$x=${r}$ oppure $x=${s}$`:`$x=${r}$`],
   grafico:{curve:[x=>ev(F,x)],nome:'Grafico della funzione con i punti trovati',punti:G.map(g=>[+g,ev(F,+g)]),finestra:fincubica(F,[r,s])},
   chiusura:G.length>1?'In questi due punti le tangenti sono parallele.':'Qui la derivata assume il suo valore minimo.'}}});

P.push({id:'raccordo',cap:1,livello:3,nome:'Un raccordo senza spigoli',che:'Due formule che si uniscono bene',mini:'x≤2',
 varianti(){const L=[];for(const c of[1,-1,2])for(const e of da(-5,5))for(const f of da(-4,4))for(const x of[-3,-2,-1,1,2,3])if(e&&f&&2*c*x+e&&(c+e*3+f*5+x)%2==0)L.push({c,e,f,x});return mescola(L,180)},
 crea({c,e,f,x}){const F=[c,e,f],D=der(F),y=ev(F,x),a=ev(D,x),b=y-a*x;
  return{testo:`Una funzione vale $${pol(F)}$ per $x≤${x}$ e $ax+b$ per $x>${x}$. Trova $a$ e $b$ in modo che sia derivabile in $${x}$.`,
   finale:{tipo:'multi',campi:[{nome:'$a$',giusta:''+a,errori:[[''+y,`Questo è il valore della funzione in $${x}$: la pendenza è la derivata.`],[''+(c*x+e),`La derivata di $${pol([c,0,0])}$ è $${pol([2*c,0])}$.`]]},{nome:'$b$',giusta:''+b,errori:[[''+y,`La retta deve valere $${y}$ per $x=${x}$, non per $x=0$.`],[''+(y+a*x),'Controlla il segno.'],[''+f,'$b$ non è il termine noto della prima formula: usa la continuità.']]}]},
   passi:[{domanda:`La derivata a sinistra, in $${x}$, quanto vale?`,campo:{tipo:'num',giusta:''+a,errori:[[''+y,'Questo è il valore della funzione, non la derivata.']]},aiuto:`La derivata di $${pol(F)}$ è $${pol(D)}$.`,fatto:`La retta deve avere pendenza $a=${a}$`},
    {domanda:`Quanto vale la prima formula per $x=${x}$?`,campo:{tipo:'num',giusta:''+y,errori:[[''+a,'Questa è la derivata.']]},aiuto:`Metti $${x}$ nella prima formula.`,fatto:`Deve essere $${p(a)}·${p(x)}+b=${y}$`}],
   aiuti:['Servono due condizioni: i due pezzi si incontrano, e hanno la stessa pendenza.',`La pendenza a sinistra è $${a}$: quindi $a=${a}$.`,`Per $x=${x}$ i due pezzi devono valere $${y}$: $${p(a)}·${p(x)}+b=${y}$.`],
   soluzione:[`Stessa pendenza: $a=${a}$`,`Continuità: $${p(a)}·${p(x)}+b=${y}$, quindi $b=${b}$`],
   grafico:{curve:[t=>t<=x?ev(F,t):a*t+b],nome:'I due pezzi uniti',punti:[[x,y]],finestra:[x-3,x+3,Math.min(0,y-6),Math.max(0,y+6)]},chiusura:`La retta $y=${pol([a,b])}$ è la tangente nel punto di raccordo.`}}});

P.push({id:'carrello',cap:1,livello:2,nome:'Quando si ferma il carrello?',che:'Dalla posizione alla velocità',mini:"v(t)=s'(t)",
 varianti(){const L=[];for(const r of da(1,6))for(const s of da(r,10))if((r+s)%2==0)for(const c of[0,2,5,8])L.push({r,s,c});return mescola(L,100)},
 crea({r,s,c}){const F=[1,-3*(r+s)/2,3*r*s,c],D=der(F),G=r==s?[''+r]:[''+r,''+s],t1=[1,-(r+s),r*s],A=der(D),m=x=>pol(x,'t');
  return{testo:`Un carrello si muove su una rotaia. La sua posizione, in metri, dopo $t$ secondi è $s(t)=${m(F)}$. In quali istanti è fermo?`,
   finale:{tipo:'sol',lettera:'t',unita:'s',quante:'Quante volte si ferma?',giuste:G,nessuna:`Cerca quando la velocità vale 0: qualche istante c’è.`,verifica:x=>{const v=ev(D,x);return`In questo istante la velocità è ${M.vicino(v,Math.round(v))?String(Math.round(v)).replace('-','−'):'circa '+String(+v.toFixed(2)).replace('.',',').replace('-','−')} m/s, non 0.`}},
   passi:[{domanda:'Scrivi la velocità $v(t)$, la derivata della posizione.',campo:{tipo:'esp',lettera:'t',prima:'$v(t)$ =',giusta:m(D),errori:[...(c?[[m([...D.slice(0,-1),D[2]+c]),'La derivata di una costante è 0.']]:[])]},aiuto:'Deriva un termine alla volta.',fatto:`$v(t)=${m(D)}$`},
    {domanda:'Dividi $v(t)$ per 3. Quanto vale il discriminante del trinomio?',campo:{tipo:'num',giusta:''+(r-s)**2},aiuto:`$${m(t1)}$: calcola $b^2-4ac$.`,fatto:r==s?'Discriminante nullo: un solo istante':'Discriminante positivo: due istanti'}],
   aiuti:['Il carrello è fermo quando la velocità è 0. La velocità è la derivata della posizione.',`$v(t)=${m(D)}$.`,`Dividendo per 3: $${m(t1)}=0$.`],
   soluzione:[`$v(t)=${m(D)}$`,`$${m(t1)}=0$`,G.length>1?`$t=${r}$ s oppure $t=${s}$ s`:`$t=${r}$ s`],
   grafico:{curve:[t=>t<0?NaN:ev(F,t)],nome:'La posizione nel tempo',assi:['t','s'],punti:G.map(g=>[+g,ev(F,+g)]),finestra:(b=>{const V=[0,...da(0,40).map(i=>ev(F,b*i/40))],m=Math.min(...V),M=Math.max(...V);return[-.3,b,m-(M-m)*.06,M+(M-m)*.1]})(s*1.35+.4)},
   chiusura:r==s?`Il carrello si ferma un attimo e poi riparte nello stesso verso.`:`Tra $${r}$ s e $${s}$ s la velocità è negativa: il carrello torna indietro.`}}});

P.push({id:'trova-errore',cap:1,livello:2,nome:'Trova l’errore',che:'Tre modi tipici di sbagliare una derivata',mini:"f'g'",guidato:true,
 varianti(){const A=[],B=[],C=[];for(const a of[2,3,4,5])for(const b of da(-5,5))if(b){A.push({t:'prodotto',a,b,f:'sin'});A.push({t:'prodotto',a,b,f:'exp'});for(const n of[3,4,5])B.push({t:'catena',a,b,n});for(const d of da(-4,4))if(d&&a*d-b)C.push({t:'quoziente',a,b,d})}return[A,B,C].flatMap(L=>mescola(L,50))},
 crea({t,a,b,n,d,f}){const A=pol([a,b]),J='Questo passaggio è giusto.',Q='Questo passaggio segue bene da quello prima: l’errore è già successo.';let F,righe,k,perche,G,er,ai,sol;
  if(t=='prodotto'){const g=f=='sin'?'sin x':'e^x',dg=f=='sin'?'cos x':'e^x';F=`(${A})${g}`;righe=[`La derivata di $${A}$ è $${a}$`,`La derivata di $${g}$ è $${dg}$`,`La derivata del prodotto è $${a}${f=='sin'?' ':''}${dg}$`];k=2;G=f=='sin'?`${a}sin x+(${A})cos x`:`(${pol([a,a+b])})e^x`;er=[[`${a}${dg}`,'È lo stesso errore: la derivata di un prodotto ha due addendi.']];perche='La derivata di un prodotto non è il prodotto delle derivate: servono due addendi.';ai=["La regola è $f'g+fg'$.",`Primo addendo: $${a}${g}$.`,`Secondo addendo: $(${A})${dg}$.`];sol=[`$${a}${g}+(${A})${dg}$`]}
  if(t=='catena'){F=`(${A})^${n}`;righe=[`La funzione esterna è $u^${n}$, con derivata $${n}u^${n-1}$`,`La funzione interna è $u=${A}$`,`$f'(x)=${n}(${A})^${n-1}$`];k=2;G=`${a*n}(${A})^${n-1}`;er=[[`${n}(${A})^${n-1}`,`È lo stesso errore: manca il fattore $${a}$.`]];perche=`Manca la derivata della funzione interna, $${a}$.`;ai=['Deriva la funzione esterna, poi moltiplica per la derivata di quella interna.',`La derivata di $${A}$ è $${a}$.`,`$${n}·${a}=${n*a}$.`];sol=[`$${n}(${A})^${n-1}·${a}$`]}
  if(t=='quoziente'){const D=nu(-d),w=a*d-b;F=`(${A})/(${D})`;righe=[`Le derivate di sopra e di sotto sono $${a}$ e $1$`,`Numeratore: $(${A})·1-${a}(${D})$`,`$f'(x)=${-w}/(${D})^2$`];k=1;G=`${w}/(${D})^2`;er=[[`${-w}/(${D})^2`,'È lo stesso errore: l’ordine dei due prodotti è al contrario.']];perche="L’ordine è sbagliato: la regola comincia con la derivata del numeratore, $f'g-fg'$.";ai=["La regola è $(f'g-fg')/g^2$.",`Al numeratore: $${a}(${D})-(${A})$.`,`Il numeratore vale $${w}$.`];sol=[`Numeratore: $${a}(${D})-(${A})=${w}$`]}
  return{testo:`Qualcuno ha calcolato la derivata di $f(x)=${F}$ e ha fatto un errore. Trovalo, poi calcola tu la derivata.`,
   finale:{tipo:'fun',prima:"$f'(x)$ =",domanda:'Ora calcola tu la derivata.',giusta:G,errori:er},
   passi:[{domanda:'In quale riga si sbaglia? Toccala.',campo:{tipo:'scelta',righe:true,opzioni:righe.map((s,i)=>[s,i==k||(i<k?J:Q)])},aiuto:'Scrivi la regola che serve e confrontala con ogni riga.',fatto:perche}],
   aiuti:ai,soluzione:[...sol,`$f'(x)=${G}$`]}}});

P.push({id:'lagrange',cap:2,livello:2,nome:'Il punto di Lagrange',che:'Dove la tangente è parallela alla corda',mini:"f'(c)=(f(b)-f(a))/(b-a)",
 varianti(){const T=[[],[],[],[]];for(const k of[1,-1,2,3])for(const q of da(-4,4))for(const a of da(-4,3))for(const b of da(a+1,6))if(q)T[0].push({t:'quad',k,q,a,b});for(const a of da(0,5))for(const b of da(a+1,8))T[1].push({t:'rad',a:a*a,b:b*b});for(const a of da(1,9))for(const b of da(a+1,16))if(Number.isInteger(Math.sqrt(a*b)))T[2].push({t:'rec',a,b});for(const b of da(1,9))T[3].push({t:'cubo',a:0,b});return T.flatMap((L,i)=>mescola(L,[70,36,20,9][i]))},
 crea({t,a,b,k,q}){let F,D,f,c,eq,m,er=[],nota;
  if(t=='quad'){F=pol([k,q,0]);D=pol([2*k,q]);f=x=>k*x*x+q*x;m=fr(k*(a+b)+q);c=fr(a+b,2);eq=`${pol([2*k,q],'c')}=${m}`;nota='Per una parabola il punto è sempre a metà dell’intervallo.'}
  if(t=='rad'){const[r,s]=[Math.sqrt(a),Math.sqrt(b)];F='√x';D='1/(2√x)';f=Math.sqrt;m=fr(1,r+s);c=fr((r+s)**2,4);eq=`1/(2√c)=${m}`;er=[[fr(r+s,2),'Questa è $√c$: devi ancora elevare al quadrato.'],[fr(a+b,2),'Il punto a metà va bene solo per le parabole.']];nota='Qui il punto non è a metà dell’intervallo.'}
  if(t=='rec'){F='1/x';D='-1/x^2';f=x=>1/x;m=fr(-1,a*b);c=''+Math.sqrt(a*b);eq=`-1/c^2=${m}`;er=[[''+a*b,'Questo è $c^2$: manca la radice.'],['-'+c,`Il punto deve stare tra $${a}$ e $${b}$.`],[fr(a+b,2),'Il punto a metà va bene solo per le parabole.']];nota='Il punto trovato è la media geometrica degli estremi.'}
  if(t=='cubo'){F='x^3';D='3x^2';f=x=>x**3;m=''+b*b;c=b%3==0?`${b/3==1?'':b/3}√3`:`${b==1?'':b}√3/3`;eq=`3c^2=${m}`;er=[[`-${c}`,'Il punto deve stare dentro l’intervallo.'],[fr(b*b,3),'Questo è $c^2$: manca la radice.'],[fr(b,2),'Il punto a metà va bene solo per le parabole.']];nota='Qui il punto non è a metà dell’intervallo.'}
  const mv=num(m),cv=num(c);return{testo:`Il teorema di Lagrange si applica a $f(x)=${F}$ nell’intervallo da $${a}$ a $${b}$. Trova il punto $c$.`,
   finale:{tipo:'num',prima:'$c$ =',giusta:c,errori:[...er,[m,'Questa è la pendenza della corda: cerca il punto in cui la derivata ha questo valore.']]},
   passi:[{domanda:'Quanto vale la pendenza della corda, $(f(b)-f(a))/(b-a)$?',campo:{tipo:'num',giusta:m},aiuto:t=='rec'||t=='rad'?'Calcola i due valori della funzione, poi dividi per la lunghezza dell’intervallo.':`$f(${b})=${f(b)}$ e $f(${a})=${f(a)}$.`,fatto:`Pendenza della corda: $${m}$`},
    {domanda:"Calcola $f'(x)$.",campo:{tipo:'fun',prima:"$f'(x)$ =",giusta:D},aiuto:{quad:'Deriva un termine alla volta.',rad:'$√x=x^(1/2)$.',rec:'$1/x=x^(-1)$.',cubo:'Regola delle potenze.'}[t],fatto:`Equazione da risolvere: $${eq}$`}],
   aiuti:['Il teorema dice che in un punto interno la tangente è parallela alla corda.',`La pendenza della corda è $${m}$.`,`Risolvi $${eq}$ e tieni la soluzione dentro l’intervallo.`],
   soluzione:[`Pendenza della corda: $${m}$`,`$f'(x)=${D}$`,`$${eq}$, quindi $c=${c}$`],chiusura:nota,
   grafico:{curve:[x=>t=='rad'&&x<0||t=='rec'&&x<=.02?NaN:f(x),x=>f(a)+mv*(x-a)],libero:true,nome:'La funzione e la corda',punti:[[a,f(a)],[b,f(b)],[cv,f(cv)]],finestra:fin([a,b],[f(a),f(b),f(cv),0],(b-a)*.15,ab(Math.max(f(a),f(b),f(cv),0)-Math.min(f(a),f(b),f(cv),0))*.2)}}}});

const CUB=()=>{const L=[];for(const k of[1,-1,2])for(const r of da(-4,3))for(const s of da(r+1,5))for(const d of[-5,-1,0,3,7])if(k*3*(r+s)%2==0)L.push({k,r,s,d});return L},cub=({k,r,s,d})=>[k,-3*k*(r+s)/2,3*k*r*s,d];
P.push({id:'crescente',cap:2,livello:2,nome:'Dove sale e dove scende',che:'Il segno della derivata',mini:"f'(x)>0",
 varianti(){return mescola(CUB().flatMap(d=>[{...d,o:1},{...d,o:-1}]),200)},
 crea(v){const{k,r,s,o}=v,F=cub(v),D=der(F),fuori=(k>0)==(o>0),G=fuori?`x<${r} o x>${s}`:`${r}<x<${s}`,A=fuori?`${r}<x<${s}`:`x<${r} o x>${s}`,c=o>0?'crescente':'decrescente',t1=[1,-(r+s),r*s];
  return{testo:`Per quali valori di $x$ la funzione $f(x)=${pol(F)}$ è ${c}? Rispondi con i segni di disuguaglianza${fuori?'; unisci i pezzi con «o»':''}.`,
   finale:{tipo:'ins',liberi:true,giusta:G,errori:[[A,`Lì la funzione è ${o>0?'decrescente':'crescente'}: controlla il segno della derivata.`],...(r+s?[[fuori?`x<${-s} o x>${-r}`:`${-s}<x<${-r}`,'Gli zeri della derivata hanno il segno opposto.']]:[])]},
   passi:[{domanda:"Calcola $f'(x)$.",campo:{tipo:'esp',prima:"$f'(x)$ =",giusta:pol(D)},aiuto:'Deriva un termine alla volta.',fatto:`$f'(x)=${pol(D)}$`},
    {domanda:'Dove si annulla la derivata?',campo:{tipo:'sol',giuste:[''+r,''+s],errori:[[[''+-r,''+-s],'I segni sono scambiati.']],eq:D.map(String)},aiuto:`Dividi per $${3*k}$: $${pol(t1)}=0$.`,fatto:`La derivata si annulla in $${r}$ e $${s}$`}],
   aiuti:[`Una funzione è ${c} dove la derivata è ${o>0?'positiva':'negativa'}.`,`$f'(x)=${pol(D)}$, che si annulla in $${r}$ e $${s}$.`,`Prova $f'(${s+1})=${ev(D,s+1)}$: questo è il segno a destra di $${s}$.`],
   soluzione:[`$f'(x)=${pol(D)}$`,`Zeri: $${r}$ e $${s}$`,`La derivata è ${o>0?'positiva':'negativa'} per ${G.split(' o ').map(t=>`$${t}$`).join(' e per ')}`],
   grafico:{curve:[x=>ev(F,x)],nome:'Grafico della funzione',punti:[[r,ev(F,r)],[s,ev(F,s)]],finestra:fincubica(F,[r,s])},chiusura:'Puoi comprendere gli estremi oppure no: qui vanno bene tutte e due le risposte.'}}});

P.push({id:'massimi',cap:2,livello:2,nome:'Massimo e minimo locali',che:'Dove la derivata cambia segno',mini:"f'(x)=0",
 varianti(){return mescola(CUB().filter(d=>ab(ev(cub(d),d.r))<=90&&ab(ev(cub(d),d.s))<=90),180)},
 crea(v){const{k,r,s}=v,F=cub(v),D=der(F),[x,z]=k>0?[r,s]:[s,r],y=ev(F,x),w=ev(F,z),t1=[1,-(r+s),r*s];
  const c=(n,g,a,m)=>({nome:n,giusta:fr(g*2,2),errori:[[fr(a*2,2),m]]});
  return{testo:`Trova il punto di massimo locale ($x₁$; $y₁$) e il punto di minimo locale ($x₂$; $y₂$) di $f(x)=${pol(F)}$.`,
   finale:{tipo:'multi',campi:[c('$x₁$',x,z,'Questo è il punto di minimo: guarda come cambia il segno della derivata.'),{...c('$y₁$',y,w,'Questo è il valore nel punto di minimo.'),errori:[[''+w,'Questo è il valore nel punto di minimo.'],...(y?[['0','Nel punto di massimo è 0 la derivata, non la funzione.']]:[])]},c('$x₂$',z,x,'Questo è il punto di massimo: guarda come cambia il segno della derivata.'),{...c('$y₂$',w,y,''),errori:[[''+y,'Questo è il valore nel punto di massimo.'],...(w?[['0','Nel punto di minimo è 0 la derivata, non la funzione.']]:[])]}]},
   passi:[{domanda:"Calcola $f'(x)$.",campo:{tipo:'esp',prima:"$f'(x)$ =",giusta:pol(D)},aiuto:'Deriva un termine alla volta.',fatto:`$f'(x)=${pol(D)}$`},
    {domanda:'Dove si annulla la derivata?',campo:{tipo:'sol',giuste:[''+r,''+s],errori:[[[''+-r,''+-s],'I segni sono scambiati.']],eq:D.map(String)},aiuto:`Dividi per $${3*k}$: $${pol(t1)}=0$.`,fatto:`La derivata si annulla in $${r}$ e $${s}$`},
    {domanda:`In $${r}$ il segno della derivata come cambia?`,campo:{tipo:'scelta',opzioni:[['da più a meno',k>0||'Prova un valore a sinistra e uno a destra.'],['da meno a più',k<0||'Prova un valore a sinistra e uno a destra.']]},aiuto:`$f'(${r-1})=${ev(D,r-1)}$.`,fatto:`In $${r}$ c’è un ${k>0?'massimo':'minimo'} locale`}],
   aiuti:['Cerca dove la derivata si annulla, poi guarda come cambia segno.',`$f'(x)=${pol(D)}$, che si annulla in $${r}$ e $${s}$.`,'Da più a meno: massimo. Da meno a più: minimo. Le ordinate si calcolano con $f$.'],
   soluzione:[`$f'(x)=${pol(D)}$`,`Zeri: $${r}$ e $${s}$`,`Massimo locale: ${pt(x,y)}`,`Minimo locale: ${pt(z,w)}`],
   grafico:{curve:[x=>ev(F,x)],nome:'Grafico con il massimo e il minimo locali',punti:[[x,y],[z,w]],finestra:fincubica(F,[r,s])}}}});

P.push({id:'assoluto',cap:2,livello:3,nome:'Il valore più grande in un intervallo',che:'Controllare anche gli estremi',mini:'a≤x≤b',
 varianti(){const L=[];for(const d of CUB())for(const[u,v]of[[1,1],[1,2],[2,1],[3,1],[1,3]])for(const o of[1,-1]){const a=d.r-u,b=d.s+v,F=cub(d),V=[a,d.r,d.s,b].map(x=>ev(F,x));if(new Set(V).size==4&&Math.max(...V.map(ab))<=120&&a>=-5&&b<=6)L.push({...d,a,b,o})}return mescola(L,200)},
 crea(v){const{r,s,a,b,o}=v,F=cub(v),D=der(F),X=[a,r,s,b],V=X.map(x=>ev(F,x)),g=o>0?Math.max(...V):Math.min(...V),i=V.indexOf(g),loc=o>0?Math.max(V[1],V[2]):Math.min(V[1],V[2]),N=o>0?'massimo':'minimo';
  return{testo:`Qual è il valore ${o>0?'più grande':'più piccolo'} di $f(x)=${pol(F)}$ per $${a}≤x≤${b}$?`,
   finale:{tipo:'num',giusta:''+g,errori:[...(loc!=g?[[''+loc,`Questo è il ${N} tra i punti in cui la derivata è 0: controlla anche gli estremi dell’intervallo.`]]:[]),[''+X[i],`Questo è il valore di $x$: serve $f(${X[i]})$.`],[''+(o>0?Math.min(...V):Math.max(...V)),`Questo è il valore ${o>0?'più piccolo':'più grande'}.`]]},
   passi:[{domanda:'Dove si annulla la derivata, dentro l’intervallo?',campo:{tipo:'sol',giuste:[''+r,''+s],errori:[[[''+-r,''+-s],'I segni sono scambiati.']],eq:D.map(String)},aiuto:`$f'(x)=${pol(D)}$.`,fatto:`Valori da controllare: $${a}$, $${r}$, $${s}$, $${b}$`},
    {domanda:`Calcola $f$ nei due estremi, $${a}$ e $${b}$.`,campo:{tipo:'multi',campi:[{nome:`$f(${a})$`,giusta:''+V[0],errori:[]},{nome:`$f(${b})$`,giusta:''+V[3],errori:[]}]},aiuto:'Metti i due valori nella formula, con le parentesi.',fatto:`$f(${a})=${V[0]}$ e $f(${b})=${V[3]}$`}],
   aiuti:['Il valore cercato si trova in un estremo dell’intervallo, oppure dove la derivata è 0.',`La derivata è 0 in $${r}$ e $${s}$.`,`Calcola $f$ in $${a}$, $${r}$, $${s}$ e $${b}$, poi confronta.`],
   soluzione:[`$f'(x)=${pol(D)}$, zero in $${r}$ e $${s}$`,...X.map((x,j)=>`$f(${x})=${V[j]}$`),`Il valore ${o>0?'più grande':'più piccolo'} è $${g}$`],
   grafico:{curve:[x=>x<a||x>b?NaN:ev(F,x)],nome:'La funzione nell’intervallo',punti:X.map((x,j)=>[x,V[j]]),finestra:fin([a,b],[...V,0],.5,(Math.max(...V,0)-Math.min(...V,0))*.12)},
   chiusura:i==0||i==3?'Qui il valore cercato sta in un estremo, dove la derivata non è 0.':'Qui il valore cercato sta in un punto interno.'}}});

P.push({id:'convessa',cap:2,livello:2,nome:'Verso l’alto o verso il basso?',che:'La derivata seconda e i flessi',mini:"f''(x)>0",
 varianti(){const A=[],B=[];for(const k of[1,-1,2])for(const r of da(-4,4))for(const c of da(-6,6))for(const o of[1,-1])if(r&&c)A.push({t:3,k,r,c,o});for(const r of da(-4,3))for(const s of da(r+1,4))for(const c of da(-4,4))for(const o of[1,-1])if(c)B.push({t:4,r,s,c,o});return[...mescola(A,80),...mescola(B,110)]},
 crea({t,k,r,s,c,o}){const F=t==3?[k,-3*k*r,c,0]:[1,-2*(r+s),6*r*s,c,0],D=der(F),S=der(D),su=o>0,N=su?'convessa':'concava';let G,A;if(t==3){const d=(k>0)==su;G=`x${d?'>':'<'}${r}`;A=`x${d?'<':'>'}${r}`}else{const f=`x<${r} o x>${s}`,i=`${r}<x<${s}`;G=su?f:i;A=su?i:f}
  const Z=t==3?[''+r]:[''+r,''+s];
  return{testo:`Per quali valori di $x$ la funzione $f(x)=${pol(F)}$ è ${N}, cioè ha la concavità verso ${su?'l’alto':'il basso'}? Rispondi con i segni di disuguaglianza.`,
   finale:{tipo:'ins',liberi:true,giusta:G,errori:[[A,`Lì la concavità è verso ${su?'il basso':'l’alto'}: controlla il segno della derivata seconda.`],...(t==3?[[G.replace(''+r,''+-r),'Controlla il segno dello zero della derivata seconda.']]:[])]},
   passi:[{domanda:"Calcola $f'(x)$.",campo:{tipo:'esp',prima:"$f'(x)$ =",giusta:pol(D)},aiuto:'Deriva un termine alla volta.',fatto:`$f'(x)=${pol(D)}$`},
    {domanda:"Deriva ancora: quanto vale $f''(x)$?",campo:{tipo:'esp',prima:"$f''(x)$ =",giusta:pol(S),errori:[[pol(D),'Questa è la derivata prima.']]},aiuto:`Deriva $${pol(D)}$.`,fatto:`$f''(x)=${pol(S)}$`},
    {domanda:'Dove si annulla la derivata seconda?',campo:t==3?{tipo:'num',giusta:''+r,errori:[[''+-r,'Controlla il segno.']]}:{tipo:'sol',giuste:Z,errori:[[Z.map(opp),'I segni sono scambiati.']],eq:S.map(String)},aiuto:`Risolvi $${pol(S)}=0$.`,fatto:`${Z.length>1?'Flessi':'Flesso'} in ${Z.map(z=>`$x=${z}$`).join(' e ')}`}],
   aiuti:[`La concavità è verso ${su?'l’alto':'il basso'} dove la derivata seconda è ${su?'positiva':'negativa'}.`,`$f''(x)=${pol(S)}$.`,`La derivata seconda si annulla in ${Z.map(z=>`$${z}$`).join(' e ')}: prova un valore per ogni zona.`],
   soluzione:[`$f'(x)=${pol(D)}$`,`$f''(x)=${pol(S)}$`,`$f''(x)${su?'>':'<'}0$ per ${G.split(' o ').map(t=>`$${t}$`).join(' e per ')}`],
   grafico:{curve:[x=>ev(F,x)],nome:'Grafico con i punti di flesso',punti:Z.map(z=>[+z,ev(F,+z)]),finestra:fincubica(F,t==3?[r-1.5,r+1.5]:[r,s])},
   chiusura:`${Z.length>1?'I punti in cui':'Il punto in cui'} la concavità cambia ${Z.length>1?'sono flessi':'è un flesso'}. Puoi comprendere gli estremi oppure no.`}}});

P.push({id:'hopital',cap:2,livello:3,nome:'Zero fratto zero',che:'La regola di L’Hôpital',mini:"f'(x)/g'(x)",
 varianti(){const T=[[],[],[],[],[]];for(const a of[-4,-3,-2,2,3,4,5,6])for(const b of[1,2,3,4,5]){T[0].push({t:'exp',a,b});T[1].push({t:'sin',a,b});T[2].push({t:'ln',a,b})}for(const a of da(1,8))for(const b of[1,2,3,4])T[3].push({t:'cos',a,b});for(const a of[-5,-4,-3,-2,-1,1,2,3,4,5])for(const b of[1,2,3])T[4].push({t:'exp2',a,b});return T.flatMap((L,i)=>mescola(L,[34,34,34,30,28][i]))},
 crea({t,a,b}){const X=pol([a,0]),d1=b==1?'x':b+'x',d2=b==1?'x^2':b+'x^2',s=seg(''+-a).replace(/([+-])1$/,'$1');
  const[N,Dn,N1,D1,R,due]={exp:[`${E(a)}-1`,d1,volte(a,E(a)),''+b,fr(a,b)],sin:[`sin(${X})`,d1,volte(a,`cos(${X})`),''+b,fr(a,b)],ln:[`ln(1${seg(X)})`,d1,`${a}/(1${seg(X)})`,''+b,fr(a,b)],cos:[`1-cos(${X})`,d2,volte(a,`sin(${X})`),pol([2*b,0]),fr(a*a,2*b),[volte(a*a,`cos(${X})`),''+2*b]],exp2:[`${E(a)}-1${s}x`,d2,`${volte(a,E(a))}${seg(-a)}`,pol([2*b,0]),fr(a*a,2*b),[volte(a*a,E(a)),''+2*b]]}[t],F=`(${N})/(${Dn})`;
  return{testo:`A quale numero tende $${F}$ quando $x$ tende a 0?`,
   finale:{tipo:'num',giusta:R,forma:'calcolata',errori:due?[['0','Dopo una derivata la frazione è ancora zero fratto zero: deriva un’altra volta.'],[fr(a*a,b),`La derivata di $${Dn}$ è $${D1}$, e poi $${due[1]}$: il 2 non va perso.`],[fr(a,2*b),`Ogni volta che derivi compare un fattore $${a}$: qui ne servono due.`],[fr(-a*a,2*b),'Controlla i segni delle derivate.']]:[['0','Zero fratto zero non fa 0: deriva sopra e sotto.'],['1',`Il fattore davanti a $x$ conta: la derivata del numeratore in 0 vale $${a}$.`],[fr(1,b),`Manca la derivata di $${X}$, che è $${a}$.`],[fr(b,a),'È al contrario.'],[''+a,`Manca la derivata del denominatore, $${b}$.`]]},
   passi:[{domanda:'Per $x=0$, quanto valgono numeratore e denominatore?',campo:{tipo:'scelta',opzioni:[['tutti e due 0',true],['il numeratore 1, il denominatore 0',t=='cos'?'Ricorda: $cos 0=1$, quindi $1-1=0$.':t=='sin'?'Ricorda: $sin 0=0$.':t=='ln'?'Ricorda: $ln 1=0$.':'Ricorda: $e^0=1$, quindi $1-1=0$.'],['il numeratore 0, il denominatore 1','Metti 0 al posto di $x$ nel denominatore.']]},aiuto:'Sostituisci $x=0$.',fatto:'È una forma zero fratto zero: la regola si può usare'},
    {domanda:'Qual è la derivata del numeratore?',campo:{tipo:'fun',giusta:N1,errori:[[N1.replace(/^-?\d+(?=e|s|c)/,'').replace(/^-/,''),'Serve anche la derivata di quello che sta dentro.']]},aiuto:`Usa la regola della catena: la derivata di $${X}$ è $${a}$.`,fatto:`Sopra: $${N1}$. Sotto: $${D1}$`},
    ...(due?[{domanda:'La frazione è ancora zero fratto zero. Deriva di nuovo: qual è il nuovo numeratore?',campo:{tipo:'fun',giusta:due[0]},aiuto:`Deriva $${N1}$.`,fatto:`Sopra: $${due[0]}$. Sotto: $${due[1]}$`}]:[])],
   aiuti:['Per $x=0$ la frazione diventa zero fratto zero: deriva separatamente sopra e sotto.',`Le derivate sono $${N1}$ e $${D1}$.`,due?`È ancora zero fratto zero. Derivando di nuovo: $${due[0]}$ e $${due[1]}$.`:'Ora metti $x=0$ nelle due derivate.'],
   soluzione:[`Prime derivate: $${N1}$ e $${D1}$`,...(due?[`Seconde derivate: $${due[0]}$ e $${due[1]}$`]:[]),`Per $x=0$ il rapporto vale $${R}$`],chiusura:'Attento: si derivano sopra e sotto separatamente, non si usa la regola del quoziente.'}}});

P.push({id:'scatola',cap:2,livello:3,nome:'La scatola più grande',che:'Un problema di massimo',mini:'V=x(a-2x)^2',
 varianti(){const L=[];for(const a of da(5,60))for(const b of da(a,80)){const q=Math.sqrt(a*a-a*b+b*b);if(Number.isInteger(q)&&Number.isInteger((a+b-q)*2/6)&&(a!=b||a%3==0))L.push({a,b})}return mescola(L,120)},
 pochi:20,
 crea({a,b}){const q=Math.sqrt(a*a-a*b+b*b),x=fr(a+b-q,6),z=fr(a+b+q,6),F=[4,-2*(a+b),a*b,0],D=der(F),X=num(x),g=mcd(mcd(D[0],D[1]),D[2]),Vx=ev(F,X);
  return{testo:`Da un foglio di cartone ${a==b?`quadrato, di lato ${a} cm,`:`rettangolare, di ${a} cm per ${b} cm,`} si tagliano quattro quadrati uguali negli angoli, di lato $x$. Poi si piegano i bordi, per fare una scatola senza coperchio. Quale $x$ dà il volume più grande?`,
   finale:{tipo:'num',prima:'$x$ =',unita:'cm',giusta:x,errori:[[z,`Con questo taglio un lato della base diventa negativo: $x$ deve essere minore di metà del lato più corto.`],[fr(a,4),'È una buona idea, ma non è il massimo: usa la derivata.'],[fr(a,2),'Così la base sparisce: il volume è 0.']]},
   passi:[{domanda:'Scrivi il volume in funzione di $x$.',campo:{tipo:'esp',prima:'$V(x)$ =',giusta:`x(${a}-2x)(${b}-2x)`,errori:[[`x(${a}-x)(${b}-x)`,'Da ogni lato si tolgono due quadrati: $2x$.'],[`(${a}-2x)(${b}-2x)`,'Questa è l’area della base: manca l’altezza $x$.']]},aiuto:`La base misura $${a}-2x$ per $${b}-2x$, l’altezza è $x$.`,fatto:`$V(x)=${pol(F)}$`},
    {domanda:"Calcola $V'(x)$.",campo:{tipo:'esp',prima:"$V'(x)$ =",giusta:pol(D)},aiuto:`Deriva $${pol(F)}$.`,fatto:`$V'(x)=${pol(D)}$`}],
   aiuti:['Scrivi il volume: area della base per altezza.',`$V(x)=x(${a}-2x)(${b}-2x)=${pol(F)}$.`,`La derivata è $${pol(D)}$. Tieni solo la soluzione tra $0$ e $${fr(a,2)}$.`],
   soluzione:[`$V(x)=${pol(F)}$`,`$V'(x)=${pol(D)}$`,`$${pol(D.map(t=>t/g))}=0$: $x=${x}$ oppure $x=${z}$`,`Va bene solo $x=${x}$, perché deve essere $x<${fr(a,2)}$`],
   grafico:{curve:[t=>t<0||t>a/2?NaN:ev(F,t)],nome:'Il volume in funzione del taglio',assi:['x','V'],punti:[[X,Vx]],finestra:[-a*.04,a*.54,-Vx*.08,Vx*1.15]}}}});

const V={v:'ANALISI2',titolo:'Derivate',tasti:['sin','cos','ln','e'],problemi:P};for(const q of P)if(q.id=='crescente'||q.id=='convessa')q.tasti=['<','≤','>','≥','o'];
if(typeof module!='undefined')module.exports=V;else(window.PROBLEMI_I=V);
})(typeof module!='undefined'?require('./motore.js'):MOTORE);
