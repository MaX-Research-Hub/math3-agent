// Figure interattive di S10, Numeri interi e razionali. Il nome è quello della figura del libro che sostituiscono.
const de=(x,d=2)=>{const s=it(x,d);return/,/.test(s)?s.replace(/,?0+$/,''):s};
const mig=x=>{const s=de(x),[a,b]=s.split(',');return(a.replace('−','').length>4?a.replace(/\B(?=(\d{3})+$)/g,'\u00a0'):a)+(b?','+b:'')};
const cur=(k,n,a,b,v,s=1,f=x=>mig(x))=>({k,n,a,b,v,s,f});
const scelta=(k,n,voci,v=0)=>cur(k,n,0,voci.length-1,v,1,x=>voci[x]);
const no=s=>`<b class="no">${s}</b>`,si=s=>`<b class="si">${s}</b>`;
const N=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const una=(n,s,p)=>`${mig(n)} ${n==1?s:p}`;
const largo=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,fisso:1,stira:1,campi,disegna,...o});
const pari=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,campi,disegna,...o});
// numeri con il segno: +4, −3, 0; tra parentesi se negativi
const sg=x=>x>0?'+'+mig(x):mig(x),P=x=>x<0?`(${mig(x)})`:mig(x);
const segno=x=>x>0?'positivo':x<0?'negativo':'zero';
// retta dei numeri da a a b all'altezza y; p = passo delle tacche, fs = scritta di una tacca
const asse=(g,y,a,b,{p=1,fs=mig}={})=>{const st=g.X(p)-g.X(0),n=N(Math.ceil(a/p),Math.floor(b/p)),l=Math.max(...n.map(i=>String(fs(i*p)).length))*7.6+7,q=[1,2,3,4,5,6,10,20].find(q=>st*q>=l)||20;
  if(a<0)g.seg(a,y,Math.min(0,b),y,'neg');g.seg(a,y,b,y,'rg');n.forEach(i=>{const x=g.X(i*p),Y=g.Y(y);g.linea(x,Y-(i?5:8),x,Y+(i?5:8),'rg');if(i%q==0)g.testo(x,Y+22,fs(i*p),'tk')});return g};
const linea=(id,t,[a,b],campi,disegna,o={})=>largo(id,t,[a-.04*(b-a),b+.04*(b-a)],[-1,1],o.alto||90,campi,(g,v)=>{asse(g,0,a,b,o);return disegna(g,v)},o);
// due rette uguali, una sopra l'altra: 1 sopra, −1 sotto
const doppie=(g,a,b,o)=>{asse(g,1,a,b,o);asse(g,-1,a,b,o)};
const quota=s=>Math.min(46,16+s*.18);
// freccia curva da a a b, sopra la retta
const salto=(g,a,b,y,s,k='rg')=>{const A=g.X(a),B=g.X(b),Y=g.Y(y)-9,d=B>A?1:-1,h=quota(Math.abs(B-A));if(a==b)return g;
  return g.add(`<path d="M${A.toFixed(1)} ${Y}Q${((A+B)/2).toFixed(1)} ${Y-2*h} ${B.toFixed(1)} ${Y}" class="c ${k}" style="fill:none"/><path d="M${B.toFixed(1)} ${Y+1}l${-9*d} -5l${7*d} -5z" fill="var(--ink)"/>`).testo((A+B)/2,Y-h-6,s,'lab')};
// lo stesso, sotto i numeri della retta
const sotto=(g,a,b,y,s,k='rg')=>{const A=g.X(a),B=g.X(b),Y=g.Y(y)+29,d=B>A?1:-1,h=Math.min(22,quota(Math.abs(B-A)));if(a==b)return g;
  return g.add(`<path d="M${A.toFixed(1)} ${Y}Q${((A+B)/2).toFixed(1)} ${Y+2*h} ${B.toFixed(1)} ${Y}" class="c ${k}" style="fill:none"/><path d="M${B.toFixed(1)} ${Y-1}l${-9*d} 5l${7*d} 5z" fill="var(--ink)"/>`).testo((A+B)/2,Y+h+17,s,'lab')};
// graffa sotto la retta
const graffa=(g,a,b,y,s,giu=0)=>{const A=g.X(Math.min(a,b)),B=g.X(Math.max(a,b)),Y=g.Y(y)+31+giu,m=(A+B)/2;if(B-A<1)return g;return g.linea(A,Y-5,A,Y,'rg').linea(A,Y,B,Y,'rg').linea(B,Y-5,B,Y,'rg').linea(m,Y,m,Y+5,'rg').testo(m,Y+20,s,'lab')};
const nome=(g,x,y,s,k='tk')=>g.testo(clamp(g.X(x),4+String(s).length*4,g.w-4-String(s).length*4),g.Y(y)-14,s,k);
// scala verticale: asse a sinistra, spazio a destra per i punti
const AX=2.4;
const scala=(id,t,[a,b],p,campi,disegna,o={})=>largo(id,t,[0,10],[a,b],o.alto||250,campi,(g,v)=>{const fs=o.fs?x=>o.fs(x,v):mig;if(o.acqua)g.rett(AX,a,10-AX,-a,'mare');g.seg(AX,a,AX,b,'rg');N(Math.ceil(a/p),Math.floor(b/p)).forEach(i=>{const y=g.Y(i*p),x=g.X(AX);g.linea(x-(i?5:9),y,x+(i?5:9),y,'rg').testo(x-14,y+5,fs(i*p),'tk','end')});return disegna(g,v)},o);
const su=(g,a,b,s)=>{const x=g.X(AX)+10,A=g.Y(a),B=g.Y(b),d=B>A?1:-1;if(a==b)return g;return g.add(`<path d="M${x} ${A.toFixed(1)}Q${x+60} ${((A+B)/2).toFixed(1)} ${x} ${B.toFixed(1)}" class="c rg" style="fill:none"/><path d="M${x-1} ${B.toFixed(1)}l5 ${-9*d}l5 ${7*d}z" fill="var(--ink)"/>`).testo(x+40,(A+B)/2+5,s,'lab','start')};
const segna=(g,y,s,k='man',x=AX)=>g.punto(x,y,k,7).testo(g.X(x)+14,g.Y(y)+5,s,'tk','start');
// gettoni: positivo pieno con +, negativo con −
const got=(g,x,y,s,r=Math.min(13,g.w/30))=>{const a=g.X(x),b=g.Y(y),q=r*.5;g.add(`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${r.toFixed(1)}" class="${s>0?'q1':'q3'}"/>`).linea(a-q,b,a+q,b,'rg');return s>0?g.linea(a,b-q,a,b+q,'rg'):g};
const croce=(g,x,y,r=Math.min(14,g.w/28))=>{const a=g.X(x),b=g.Y(y);return g.linea(a-r,b-r,a+r,b+r,'c2').linea(a-r,b+r,a+r,b-r,'c2')};
const gett=(id,t,campi,disegna,righe=2,alto=90)=>largo(id,t,[0,10],[0,righe],alto,campi,disegna);
// p gettoni positivi sopra n negativi, con le coppie dentro anelli
const pile=(g,p,n,o={})=>{const{y=0,anelli=1}=o;for(let i=0;i<Math.max(p,n);i++){if(anelli&&i<Math.min(p,n)){const w=.92,x=g.X(i+.5-w/2),X=g.X(i+.5+w/2),a=g.Y(y+1.98),b=g.Y(y+.02);g.add(`<rect x="${x.toFixed(1)}" y="${a.toFixed(1)}" width="${(X-x).toFixed(1)}" height="${(b-a).toFixed(1)}" rx="12" class="q0"/>`)}if(i<p)got(g,i+.5,y+1.5,1);if(i<n)got(g,i+.5,y+.5,-1)}return g};
const val=(n,s,p)=>`${n} ${n==1?s:p}`;
const riquadro=(g,x,y,w,h,k,s)=>{g.rett(x,y,w,h,k);return g.testo(g.X(x+w/2),g.Y(y+h/2)+5,s,'lab')};
// numeri primi e divisori
const primi=n=>{const r=[];for(let p=2;n>1;p++)while(n%p==0){r.push(p);n/=p}return r};
const divisori=n=>N(1,n).filter(d=>n%d==0);
const conta=L=>[...new Set(L)].map(p=>[p,L.filter(q=>q==p).length]);
const pot=L=>L.length?conta(L).map(([p,e])=>p+(e>1?esp(e):'')).join(' × '):'1';
const mcm=(a,b)=>a*b/mcd(a,b);
// numeri in un rettangolo di centro (cx, cy), c per riga
const griglia=(g,L,cx,cy,c,dx=.9,dy=.8)=>{const R=Math.ceil(L.length/c);L.forEach((n,i)=>{const r=Math.floor(i/c),k=r==R-1?L.length-r*c:c;g.testo(g.X(cx+(i%c-(k-1)/2)*dx),g.Y(cy-(r-(R-1)/2)*dy)+5,n,'lab')})};

linea('front-two-sides','Ogni numero ha un gemello dall’altra parte di 0.',[-6,6],[cur('n','numero',0,6,5)],
  (g,{n})=>{if(n)salto(g,n,-n,0,'');g.punto(n,0,'p1',7).punto(-n,0,'p3',7);return n?`<b>${mig(-n)}</b> e <b>${n}</b> distano ${n} da 0, uno a sinistra e uno a destra.`:'0 sta nel mezzo: non è né positivo né negativo.'});

// ---- Capitolo 1: numeri negativi ----
scala('bz-opening','Cambia la temperatura.',[-10,10],1,[cur('t','temperatura (°C)',-10,10,-4)],
  (g,{t})=>{g.rett(4.4,-10,.8,20,'q0');g.rett(4.4,-10,.8,t+10,'q2');segna(g,t,'');g.seg(AX,t,4.4,t,'tratt');return`<b>${mig(t)} °C</b>: ${t<0?una(-t,'grado','gradi')+' sotto zero':t?una(t,'grado','gradi')+' sopra zero':'zero gradi'}.`},{alto:290,fs:x=>x%5?'':mig(x)});
scala('bz-scales','Sopra o sotto il livello del mare?',[-40,20],10,[cur('h','quota (m)',-40,20,-12)],
  (g,{h})=>{g.seg(AX,0,10,0,'c1');segna(g,h,`${mig(h)} m`,'man',5);g.seg(AX,h,5,h,'tratt');return h<0?`<b>${mig(h)} m</b>: ${una(-h,'metro','metri')} sotto il mare, come un sub o un pesce.`:h?`<b>${mig(h)} m</b>: ${una(h,'metro','metri')} sopra il mare, come un uccello.`:'<b>0 m</b>: proprio sul livello del mare, come una barca.'},{acqua:1});
largo('bz-line-build','Copia a sinistra le tacche che stanno a destra.',[-8.6,8.6],[-1,1],90,[cur('n','tacche copiate',0,8,3)],
  (g,{n})=>{asse(g,0,-n,8);for(let i=Math.max(1,n);i<=n;i++)salto(g,i,-i,0,'');g.punto(0,0,'man',7);return n?`La tacca ${n} passa a sinistra e si chiama <b>${mig(-n)}</b>: stessa distanza da 0, parte opposta.`:'C’è solo la metà destra: 0, 1, 2, 3 e così via.'});
linea('bz-integers','Un punto che si muove di un quarto alla volta.',[-8,8],[cur('x','numero',-8,8,-2.5,.25)],
  (g,{x})=>{N(-8,8).forEach(i=>g.punto(i,0,'p1',4));g.punto(x,0,'man',8);nome(g,x,0,mig(x),'lab');return Number.isInteger(x)?`${mig(x)} è un <b>numero intero</b>: sta su una tacca.`:`${mig(x)} ${no('non è un numero intero')}: sta tra ${mig(Math.floor(x))} e ${mig(Math.ceil(x))}.`});
linea('bz-order','Quale dei due è minore?',[-8,8],[cur('a','a',-8,8,-7),cur('b','b',-8,8,-2)],
  (g,{a,b})=>{g.punto(a,0,'p1',7).punto(b,0,'p3',7);if(a!=b){nome(g,a,0,'a','lab');nome(g,b,0,'b','lab')}return a==b?'I due numeri sono uguali.':`<b>${mig(a)} ${a<b?'<':'>'} ${mig(b)}</b>, perché ${mig(a)} sta ${a<b?'a sinistra':'a destra'} di ${mig(b)}.`});
linea('bz-halves','Anche tra gli interi ci sono numeri negativi.',[-6,3],[cur('x','numero',-6,3,-1.5,.5)],
  (g,{x})=>{g.punto(x,0,'man',8);nome(g,x,0,mig(x),'lab');return Number.isInteger(x)?`${mig(x)} è un numero intero.`:`<b>${mig(x)}</b> è a metà tra ${mig(x-.5)} e ${mig(x+.5)}.`});
{const T=[-3,-7,2,0,-1,4,-5],G=['lun','mar','mer','gio','ven','sab','dom'];
largo('bz-week','In quanti giorni la temperatura era sotto la soglia?',[0,7],[-8,5],230,[cur('s','soglia (°C)',-8,5,0)],
  (g,{s})=>{T.forEach((t,i)=>{g.rett(i+.2,Math.min(0,t),.6,Math.abs(t),t<s?'q1':'q0');g.testo(g.X(i+.5),g.Y(Math.max(0,t))-7,mig(t),'tk').testo(g.X(i+.5),g.h-6,G[i],'tk')});g.seg(0,0,7,0,'rg');g.seg(0,s,7,s,'c2');const k=T.map((t,i)=>t<s?G[i]:0).filter(Boolean);return`Sotto ${mig(s)} °C: <b>${una(k.length,'giorno','giorni')}</b>${k.length?' ('+k.join(', ')+')':''}. In ordine: ${[...T].sort((a,b)=>a-b).map(mig).join(' < ')}.`})}
linea('bz-between','Quanti interi ci sono tra a e b?',[-8,8],[cur('a','a',-8,8,-3),cur('b','b',-8,8,4)],
  (g,{a,b})=>{const m=Math.min(a,b),M=Math.max(a,b),L=N(m+1,M-1);L.forEach(x=>g.punto(x,0,'p1',6));g.punto(m,0,'man',7).punto(M,0,'man',7);return`Tra ${mig(m)} e ${mig(M)}, esclusi: <b>${L.length?una(L.length,'intero','interi'):'nessuno'}</b>${L.length?': '+L.map(mig).join(', '):''}. ${M>m?`${mig(M)} − ${P(m)} − 1 = ${M-m-1}.`:''}`});
scala('bz-changes','La temperatura sale o scende.',[-12,12],2,[cur('a','partenza',-6,6,-4),cur('d','variazione',-6,6,6,1,sg)],
  (g,{a,d})=>{su(g,a,a+d,sg(d));g.punto(AX,a,'p1',6).punto(AX,a+d,'man',7);return d?`Da ${mig(a)} ${d>0?'si sale':'si scende'} di ${Math.abs(d)} e si arriva a <b>${mig(a+d)}</b>. La variazione è ${sg(d)}.`:'Variazione 0: non cambia niente.'});
scala('bz-reference','Scegli da dove misuri le quote.',[0,90],10,[cur('r','lo 0 è a … metri sul mare',0,90,40,5)],
  (g,{r})=>{g.seg(7.6,r,10,r,'c2');for(const[y,s]of[[90,'cima'],[40,'lago'],[15,'fondo del lago']])segna(g,y,`${s}: ${mig(y-r)} m`,'p1');return`Misurando da ${r} m: cima <b>${mig(90-r)}</b>, lago <b>${mig(40-r)}</b>, fondo <b>${mig(15-r)}</b>. I numeri cambiano, le distanze no: dalla cima al fondo sono sempre 75 m.`},{fs:(x,{r})=>mig(x-r)});

// ---- Capitolo 2: opposti e valore assoluto ----
linea('opp-opening','Due amici a distanze uguali dalla fermata.',[-6,6],[cur('d','km dalla fermata',0,6,3,.5)],
  (g,{d})=>{g.punto(0,0,'dat',6);g.punto(d,0,'p1',8).punto(-d,0,'p3',8);if(d>=1){nome(g,d,0,'Mai','lab');nome(g,-d,0,'Leo','lab')}graffa(g,-d,0,0,g.X(d)-g.X(0)>45?de(d)+' km':'');graffa(g,0,d,0,g.X(d)-g.X(0)>45?de(d)+' km':'');return d?`Mai è in ${de(d)}, Leo in <b>${mig(-d)}</b>: numeri opposti, stessa distanza da 0.`:'Sono tutti e due alla fermata, in 0.'},{alto:100});
linea('opp-pairs','Il simmetrico rispetto a 0.',[-7,7],[cur('x','numero',-7,7,4,.5)],
  (g,{x})=>{salto(g,x,-x,0,'');g.punto(x,0,'p1',7).punto(-x,0,'man',7);return`L’opposto di ${mig(x)} è <b>${mig(-x)}</b>. ${x?`Insieme fanno 0: ${mig(x)} + ${P(-x)} = 0.`:'0 è l’unico numero uguale al proprio opposto.'}`});
linea('opp-double','L’opposto dell’opposto.',[-5,5],[cur('x','numero',-5,5,3)],
  (g,{x})=>{salto(g,x,-x,0,'');sotto(g,-x,x,0,'');g.punto(x,0,'p1',7).punto(-x,0,'man',7);return`L’opposto di ${mig(x)} è ${mig(-x)}. L’opposto di ${mig(-x)} è di nuovo ${mig(x)}: <b>−${P(-x)} = ${mig(x)}</b>.`},{alto:110});
linea('opp-distance','Quanto dista da 0?',[-6,6],[cur('x','numero',-6,6,-2.5,.5)],
  (g,{x})=>{graffa(g,0,x,0,de(Math.abs(x)));g.punto(0,0,'dat',5).punto(x,0,'man',8);nome(g,x,0,mig(x),'lab');return`|${mig(x)}| = <b>${de(Math.abs(x))}</b>: è la distanza da 0, e non è mai negativa.`},{alto:100});
linea('opp-compare','Due numeri negativi: chi è minore?',[-9,1],[cur('a','a',-9,-1,-8),cur('b','b',-9,-1,-3)],
  (g,{a,b})=>{graffa(g,0,b,0,-b);graffa(g,0,a,0,-a,36);g.punto(a,0,'p1',7).punto(b,0,'p3',7);return a==b?'I due numeri sono uguali.':`|${mig(a)}| = ${-a} e |${mig(b)}| = ${-b}. Il più lontano da 0 è il minore: <b>${mig(Math.min(a,b))} < ${mig(Math.max(a,b))}</b>.`},{alto:135});
scala('opp-depths','Chi è più in profondità?',[-25,5],5,[cur('m','Mai (m)',-25,0,-12),cur('l','Leo (m)',-25,0,-20)],
  (g,{m,l})=>{g.seg(AX,0,10,0,'c1');segna(g,m,'Mai '+mig(m)+' m','p1',3.4);const v=Math.abs(g.Y(m)-g.Y(l))<18;g.punto(6.2,l,'p3',7).testo(g.X(6.2)+12,g.Y(l)+5,'Leo','tk','start');if(v);return m==l?`Sono alla stessa quota: ${mig(m)} m.`:`${mig(Math.min(m,l))} < ${mig(Math.max(m,l))}: <b>${m<l?'Mai':'Leo'} è più in basso</b>, perché |${mig(Math.min(m,l))}| = ${-Math.min(m,l)} è più grande.`},{acqua:1});
linea('opp-two-answers','Quali numeri hanno valore assoluto d?',[-5,5],[cur('d','d',0,5,3,.5)],
  (g,{d})=>{graffa(g,-d,0,0,g.X(d)-g.X(0)>25?de(d):'');graffa(g,0,d,0,g.X(d)-g.X(0)>25?de(d):'');g.punto(-d,0,'man',7).punto(d,0,'man',7);return d?`|x| = ${de(d)} ha <b>due soluzioni</b>: ${de(d)} e ${mig(-d)}.`:'|x| = 0 ha una sola soluzione: <b>0</b>.'},{alto:100});
linea('opp-within','I numeri che distano da 0 al massimo d.',[-5,5],[cur('d','d',0,5,3,.5)],
  (g,{d})=>{g.seg(-d,0,d,0,'spo');g.punto(-d,0,'p1',6).punto(d,0,'p1',6);const k=Math.floor(d);return`|x| ≤ ${de(d)}: tutti i numeri da ${mig(-d)} a ${de(d)}. Gli interi sono <b>${2*k+1}</b>${k?`: da ${mig(-k)} a ${k}`:': solo 0'}.`});
linea('opp-guesses','Fai la tua stima: chi sbaglia di meno?',[-5,5],[cur('e','il tuo errore',-5,5,1)],
  (g,{e})=>{const A=[['Mai',-4],['Kim',-1],['Ben',2],['Leo',3]];A.forEach(([n,x])=>{g.punto(x,0,'p1',6);nome(g,x,0,n)});g.punto(e,0,'man',8);const m=Math.min(...A.map(a=>Math.abs(a[1])),Math.abs(e));const V=[...A,['tu',e]].filter(a=>Math.abs(a[1])==m).map(a=>a[0]);return`Conta la distanza da 0: il tuo errore vale |${mig(e)}| = ${Math.abs(e)}. ${V.length>1?`A pari merito: <b>${V.join(' e ')}</b>`:`La stima migliore è di <b>${V[0]=='tu'?'te':V[0]}</b>`}.`});

// ---- Capitolo 3: addizioni ----
linea('iad-opening','Parti da −7 e muoviti.',[-9,3],[cur('d','spostamento',-2,10,4,1,sg)],
  (g,{d})=>{salto(g,-7,-7+d,0,sg(d));g.punto(-7,0,'p1',6).punto(-7+d,0,'man',7);return`(−7) + ${P(d)} = <b>${mig(d-7)}</b>.`},{alto:120});
linea('iad-moves','Il secondo addendo dice di quanto e verso dove.',[-14,14],[cur('a','primo addendo',-7,7,2),cur('b','secondo addendo',-7,7,-5,1,sg)],
  (g,{a,b})=>{salto(g,a,a+b,0,sg(b));g.punto(a,0,'p1',6).punto(a+b,0,'man',7);return`${P(a)} + ${P(b)} = <b>${mig(a+b)}</b>. ${b?`Da ${mig(a)} ci si sposta di ${Math.abs(b)} verso ${b>0?'destra':'sinistra'}.`:'Sommando 0 non ci si muove.'}`},{alto:120});
gett('iad-zero-pair','Un gettone positivo e uno negativo si annullano.',[cur('n','coppie',1,10,3)],
  (g,{n})=>{pile(g,n,n);return`${n} + (${mig(-n)}) = <b>0</b>: ${una(n,'coppia che si annulla','coppie che si annullano')}, valore 0.`});
gett('iad-same-value','Aggiungi coppie: il valore non cambia.',[cur('v','valore',-4,4,2),cur('k','coppie aggiunte',0,6,1)],
  (g,{v,k})=>{pile(g,Math.max(v,0)+k,Math.max(-v,0)+k);return`${una(Math.max(v,0)+k,'gettone positivo','gettoni positivi')} e ${una(Math.max(-v,0)+k,'negativo','negativi')}: il valore resta <b>${mig(v)}</b>.`});
{const S=(p,n)=>`${p} + ${P(-n)}`;
gett('iad-counters-sum','Forma le coppie e guarda che cosa resta.',[cur('p','gettoni positivi',0,10,4),cur('n','gettoni negativi',0,10,7)],
  (g,{p,n})=>{pile(g,p,n);const k=Math.min(p,n);return`${una(k,'coppia si annulla','coppie si annullano')}. ${p==n?'Non resta niente':`${Math.abs(p-n)==1?'Resta':'Restano'} ${una(Math.abs(p-n),'gettone','gettoni')} ${p>n?'di segno +':'di segno −'}`}: ${S(p,n)} = <b>${mig(p-n)}</b>.`});
gett('iad-diff-signs','Segni diversi: sottrai le grandezze, tieni il segno della più grande.',[cur('p','positivo',1,10,8),cur('n','negativo',1,10,3,1,x=>mig(-x))],
  (g,{p,n})=>{pile(g,p,n);return p==n?`${S(p,n)} = <b>0</b>: i due numeri sono opposti.`:`${Math.max(p,n)} − ${Math.min(p,n)} = ${Math.abs(p-n)}, con il segno di ${p>n?p:mig(-n)}: ${S(p,n)} = <b>${mig(p-n)}</b>.`})}
linea('iad-same-signs','Segni uguali: i due spostamenti vanno nella stessa direzione.',[-16,16],[scelta('s','segno',['positivi','negativi'],1),cur('a','prima grandezza',1,8,3),cur('b','seconda grandezza',1,8,5)],
  (g,{s,a,b})=>{const k=s?-1:1;const w=n=>g.X(n)-g.X(0)>22?sg(k*n):'';salto(g,0,k*a,0,w(a));salto(g,k*a,k*(a+b),0,w(b));g.punto(0,0,'dat',5).punto(k*(a+b),0,'man',7);return`${P(k*a)} + ${P(k*b)} = <b>${mig(k*(a+b))}</b>: ${a} + ${b} = ${a+b}, e il segno resta ${s?'−':'+'}.`},{alto:120});
largo('iad-swap','Cambia l’ordine dei due spostamenti.',[-12.8,12.8],[-1.9,1.9],250,[cur('a','a',-6,6,-2),cur('b','b',-6,6,5)],
  (g,{a,b})=>{doppie(g,-12,12);for(const[y,p,q]of[[1,a,b],[-1,b,a]]){salto(g,0,p,y,sg(p));(p*q<0?sotto:salto)(g,p,p+q,y,sg(q));g.punto(0,y,'dat',5).punto(p+q,y,'man',7)}return`${P(a)} + ${P(b)} = <b>${mig(a+b)}</b> e ${P(b)} + ${P(a)} = <b>${mig(a+b)}</b>: l’ordine non conta.`});
{const D=[12,-5,-8,3,-6];
largo('iad-chain','12 + (−5) + (−8) + 3 + (−6), un passo alla volta.',[-7,15],[-1,5.4],210,[cur('k','passi',1,5,5)],
  (g,{k})=>{asse(g,-.4,-6,14);let s=0;for(let i=0;i<k;i++){const y=.5+i*.95,e=s+D[i],d=D[i]>0?1:-1,x=g.X(e);g.seg(s,y,e,y,D[i]>0?'c1':'c3');g.add(`<path d="M${x} ${g.Y(y)}l${-9*d} -6v12z" class="${D[i]>0?'p1':'p3'}"/>`).testo(g.X((s+e)/2),g.Y(y)-7,sg(D[i]),'tk');s=e}g.punto(s,-.4,'man',7);let t=0;return`Somme parziali: ${D.slice(0,k).map(x=>mig(t+=x)).join(', ')}. ${k==5?'Risultato: <b>−4</b>. Più in fretta: 15 + (−19) = −4.':`Ora sei in <b>${mig(s)}</b>.`}`})}

// ---- Capitolo 4: sottrazioni ----
linea('isb-opening','Di quanto è cambiata la temperatura?',[-10,10],[cur('a','prima',-10,10,-3),cur('b','dopo',-10,10,5)],
  (g,{a,b})=>{salto(g,a,b,0,sg(b-a));g.punto(a,0,'p1',6).punto(b,0,'man',7);return`Dopo meno prima: ${P(b)} − ${P(a)} = <b>${mig(b-a)}</b>. ${b>a?'È salita.':b<a?'È scesa.':'Non è cambiata.'}`},{alto:120});
linea('isb-missing','Quale numero manca? a + ? = b',[-8,8],[cur('a','a',-8,8,-4),cur('b','b',-8,8,-1)],
  (g,{a,b})=>{salto(g,a,b,0,'?');g.punto(a,0,'p1',6).punto(b,0,'man',7);return`${P(a)} + <b>${P(b-a)}</b> = ${mig(b)}, quindi ${P(b)} − ${P(a)} = <b>${mig(b-a)}</b>.`},{alto:120});
linea('isb-same-move','Sottrarre un numero o sommare il suo opposto.',[-14,14],[cur('a','a',-7,7,3),cur('b','b',-7,7,5)],
  (g,{a,b})=>{salto(g,a,a-b,0,sg(-b));g.punto(a,0,'p1',6).punto(a-b,0,'man',7);return`${P(a)} − ${P(b)} = ${P(a)} + ${P(-b)} = <b>${mig(a-b)}</b>. Lo spostamento è lo stesso: ${sg(-b)}.`},{alto:120});
gett('isb-take-positive','5 gettoni positivi e 3 negativi: togli quelli positivi.',[cur('k','positivi tolti',0,5,5)],
  (g,{k})=>{pile(g,5,3,{anelli:0});N(0,k-1).forEach(i=>croce(g,4.5-i,1.5));return`2 − ${k} = <b>${mig(2-k)}</b>. Togliere ${una(k,'gettone positivo','gettoni positivi')} abbassa il valore di ${k}.`});
gett('isb-take-negative','5 gettoni positivi e 3 negativi: togli quelli negativi.',[cur('k','negativi tolti',0,3,3)],
  (g,{k})=>{pile(g,5,3,{anelli:0});N(0,k-1).forEach(i=>croce(g,2.5-i,.5));return`2 − ${P(-k)} = 2 + ${k} = <b>${2+k}</b>. ${k?'Togliere debiti fa crescere il valore.':'Ora il valore è 2.'}`});
linea('isb-distance','La distanza tra due numeri.',[-10,10],[cur('a','a',-10,10,-3),cur('b','b',-10,10,5)],
  (g,{a,b})=>{graffa(g,a,b,0,Math.abs(a-b));g.punto(a,0,'p1',7).punto(b,0,'p3',7);return`|${mig(a)} − ${P(b)}| = |${mig(a-b)}| = <b>${Math.abs(a-b)}</b>.`},{alto:100});
linea('isb-both-ways','b − a e a − b sono opposti.',[-8,8],[cur('a','a',-8,8,-3),cur('b','b',-8,8,5)],
  (g,{a,b})=>{salto(g,a,b,0,sg(b-a));sotto(g,b,a,0,sg(a-b));g.punto(a,0,'p1',6).punto(b,0,'p3',6);return`${P(b)} − ${P(a)} = <b>${mig(b-a)}</b> e ${P(a)} − ${P(b)} = <b>${mig(a-b)}</b>.`},{alto:130});
scala('isb-heights','Il gabbiano e il pesce: quanto distano?',[-15,15],3,[cur('a','gabbiano (m)',0,15,12),cur('b','pesce (m)',-15,0,-9)],
  (g,{a,b})=>{g.seg(AX,0,10,0,'c1');su(g,b,a,`${a-b} m`);g.punto(AX,a,'man',7).punto(AX,b,'p3',7);g.testo(g.X(6.4),clamp(g.Y(a),16,g.h)+5,'gabbiano','tk','start').testo(g.X(6.4),g.Y(b)+5+(a-b<3?14:0),'pesce','tk','start');return`${a} − ${P(b)} = ${a} + ${-b} = <b>${a-b} m</b>.`},{acqua:1,alto:270});

// ---- Capitolo 5: moltiplicazioni ----
scala('imu-opening','L’acqua nel serbatoio. Adesso il livello è a 0.',[-16,16],2,[cur('r','cm in un’ora',-5,5,-4,1,sg),cur('t','ore (passato −, futuro +)',-3,3,3,1,sg)],
  (g,{r,t})=>{su(g,0,r*t,'');g.punto(AX,0,'dat',6);segna(g,r*t,'','man');const q=t<0?una(-t,'ora','ore')+' fa':t?'Tra '+una(t,'ora','ore'):'Adesso';return`${q[0].toUpperCase()+q.slice(1)} il livello ${t<0?'era':t?'sarà':'è'} a ${P(t)} × ${P(r)} = <b>${mig(r*t)} cm</b>. ${r<0&&t<0?'Meno per meno: scendeva, quindi prima era più in alto.':r<0&&t>0?'L’acqua scende.':r>0&&t<0?'L’acqua sale, quindi prima era più in basso.':r>0&&t>0?'L’acqua sale.':''}`},{alto:290});
linea('imu-jumps','Un prodotto come salti ripetuti.',[-24,24],[cur('n','salti',1,6,3),cur('m','ogni salto',-4,4,-4,1,sg)],
  (g,{n,m})=>{N(0,n-1).forEach(i=>salto(g,i*m,i*m+m,0,Math.abs(g.X(m)-g.X(0))>26?sg(m):''));g.punto(n*m,0,'man',7);return`${n} × ${P(m)} = ${N(1,n).map((_,i)=>i?P(m):mig(m)).join(' + ')} = <b>${mig(n*m)}</b>.`});
largo('imu-counters','Gruppi uguali di gettoni.',[0,12],[0,2],80,[cur('n','gruppi',1,4,3),cur('m','gettoni negativi per gruppo',1,6,4)],
  (g,{n,m})=>{N(0,n-1).forEach(i=>{g.rett(i*3+.1,0,2.8,2,'q0');N(0,m-1).forEach(j=>got(g,i*3+.6+(j%3)*.9,1.5-Math.floor(j/3),-1,Math.min(11,g.w/34)))});return`${n} × (${mig(-m)}) = <b>${mig(-n*m)}</b>: in tutto ${una(n*m,'gettone negativo','gettoni negativi')}.`});
linea('imu-mirror','Moltiplicare per −1, una o due volte.',[-5,5],[cur('x','numero',-5,5,3),cur('k','quante volte',1,2,1)],
  (g,{x,k})=>{salto(g,x,-x,0,'× (−1)');if(k>1)sotto(g,-x,x,0,'× (−1)');g.punto(x,0,'p1',7).punto(-x,0,'man',7);return k>1?`(−1) × (−1) × ${P(x)} = <b>${mig(x)}</b>: si torna al punto di partenza, perché (−1) × (−1) = 1.`:`(−1) × ${P(x)} = <b>${mig(-x)}</b>, l’opposto di ${mig(x)}.`},{alto:130});
largo('imu-grid','La tavola dei segni. Scegli i due fattori.',[-.1,8],[0,8],290,[cur('a','riga',-3,3,-2),cur('b','colonna',-3,3,-3)],
  (g,{a,b})=>{const D=N(-3,3);riquadro(g,0,7,1,1,'q0','×');D.forEach((x,i)=>{riquadro(g,i+1,7,1,1,x==b?'q3':'q0',mig(x));riquadro(g,0,6-i,1,1,x==a?'q3':'q0',mig(x));D.forEach((y,j)=>riquadro(g,j+1,6-i,1,1,x==a&&y==b?'q3':x*y<0?'q2':x*y>0?'q4':'q0',mig(x*y||0)))});return`${P(a)} × ${P(b)} = <b>${mig(a*b||0)}</b>. ${a*b>0?'Segni uguali: prodotto positivo.':a*b<0?'Segni diversi: prodotto negativo.':'Un fattore è 0: il prodotto è 0.'}`});
largo('imu-running','Prodotti parziali di quattro fattori.',[0,4],[0,2.6],130,['a','b','c','d'].map((k,i)=>cur(k,['primo','secondo','terzo','quarto'][i]+' fattore',-4,4,[-2,3,-1,-4][i])),
  (g,v)=>{const F=[v.a,v.b,v.c,v.d];let p=1;F.forEach((x,i)=>{p=p*x||0;riquadro(g,i+.08,1.6,.84,1,x<0?'q3':'q1',mig(x));riquadro(g,i+.08,0,.84,1,p<0?'q3':'q1',mig(p));g.testo(g.X(i+.5),g.Y(1.3)+5,'↓','tk')});const n=F.filter(x=>x<0).length;return F.includes(0)?`C’è un fattore 0: da lì in poi tutti i prodotti sono 0, e il prodotto è <b>0</b>.`:`I fattori negativi sono ${n}, numero ${n%2?'dispari':'pari'}: il prodotto è <b>${mig(p)}</b>, ${segno(p)}.`});

// ---- Capitolo 6: divisioni ----
{const D=[1,2,3,4,6,12];
linea('idv-opening','La temperatura scende di 12 gradi a ritmo costante.',[-13,2],[scelta('i','ore',D,2)],
  (g,{i})=>{const n=D[i],m=-12/n;N(0,n-1).forEach(j=>salto(g,j*m,j*m+m,0,Math.abs(g.X(m)-g.X(0))>26?mig(m):''));graffa(g,-12,0,0,una(n,'ora','ore'));g.punto(-12,0,'man',7);return`(−12) ÷ ${n} = <b>${mig(m)}</b> gradi ogni ora. Controllo: ${n} × (${mig(m)}) = −12.`},{alto:130});
largo('idv-share','12 gettoni negativi in gruppi uguali.',[0,12],[0,2],90,[scelta('i','gruppi',D,2)],
  (g,{i})=>{const n=D[i],m=12/n,w=12/n,c=Math.ceil(m/2);N(0,n-1).forEach(a=>{g.rett(a*w+.06,0,w-.12,2,'q0');N(0,m-1).forEach(j=>got(g,a*w+w*(j%c+.5)/c,m>1?1.5-Math.floor(j/c):1,-1,Math.min(12,g.w/34)))});return`(−12) ÷ ${n} = <b>${mig(-m)}</b>: ${una(m,'gettone negativo','gettoni negativi')} per gruppo.`})}
largo('idv-family','Da una moltiplicazione, due divisioni.',[0,10],[0,4],170,[cur('a','primo fattore',-9,9,-4),cur('b','secondo fattore',-9,9,3)],
  (g,{a,b})=>{const c=a*b||0;g.seg(5,3.3,2,.6,'lato').seg(5,3.3,8,.6,'lato').seg(2,.6,8,.6,'lato');riquadro(g,4,2.8,2,1,'q3',mig(c));riquadro(g,1,.1,2,1,'q1',mig(a));riquadro(g,7,.1,2,1,'q4',mig(b));return`${P(a)} × ${P(b)} = ${mig(c)}. ${b?`${P(c)} ÷ ${P(b)} = <b>${mig(a)}</b>`:no('Non si può dividere per 0')}${a?`; ${P(c)} ÷ ${P(a)} = <b>${mig(b)}</b>`:b?'; '+no('non si può dividere per 0'):''}.`});
{const D=[-1,-2,-3,-6,-9,-18];
linea('idv-how-many','Quante volte sta in −18?',[-20,2],[scelta('i','divisore',D.map(mig),3)],
  (g,{i})=>{const d=D[i],n=-18/d;N(0,n-1).forEach(j=>salto(g,j*d,j*d+d,0,Math.abs(g.X(d)-g.X(0))>26?mig(d):''));g.punto(-18,0,'man',7);return`Servono ${una(n,'salto','salti')} di ${mig(d)} per arrivare a −18: (−18) ÷ (${mig(d)}) = <b>${n}</b>, positivo.`},{alto:130})}
largo('idv-zero','Quale numero per 0 dà 5? Prova.',[-6.6,6.6],[-1.2,1.4],150,[cur('c','numero',-6,6,3)],
  (g,{c})=>{doppie(g,-6,6);g.seg(c,.45,0,-.85,'c1');g.punto(c,1,'p1',7).punto(0,-1,'man',7).punto(5,-1,'cir',7);return`${P(c)} × 0 = <b>0</b>, mai 5. ${no('5 ÷ 0 non esiste')}, e per 0 ÷ 0 andrebbero bene tutti i numeri: neppure quello è un quoziente.`});
linea('idv-mean','La media è il punto di equilibrio. Due valori sono fermi a −4.',[-8,8],[cur('a','primo',-8,8,-6),cur('b','secondo',-8,8,-2),cur('c','terzo',-8,8,1)],
  (g,{a,b,c})=>{const L=[-4,-4,a,b,c],s=L.reduce((x,y)=>x+y),m=s/5,q={};L.forEach(x=>{q[x]=(q[x]||0)+1;const Y=g.Y(0)-10-(q[x]-1)*14;g.add(`<circle cx="${g.X(x).toFixed(1)}" cy="${Y}" r="6" class="${x==-4&&q[x]<3?'dat':'p1'}"/>`)});const X=g.X(m),y=g.Y(0)+28;g.add(`<path d="M${X.toFixed(1)} ${y}l-9 16h18z" class="p2"/>`);return`Somma ${mig(s)}, divisa per 5: la media è <b>${mig(m)}</b>.`},{alto:130});

// ---- Capitolo 7: numeri primi ----
{const D=[360,84,72,96,210,100,97];
largo('prm-opening','Scomponi in due modi: i primi in fondo sono gli stessi.',[0,8],[-.5,6.5],300,[scelta('i','numero',D,0),scelta('m','modo',['fattori vicini','un primo alla volta'],0)],
  (g,{i,m})=>{const sc=n=>{const d=divisori(n).filter(x=>x>1&&x<n);if(!d.length)return[n];const a=m?d[0]:d.filter(x=>x*x<=n).pop();return[n,sc(a),sc(n/a)]},f=t=>t.length<2?1:f(t[1])+f(t[2]),T=sc(D[i]),u=8/f(T);
    const dis=(t,x,y,p)=>{const n=f(t),c=x+n*u/2;if(p)g.seg(p[0],p[1]-.25,c,y+.3,'rg');if(t.length>1){dis(t[1],x,y-1.15,[c,y]);dis(t[2],x+f(t[1])*u,y-1.15,[c,y]);g.testo(g.X(c),g.Y(y)+5,t[0],'lab')}else{g.add(`<circle cx="${g.X(c).toFixed(1)}" cy="${g.Y(y).toFixed(1)}" r="13" class="q4"/>`).testo(g.X(c),g.Y(y)+5,t[0],'lab')}};dis(T,0,6,null);const L=primi(D[i]);return L.length<2?`${D[i]} è già primo: l’albero è fatto di un solo numero.`:`${D[i]} = ${L.join(' × ')} = <b>${pot(L)}</b>.`})}
pari('prm-sieve','Il crivello di Eratostene.',[0,10],[0,10],300,[scelta('k','cancella i multipli di',['niente','2','2 e 3','2, 3 e 5','2, 3, 5 e 7'],4)],
  (g,{k})=>{const Q=[2,3,5,7].slice(0,k);let r=0;N(1,100).forEach(n=>{const x=(n-1)%10,y=9-Math.floor((n-1)/10),d=n>1&&!Q.some(q=>n%q==0&&n>q);if(d)r++;g.rett(x,y,1,1,n==1?'q0':d?'q4':'q0');g.testo(g.X(x+.5),g.Y(y+.5)+5,n,d?'lab':'tk')});return k==4?`Restano <b>25 numeri, tutti primi</b>. Il primo seguente è 11, e 11 × 11 = 121 supera 100.`:`Restano ${r} numeri da 2 a 100: tra loro c’è ancora qualche numero composto.`});
largo('prm-pairs','I divisori vanno a coppie.',[0,10],[-1,1],110,[cur('n','numero',2,120,36)],
  (g,{n})=>{const D=divisori(n),k=D.length,X=i=>(i+.5)*10/k,q=Math.sqrt(n);for(let i=0;i<k/2;i++)if(D[i]*D[i]!=n)salto2(g,X(i),X(k-1-i),.3);D.forEach((d,i)=>{const s=g.w/k<26&&i%2?16:0;if(d==q)g.add(`<circle cx="${g.X(X(i))}" cy="${g.Y(0)}" r="14" class="q4"/>`);g.testo(g.X(X(i)),g.Y(0)+5+s,d,k>12?'tk':'lab')});return`${n} ha <b>${k} divisori</b>: ${D.filter(d=>d*d<=n).map(d=>`${d} × ${n/d}`).join(', ')}. ${k==2?si('È primo.'):`In ogni coppia il più piccolo è al massimo ${Math.floor(q)}.`}`});
function salto2(g,a,b,y){const A=g.X(a),B=g.X(b),Y=g.Y(y);return g.add(`<path d="M${A.toFixed(1)} ${Y}Q${((A+B)/2).toFixed(1)} ${Y-2*Math.min(44,(B-A)*.2+8)} ${B.toFixed(1)} ${Y}" class="c1" style="fill:none"/>`)}
largo('prm-ladder','Dividi sempre per il più piccolo primo possibile.',[0,10],[0,9],250,[cur('n','numero',2,400,360)],
  (g,{n})=>{const L=primi(n);let m=n;g.seg(5,9,5,9-L.length-.9,'rg');L.concat(1).forEach((p,i)=>{g.testo(g.X(5)+14,g.Y(8.5-i)+5,m,'lab','start');if(i<L.length)g.testo(g.X(5)-14,g.Y(8.5-i)+5,p,'lab se','end');m/=p});return`${n} = <b>${pot(L)}</b>${L.length==1?': '+si('è primo'):''}.`});
{const M=N(0,33).map(i=>3*i+1),pm=n=>n>1&&!M.some(a=>a>1&&a<n&&n%a==0&&(n/a)%3==1),fat2=(n,m=4)=>{const R=[];if(pm(n)&&n>=m)R.push([n]);M.forEach(a=>{if(a>=m&&a*a<=n&&n%a==0&&pm(a))fat2(n/a,a).forEach(r=>R.push([a,...r]))});return R};
largo('prm-world','Un mondo con soli numeri 1, 4, 7, 10, …',[0,9],[0,4],190,[cur('i','numero del mondo',1,33,33,1,i=>3*i+1)],
  (g,{i})=>{M.forEach((n,j)=>{const x=j%9,y=3-Math.floor(j/9);g.rett(x+.05,y+.06,.9,.88,j==i?'q3':pm(n)?'q4':'q0');g.testo(g.X(x+.5),g.Y(y+.5)+5,n,pm(n)?'lab':'tk')});const n=M[i],R=fat2(n);return pm(n)?`${n} è un <b>primo del mondo</b>: non è il prodotto di due numeri più piccoli del mondo.${primi(n).length>1?` Tra i numeri naturali invece ${n} = ${primi(n).join(' × ')}.`:''}`:`${n} = ${R.map(r=>r.join(' × ')).join(' = ')}. ${R.length>1?no('Due scomposizioni diverse!')+' Qui il teorema non vale.':'Una sola scomposizione in primi del mondo.'}`})}
largo('prm-divisors','I divisori di 72 = 2³ × 3².',[0,4],[0,5],210,[cur('i','esponente di 2',0,3,2),cur('j','esponente di 3',0,2,1)],
  (g,{i,j})=>{riquadro(g,0,4,1,1,'q0','×');[1,3,9].forEach((t,c)=>riquadro(g,c+1,4,1,1,c==j?'q3':'q0',t));[1,2,4,8].forEach((d,r)=>{riquadro(g,0,3-r,1,1,r==i?'q3':'q0',d);[1,3,9].forEach((t,c)=>riquadro(g,c+1,3-r,1,1,r==i&&c==j?'q3':'q1',d*t))});const d=2**i*3**j;return`2${esp(i)} × 3${esp(j)} = <b>${d}</b>, e 72 ÷ ${d} = ${72/d}. In tutto 4 × 3 = 12 divisori.`});

// ---- Capitolo 8: MCD e mcm ----
pari('gcl-opening','Copri il pavimento di 18 per 12 senza tagliare.',[0,18],[0,12],230,[cur('l','lato della piastrella',1,12,6)],
  (g,{l})=>{for(let i=0;i<Math.floor(18/l);i++)for(let j=0;j<Math.floor(12/l);j++)g.rett(i*l,j*l,l,l,(i+j)%2?'q1':'q4');g.rett(0,0,18,12,'fil');const a=18%l,b=12%l;return!a&&!b?`${si('Ci stanno')}: ${18/l} × ${12/l} = <b>${una(216/l/l,'piastrella','piastrelle')}</b>. ${l==6?'È la più grande possibile: MCD(18, 12) = 6.':'Ma non è la più grande.'}`:`${no('Avanza una striscia')}: ${a?`${l} non divide 18`:''}${a&&b?' e ':''}${b?`${l} non divide 12`:''}.`});
largo('gcl-divisors','I divisori comuni stanno nella parte comune.',[0,10],[0,6],230,[cur('a','a',2,40,12),cur('b','b',2,40,18)],
  (g,{a,b})=>{venn(g);const A=divisori(a),B=divisori(b),C=A.filter(x=>B.includes(x)),k=g.w<450;griglia(g,A.filter(x=>!C.includes(x)),2,2.9,2,k?.95:.8,.95);griglia(g,C,5,2.9,2,k?.95:.8,.95);griglia(g,B.filter(x=>!C.includes(x)),8,2.9,2,k?.95:.8,.95);g.testo(g.X(2.2),16,`divisori di ${a}`,'tk').testo(g.X(7.8),16,`divisori di ${b}`,'tk');const d=mcd(a,b);return`Comuni: ${C.join(', ')}. <b>MCD(${a}, ${b}) = ${d}</b>. ${d==1?'Sono primi tra loro.':''}`});
function venn(g){for(const c of[3.4,6.6])g.add(`<ellipse cx="${g.X(c).toFixed(1)}" cy="${g.Y(2.9).toFixed(1)}" rx="${(g.X(3.3)-g.X(0)).toFixed(1)}" ry="${(g.Y(0)-g.Y(2.85)).toFixed(1)}" class="c ${c<5?'sen':'tan'}" style="fill:none"/>`)}
linea('gcl-buses','Due autobus partono insieme al minuto 0. Quando si ritrovano?',[0,36],[cur('a','A parte ogni … minuti',2,12,4),cur('b','B parte ogni … minuti',2,12,6)],
  (g,{a,b})=>{const m=mcm(a,b);for(let x=0;x+a<=36;x+=a)salto2(g,x,x+a,.22);for(let x=0;x+b<=36;x+=b){const A=g.X(x),B=g.X(x+b),Y=g.Y(0)+29;g.add(`<path d="M${A.toFixed(1)} ${Y}Q${((A+B)/2).toFixed(1)} ${Y+2*Math.min(30,(B-A)*.2+8)} ${B.toFixed(1)} ${Y}" class="c3" style="fill:none"/>`)}for(let x=0;x<=36;x+=m)g.punto(x,0,'man',7);return`Il primo minuto comune è <b>mcm(${a}, ${b}) = ${m}</b>. ${m>36?'È oltre la linea disegnata.':`Poi ogni ${m} minuti.`}${a*b==m?'':` È meno di ${a} × ${b} = ${a*b}.`}`},{alto:130});
largo('gcl-primes','I fattori primi comuni stanno nella parte comune.',[0,10],[0,6],230,[cur('a','a',2,400,360),cur('b','b',2,400,84)],
  (g,{a,b})=>{venn(g);const A=primi(a),B=primi(b),C=[];const R=B.slice(),S=A.filter(p=>{const i=R.indexOf(p);if(i<0)return true;R.splice(i,1);C.push(p);return false}),k=2;griglia(g,S,2,2.9,k,.95,.95);griglia(g,C,5,2.9,k,.95,.95);griglia(g,R,8,2.9,k,.95,.95);g.testo(g.X(2.2),16,a,'lab').testo(g.X(7.8),16,b,'lab');const d=mcd(a,b);return`MCD = ${C.length>1?C.join(' × ')+' = ':''}<b>${d}</b>. mcm = prodotto di tutti i primi del disegno = <b>${mig(mcm(a,b))}</b>. ${mig(d)} × ${mig(mcm(a,b))} = ${mig(a*b)} = ${a} × ${b}.`});
pari('gcl-squares','Togli sempre il quadrato più grande possibile.',v=>[0,v.a],v=>[0,v.b],240,[cur('a','lunghezza',2,34,18),cur('b','larghezza',2,21,12)],
  (g,{a,b})=>{let x=0,y=0,w=a,h=b,i=0;const L=[];while(w>0&&h>0&&i<60){const s=Math.min(w,h);g.rett(x,y,s,s,['q1','q3','q4'][i%3],s);L.push(s);if(w>=h){x+=s;w-=s}else{y+=s;h-=s}i++}return`Lati dei quadrati: ${L.length>14?L.slice(0,14).join(', ')+' …':L.join(', ')}. L’ultimo ha lato <b>MCD(${a}, ${b}) = ${mcd(a,b)}</b>.`});

// ---- Capitolo 9: numeri razionali ----
{const Q=(n,d)=>fr(n/d);
linea('rq-opening','Il livello del lago, in quarti di metro.',[-2,2],[cur('n','quarti',-8,8,-3)],
  (g,{n})=>{salto(g,-n/4,n/4,0,'');graffa(g,0,n/4,0,g.X(Math.abs(n)/4)-g.X(0)>60?una(Math.abs(n),'quarto','quarti'):'');g.punto(-n/4,0,'p3',6).punto(n/4,0,'man',8);return n?`Il livello è <b>${Q(n,4)}</b> di metro, cioè ${mig(n/4)} m: ${n<0?'sotto':'sopra'} il segno.${n<0?` Si scrive anche (${mig(n)})/4 oppure ${-n}/(−4).`:''}`:'L’acqua è proprio al segno.'},{p:.25,fs:x=>Number.isInteger(x)?mig(x):'',alto:120});
largo('rq-share','−a/b in due modi.',[-4.3,1.3],[-1.6,1.9],200,[cur('a','a',1,4,3),cur('b','b',1,8,4)],
  (g,{a,b})=>{const o={p:1/b,fs:x=>Math.abs(x-Math.round(x))<1e-9?mig(Math.round(x)):''};doppie(g,-4,1,o);N(0,a-1).forEach(i=>salto(g,-i/b,-(i+1)/b,1,''));N(0,b-1).forEach(i=>salto(g,-i*a/b,-(i+1)*a/b,-1,''));g.punto(-a/b,1,'man',7).punto(-a/b,-1,'man',7);return`In alto: ${una(a,'passo','passi')} di ${Q(-1,b)}. In basso: ${mig(-a)} diviso in ${una(b,'parte','parti uguali')}. Si arriva allo stesso numero: <b>${Q(-a,b)}</b>${mcd(a,b)>1?` (cioè −${a}/${b})`:''}.`});
{const D=[['−7/2',2],['−40',1],['−1,5',2],['−3/4',2],['−1',1],['0',0],['0,01',2],['1/3',2],['2',0],['2,5',2],['−6/3',1],['120',0],['8/4',0]];
largo('rq-sets','In quale famiglia sta il numero?',[0,10],[0,6],210,[scelta('i','numero',D.map(d=>d[0]),3)],
  (g,{i})=>{const[s,k]=D[i];g.rett(0,0,10,6,k==2?'q3':'q0').rett(.4,.4,7.4,4.3,k==1?'q3':'q0').rett(.8,.8,4.6,2.6,k==0?'q3':'q0');g.testo(g.X(.3),g.Y(5.3)+5,'numeri razionali','tk','start').testo(g.X(.7),g.Y(4.05)+5,'numeri interi','tk','start').testo(g.X(1.1),g.Y(2.75)+5,'numeri naturali','tk','start');g.testo(g.X([3,6.6,8.8][k]),g.Y(k?2:1.6)+5,s,'lab se');return`${s}${{'−6/3':' = −2','8/4':' = 2'}[s]||''} è un numero ${['<b>naturale</b>, quindi anche intero e razionale','<b>intero</b>, quindi anche razionale, ma non naturale','<b>razionale</b>, ma non intero'][k]}.`})}
linea('rq-compare','Quale frazione negativa è minore?',[-1,0],[cur('a','numeratore di a',1,8,3,1,x=>mig(-x)),cur('b','denominatore di a',2,8,4),cur('c','numeratore di b',1,8,2,1,x=>mig(-x)),cur('d','denominatore di b',2,8,3)],
  (g,{a,b,c,d})=>{const x=-Math.min(a,b)/b,y=-Math.min(c,d)/d,m=mcm(b,d);a=Math.min(a,b);c=Math.min(c,d);g.punto(x,0,'p1',7).punto(y,0,'p3',7);if(Math.abs(g.X(x)-g.X(y))>16){nome(g,x,0,'a','lab');nome(g,y,0,'b','lab')}return`−${a}/${b} = −${a*m/b}/${m} e −${c}/${d} = −${c*m/d}/${m}. ${Math.abs(x-y)<1e-9?'<b>Sono uguali.</b>':`<b>−${x<y?a+'/'+b:c+'/'+d} è minore</b>, perché sta più a sinistra.`}`},{p:.5});
linea('rq-add','Somma in dodicesimi.',[-2,2],[cur('a','a',-12,12,8,1,x=>Q(x,12)),cur('b','b',-12,12,-9,1,x=>Q(x,12))],
  (g,{a,b})=>{salto(g,0,a/12,0,'');sotto(g,a/12,(a+b)/12,0,'');g.punto(0,0,'dat',5).punto((a+b)/12,0,'man',7);const p=x=>x<0?`(−${-x}/12)`:`${x}/12`;return`${p(a)} + ${p(b)} = ${mig(a+b)}/12${mcd(Math.abs(a+b),12)>1||!(a+b)?` = <b>${Q(a+b,12)}</b>`:''}.`},{p:.5,alto:120});
linea('rq-reciprocal','Il reciproco resta dalla stessa parte di 0.',[-4,4],[cur('x','numero',-4,4,-2,.25,x=>fr(x))],
  (g,{x})=>{if(!x){g.punto(0,0,'man',7);return no('0 non ha reciproco')+': 0 per qualsiasi numero dà 0, mai 1.'}salto(g,x,1/x,0,'');g.punto(x,0,'p1',7).punto(1/x,0,'man',7);return`Il reciproco di ${fr(x)} è <b>${fr(1/x)}</b>: ${x<0?`(${fr(x)})`:fr(x)} × ${x<0?`(${fr(1/x)})`:fr(1/x)} = 1. ${Math.abs(x)==1?'È uguale al suo reciproco.':'Stesso segno.'}`})}

// ---- Capitolo 10: potenze e ordine delle operazioni ----
largo('pwr-opening','Le cellule raddoppiano ogni ora.',[0,32],[0,32],230,[cur('h','ore',0,10,5)],
  (g,{h})=>{const c=2**Math.ceil(h/2),r=2**Math.floor(h/2),u=Math.min(32/c,8);let d='';for(let i=0;i<c;i++)for(let j=0;j<r;j++)d+=`<rect x="${(g.X((i+.12)*32/c)).toFixed(1)}" y="${(g.Y((j+.88)*32/r)).toFixed(1)}" width="${(.76*(g.X(32/c)-g.X(0))).toFixed(1)}" height="${(.76*(g.Y(0)-g.Y(32/r))).toFixed(1)}" rx="${u>1?6:2}"/>`;g.add(`<g class="p1">${d}</g>`);return`Dopo ${una(h,'ora','ore')}: ${h?`2${esp(h)} = `:''}<b>${una(2**h,'cellula','cellule')}</b>.`});
pari('pwr-square-cube','Il quadrato e il cubo di lato n.',[0,13],[0,6],230,[cur('n','lato',1,5,3)],
  (g,{n})=>{const k=5/5;N(0,n-1).forEach(i=>N(0,n-1).forEach(j=>g.rett(i*k,j*k,k,k,'q1')));const u=.6,Q=(x,y,z)=>[9.6+(x-y)*.87*u,(x+y)*.5*u+z*u];for(let z=0;z<n;z++)for(let x=n-1;x>=0;x--)for(let y=n-1;y>=0;y--){if(x&&y&&z<n-1)continue;g.poli([Q(x,y,z+1),Q(x+1,y,z+1),Q(x+1,y+1,z+1),Q(x,y+1,z+1)],'q1');if(!x)g.poli([Q(0,y,z),Q(0,y+1,z),Q(0,y+1,z+1),Q(0,y,z+1)],'q3');if(!y)g.poli([Q(x,0,z),Q(x+1,0,z),Q(x+1,0,z+1),Q(x,0,z+1)],'q4')}return`Quadrato: ${n}² = ${n} × ${n} = <b>${n*n}</b> quadratini. Cubo: ${n}³ = ${n} × ${n} × ${n} = <b>${n**3}</b> cubetti.`});
linea('pwr-negative','Le potenze di −2 saltano da una parte all’altra di 0.',[-36,20],[cur('n','esponente',1,5,4)],
  (g,{n})=>{for(let i=1;i<n;i++)salto(g,(-2)**i,(-2)**(i+1),0,'');N(1,n).forEach(i=>g.punto((-2)**i,0,i==n?'man':'p1',i==n?8:5));return`(−2)${esp(n)} = ${N(1,n).map(()=>'(−2)').join(' × ')}${n>1?` = <b>${mig((-2)**n)}</b>`:''}. Esponente ${n%2?'dispari: risultato negativo':'pari: risultato positivo'}.`},{p:4,alto:130});
{const T=[['5 + 2 × (1 − 4)² − 8 ÷ 4','prima le parentesi'],['5 + 2 × (−3)² − 8 ÷ 4','poi le potenze'],['5 + 2 × 9 − 8 ÷ 4','poi × e ÷, da sinistra'],['5 + 18 − 2','infine + e −, da sinistra'],['21','fatto']];
largo('pwr-levels','Un’espressione, un passo alla volta.',[0,10],[0,5],210,[cur('k','passi fatti',0,4,0)],
  (g,{k})=>{T.slice(0,k+1).forEach(([e],i)=>riquadro(g,.2,4-i+.08,9.6,.84,i==k?'q3':'q1',e));return k<4?`Passo ${k+1}: <b>${T[k][1]}</b>.`:'Il valore è <b>21</b>. Con un altro ordine verrebbe un altro numero: per questo la regola è uguale per tutti.'})}
largo('pwr-tree','3² + 2 × (a − b): ogni casella usa quelle sotto.',[0,10],[0,6],230,[cur('a','a',-9,9,5),cur('b','b',-9,9,7)],
  (g,{a,b})=>{const d=a-b;g.seg(5,5,2.2,3.4,'rg').seg(5,5,7.2,3.4,'rg').seg(7.2,2.6,7.2,1,'rg');riquadro(g,2,4.6,6,1.1,'q3',`9 + ${P(2*d)} = ${mig(9+2*d)}`);riquadro(g,.3,2.4,3.5,1.1,'q1','3² = 9');riquadro(g,4.6,2.4,5.2,1.1,'q1',`2 × ${P(d)} = ${mig(2*d)}`);riquadro(g,4.6,.2,5.2,1.1,'q4',`${mig(a)} − ${P(b)} = ${mig(d)}`);return`Parentesi ${mig(d)}, potenza 9, prodotto ${mig(2*d)}, somma <b>${mig(9+2*d)}</b>.`});

// ---- Capitolo 11: piano cartesiano ----
const co2=([x,y])=>`(${mig(x)}; ${mig(y)})`,qua=(x,y)=>!x&&!y?'nell’origine':!y?'sull’asse x':!x?'sull’asse y':'nel quadrante '+(x>0?y>0?'I':'IV':y>0?'II':'III');
const passi=([x,y])=>[x?`${una(Math.abs(x),'unità','unità')} a ${x>0?'destra':'sinistra'}`:'',y?`${una(Math.abs(y),'unità','unità')} in ${y>0?'alto':'basso'}`:''].filter(Boolean).join(' e ')||'nessuno spostamento';
piano('quad-opening','Trascina il punto: da che parte è rispetto al municipio?',{x:[-5,5],y:[-4,4],nx:'est',ny:'nord',punti:{T:[3,2]},
  disegna:(g,v,F)=>{const[x,y]=F.p.T;[[3,2,'scuola'],[-3,2,'parco'],[-2,-3,'stagno']].forEach(([a,b,s])=>{g.punto(a,b,'p1',6).testo(g.X(a),g.Y(b)+22,s,'tk')});g.seg(0,0,x,0,'c2').seg(x,0,x,y,'c3');const d=[x?una(Math.abs(x),'segnale','segnali')+' a '+(x>0?'est':'ovest'):'',y?una(Math.abs(y),'segnale','segnali')+' a '+(y>0?'nord':'sud'):''].filter(Boolean).join(' e '),L=[[3,2,'la scuola'],[-3,2,'il parco'],[-2,-3,'lo stagno']].find(l=>l[0]==x&&l[1]==y);return`T = <b>${co2([x,y])}</b>: ${d||'il municipio'}.${L?` Lì c’è ${L[2]}.`:''}`}});
piano('quad-plot','Trascina A: prima in orizzontale, poi in verticale.',{x:[-5,5],y:[-4,4],passo:.5,punti:{A:[-2,3]},
  disegna:(g,v,F)=>{const[x,y]=F.p.A;g.seg(0,0,x,0,'c2').seg(x,0,x,y,'c3');return`A = <b>${co2([x,y])}</b>: ${passi([x,y])}. ${x!=y?`${co2([y,x])} è un altro punto.`:''}`}});
piano('quad-quadrants','Trascina P e guarda i segni.',{x:[-4,4],y:[-4,4],alto:300,passo:.5,punti:{P:[-3,2]},
  disegna:(g,v,F)=>{const[x,y]=F.p.P;if(x&&y)g.rett(x<0?-4:0,y<0?-4:0,4,4,'q1');[[2.6,3.3,'I (+, +)'],[-2.6,3.3,'II (−, +)'],[-2.6,-3.4,'III (−, −)'],[2.6,-3.4,'IV (+, −)']].forEach(([a,b,s])=>g.testo(g.X(a),g.Y(b)+5,s,'tk'));const s=z=>z>0?'positiva':z<0?'negativa':'uguale a 0';return`P = ${co2([x,y])} sta <b>${qua(x,y)}</b>. Prima coordinata ${s(x)}, seconda ${s(y)}.`}});
piano('quad-mirror','Trascina A e segui le tre immagini.',{x:[-5,5],y:[-4,4],passo:.5,punti:{A:[3,2]},
  disegna:(g,v,F)=>{const[x,y]=F.p.A;g.seg(x,y,x,-y,'tratt').seg(x,y,-x,y,'tratt').seg(x,y,-x,-y,'tratt');g.punto(x,-y,'p1',7).punto(-x,y,'p3',7).punto(-x,-y,'p4',7);return`Rispetto all’asse x: <b>${co2([x,-y||0])}</b>. Rispetto all’asse y: <b>${co2([-x||0,y])}</b>. Rispetto all’origine: <b>${co2([-x||0,-y||0])}</b>.`}});
piano('quad-rectangle','Trascina i due vertici opposti.',{x:[-6,6],y:[-4,4],punti:{A:[-3,-2],C:[4,1]},
  disegna:(g,v,F)=>{const[a,b]=F.p.A,[c,d]=F.p.C,w=Math.abs(a-c),h=Math.abs(b-d);g.rett(Math.min(a,c),Math.min(b,d),w,h,'q1');return w&&h?`Lati: |${mig(a)} − ${P(c)}| = <b>${w}</b> e |${mig(b)} − ${P(d)}| = <b>${h}</b>. Area ${w} × ${h} = <b>${w*h}</b>, perimetro 2 × (${w} + ${h}) = <b>${2*(w+h)}</b>.`:'I due punti sono sulla stessa retta: non c’è un rettangolo.'}});
{const T=[-4,-6,-5,-1,3,4,1,-2];
piano('quad-temperature','La temperatura in una giornata d’inverno.',{x:[-1,23],y:[-7,6],libero:1,tx:[3,6,9,12,15,18,21],ty:[-6,-4,-2,2,4],nx:'ore',ny:'°C',campi:[cur('h','ora',0,21,3,3)],
  disegna:(g,{h})=>{T.slice(1).forEach((t,i)=>g.seg(3*i,T[i],3*i+3,t,'c1'));T.forEach((t,i)=>g.punto(3*i,t,t<0?'p1':'p3',5));const t=T[h/3];g.punto(h,t,'man',8);const d=h?t-T[h/3-1]:0;return`All’ora ${h}: <b>${mig(t)} °C</b>, il punto ${co2([h,t])}${h?`. In 3 ore è ${d>0?'salita':'scesa'} di ${una(Math.abs(d),'grado','gradi')}`:''}.`}})}
