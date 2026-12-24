// Figure interattive di S21, Calcolo combinatorio e probabilità. Il nome è quello della figura del libro che sostituiscono.
const cur=(k,n,a,b,v,s,f=x=>fr(x))=>({k,n,a,b,v,s,f});
const scelta=(k,n,voci,v=0)=>cur(k,n,0,voci.length-1,v,1,x=>voci[x]);
const no=s=>`<b class="no">${s}</b>`,si=s=>`<b class="si">${s}</b>`,cla=(k,s)=>`<b class="${k}">${s}</b>`;
const lg=Math.log10,l2=Math.log2,ln=Math.log,E1=Math.E;
// numero con le migliaia separate; esponente in alto; numero decimale con d cifre senza zeri finali
const mig=(x,d=0)=>{const[a,b]=Math.abs(x).toFixed(d).split('.');return(x<0?'−':'')+(a.length>4?a.replace(/\B(?=(\d{3})+$)/g,' '):a)+(b?','+b:'')};
const su=s=>`<sup>${s}</sup>`,giu=s=>`<sub>${s}</sub>`;
const de=(x,d=3)=>{const s=it(x,d);return/,/.test(s)?s.replace(/,?0+$/,''):s};
// numero grande in notazione scientifica
const sci=(x,d=2)=>{if(!x)return'0';let e=Math.floor(lg(Math.abs(x))+1e-12);const m=x/10**e;return`${de(m,d)} · 10${su(it(e,0))}`};
const vert=(g,x,k='tratt')=>g.seg(x,g.d[2],x,g.d[3],k),oriz=(g,y,k='tratt')=>g.seg(g.d[0],y,g.d[1],y,k);
const vuoto=(g,x,y,r=5.5)=>g.add(`<circle cx="${g.X(x).toFixed(1)}" cy="${g.Y(y).toFixed(1)}" r="${r}" fill="var(--pan)" stroke="var(--ink)" stroke-width="2"/>`);
const spez=(g,P,k)=>g.add(`<polyline points="${P.map(p=>g.X(p[0]).toFixed(1)+','+g.Y(p[1]).toFixed(1)).join(' ')}" class="c ${k}" style="fill:none"/>`);
const N=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const punti=(g,P,k='p1',r=5)=>{P.forEach(p=>{if(p[1]<=g.d[3]&&p[1]>=g.d[2])g.punto(p[0],p[1],k,r)});return g};
const riga=(g,y,a,b,tac,f=x=>x,sopra=0,pos=x=>x)=>{g.seg(a,y,b,y,'ax');tac.forEach(t=>{const x=g.X(pos(t)),Y=g.Y(y);g.linea(x,Y-5,x,Y+5,'ax').testo(x,Y+(sopra?-11:23),f(t),'tk')});return g};
const barre=(g,V,l=.7,k=()=>'q1',x0=0)=>{V.forEach((v,i)=>g.rett(x0+i+(1-l)/2,0,l,v,k(i)));return g};
const arco=(g,a,b,y,h,k='c2')=>g.add(`<path d="M${g.X(a).toFixed(1)} ${g.Y(y).toFixed(1)}Q${g.X((a+b)/2).toFixed(1)} ${(g.Y(y)-h).toFixed(1)} ${g.X(b).toFixed(1)} ${g.Y(y).toFixed(1)}" class="c ${k}" style="fill:none"/>`);
// grafico a scale diverse
const graf=(id,t,x,y,campi,disegna,o={})=>piano(id,t,{x,y,libero:1,campi,disegna,...o});
// foglio largo quanto la pagina
const largo=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,fisso:1,stira:1,campi,disegna,...o});
const est=(g,x,y,s,k='tk')=>g.testo(g.X(x),g.Y(y),s,k);
// foglio a scala uguale nelle due direzioni, con margini piccoli
const pari=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,campi,disegna,...o});
const cella=(g,x,y,k,s='')=>g.rett(x,y,1,1,k,s);
const somma=(f,a,b)=>{let s=0;for(let k=a;k<=b;k++)s+=f(k);return s};
// linea del tempo: eventi [anno, testo]
const tempo=(id,t,a,b,tac,E,v=1)=>largo(id,t,[a,b],[0,2],150,[cur('i','evento',1,E.length,v,1,x=>`${x} di ${E.length}`)],
  (g,{i})=>{riga(g,.8,a,b,tac,x=>x<0?-x+' a.C.':x);E.forEach((e,j)=>g.punto(e[0],.8,j==i-1?'man':'p1',j==i-1?9:5));const e=E[i-1];g.testo(g.X(e[0]),g.Y(.8)-18,e[0]<0?-e[0]+' a.C.':e[0],'lab');return`<b>${e[0]<0?-e[0]+' a.C.':e[0]}</b>. ${e[1]}`},{ml:34,mr:34});

const fatt=n=>n<2?1:n*fatt(n-1),bin=(n,k)=>k<0||k>n?0:Math.round(fatt(n)/fatt(k)/fatt(n-k)),mcdiv=(a,b)=>b?mcdiv(b,a%b):a;
const fz=(a,b)=>{const d=mcdiv(a,b)||1;return b/d==1?`${a/d}`:`${a/d}/${b/d}`};
// disposizioni di una lista
const perm=A=>A.length<2?[A]:A.flatMap((x,i)=>perm([...A.slice(0,i),...A.slice(i+1)]).map(p=>[x,...p]));
// cerchio pieno, raggio in unità del foglio
const disco=(g,x,y,r,k='q1',op=.6)=>g.add(`<circle cx="${g.X(x).toFixed(1)}" cy="${g.Y(y).toFixed(1)}" r="${(r*(g.X(1)-g.X(0))).toFixed(1)}" class="${k}" fill-opacity="${op}"/>`);
// cerchietto con una scritta, raggio in pixel
const nodo=(g,x,y,s,k='q1',r=13)=>g.add(`<circle cx="${g.X(x).toFixed(1)}" cy="${g.Y(y).toFixed(1)}" r="${r}" class="${k}"/>`).testo(g.X(x),g.Y(y)+5,s,'lab');
// albero da sinistra a destra: nodo {n nome, e scritta sul ramo, f figli, k classe del ramo, c classe del nome}
const albero=(g,rad,x0,dx,y0,y1)=>{const fo=t=>t.f?t.f.reduce((s,c)=>s+fo(c),0):1,u=(y1-y0)/fo(rad);
  const dis=(t,x,b)=>{const y=b+fo(t)*u/2;let q=b+fo(t)*u;(t.f||[]).forEach(c=>{q-=fo(c)*u;const z=q+fo(c)*u/2;g.seg(x+.13,y,x+dx-.17,z,c.k||'rg');if(c.e)g.testo(g.X(x+dx*.52),(g.Y(y)+g.Y(z))/2-5,c.e,'tk');dis(c,x+dx,q)});g.testo(g.X(x),g.Y(y)+5,t.n,t.c||'lab')};dis(rad,x0,y0);return g};
// esponenti e indici dentro un testo della figura
const giuS=s=>s===''?'':`<tspan dy="5" font-size="70%">${s}</tspan>`,suS=s=>`<tspan dy="-6" font-size="70%">${s}</tspan>`;
const isto=(g,V,k=()=>'q1',x0=0,l=.84)=>{V.forEach((v,i)=>g.rett(x0+i-l/2,0,l,v,k(i)));return g};

// ---- Capitolo 1: il principio di moltiplicazione ----
largo('mpr-opening','Ogni percorso dell’albero è un pasto.',[0,4],[0,12],330,[cur('a','antipasti',1,3,2,1,x=>x),cur('b','primi',1,3,3,1,x=>x),cur('c','dolci',1,2,2,1,x=>x)],
  (g,{a,b,c})=>{const r={n:'•',f:N(1,a).map(i=>({n:'A'+i,f:N(1,b).map(j=>({n:'P'+j,f:N(1,c).map(k=>({n:'D'+k}))}))}))};albero(g,r,.3,1.1,0,12);return`${a} · ${b} · ${c} = <b>${a*b*c}</b> pasti: tanti quanti i rami finali.`});
pari('mpr-grid','Camicie e pantaloni: un rettangolo di punti.',[-1,10],[0,6.6],250,[cur('a','camicie',1,6,4,1,x=>x),cur('b','pantaloni',1,8,3,1,x=>x)],
  (g,{a,b})=>{for(let i=0;i<a;i++){est(g,-.1,5.7-i,'C'+(i+1));for(let j=0;j<b;j++)g.punto(j+1,5.8-i,'p1',8)}for(let j=0;j<b;j++)est(g,j+1,6.3,'P'+(j+1));return`${a} righe di ${b} punti: <b>${a*b}</b> abbinamenti.`});
largo('mpr-roads','Da A a C: somma o prodotto?',[0,10],[0,6],260,[cur('m','strade da A a B',1,5,3,1,x=>x),cur('n','strade da B a C',1,5,2,1,x=>x),cur('d','strade dirette',0,4,2,1,x=>x)],
  (g,{m,n,d})=>{const Q=(x1,x2,y,h,k)=>g.add(`<path d="M${g.X(x1)} ${g.Y(y)}Q${g.X((x1+x2)/2)} ${g.Y(y)-h} ${g.X(x2)} ${g.Y(y)}" class="c ${k}" style="fill:none"/>`);N(1,m).forEach(i=>Q(1,5,3.6,(i-(m+1)/2)*36,'c1'));N(1,n).forEach(i=>Q(5,9,3.6,(i-(n+1)/2)*36,'c1'));N(1,d).forEach(i=>Q(1,9,3.6,-(150+i*30),'c2'));nodo(g,1,3.6,'A');nodo(g,5,3.6,'B');nodo(g,9,3.6,'C');return`Passando per B: ${m} · ${n} = ${m*n}. In più ${d} ${d==1?'strada diretta':'strade dirette'}: ${m*n} + ${d} = <b>${m*n+d}</b>.`});
largo('mpr-subsets','Un sottoinsieme è una fila di sì e no.',[0,4],[0,4.4],250,[cur('s','sottoinsieme numero',1,16,7,1,x=>x)],
  (g,{s})=>{const L=['h','o','m','e'],b=N(0,3).map(i=>(s-1)>>(3-i)&1);L.forEach((l,i)=>{g.rett(i+.12,2.3,.76,1.5,b[i]?'q4':'q0',l);est(g,i+.5,1.1,b[i]?'S':'N','lab '+(b[i]?'si':'no'))});const V=L.filter((_,i)=>b[i]);return`Risposte ${b.map(x=>x?'S':'N').join('')}: il sottoinsieme è {${V.join(', ')}}. Quattro domande con due risposte: 2 · 2 · 2 · 2 = <b>16</b> sottoinsiemi. Con tre lettere sono 8.`});

// ---- Capitolo 2: mettere in fila ----
largo('pmn-opening','Tre ospiti e tre sedie.',[0,4],[0,6],270,[cur('i','ordine',1,6,1,1,x=>x)],
  (g,{i})=>{const P=perm(['A','B','C']),p=P[i-1];const T=(resto,pre)=>resto.map(x=>{const q=[...pre,x],k=q.every((y,j)=>y==p[j]);return{n:x,k:k?'c2':'rg',c:k?'lab no':'lab',f:resto.length>1?T(resto.filter(y=>y!=x),q):undefined}});albero(g,{n:'•',f:T(['A','B','C'],[])},.3,1.1,0,6);return`Ordine ${i}: <b>${p.join(' ')}</b>. Scelte: 3 per la prima sedia, 2 per la seconda, 1 per la terza. In tutto 3! = 6.`});
largo('pmn-banana','Quante parole con le lettere di BANANA?',[0,6],[0,3.6],220,[cur('s','ordine delle A',1,6,1,1,x=>x),cur('t','ordine delle N',1,2,1,1,x=>x)],
  (g,{s,t})=>{const A=perm([1,2,3])[s-1],M=perm([1,2])[t-1];let a=0,n=0;'BANANA'.split('').forEach((l,i)=>{const z=l=='A'?A[a++]:l=='N'?M[n++]:'';g.rett(i+.1,1,.8,1.7,l=='A'?'q1':l=='N'?'q3':'q0');g.testo(g.X(i+.5),g.Y(1.75),l+giuS(z),'lab')});return`Etichetta scelta ${(s-1)*2+t} di 12: tutte danno la stessa parola. Quindi 6! : (3! · 2!) = 720 : 12 = <b>60</b> parole diverse.`});
pari('pmn-circle','Amici a un tavolo rotondo.',[-2.2,2.2],[-1.6,1.6],290,[cur('n','amici',3,6,4,1,x=>x),cur('i','sistemazione',1,24,1,1,x=>x),cur('r','rotazione',0,5,0,1,x=>x)],
  (g,{n,i,r})=>{const L='ABCDEF'.slice(0,n).split(''),P=perm(L.slice(1)),j=(i-1)%P.length,F=[L[0],...P[j]];disco(g,0,0,.75,'q0');F.forEach((s,k)=>{const a=PI/2-2*PI*(k+r)/n;nodo(g,1.15*Math.cos(a),1.15*Math.sin(a),s,k?'q1':'q4',16)});return`Disposizione ${j+1} di <b>${P.length}</b> = (${n} − 1)!. Se tutti girano di qualche posto, i vicini restano gli stessi: ogni disposizione corrisponde a ${n} file, e ${n}!/${n} = ${P.length}.`});

// ---- Capitolo 3: scegliere sottoinsiemi ----
largo('cmb-opening','Presidente, segretario, tesoriere oppure un comitato?',[0,10],[0,6.4],270,[cur('i','elenco',1,6,2,1,x=>x)],
  (g,{i})=>{const P=perm(['A','B','C']);P.forEach((p,j)=>{const y=5.6-j;p.forEach((s,k)=>g.rett(.5+k*.95,y-.35,.85,.75,j==i-1?'q4':'q0',s));g.seg(3.6,y,6.4,3.1,j==i-1?'c2':'tratt')});disco(g,8,3.1,1.35*(g.h/g.w)*1.5,'q1');['A','B','C'].forEach((s,k)=>est(g,7.4+k*.6,2.95,s,'lab'));const p=P[i-1];return`${p[0]} presidente, ${p[1]} segretario, ${p[2]} tesoriere. I 3! = 6 elenchi danno <b>un solo comitato</b> {A, B, C}. Per contare i comitati si divide per 6.`});
largo('cmb-symmetry','Scegliere k elementi o scartarne n − k.',[0,10],[0,6.4],270,[cur('n','n',2,6,5,1,x=>x),cur('k','k',0,6,2,1,x=>x)],
  (g,{n,k})=>{k=Math.min(k,n);const V=N(0,2**n-1).filter(b=>N(0,n-1).reduce((s,i)=>s+(b>>i&1),0)==k),u=10/Math.max(V.length,10);V.forEach((b,j)=>{for(let i=0;i<n;i++)b>>i&1?g.punto((j+.5)*u,5.9-i,'p1',Math.min(8,g.w*u/26)):vuoto(g,(j+.5)*u,5.9-i,Math.min(7,g.w*u/28))});return`Ogni colonna è una scelta: pieni ${k} elementi, vuoti gli altri ${n-k}. Quindi C(${n}, ${k}) = C(${n}, ${n-k}) = <b>${bin(n,k)}</b>.`});
largo('cmb-stars','Sette mele per tre bambini: stelle e barre.',[0,9],[0,2.6],150,[cur('a','prima barra',0,7,2,1,x=>`dopo ${x}`),cur('b','seconda barra',0,7,5,1,x=>`dopo ${x}`)],
  (g,{a,b})=>{if(b<a)[a,b]=[b,a];let x=0;const B=()=>{g.seg(x+.5,.6,x+.5,2,'c2');x++},S=()=>{g.testo(g.X(x+.5),g.Y(1.1),'★','lab');x++};for(let i=0;i<=7;i++){if(i==a)B();if(i==b)B();if(i<7)S()}return`Le parti sono <b>${a}, ${b-a}, ${7-b}</b>. Si scelgono i 2 posti delle barre tra 9: C(9, 2) = <b>36</b> modi.`});

// ---- Capitolo 4: il triangolo di Tartaglia ----
const pascal=(g,R,k=()=>'tk',f=(n,c)=>bin(n,c))=>{for(let n=0;n<=R;n++)for(let c=0;c<=n;c++)g.testo(g.X(c-n/2),g.Y(-n)+5,f(n,c),k(n,c));return g};
largo('pas-opening','Ogni numero è la somma dei due sopra.',[-5.5,5.5],[-8.6,.7],300,[cur('n','riga',2,8,6,1,x=>x),cur('k','posto',1,7,3,1,x=>x)],
  (g,{n,k})=>{k=Math.min(k,n-1);[k-1,k].forEach(c=>g.seg(c-(n-1)/2,-(n-1)-.3,k-n/2,-n+.4,'c1'));pascal(g,8,(r,c)=>r==n&&c==k?'lab no':r==n-1&&(c==k||c==k-1)?'lab se':'tk');return`${bin(n-1,k-1)} + ${bin(n-1,k)} = <b>${bin(n,k)}</b>, cioè C(${n-1}, ${k-1}) + C(${n-1}, ${k}) = C(${n}, ${k}).`});
largo('pas-paths','Quanti cammini portano a un punto?',[-.6,6.6],[-.6,4.7],290,[cur('a','passi a destra',0,6,4,1,x=>x),cur('b','passi in su',0,4,3,1,x=>x)],
  (g,{a,b})=>{for(let x=0;x<=6;x++)g.seg(x,0,x,4,'tratt');for(let y=0;y<=4;y++)g.seg(0,y,6,y,'tratt');let x=0,y=0;const P=[[0,0]];while(x<a||y<b){if(x<a&&(y>=b||x*b<=y*a))x++;else y++;P.push([x,y])}spez(g,P,'c2');for(let i=0;i<=6;i++)for(let j=0;j<=4;j++)g.testo(g.X(i)-5,g.Y(j)-6,bin(i+j,i),i==a&&j==b?'lab no':'tk','end');g.punto(a,b,'man',7);return`Per arrivare in (${a}, ${b}) servono ${a+b} passi, di cui ${a} a destra: C(${a+b}, ${a}) = <b>${bin(a+b,a)}</b> cammini. Uno è colorato.`});
largo('pas-hockey','La mazza da hockey.',[-5.5,5.5],[-8.6,.7],300,[cur('k','k',0,5,2,1,x=>x),cur('n','fino alla riga n',1,7,5,1,x=>x)],
  (g,{n,k})=>{n=Math.max(n,k);g.seg(k-k/2,-k,k-n/2,-n,'c1').seg(k-n/2,-n,k+1-(n+1)/2,-n-1,'c2');pascal(g,8,(r,c)=>r==n+1&&c==k+1?'lab no':c==k&&r<=n&&r>=k?'lab se':'tk');return`${N(k,n).map(i=>bin(i,k)).join(' + ')} = <b>${bin(n+1,k+1)}</b> = C(${n+1}, ${k+1}).`});

// ---- Capitolo 5: la potenza di un binomio ----
largo('bnt-opening','Potenze di 11 e triangolo di Tartaglia.',[0,10],[0,6.6],260,[cur('n','n',0,7,4,1,x=>x)],
  (g,{n})=>{const c=N(0,n).map(k=>bin(n,k));c.forEach((v,k)=>{g.rett(1+k,4,.92,1.1,v>9?'q3':'q1',v);est(g,1.46+k,5.4,'10'+suS(n-k))});const d=String(11**n).split('');d.forEach((v,k)=>g.rett(1+n+1-d.length+k,1.4,.92,1.1,'q4',v));est(g,.45,4.35,'riga','tk');est(g,.45,1.75,'cifre','tk');return`11${su(n)} = (10 + 1)${su(n)} = <b>${mig(11**n)}</b>. ${n<5?'I coefficienti sono cifre: si leggono direttamente.':'Alcuni coefficienti hanno due cifre: serve il riporto, ma la regola è la stessa.'}`});
largo('bnt-tree','Da ogni parentesi scegli a oppure b.',[0,4.4],[0,8],310,[cur('s','stringa',1,8,3,1,x=>x)],
  (g,{s})=>{const w=N(0,2).map(i=>(s-1)>>(2-i)&1?'b':'a').join('');const T=p=>p.length==3?undefined:['a','b'].map(x=>{const q=p+x,k=w.startsWith(q);return{n:q.length<3?x:q,k:k?'c2':'rg',c:k?'lab no':'lab',f:T(q)}});albero(g,{n:'•',f:T('')},.3,1.2,0,8);const b=w.split('b').length-1;return`La stringa ${w} dà ${['a³','a²b','ab²','b³'][b]}. Le stringhe con ${b} ${b==1?'lettera':'lettere'} b sono C(3, ${b}) = <b>${bin(3,b)}</b>: è il coefficiente.`});
graf('bnt-row-ten','I coefficienti di (a + b)ⁿ.',[-.7,12.7],[0,1.12],[cur('n','n',1,12,10,1,x=>x),cur('k','k',0,12,3,1,x=>x)],
  (g,{n,k})=>{k=Math.min(k,n);const M=bin(n,Math.floor(n/2));isto(g,N(0,n).map(i=>bin(n,i)/M),i=>i==k?'q4':i==n-k?'q3':'q1');return`C(${n}, ${k}) = C(${n}, ${n-k}) = <b>${bin(n,k)}</b>. Il valore più alto è ${M}, al centro. Le altezze sono in proporzione.`},{nx:'k',ny:'',ty:[],tx:N(1,12)});

// ---- Capitolo 6: complementare e inclusione-esclusione ----
largo('inx-complement','Codici con almeno un 7: conta gli altri.',[0,10],[0,6],250,[cur('n','cifre del codice',1,6,4,1,x=>x)],
  (g,{n})=>{const a=10**n-9**n;g.rett(.2,.2,9.6,5.6,'q0');const R=Math.min(2.65,Math.sqrt(a/10**n*9.6*5.6/PI));g.add(`<ellipse cx="${g.X(5)}" cy="${g.Y(3)}" rx="${g.X(R)-g.X(0)}" ry="${g.Y(0)-g.Y(R)}" class="q1"/>`);est(g,5,2.9,'almeno un 7','lab');est(g,1.4,5.1,'nessun 7','lab');return`In tutto 10${su(n)} = ${mig(10**n)} codici. Senza 7 sono 9${su(n)} = ${mig(9**n)}. Con almeno un 7: <b>${mig(a)}</b>.`});
largo('inx-aces','Il metodo sbagliato conta due volte.',[0,8],[0,5],230,[cur('n','assi nella mano',1,4,2,1,x=>x)],
  (g,{n})=>{const S=['♠','♥','♦','♣'];for(let r=0;r<n;r++){const y=4.1-r*1.1;g.rett(.3,y-.4,.8,.85,'q4');est(g,.7,y-.12,'A'+S[r],'lab');let x=1.6;S.slice(0,n).filter((_,i)=>i!=r).forEach(s=>{g.rett(x,y-.4,.8,.85,'q1');est(g,x+.4,y-.12,'A'+s,'lab');x+=.95});for(let i=n;i<5;i++){g.rett(x,y-.4,.8,.85,'q0');x+=.95}}return n==1?'Una mano con un solo asse si ottiene in <b>un solo modo</b>: qui il metodo «prima un asse, poi altre 4 carte» è corretto.':`La stessa mano con ${n} assi è contata <b>${n} volte</b>: una per ogni asse che può essere «il primo».`});
pari('inx-two','Calcio e scacchi in una classe di 30.',[0,12],[0,7],280,[cur('f','calcio',10,20,18,1,x=>x),cur('c','scacchi',8,18,15,1,x=>x),cur('b','entrambi',0,8,7,1,x=>x)],
  (g,{f,c,b})=>{const u=f+c-b;g.rett(.2,.2,11.6,6.6,'q0');disco(g,4.4,3.5,2.5,'q1');disco(g,7.6,3.5,2.5,'q3');est(g,3.4,3.3,f-b,'lab');est(g,6,3.3,b,'lab');est(g,8.6,3.3,c-b,'lab');est(g,11,.7,30-u,'lab');est(g,2.4,6.1,'calcio');est(g,9.8,6.1,'scacchi');return u<=30?`${f} + ${c} − ${b} = <b>${u}</b> praticano almeno un’attività. Fuori: 30 − ${u} = ${30-u}.`:`${f} + ${c} − ${b} = ${u} ${no('supera 30')}: con questi numeri i ragazzi in comune devono essere almeno ${f+c-30}.`});
pari('inx-three','Quante volte è contata ogni regione?',[0,12],[0,8.6],310,[scelta('p','passo',['somma dei tre insiemi','meno le tre coppie','più il centro'],2)],
  (g,{p})=>{const Z=[[4.6,5.3],[7.4,5.3],[6,2.9]];Z.forEach((z,i)=>disco(g,...z,2.4,['q1','q3','q2'][i],.45));const v=m=>m-(p>0?m*(m-1)/2:0)+(p>1&&m==3?1:0);[[3.5,6,1],[8.5,6,1],[6,1.6,1],[6,6.1,2],[4.6,3.7,2],[7.4,3.7,2],[6,4.4,3]].forEach(([x,y,m])=>est(g,x,y,v(m),v(m)==1?'lab si':'lab no'));return['|A| + |B| + |C| conta le regioni comuni 2 o 3 volte.','Togliendo le tre intersezioni a coppie, le lenti tornano a 1 ma il centro scende a 3 − 3 = <b>0</b>.','Aggiungendo |A ∩ B ∩ C| anche il centro è contato una volta: ora <b>ogni regione vale 1</b>.'][p]});
{const D=n=>n==0?1:n==1?0:(n-1)*(D(n-1)+D(n-2));
graf('inx-ratio','Se si mescolano i biglietti, nessuno riceve il proprio?',[0,10.6],[0,.56],[cur('n','n',1,10,4,1,x=>x)],
  (g,{n})=>{oriz(g,1/E1,'t2');punti(g,N(1,10).map(k=>[k,D(k)/fatt(k)]),'p1',5).punto(n,D(n)/fatt(n),'man',7);return`${mig(D(n))} ordini su ${mig(fatt(n))}: frazione <b>${it(D(n)/fatt(n),5)}</b>. Il limite è 1/e ≈ 0,36788, e già da n = 6 la differenza è minima.`},{nx:'n',ny:'',ty:[.1,.2,.3,.4,.5]});
pari('inx-opening','Un’estrazione per i regali tra amici.',[-2.4,2.4],[-1.7,1.7],300,[cur('n','amici',3,6,5,1,x=>x),cur('s','estrazione',1,120,25,1,x=>x)],
  (g,{n,s})=>{const P=perm(N(0,n-1)),p=P[(s*37)%P.length],Q=i=>{const a=PI/2-2*PI*i/n;return[1.25*Math.cos(a),1.25*Math.sin(a)]};let f=0;p.forEach((q,i)=>{const[x,y]=Q(i),[u,v]=Q(q);if(q==i){f++;return}const d=Math.hypot(u-x,v-y),e=.24/d;const X=x+(u-x)*e,Y=y+(v-y)*e,U=u-(u-x)*e,V=v-(v-y)*e,z=Math.atan2(V-Y,U-X),h=.13,mx=(X+U)/2-(V-Y)*.12,my=(Y+V)/2+(U-X)*.12,w=Math.atan2(V-my,U-mx);g.add(`<path d="M${g.X(X)} ${g.Y(Y)}Q${g.X(mx)} ${g.Y(my)} ${g.X(U)} ${g.Y(V)}" class="c c1" style="fill:none"/>`);g.poli([[U,V],[U-h*Math.cos(w-.45),V-h*Math.sin(w-.45)],[U-h*Math.cos(w+.45),V-h*Math.sin(w+.45)]],'q1')});p.forEach((q,i)=>nodo(g,...Q(i),'ABCDEF'[i],q==i?'q2':'q4',15));return f?`${no(`${f} ${f==1?'amico ha':'amici hanno'} estratto il proprio nome`)}: si ricomincia.`:`${si('Nessuno ha il proprio nome')}: estrazione valida. Con ${n} amici succede in ${D(n)} casi su ${fatt(n)}.`})}

// ---- Capitolo 7: casi ugualmente possibili ----
graf('eql-opening','Almeno due compleanni nello stesso giorno.',[0,61],[0,1.05],[cur('n','persone',1,60,23,1,x=>x)],
  (g,{n})=>{const f=k=>{let q=1;for(let i=0;i<k;i++)q*=1-i/365;return 1-q};oriz(g,.5,'t2');punti(g,N(1,60).map(k=>[k,f(k)]),'p1',3).punto(n,f(n),'man',7);return`Con ${n} ${n==1?'persona':'persone'} la probabilità è <b>${it(100*f(n),1)} %</b>. Supera la metà già con 23 persone.`},{nx:'n',ny:'',ty:[.25,.5,.75,1]});
const dadi=(id,t,campi,cond,testo)=>pari(id,t,[-1.2,6.2],[-.2,7],320,campi,(g,v)=>{for(let r=1;r<=6;r++){est(g,-.4,6-r+.35,r,'tk');est(g,r-.5,6.25,r,'tk');for(let b=1;b<=6;b++){const k=cond(r,b,v);cella(g,b-1,6-r,k,r+b)}}return testo(v)});
const conta=f=>{let c=0;for(let r=1;r<=6;r++)for(let b=1;b<=6;b++)if(f(r,b))c++;return c};
dadi('eql-dice','I 36 esiti di due dadi.',[cur('s','somma',2,12,8,1,x=>x)],(r,b,{s})=>r+b==s?(r==b?'q4':'q1'):r==b?'q3':'q0',({s})=>{const a=conta((r,b)=>r+b==s),c=s%2?0:1;return`Somma ${s}: ${a} ${a==1?'esito':'esiti'}, probabilità ${fz(a,36)}. Doppio: 6 esiti. In comune ${c}. «Somma ${s} o doppio»: ${a} + 6 − ${c} = <b>${a+6-c}</b> su 36.`});
pari('eql-venn','La somma delle probabilità conta due volte la parte comune.',[0,12],[0,7],270,[cur('d','distanza dei cerchi',0,5,2.8,.1,x=>de(x))],
  (g,{d})=>{g.rett(.2,.2,11.6,6.6,'q0');disco(g,6-d/2,3.5,2.3,'q1');disco(g,6+d/2,3.5,2.3,'q3');const r=2.3,l=d>=2*r?0:2*r*r*Math.acos(d/2/r)-d/2*Math.sqrt(4*r*r-d*d),A=PI*r*r,T=11.6*6.6,p=x=>it(x/T,3);est(g,1,6.2,'Ω','lab');est(g,6-d/2-1.2,3.3,'A','lab');est(g,6+d/2+1.2,3.3,'B','lab');return`P(A) + P(B) − P(A ∩ B) = ${p(A)} + ${p(A)} − ${p(l)} = <b>${p(2*A-l)}</b>. ${l?'':'I cerchi non si toccano: gli eventi sono incompatibili e basta sommare.'}`});
graf('eql-sums','Le 11 somme non sono ugualmente possibili.',[1.3,13.6],[0,6.8],[cur('s','somma',2,12,7,1,x=>x)],
  (g,{s})=>{isto(g,N(2,12).map(k=>6-Math.abs(k-7)),i=>i+2==s?'q4':'q1',2);const c=6-Math.abs(s-7);return`Somma ${s}: <b>${c}</b> ${c==1?'coppia':'coppie'} su 36, probabilità ${fz(c,36)} ≈ ${it(c/36,3)}.`},{nx:'somma',ny:'coppie',tx:N(2,12),ty:N(1,6)});

// ---- Capitolo 8: probabilità condizionata ----
largo('cnd-opening','Una notizia cambia i casi possibili.',[0,4],[0,2.4],170,[scelta('q','notizia',['nessuna','almeno una femmina','la maggiore è femmina'],1)],
  (g,{q})=>{const F=['FF','FM','MF','MM'],V=F.map((f,i)=>q==0||(q==1?f.includes('F'):f[0]=='F'));F.forEach((f,i)=>g.rett(i+.12,.5,.76,1.3,!V[i]?'q0':f=='FF'?'q4':'q1',f));const n=V.filter(x=>x).length;return`Il figlio maggiore è scritto per primo. Restano ${n} famiglie ugualmente possibili, una sola è FF: P(due femmine) = <b>1/${n}</b>.`});
dadi('cnd-restrict','«La somma è 8»: gli altri casi spariscono.',[cur('s','somma annunciata',2,12,8,1,x=>x)],(r,b,{s})=>r+b!=s?'q0':r==b?'q4':'q1',({s})=>{const a=conta((r,b)=>r+b==s),c=s%2?0:1;return`Restano ${a} ${a==1?'caso':'casi'}, di cui ${c} con un doppio: P(doppio | somma ${s}) = <b>${c?fz(c,a):0}</b>. Senza la notizia era 1/6.`});
largo('cnd-tree','Due estrazioni senza rimettere.',[0,5],[0,4],270,[cur('r','rosse',1,8,5,1,x=>x),cur('b','blu',1,8,3,1,x=>x)],
  (g,{r,b})=>{const n=r+b,d=n*(n-1),k=(a,c)=>`${a*c}/${d}`;albero(g,{n:'•',f:[{n:'R',e:`${r}/${n}`,k:'c2',f:[{n:'R',e:`${r-1}/${n-1}`,k:'c2'},{n:'B',e:`${b}/${n-1}`,k:'c1'}]},{n:'B',e:`${b}/${n}`,k:'c1',f:[{n:'R',e:`${r}/${n-1}`,k:'c2'},{n:'B',e:`${b-1}/${n-1}`,k:'c1'}]}]},.3,1.6,0,4);[k(r,r-1),k(r,b),k(b,r),k(b,b-1)].forEach((s,i)=>g.testo(g.X(3.8),g.Y(3.5-i)+5,s,'lab','start'));return`Due rosse: ${r}/${n} · ${r-1}/${n-1} = <b>${fz(r*(r-1),d)}</b>. Dopo la prima pallina il contenuto è cambiato: la seconda probabilità è condizionata.`});
largo('cnd-total','Bulloni difettosi da tre macchine.',[0,5],[0,6],310,[cur('a','difetti macchina 1 (%)',0,10,2,.5,x=>de(x)),cur('b','difetti macchina 2 (%)',0,10,3,.5,x=>de(x)),cur('c','difetti macchina 3 (%)',0,10,5,.5,x=>de(x))],
  (g,{a,b,c})=>{const Q=[.5,.3,.2],D=[a,b,c].map(x=>x/100),s=Q.reduce((t,q,i)=>t+q*D[i],0);albero(g,{n:'•',f:Q.map((q,i)=>({n:'M'+(i+1),e:de(q),f:[{n:'difettoso',e:de(D[i],4),k:'c2'},{n:'buono',e:de(1-D[i],4)}]}))},.3,1.6,0,6);Q.forEach((q,i)=>g.testo(g.X(4.05),g.Y(5.5-2*i)+5,de(q*D[i],5),'lab','start'));return`Somma dei tre percorsi: P(difettoso) = ${Q.map((q,i)=>de(q*D[i],5)).join(' + ')} = <b>${de(s,5)}</b>.`});
pari('cnd-reverse','P(B | A) non è P(A | B).',[0,12],[0,7],280,[cur('r','raggio di A',.4,2.5,1,.1,x=>de(x)),cur('d','posizione di A',0,5,2.3,.1,x=>de(x))],
  (g,{r,d})=>{const R=2.8,x=6.8-d;g.rett(.2,.2,11.6,6.6,'q0');disco(g,6.8,3.5,R,'q3');disco(g,x,3.5,r,'q1');est(g,8.4,3.3,'B','lab');est(g,x,3.3,'A','lab');let l;if(d>=R+r)l=0;else if(d<=R-r)l=PI*r*r;else{const a=Math.acos((d*d+r*r-R*R)/(2*d*r)),b=Math.acos((d*d+R*R-r*r)/(2*d*R));l=r*r*(a-Math.sin(2*a)/2)+R*R*(b-Math.sin(2*b)/2)}return`La parte comune è il <b>${it(100*l/PI/r/r,0)} %</b> di A, ma solo il <b>${it(100*l/PI/R/R,0)} %</b> di B: P(B | A) ≈ ${it(l/PI/r/r,2)}, P(A | B) ≈ ${it(l/PI/R/R,2)}.`});

// ---- Capitolo 9: eventi indipendenti ----
graf('idp-opening','Le due scommesse del cavaliere de Méré.',[0,31],[0,1.05],[cur('n','lanci',1,30,4,1,x=>x)],
  (g,{n})=>{const f=k=>1-(5/6)**k,h=k=>1-(35/36)**k;oriz(g,.5,'t2');punti(g,N(1,30).map(k=>[k,f(k)]),'p1',4);punti(g,N(1,30).map(k=>[k,h(k)]),'p2',4);g.punto(n,f(n),'man',7).punto(n,h(n),'man',7);return`Almeno un 6 in ${n} lanci di un dado: ${cla('se',it(f(n),3))}. Almeno un doppio 6 in ${n} lanci di due dadi: ${cla('co',it(h(n),3))}. Si passa la metà con 4 lanci e con 25, non con 24.`},{nx:'n',ny:'',ty:[.25,.5,.75,1]});
dadi('idp-grid','Dado rosso e somma: indipendenti o no?',[cur('s','somma',2,12,7,1,x=>x)],(r,b,{s})=>b==6?(r+b==s?'q4':'q2'):r+b==s?'q1':'q0',({s})=>{const a=conta((r,b)=>r+b==s),c=conta((r,b)=>r+b==s&&b==6);return`Il rosso fa 6 nella colonna di destra: 6 casi su 36, cioè 1/6. Tra i ${a} casi con somma ${s} ce ${c==1?'n’è 1':'ne sono 0'}: ${c?fz(c,a):0}. ${c*6==a?si('Uguale a 1/6: gli eventi sono indipendenti.'):no('Diverso da 1/6: la notizia cambia la probabilità.')}`});
pari('idp-square','Incompatibili o indipendenti?',[0,2.4],[0,1.05],270,[cur('a','P(A)',.1,.5,.4,.05,x=>de(x)),cur('b','P(B)',.1,.5,.3,.05,x=>de(x))],
  (g,{a,b})=>{g.rett(0,0,1,1,'q0').rett(0,0,a,1,'q1','A').rett(1-b,0,b,1,'q3','B');g.rett(1.4,0,1,1,'q0').rett(1.4,0,a,1,'q1').rett(1.4,0,1,b,'q3').rett(1.4,0,a,b,'q4',de(a*b,3));return`A sinistra le strisce non si toccano: P(A ∩ B) = 0, eventi incompatibili. A destra si incrociano in un rettangolo di area ${de(a)} · ${de(b)} = <b>${de(a*b,4)}</b>: eventi indipendenti.`});
largo('idp-trials','Tre tiri indipendenti.',[0,4.6],[0,8],320,[cur('p','P(gol)',.05,.95,.6,.05,x=>de(x)),cur('k','gol voluti',0,3,1,1,x=>x)],
  (g,{p,k})=>{const T=s=>s.length==3?undefined:['G','F'].map(x=>{const q=s+x,G=q.split('G').length-1,ok=G<=k&&G+3-q.length>=k;return{n:x,k:ok?'c2':'tratt',c:ok?'lab':'tk',f:T(q)}});albero(g,{n:'•',f:T('')},.3,1.2,0,8);const q=1-p;N(0,7).forEach(i=>{const G=3-(i>>2&1)-(i>>1&1)-(i&1);g.testo(g.X(4.05),g.Y(7.5-i)+5,it(p**G*q**(3-G),3),G==k?'lab no':'tk','start')});return`Esattamente ${k} gol: ${bin(3,k)} ${bin(3,k)==1?'percorso':'percorsi'} da ${it(p**k*q**(3-k),4)}, in tutto <b>${it(bin(3,k)*p**k*q**(3-k),4)}</b>.`});
largo('idp-systems','Componenti in serie e in parallelo.',[0,12],[0,6],240,[cur('p','affidabilità di un pezzo',.1,.99,.9,.01,x=>de(x)),cur('n','pezzi',2,4,3,1,x=>x)],
  (g,{p,n})=>{g.seg(.1,3,5.6,3,'rg');for(let i=0;i<n;i++)g.rett(.4+i*5.1/n,2.4,5.1/n-.4,1.2,'q1',de(p));g.seg(6.4,3,7.4,3,'rg').seg(10.9,3,11.9,3,'rg');for(let i=0;i<n;i++){const y=3+(i-(n-1)/2)*1.45;g.seg(7.4,y,10.9,y,'rg');g.rett(8.2,y-.5,1.9,1,'q3',de(p))}const h=(n-1)/2*1.45;g.seg(7.4,3-h,7.4,3+h,'rg').seg(10.9,3-h,10.9,3+h,'rg');return`In serie devono funzionare tutti: ${de(p)}${su(n)} = <b>${it(p**n,4)}</b>. In parallelo ne basta uno: 1 − ${de(1-p)}${su(n)} = <b>${it(1-(1-p)**n,4)}</b>.`});

// ---- Capitolo 10: il teorema di Bayes ----
const bay=(b,s,t)=>b*s/(b*s+(1-b)*(1-t));
largo('bay-opening','Che cosa significa un risultato positivo?',[0,45],[0,14],260,[cur('m','malati ogni 10 000',20,500,100,20,x=>x),cur('f','falsi positivi (%)',1,10,5,1,x=>x)],
  (g,{m,f})=>{const v=.9*m,z=(1e4-m)*f/100,T=v+z,k=Math.round(v/T*630);for(let i=0;i<630;i++){const x=Math.floor(i/14),y=13-i%14;g.rett(x+.08,y+.08,.84,.84,i<k?'q2':'q0')}return`Positivi: ${de(v,0)} malati e ${mig(z)} sani. Solo <b>${it(100*v/T,1)} %</b> dei positivi è malato (parte colorata).`});
largo('bay-tree','Diecimila persone e un test.',[0,5],[0,4],270,[cur('b','malati (%)',.5,20,1,.5,x=>de(x)),cur('s','sensibilità (%)',50,99,90,1,x=>x),cur('t','specificità (%)',80,99,95,1,x=>x)],
  (g,{b,s,t})=>{const m=100*b,h=1e4-m,M=m*s/100,H=h*(100-t)/100;albero(g,{n:'10 000',f:[{n:mig(m)+' malati',e:de(b)+' %',k:'c2',f:[{n:'+ '+mig(M),e:s+' %',k:'c2',c:'lab no'},{n:'− '+mig(m-M)}]},{n:mig(h)+' sani',e:de(100-b)+' %',f:[{n:'+ '+mig(H),e:(100-t)+' %',k:'c2',c:'lab no'},{n:'− '+mig(h-H)}]}]},.5,1.85,0,4);return`Positivi: ${mig(M)} + ${mig(H)} = ${mig(M+H)}. P(malato | positivo) = ${mig(M)}/${mig(M+H)} ≈ <b>${it(M/(M+H),3)}</b>.`});
graf('bay-rate','Conta quanto è diffusa la malattia.',[0,.51],[0,1.05],[cur('b','tasso di base',0,.5,.01,.005,x=>de(100*x,1)+' %'),cur('t','specificità (%)',80,99,95,1,x=>x)],
  (g,{b,t})=>{g.curva(x=>bay(x,.9,t/100),0,.5,'sen',800).punto(b,b?bay(b,.9,t/100):0,'man',7);return`Con il ${de(100*b,1)} % di malati, sensibilità 90 % e specificità ${t} %, un positivo è malato con probabilità <b>${it(b?bay(b,.9,t/100):0,3)}</b>.`},{nx:'tasso',ny:'',tx:[.1,.2,.3,.4,.5],ty:[.25,.5,.75,1]});
largo('bay-doors','Le tre porte: conviene cambiare?',[0,5.6],[0,4],280,[scelta('h','il conduttore apre',['la porta 2','la porta 3'],1)],
  (g,{h})=>{const K=x=>x==h+2?'c2':'tratt',C=x=>x==h+2?'lab no':'tk';albero(g,{n:'•',f:[{n:'auto 1',e:'1/3',f:[{n:'apre 2',e:'1/2',k:K(2),c:C(2)},{n:'apre 3',e:'1/2',k:K(3),c:C(3)}]},{n:'auto 2',e:'1/3',f:[{n:'apre 3',e:'1',k:K(3),c:C(3)}]},{n:'auto 3',e:'1/3',f:[{n:'apre 2',e:'1',k:K(2),c:C(2)}]}]},.4,1.9,0,4);[['1/6',2],['1/6',3],['1/3',3],['1/3',2]].forEach(([s,x],i)=>g.testo(g.X(5),g.Y(3.5-i)+5,s,C(x)));return`Hai scelto la porta 1 e si apre la ${h+2}. I percorsi possibili valgono 1/6 (auto alla 1) e 1/3 (auto alla ${3-h}): cambiando vinci con probabilità <b>2/3</b>.`});
graf('bay-update','Un positivo dopo l’altro.',[-.6,6.3],[0,1.08],[cur('b','prima del test (%)',.5,20,1,.5,x=>de(x)),cur('t','specificità (%)',80,99,95,1,x=>x)],
  (g,{b,t})=>{const V=[b/100];for(let i=0;i<5;i++)V.push(bay(V[i],.9,t/100));V.forEach((v,i)=>{g.rett(i-.4,0,.8,v,i?'q1':'q3');g.testo(g.X(i),g.Y(v)-6,it(v,3),'tk')});return`Dopo 0, 1, 2, 3 positivi: ${V.slice(0,4).map(v=>it(v,3)).join('; ')}. Ogni volta il risultato precedente diventa il nuovo punto di partenza (se i test sono indipendenti).`},{nx:'positivi',ny:'',ty:[.25,.5,.75,1],tx:N(1,5)});

// ---- Capitolo 11: variabili aleatorie ----
{const D=n=>n==0?1:n==1?0:(n-1)*(D(n-1)+D(n-2));
graf('rvr-opening','Quanti ricevono il proprio biglietto?',[-.6,6.6],[0,.56],[cur('n','alunni',2,12,10,1,x=>x)],
  (g,{n})=>{const P=N(0,6).map(k=>k>n?0:bin(n,k)*D(n-k)/fatt(n));isto(g,P,()=>'q1');g.punto(1,0,'man',7);return`Con ${n} alunni: P(0) ≈ ${it(P[0],3)}, P(1) ≈ ${it(P[1],3)}, P(2) ≈ ${it(P[2],3)}. La media è sempre <b>1</b>, qualunque sia n. Con 30 alunni le barre sono praticamente quelle di n = 10.`},{nx:'k',ny:'',tx:N(1,6),ty:[.1,.2,.3,.4,.5]})}
graf('rvr-dice','La distribuzione della somma di due dadi.',[1.3,13.6],[0,.19],[cur('a','da',2,12,6,1,x=>x),cur('b','a',2,12,8,1,x=>x)],
  (g,{a,b})=>{if(b<a)[a,b]=[b,a];const c=k=>6-Math.abs(k-7);isto(g,N(2,12).map(k=>c(k)/36),i=>i+2>=a&&i+2<=b?'q4':'q1',2);const s=somma(c,a,b);return`P(${a} ≤ somma ≤ ${b}) = ${s}/36${mcdiv(s,36)>1?' = '+fz(s,36):''} ≈ <b>${it(s/36,3)}</b>. Le altezze di tutte le barre danno 1.`},{nx:'somma',ny:'',tx:N(2,12),ty:[.05,.1,.15]});
largo('rvr-balance','Il valore atteso è il punto di equilibrio.',[.2,6.8],[-1.6,7],280,[cur('c','appoggio',1,6,3.5,.05,x=>it(x,2)),scelta('v','variabile',['un dado','il più grande di due dadi','il più piccolo di due dadi'],1)],
  (g,{c,v})=>{const W=N(1,6).map(k=>v==0?6:v==1?2*k-1:13-2*k),E=W.reduce((s,w,i)=>s+w*(i+1),0)/36,t=Math.max(-.12,Math.min(.12,(E-c)*.1)),Y=x=>-(x-c)*t*3;g.seg(.5,Y(.5),6.5,Y(6.5),'c1');W.forEach((w,i)=>{const h=w*.5,x=i+1;g.rett(x-.32,Y(x)+.06,.64,h,'q1',w+'/36');est(g,x,Y(x)-.55,x,'tk')});g.poli([[c,0],[c-.22,-1.3],[c+.22,-1.3]],'q3');return Math.abs(E-c)<.03?`${si('In equilibrio')}: il valore atteso è <b>${it(E,2)}</b>.`:`L’asse pende verso ${E>c?'destra':'sinistra'}: sposta l’appoggio. Il valore atteso è la media dei valori, ciascuno con il suo peso.`});
largo('rvr-table','Tre carte per tre alunni: i sei casi.',[0,7],[0,7.2],290,[cur('i','caso',1,6,4,1,x=>x)],
  (g,{i})=>{const P=perm([1,2,3]);['caso','','','I₁','I₂','I₃','X'].forEach((s,k)=>s&&est(g,k?k+.5:1.2,6.6,s,'lab'));P.forEach((p,j)=>{const y=5.5-j,I=p.map((q,k)=>+(q==k+1)),k=j==i-1?'lab':'tk';if(j==i-1)g.rett(.1,y-.2,6.8,.9,'q4');est(g,1.2,y+.1,p.join('  '),k);I.forEach((v,c)=>est(g,c+3.5,y+.1,v,v?'lab se':k));est(g,6.5,y+.1,I[0]+I[1]+I[2],k)});return`Ogni colonna I ha due volte 1: valore atteso 2/6 = 1/3. La colonna X somma 2 + 2 + 2 = 6, quindi E(X) = 6/6 = <b>1</b> = 1/3 + 1/3 + 1/3.`});
graf('rvr-spread','Stessa media, diversa dispersione.',[-6.8,10.8],[0,1.08],[cur('a','distanza dalla media',0,8,2,.5),cur('q','P(valore lontano)',.1,1,1,.1,x=>de(x))],
  (g,{a,q})=>{const V=a?[[2-a,q/2],[2,1-q],[2+a,q/2]]:[[2,1]];V.forEach(([x,p])=>g.rett(x-.35,0,.7,p,'q1'));vert(g,2,'t2');const s=a*a*q;return`La vincita attesa è sempre 2. Varianza ${de(a*a)} · ${de(q)} = ${de(s)}, deviazione standard <b>${de(Math.sqrt(s))}</b>.`},{nx:'vincita',ny:'',ty:[.25,.5,.75,1],tx:[-6,-4,-2,2,4,6,8,10]});

// ---- Capitolo 12: la distribuzione binomiale ----
const pb=(n,p,k)=>bin(n,k)*p**k*(1-p)**(n-k);
graf('bdi-opening','Dieci tiri liberi: quanti canestri?',[-.7,10.7],[0,.62],[cur('p','P(canestro)',.05,.95,.7,.05,x=>de(x)),cur('k','k',0,10,7,1,x=>x)],
  (g,{p,k})=>{isto(g,N(0,10).map(i=>pb(10,p,i)),i=>i==k?'q4':'q1');vert(g,10*p,'t2');return`P(X = ${k}) = C(10, ${k}) · ${de(p)}${su(k)} · ${de(1-p)}${su(10-k)} ≈ <b>${it(pb(10,p,k),4)}</b>. Media 10 · ${de(p)} = ${de(10*p)}.`},{nx:'k',ny:'',tx:N(1,10),ty:[.1,.2,.3,.4,.5,.6]});
largo('bdi-sequences','Le 16 sequenze di 4 prove.',[0,5],[0,8.4],320,[cur('p','P(successo)',.05,.95,.15,.05,x=>de(x)),cur('k','successi',0,4,2,1,x=>x)],
  (g,{p,k})=>{const c=[0,0,0,0,0];for(let b=15;b>=0;b--){const s=N(0,3).map(i=>b>>(3-i)&1),j=s.reduce((a,x)=>a+x,0);est(g,j+.5,6.9-c[j]++,s.map(x=>x?'S':'F').join(''),j==k?'lab':'tk')}N(0,4).forEach(j=>{est(g,j+.5,7.8,j,'lab se');est(g,j+.5,.3,it(pb(4,p,j),3),j==k?'lab no':'tk')});return`S successo, I insuccesso. Con ${k} ${k==1?'successo':'successi'} ci sono ${bin(4,k)} sequenze da ${it(p**k*(1-p)**(4-k),5)}: totale <b>${it(pb(4,p,k),4)}</b>.`});
graf('bdi-shapes','La forma dipende da p.',[-.7,20.7],[0,.42],[cur('n','n',5,20,10,1,x=>x),cur('p','p',.05,.95,.2,.05,x=>de(x))],
  (g,{n,p})=>{for(let i=0;i<=n;i++)g.rett(i-.42,0,.84,Math.min(.42,pb(n,p,i)),'q1').rett(i-.42,0,.84,Math.min(.42,pb(n,1-p,i)),'q0');return`Piene: Bin(${n}, ${de(p)}). Tratteggiate: Bin(${n}, ${de(1-p)}), l’immagine simmetrica. ${Math.abs(p-.5)<.01?'Per p = 0,5 coincidono: il grafico è simmetrico.':`Medie ${de(n*p)} e ${de(n-n*p)}.`}`},{nx:'k',ny:'',ty:[.1,.2,.3,.4],tx:[5,10,15,20]});
graf('bdi-grow','La proporzione di teste si stringe attorno a 1/2.',[0,1],[0,11],[cur('n','lanci',10,200,40,10,x=>x)],
  (g,{n})=>{let q=.5**n;for(let k=0;k<=n;k++){g.rett((k-.5)/n,0,1/n,n*q,Math.abs(k/n-.5)<=.1+1e-9?'q4':'q1');q=q*(n-k)/(k+1)}q=.5**n;let s=0;for(let k=0;k<=n;k++){if(Math.abs(k/n-.5)<=.1+1e-9)s+=q;q=q*(n-k)/(k+1)}return`Con ${n} lanci la proporzione sta tra 0,4 e 0,6 con probabilità <b>${it(s,3)}</b> (barre verdi). L’area totale è sempre 1.`},{nx:'k/n',ny:'',tx:[.2,.4,.6,.8],ty:[2,4,6,8,10]});
graf('bdi-tail','Sedici teste su venti: la moneta è truccata?',[-.7,22.2],[0,.2],[cur('d','distanza da 10',0,10,6,1,x=>x)],
  (g,{d})=>{isto(g,N(0,20).map(k=>pb(20,.5,k)),k=>Math.abs(k-10)>=d?'q2':'q1');const s=somma(k=>Math.abs(k-10)>=d?pb(20,.5,k):0,0,20);return`Con una moneta equa, un risultato lontano da 10 almeno ${d} ha probabilità <b>${s<.0005?sci(s):it(s,3)}</b>. ${s<.05?'Sarebbe una sorpresa.':'Succede abbastanza spesso.'}`},{nx:'teste',ny:'',tx:[5,10,15,20],ty:[.05,.1,.15]});
