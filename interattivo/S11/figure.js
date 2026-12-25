// Figure interattive di S11, Espressioni ed equazioni. Il nome è quello della figura del libro che sostituiscono.
const de=(x,d=2)=>{const s=it(x,d);return/,/.test(s)?s.replace(/,?0+$/,''):s};
const mig=x=>{const s=de(x),[a,b]=s.split(',');return(a.replace('−','').length>4?a.replace(/\B(?=(\d{3})+$)/g,'\u00a0'):a)+(b?','+b:'')};
const cur=(k,n,a,b,v,s=1,f=x=>mig(x))=>({k,n,a,b,v,s,f});
const scelta=(k,n,voci,v=0)=>cur(k,n,0,voci.length-1,v,1,x=>voci[x]);
const no=s=>`<b class="no">${s}</b>`,si=s=>`<b class="si">${s}</b>`;
const N=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const una=(n,s,p)=>`${mig(n)} ${n==1?s:p}`;
const largo=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,fisso:1,stira:1,campi,disegna,...o});
const pari=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,campi,disegna,...o});
// retta dei numeri da a a b all'altezza y; p = passo delle tacche, fs = scritta di una tacca
const quota=s=>Math.min(46,16+s*.18);
const nome=(g,x,y,s,k='tk')=>g.testo(clamp(g.X(x),4+String(s).length*4,g.w-4-String(s).length*4),g.Y(y)-14,s,k);
const riquadro=(g,x,y,w,h,k,s)=>{g.rett(x,y,w,h,k);return g.testo(g.X(x+w/2),g.Y(y+h/2)+5,s,'lab')};
const asse=(g,y,a,b,{p=1,fs=mig}={})=>{const st=g.X(p)-g.X(0),n=N(Math.ceil(a/p),Math.floor(b/p)),l=Math.max(...n.map(i=>String(fs(i*p)).length))*7.6+7,q=[1,2,3,4,5,6,10,20].find(q=>st*q>=l)||20;
  if(a<0)g.seg(a,y,Math.min(0,b),y,'neg');g.seg(a,y,b,y,'rg');n.forEach(i=>{const x=g.X(i*p),Y=g.Y(y);g.linea(x,Y-(i?5:8),x,Y+(i?5:8),'rg');if(i%q==0)g.testo(x,Y+22,fs(i*p),'tk')});return g};
const linea=(id,t,[a,b],campi,disegna,o={})=>largo(id,t,[a-.04*(b-a),b+.04*(b-a)],[-1,1],o.alto||90,campi,(g,v)=>{asse(g,0,a,b,o);return disegna(g,v)},o);
const salto=(g,a,b,y,s,k='rg')=>{const A=g.X(a),B=g.X(b),Y=g.Y(y)-9,d=B>A?1:-1,h=quota(Math.abs(B-A));if(a==b)return g;
  return g.add(`<path d="M${A.toFixed(1)} ${Y}Q${((A+B)/2).toFixed(1)} ${Y-2*h} ${B.toFixed(1)} ${Y}" class="c ${k}" style="fill:none"/><path d="M${B.toFixed(1)} ${Y+1}l${-9*d} -5l${7*d} -5z" fill="var(--ink)"/>`).testo((A+B)/2,Y-h-6,s,'lab')};
const sotto=(g,a,b,y,s,k='rg')=>{const A=g.X(a),B=g.X(b),Y=g.Y(y)+29,d=B>A?1:-1,h=Math.min(22,quota(Math.abs(B-A)));if(a==b)return g;
  return g.add(`<path d="M${A.toFixed(1)} ${Y}Q${((A+B)/2).toFixed(1)} ${Y+2*h} ${B.toFixed(1)} ${Y}" class="c ${k}" style="fill:none"/><path d="M${B.toFixed(1)} ${Y-1}l${-9*d} 5l${7*d} 5z" fill="var(--ink)"/>`).testo((A+B)/2,Y+h+17,s,'lab')};
const P=x=>x<0?`(${mig(x)})`:mig(x);
// ax + b, con la lettera l
const li=(a,b,l='x')=>a?co(a,l)+seg(b):fr(b);
const seP=(c,s)=>c?si(s):no(s);
// lavagna in pixel, alta alto + 58
const lav=(id,t,campi,disegna,alto=110)=>largo(id,t,[0,10],[0,1],alto,campi,disegna);
const quadro=(g,x,y,w,h,k,s='',c='lab')=>{g.add(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2" class="${k}"/>`);return s===''?g:g.testo(x+w/2,y+h/2+5,s,c)};
const punta=(g,x,y,X,Y)=>{const l=Math.hypot(X-x,Y-y)||1,u=(X-x)/l,v=(Y-y)/l;return g.linea(x,y,X-u*6,Y-v*6,'rg').add(`<path d="M${X.toFixed(1)} ${Y.toFixed(1)}l${(-9*u-5*v).toFixed(1)} ${(-9*v+5*u).toFixed(1)}l${(10*v).toFixed(1)} ${(-10*u).toFixed(1)}z" fill="var(--ink)"/>`)};
// scatole e unità impilate: centro cx, base by, larghezza utile max
const pila=(g,cx,by,n,u,s,max)=>{const q=24,e=10,fila=(k,d,h,f)=>{const c=Math.max(1,Math.floor(max/d));for(let i=0;i<k;i+=c){const m=Math.min(c,k-i);for(let j=0;j<m;j++)f(cx+(j-(m-1)/2)*d,by);by-=h}};
  fila(n,q+3,q+2,(x,y)=>quadro(g,x-q/2,y-q,q,q,'q1',s));fila(u,e+2,e+2,(x,y)=>quadro(g,x-e/2,y-e,e,e,'q3'));return by};
// bilancia: L e R = [scatole, unità], x = peso di una scatola
const bil=(g,L,R,x,{s='x',nudi=0}={})=>{const c=g.w/2,py=g.h-83,p=L[0]*x+L[1],q=R[0]*x+R[1],d=clamp((p-q)*3,-13,13),b=g.w*.26,m=g.w*.4;
  g.add(`<path d="M${c} ${py}l15 58h-30z" class="q3"/>`).linea(c-b,py+d,c+b,py-d,'c1');
  [[-1,L,p],[1,R,q]].forEach(([k,A,t])=>{const y=py-k*d;g.linea(c+k*b-m/2,y,c+k*b+m/2,y,'rg');pila(g,c+k*b,y-2,A[0],A[1],s,m);if(!nudi)g.testo(c+k*b,g.h-8,mig(t),'lab')});return p==q?0:p>q?1:-1};
const verso=['La bilancia è <b class="si">in equilibrio</b>.','Il piatto sinistro è <b class="no">più pesante</b>.','Il piatto destro è <b class="no">più pesante</b>.'];
const esito=k=>verso[k==0?0:k>0?1:2];
const bilancia=(id,t,campi,disegna,alto=122)=>lav(id,t,campi,disegna,alto);
// tabella: R = nomi delle righe, C = colonne, ev(i) = colonna da colorare
const tab=(g,R,C,ev=()=>0,nw=3)=>{const w=(10-nw)/C.length;R.forEach((n,r)=>{const b=R.length-1-r;g.rett(0,b,nw,1,'q3').testo(g.X(nw/2),g.Y(b+.5)+5,n,'tk');C.forEach((c,i)=>{g.rett(nw+i*w,b,w,1,ev(i)?'q4':'cir').testo(g.X(nw+(i+.5)*w),g.Y(b+.5)+5,c[r],'tk')})});return g};
const tabella=(id,t,R,campi,disegna)=>largo(id,t,[0,10],[0,R],34*R,campi,disegna);
// tessere: a lunghe e b unità (negative: tratteggiate); restituisce la larghezza usata
const tes=(g,x,y,a,b,s=1)=>{const l=15*s,h=48*s,e=15*s;let X=x;for(let i=0;i<Math.abs(a);i++,X+=l+2)quadro(g,X,y,l,h,a>0?'q1':'q0',a>0?'x':'−x','tk');if(a&&b)X+=5;
  for(let i=0;i<Math.abs(b);i++){const c=Math.floor(i/3);quadro(g,X+c*(e+2),y+(i%3)*(e+1.5),e,e,b>0?'q3':'q0',b>0?'':'−','tk')}return X+Math.ceil(Math.abs(b)/3)*(e+2)-x};
// schema a barre: righe di pezzi [lunghezza, scritta, classe]; M = lunghezza massima
const riga=(g,y,L,M,n='',x0=1.6)=>{const u=(9.9-x0)/M;let x=x0;if(n)g.testo(g.X(0),g.Y(y+.4)+5,n,'tk','start');for(const[l,s,k='q1']of L){g.rett(x,y,l*u,.8,k,s);x+=l*u}return x};
const barre=(id,t,R,campi,disegna)=>largo(id,t,[0,10],[0,R],44*R,campi,disegna);
// macchine in fila: entra, [[scritta, uscita], …]; indietro = da destra a sinistra
const mac=(g,y,e,O,ind=0)=>{const n=O.length,W=g.w,p=i=>W*(.09+.82*i/n),bw=Math.min(62,W*.17);const X=i=>ind?W-p(i):p(i),z=s=>Math.max(14,5+String(s).length*3.8);
  g.testo(X(0),y+5,e,'lab');O.forEach(([s,u],i)=>{const m=(X(i)+X(i+1))/2,d=ind?-1:1;punta(g,X(i)+d*z(i?O[i-1][1]:e),y,m-d*bw/2,y);quadro(g,m-bw/2,y-17,bw,34,ind?'q0':'q1',s);punta(g,m+d*bw/2,y,X(i+1)-d*z(u),y);g.testo(X(i+1),y+5,u,'lab')});return g};
const macchina=(id,t,campi,disegna,alto=60)=>lav(id,t,campi,disegna,alto);
const conPunti=(g,f,a,b,k,s=1)=>{for(let x=a;x<=b+1e-9;x+=s)g.punto(x,f(x),k,5);return g};
const segni=['<','>','≤','≥'],vale=(a,s,b)=>[a<b,a>b,a<=b,a>=b][s];
// semiretta o segmento su una retta dei numeri: estremi null = senza fine
const tratto=(g,a,b,y,A,B,k='c1')=>{const[l,,,]=g.d,r=g.d[1];g.seg(a??l,y,b??r,y,k);for(const[x,p]of[[a,A],[b,B]])if(x!=null)g.add(`<circle cx="${g.X(x).toFixed(1)}" cy="${g.Y(y).toFixed(1)}" r="7" style="fill:${p?'var(--se)':'var(--pan)'};stroke:var(--se);stroke-width:3"/>`);return g};

// ---- Capitolo 1: lettere al posto dei numeri ----
{const T=['Pensa un numero','Raddoppia','Aggiungi 6','Dimezza','Togli il numero pensato'],E=[[1,0],[2,0],[2,6],[1,3],[0,3]];
lav('let-opening','Scegli il numero segreto e fai un passo alla volta.',[cur('n','numero segreto',0,100,8),cur('p','passo',1,5,1)],
  (g,{n,p})=>{const[a,b]=E[p-1];pila(g,g.w/2,g.h-46,a,0,'n',200);for(let i=0;i<b;i++)quadro(g,g.w/2+(i-(b-1)/2)*20-8,a?g.h-94:g.h-62,16,16,'q3');g.testo(g.w/2,g.h-16,li(a,b,'n'),'lab');return`${T[p-1]}: <b>${mig(a*n+b)}</b>. ${p==5?'Il numero pensato è sparito: resta 3, qualunque sia n.':`L’espressione è ${li(a,b,'n')}.`}`},80)}
tabella('let-trick-table','Cambia il numero pensato e il numero aggiunto.',5,[cur('n','numero pensato',-50,100,12),cur('k','numero aggiunto',0,20,6,2)],
  (g,{n,k})=>{tab(g,['Inizio','Raddoppia',`Aggiungi ${k}`,'Dimezza','Togli l’inizio'],[1,10,n].map(m=>[m,2*m,2*m+k,m+k/2,k/2].map(mig)),i=>i==2,4);return`Alla fine resta sempre <b>${k/2}</b>, la metà di ${k}. In lettere: (2n + ${k}) : 2 − n = ${k/2}.`});
lav('let-bags','Quanti dolcetti in tutto?',[cur('s','sacchetti',1,6,3),cur('n','dolcetti in un sacchetto (n)',0,20,5),cur('r','dolcetti sciolti',0,8,2)],
  (g,{s,n,r})=>{const w=Math.min(44,(g.w-20)/s-6);for(let i=0;i<s;i++)quadro(g,g.w/2+(i-(s-1)/2)*(w+6)-w/2,24,w,44,'q1','n');for(let i=0;i<r;i++)quadro(g,g.w/2+(i-(r-1)/2)*20-7,82,14,14,'q3');return`${li(s,r,'n')} = ${s} · ${n} + ${r} = <b>${s*n+r}</b> dolcetti.`},50);
pari('let-square','Quanti quadratini?',[0,10],[0,10],240,[cur('n','lato n',1,10,4)],
  (g,{n})=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++)g.rett(i,j,1,1,'q1');return`n² = ${n} · ${n} = <b>${n*n}</b>${n>1?`. Dal quadrato di lato ${n-1} se ne aggiungono ${2*n-1}.`:'.'}`});
macchina('let-machine','Fai entrare un numero e cambia la macchina.',[cur('n','entra n',-10,10,5),cur('a','moltiplica per',1,6,3),cur('b','aggiungi',0,9,2)],
  (g,{n,a,b})=>{mac(g,34,'n',[[`× ${a}`,co(a,'n')],[`+ ${b}`,li(a,b,'n')]]);mac(g,84,mig(n),[[`× ${a}`,mig(a*n)],[`+ ${b}`,mig(a*n+b)]]);return`Il valore di ${li(a,b,'n')} per n = ${mig(n)} è <b>${mig(a*n+b)}</b>.`});
pari('let-powers','Due quadrati, oppure un quadrato di lato doppio.',[0,26],[0,12],230,[cur('n','n',1,6,3)],
  (g,{n})=>{const q=(x,y,k)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++)g.rett(x+i,y+j,1,1,k)};q(0,0,'q1');q(6.5,0,'q1');[[0,0],[1,0],[0,1],[1,1]].forEach(([i,j])=>q(14+i*n,j*n,'q3'));return`2n² = 2 · ${n*n} = <b>${2*n*n}</b>, mentre (2n)² = ${2*n}² = <b>${4*n*n}</b>: il doppio.`});
lav('let-matches','Aggiungi quadrati alla fila.',[cur('n','quadrati n',1,8,4)],
  (g,{n})=>{const l=Math.min(36,(g.w-30)/8),x=g.w/2-n*l/2,y=26;for(let i=0;i<=n;i++){const k=i==n&&n>1?'c1':'c2';g.linea(x+i*l,y+3,x+i*l,y+l-3,k);if(i<n){const q=i==n-1&&n>1?'c1':'c2';g.linea(x+i*l+3,y,x+(i+1)*l-3,y,q).linea(x+i*l+3,y+l,x+(i+1)*l-3,y+l,q)}}return`3n + 1 = 3 · ${n} + 1 = <b>${3*n+1}</b> fiammiferi. L’ultimo quadrato ne ha richiesti ${n>1?3:4}.`},25);
{const F=['triangoli','quadrati','pentagoni','esagoni'];
tabella('let-match-table','Cambia la forma: come cambia l’incremento?',2,[scelta('f','forma',F,1),cur('n','prima colonna',1,20,1)],
  (g,{f,n})=>{const a=f+2;tab(g,[F[f],'fiammiferi'],N(n,n+4).map(m=>[m,a*m+1]),()=>0,3.2);return`Ogni figura nuova aggiunge <b>${a}</b> fiammiferi: ${a}n + 1.`})}
piano('let-points',"I punti stanno su una retta.",{x:[0,6],y:[0,20],libero:1,nx:'n',ny:'valore',campi:[cur('n','n',0,6,2),cur('a','incremento',0,3,3)],disegna:(g,{n,a})=>{const f=x=>a*x+1;g.retta(a,1,'tratt');conPunti(g,f,0,6,'p1');g.punto(n,f(n),'man',8);if(n&&a)g.seg(n-1,f(n-1),n,f(n-1),'c2').seg(n,f(n-1),n,f(n),'c2');return`${li(a,1,'n')} per n = ${n} vale <b>${f(n)}</b>. A ogni passo di 1 verso destra ${a?`si sale di ${a}`:'il valore non cambia'}.`}});
pari('let-border','Quante piastrelle attorno allo stagno?',[0,12],[0,12],250,[cur('n','lato n',1,10,4)],
  (g,{n})=>{for(let i=0;i<n+2;i++)for(let j=0;j<n+2;j++)if(!i||!j||i==n+1||j==n+1)g.rett(i,j,1,1,(i==0&&j<=n)||(j==n+1&&i<=n)||(i==n+1&&j>0)||(j==0&&i>0)?(((i==0||i==n+1)&&(j==0||j==n+1))?'q2':'q3'):'q3');g.rett(1,1,n,n,'mare');return`Quattro lati da ${n} più quattro angoli: 4n + 4 = <b>${4*n+4}</b> piastrelle.`});

// ---- Capitolo 2: scrivere espressioni ----
barre('wri-opening','Trova n in modo che il totale sia 25.',2,[cur('n','adesivi di Ana (n)',1,20,5)],
  (g,{n})=>{riga(g,1.1,[[n,'n']],23,'Ana');riga(g,.1,[[n,'n'],[3,'3','q3']],23,'Tom');const t=2*n+3;return`2 · ${n} + 3 = <b>${t}</b>. ${t==25?si('È giusto: 25 adesivi.'):no(t<25?'Troppo pochi.':'Troppi.')}`});
linea('wri-less-than','«5 in meno di n» e «5 meno n» sono la stessa cosa?',[-10,12],[cur('n','n',0,12,8),scelta('m','espressione',['n − 5','5 − n'])],
  (g,{n,m})=>{const a=m?5:n,b=m?5-n:n-5;salto(g,a,b,0,m?`−${n}`:'−5');g.punto(a,0,'p1',7).punto(b,0,'man',7);return`n − 5 = <b>${mig(n-5)}</b> e 5 − n = <b>${mig(5-n)}</b>. ${n==5?'Coincidono solo qui.':'Sono opposti.'}`});
tabella('wri-less-table','Scorri la tabella: dove coincidono?',3,[cur('a','prima colonna',-10,20,1)],
  (g,{a})=>{tab(g,['n','n − 5','5 − n'],N(a,a+5).map(n=>[mig(n),mig(n-5),mig(5-n)]),i=>a+i==5,2.4);return a<=5&&a+5>=5?'Per <b>n = 5</b> valgono tutte e due 0. Altrove una è l’opposto dell’altra.':'Qui non coincidono mai: una è l’opposto dell’altra.'});
barre('wri-bar-parts','Cambia n: le barre cambiano insieme.',3,[cur('n','biglie di Ana (n)',1,12,4)],
  (g,{n})=>{riga(g,2.1,[[n,'n']],36,'Ana');riga(g,1.1,[[n,'n'],[n,'n'],[n,'n']],36,'Ben');riga(g,.1,[[n,'n'],[5,'5','q3']],36,'Cara');return`${n} + ${3*n} + ${n+5} = <b>${5*n+5}</b>, cioè 5n + 5.`});
barre('wri-bar-compare','Mia ha 7 carte in meno di Leo.',2,[cur('n','carte di Leo (n)',7,24,14)],
  (g,{n})=>{riga(g,1.1,[[n,'n']],24,'Leo');riga(g,.1,[[n-7,'n − 7'],[7,'7','q0']],24,'Mia');return`Mia ha n − 7 = <b>${n-7}</b> carte. Insieme ne hanno 2n − 7 = ${2*n-7}.`});
barre('wri-rhind','Una quantità e il suo quarto fanno 15. Prova!',1,[cur('x','quantità x',4,20,4,4)],
  (g,{x})=>{const q=x/4;riga(g,.1,[...Array(4).fill([q,mig(q)]),[q,mig(q),'q3']],25,'',.1);const t=x+q;return`${x} + ${q} = <b>${t}</b>. ${t==15?si('Trovata: è 12.'):`Il risultato è ${fr(t/15)} di 15${t<15?', serve una quantità più grande':', serve una quantità più piccola'}.`}`});
barre('wri-order-bars','Dove mettere le parentesi?',2,[cur('n','n',1,12,5)],
  (g,{n})=>{riga(g,1.1,[[n,'n'],[3,'3','q3'],[n,'n'],[3,'3','q3']],30,'2(n + 3)',2.4);riga(g,.1,[[n,'n'],[n,'n'],[3,'3','q3']],30,'2n + 3',2.4);return`2(n + 3) = <b>${2*(n+3)}</b> e 2n + 3 = <b>${2*n+3}</b>: la differenza è sempre 3.`});
macchina('wri-machines','Scambia le due macchine: esce lo stesso numero?',[cur('n','entra',-10,10,5),scelta('o','ordine',['prima + 3','prima × 2'])],
  (g,{n,o})=>{mac(g,50,mig(n),o?[['× 2',mig(2*n)],['+ 3',mig(2*n+3)]]:[['+ 3',mig(n+3)],['× 2',mig(2*n+6)]]);return o?`2n + 3 = <b>${mig(2*n+3)}</b>. Nell’altro ordine esce ${mig(2*n+6)}.`:`2(n + 3) = <b>${mig(2*n+6)}</b>. Nell’altro ordine esce ${mig(2*n+3)}.`},40);
pari('wri-square-plus','(n + 1)² oppure n² + 1?',[0,17],[0,8],230,[cur('n','n',0,7,3)],
  (g,{n})=>{for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)g.rett(i,j,1,1,i==n||j==n?'q3':'q1');for(let i=0;i<n;i++)for(let j=0;j<n;j++)g.rett(9+i,j,1,1,'q1');g.rett(9+n,0,1,1,'q3');return`(n + 1)² = <b>${(n+1)**2}</b> e n² + 1 = <b>${n*n+1}</b>. ${n?`Mancano ${2*n} quadratini.`:'Per n = 0 coincidono.'}`});
const cop=(g,x,y,n,k)=>{for(let i=0;i<n;i++){const c=Math.floor(i/2);g.add(`<circle cx="${(x+c*22).toFixed(1)}" cy="${y+(i%2)*22}" r="9" class="${n%2&&i==n-1?'q3':k}"/>`)}};
lav('wri-even-odd','Dividi i gettoni in coppie.',[cur('N','gettoni',0,24,11)],
  (g,{N:n})=>{cop(g,g.w/2-Math.ceil(n/2-1)*11,36,n,'q1');const k=Math.floor(n/2);return n%2?`${n} = 2 · ${k} + 1: avanza un gettone, quindi è <b>dispari</b>.`:`${n} = 2 · ${k}: nessun gettone avanza, quindi è <b>pari</b>.`},30);
lav('wri-odd-sum','Somma due numeri dispari.',[cur('a','a',0,5,3),cur('b','b',0,5,2)],
  (g,{a,b})=>{const w=(a+b+3)*22,x=(g.w-w)/2+11;for(let i=0;i<2*a;i++)g.add(`<circle cx="${x+Math.floor(i/2)*22}" cy="${36+i%2*22}" r="9" class="q1"/>`);for(let i=0;i<2*b;i++)g.add(`<circle cx="${x+(a+2+Math.floor(i/2))*22}" cy="${36+i%2*22}" r="9" class="q1"/>`);const X=x+(a+.5)*22;quadro(g,X-15,20,30,54,'q0');g.add(`<circle cx="${X}" cy="36" r="9" class="q3"/><circle cx="${X}" cy="58" r="9" class="q3"/>`);return`${2*a+1} + ${2*b+1} = <b>${2*a+2*b+2}</b> = 2 · ${a+b+1}: i due gettoni singoli fanno coppia.`},30);
pari('wri-consecutive','Sposta un quadratino e pareggia le colonne.',[0,8],[0,9],200,[cur('n','numero più piccolo',1,7,4),scelta('s','quadratino',['al suo posto','spostato'])],
  (g,{n,s})=>{const c=s?[n+1,n+1,n+1]:[n,n+1,n+2];c.forEach((h,i)=>{for(let j=0;j<h;j++)g.rett(1.5+i*2,j,1,1,(s&&i==0&&j==n)||(!s&&i==2&&j==n+1)?'q3':'q1')});return`${n} + ${n+1} + ${n+2} = 3 · ${n+1} = <b>${3*n+3}</b>: sempre il triplo del numero di mezzo.`});

// ---- Capitolo 3: termini simili ----
lav('lik-collect','Metti insieme le tessere della stessa forma.',[cur('a','prima: tessere x',0,5,2),cur('b','prima: unità',0,6,3),cur('c','seconda: tessere x',0,5,3),cur('d','seconda: unità',0,6,1)],
  (g,{a,b,c,d})=>{tes(g,10,14,a,b);tes(g,g.w/2+6,14,c,d);g.linea(8,72,g.w-8,72,'gr');const w=(a+c)*17+Math.ceil((b+d)/3)*17+5;tes(g,(g.w-w)/2,84,a+c,b+d);return`(${li(a,b)}) + (${li(c,d)}) = <b>${li(a+c,b+d)}</b>`},90);
lav('lik-zero-pairs','Una tessera e la sua opposta si annullano.',[cur('a','tessere x',0,6,3),cur('b','tessere −x',0,6,1),cur('c','unità +1',0,6,2),cur('d','unità −1',0,6,5)],
  (g,{a,b,c,d})=>{tes(g,10,14,a,c);tes(g,g.w/2+6,14,-b,-d);g.linea(8,72,g.w-8,72,'gr');const A=a-b,B=c-d,w=Math.abs(A)*17+Math.ceil(Math.abs(B)/3)*17+5;tes(g,(g.w-w)/2,84,A,B);const z=Math.min(a,b)+Math.min(c,d);return`${una(z,'coppia si annulla','coppie si annullano')}. Resta <b>${li(A,B)}</b>.`},90);
tabella('lik-value-table','Le due espressioni coincidono per ogni x?',3,[cur('a','prima colonna',-10,10,0),cur('k','secondo coefficiente',1,6,3)],
  (g,{a,k})=>{tab(g,['x',`2x + ${co(k,'x')}`,`${k+2}x`],N(a,a+4).map(x=>[mig(x),mig(2*x+k*x),mig((k+2)*x)]),()=>0,3.2);return`Sempre uguali, perché 2 tessere e ${una(k,'tessera','tessere')} x fanno <b>${k+2} tessere x</b>.`});
pari('lik-x-plus-x','x + x oppure x · x?',[0,9.6],[0,4],220,[cur('x','x',.5,4,3,.5)],
  (g,{x})=>{g.rett(0,0,x,1,'q1','x').rett(0,1.1,x,1,'q1','x').rett(5,0,x,x,'q3','x²');return`x + x = 2x = <b>${de(2*x)}</b> e x² = <b>${de(x*x)}</b>. ${x==2?'Per x = 2 coincidono, ma solo per caso.':'Sono diversi.'}`});
largo('lik-mental','Spezza la moltiplicazione in due più facili.',[-.6,10],[0,6],130,[cur('a','primo fattore',2,9,6),cur('b','secondo fattore',11,99,47)],
  (g,{a,b})=>{const d=Math.floor(b/10)*10,u=b-d,w=10*d/b;g.rett(0,.5,w,5,'q1',d*a).rett(w,.5,10-w,5,'q3',u?u*a:'');g.testo(g.X(-.35),g.Y(3)+5,a,'lab').testo(g.X(w/2),g.Y(5.5)-7,d,'lab');if(u)g.testo(g.X(Math.min(w/2+5,9.7)),g.Y(5.5)-7,u,'lab');return`${a} · ${b} = ${a} · ${d}${u?` + ${a} · ${u}`:''} = ${a*d}${u?` + ${a*u}`:''} = <b>${a*b}</b>`});
pari('lik-area-law','Conta i quadretti in due modi.',[-.8,12],[0,5],220,[cur('a','altezza a',1,5,2),cur('b','b',1,6,4),cur('c','c',1,6,3)],
  (g,{a,b,c})=>{for(let j=0;j<a;j++)for(let i=0;i<b+c;i++)g.rett(i,j,1,1,i<b?'q1':'q3');g.quo(0,b,0,'b').quo(b,b+c,0,'c').testo(g.X(-.4),g.Y(a/2)+5,'a','lab');return`a(b + c) = ${a} · ${b+c} = <b>${a*(b+c)}</b> e ab + ac = ${a*b} + ${a*c} = <b>${a*b+a*c}</b>.`});
lav('lik-three-copies','Ogni riga è una copia della parentesi.',[cur('k','copie',1,4,3),cur('b','unità in una copia',0,6,2)],
  (g,{k,b})=>{for(let i=0;i<k;i++){const y=12+i*36,w=60+b*20,x=(g.w-w)/2;quadro(g,x-8,y-4,w+16,28,'q0');quadro(g,x,y,52,20,'q1','x','tk');for(let j=0;j<b;j++)quadro(g,x+60+j*20,y+1,17,17,'q3')}return`${k==1?'':k}(${li(1,b)}) = <b>${li(k,k*b)}</b>: anche le unità si moltiplicano per ${k}.`},100);
pari('lik-area-bracket','L’area di tutto il rettangolo è la somma delle due parti.',[-.8,12],[0,5],220,[cur('a','altezza',1,5,3),cur('x','x',1,6,4,.5),cur('b','seconda parte',1,6,2)],
  (g,{a,x,b})=>{g.rett(0,0,x,a,'q1',co(a,'x')).rett(x,0,b,a,'q3',a*b).quo(0,x,0,'x').quo(x,x+b,0,b).testo(g.X(-.4),g.Y(a/2)+5,a,'lab');return`${a==1?'':a}(x + ${b}) = <b>${li(a,a*b)}</b>. Per x = ${de(x)}: ${a} · ${de(x+b)} = ${de(a*x)} + ${a*b} = ${de(a*(x+b))}.`});
lav('lik-minus-bracket','Cambia il segno a ogni tessera.',[cur('a','coefficiente di x',-4,4,1),cur('b','numero',-9,9,-4)],
  (g,{a,b})=>{const w=Math.abs(a)*17+Math.ceil(Math.abs(b)/3)*17+5;tes(g,g.w*.25-w/2,20,a,b);tes(g,g.w*.75-w/2,20,-a,-b);punta(g,g.w*.46,44,g.w*.54,44);return a||b?`L’opposto di ${li(a,b)} è −(${li(a,b)}) = <b>${li(-a,-b)}</b>.`:'L’opposto di 0 è 0.'},30);
pari('lik-factor-area','Le aree sono 4x e 12. Quale altezza scegli?',[-.8,14],[0,5],200,[scelta('h','altezza',[1,2,3,4,6],3)],
  (g,{h})=>{const a=[1,2,3,4,6][h],y=Math.min(a,4.6),w=12/a,x=Math.min(8.5,5*4/a),k=Math.min(1,13.5/(x+w));g.rett(0,0,x*k,y,'q1','4x').rett(x*k,0,w*k,y,'q3','12').quo(0,x*k,0,co(4/a,'x')).quo(x*k,(x+w)*k,0,fr(w)).testo(g.X(-.4),g.Y(y/2)+5,a,'lab');const B=`(${li(4/a,12/a)})`;return`4x + 12 = <b>${a==1?'':a}${B}</b>. ${a==4?si('Il 4 è il massimo fattore comune.'):4%a?no('Si può, ma compare una frazione.'):'Si può raccogliere ancora.'}`});
tabella('lik-check-table','Prova una semplificazione con i numeri.',3,[cur('a','prima colonna',-10,10,0),cur('k','x + quanto?',0,10,4)],
  (g,{a,k})=>{const f=x=>3*(x+2)-2*(x-1);tab(g,['x','3(x+2)−2(x−1)',li(1,k)],N(a,a+3).map(x=>[mig(x),mig(f(x)),mig(x+k)]),()=>k==8,4.4);return k==8?si('Coincidono in ogni colonna: x + 8 è giusto.'):no(`In ogni colonna mancano o avanzano ${Math.abs(8-k)}: ${li(1,k)} è sbagliato.`)});
largo('lik-pyramid','Ogni mattone è la somma dei due che ha sotto.',[0,10],[0,3],120,[cur('x','x',-10,10,4)],
  (g,{x})=>{const R=[[['x',x],['5',5],['2x − 1',2*x-1]],[['x + 5',x+5],['2x + 4',2*x+4]],[['3x + 9',3*x+9]]];R.forEach((r,j)=>r.forEach(([s,v],i)=>{const a=j*1.65+i*3.3;g.rett(a,j,3.3,1,j?'q1':'q3').testo(g.X(a+1.65),g.Y(j+.5)-2,s,'lab').testo(g.X(a+1.65),g.Y(j+.5)+15,mig(v),'tk')}));return`In cima: x + 5 + 2x + 4 = <b>3x + 9</b>, che per x = ${mig(x)} vale ${mig(3*x+9)}.`});

// ---- Capitolo 4: espressioni equivalenti ----
lav('sam-opening','Quali macchine danno sempre la stessa uscita?',[cur('x','entra',-10,10,5)],
  (g,{x})=>{[['A','2(x + 3)',2*(x+3)],['B','2x + 6',2*x+6],['C','2x + 3',2*x+3]].forEach(([n,s,u],i)=>{const y=26+i*44;g.testo(12,y+5,n,'tk').testo(g.w*.16,y+5,mig(x),'lab');punta(g,g.w*.22,y,g.w*.32,y);quadro(g,g.w*.32,y-17,g.w*.36,34,i<2?'q1':'q3',s);punta(g,g.w*.68,y,g.w*.79,y);g.testo(g.w*.87,y+5,mig(u),'lab')});return'A e B coincidono <b>per ogni ingresso</b>: sviluppando, 2(x + 3) = 2x + 6. C dà sempre 3 in meno.'},80);
tabella('sam-machine-table','Scorri la tabella.',4,[cur('a','prima colonna',-20,20,-2)],
  (g,{a})=>{tab(g,['x','2(x + 3)','2x + 6','2x + 3'],N(a,a+4).map(x=>[x,2*x+6,2*x+6,2*x+3].map(mig)));return'Le prime due espressioni coincidono in ogni colonna, la terza è sempre 3 in meno.'});
pari('sam-square-sum','Il quadrato di una somma.',[0,10],[0,10],250,[cur('a','a',1,6,3),cur('b','b',1,4,2)],
  (g,{a,b})=>{g.rett(0,0,a,a,'q1',a*a).rett(a,a,b,b,'q1',b*b).rett(a,0,b,a,'q3',a*b).rett(0,a,a,b,'q3',a*b);return`(${a} + ${b})² = <b>${(a+b)**2}</b>, ma ${a}² + ${b}² = <b>${a*a+b*b}</b>. Mancano i due rettangoli: 2 · ${a*b} = ${2*a*b}.`});
tabella('sam-test-numbers','2x e x² coincidono sempre?',3,[cur('a','prima colonna',-10,10,-1)],
  (g,{a})=>{const q=x=>x==0||x==2;tab(g,['x','2x','x²'],N(a,a+5).map(x=>[x,2*x,x*x].map(mig)),i=>q(a+i),2);const c=N(a,a+5).filter(q);return c.length?`Coincidono per x = <b>${c.join(' e x = ')}</b>, ma le altre colonne sono controesempi.`:'Qui ogni colonna è un controesempio.'});
piano('sam-lines-meet','Due espressioni diverse coincidono in un solo punto.',{x:[-1,6],y:[-1,14],libero:1,campi:[cur('x','x',-1,5,4,.5)],disegna:(g,{x})=>{g.retta(2,3,'c1').retta(1,5,'c2');g.seg(x,2*x+3,x,x+5,'tratt').punto(x,2*x+3,'p1').punto(x,x+5,'p2');return`2x + 3 = <b>${de(2*x+3)}</b> e x + 5 = <b>${de(x+5)}</b>. ${x==2?si('Qui si incontrano.'):`Differenza: ${de(Math.abs(x-2))}.`}`}});
piano('sam-curve','Due valori uguali non bastano, se c’è un quadrato.',{x:[-1,4],y:[0,18],libero:1,campi:[cur('x','x',-1,3,1,.5)],disegna:(g,{x})=>{const f=x=>x*x+2*x+2;g.retta(3,2,'c1').curva(f,-1,4,'c2');g.seg(x,3*x+2,x,f(x),'tratt').punto(x,3*x+2,'p1').punto(x,f(x),'p2');return`3x + 2 = <b>${de(3*x+2)}</b> e x² + 2x + 2 = <b>${de(f(x))}</b>. ${x==0||x==1?si('Qui coincidono.'):no('Qui no: non sono equivalenti.')}`}});
lav('sam-shared','Conta quattro fiammiferi per quadrato, poi togli i doppioni.',[cur('n','quadrati n',1,8,4)],
  (g,{n})=>{const l=Math.min(36,(g.w-30)/8),x=g.w/2-n*l/2,y=26;for(let i=0;i<=n;i++){g.linea(x+i*l,y+3,x+i*l,y+l-3,i&&i<n?'c1':'c2');if(i<n)g.linea(x+i*l+3,y,x+(i+1)*l-3,y,'c2').linea(x+i*l+3,y+l,x+(i+1)*l-3,y+l,'c2')}return`4n − (n − 1) = ${4*n} − ${n-1} = <b>${3*n+1}</b>, come 3n + 1.`},25);
pari('sam-area-letters','Quattro parti per il quadrato di a + b.',[-.8,10],[0,9],250,[cur('a','a',1,6,4,.5),cur('b','b',1,3,2,.5)],
  (g,{a,b})=>{g.rett(0,0,a,a,'q1','a²').rett(a,a,b,b,'q2','b²').rett(a,0,b,a,'q3','ab').rett(0,a,a,b,'q3','ab').quo(0,a,0,'a').quo(a,a+b,0,'b');return`(a + b)² = a² + 2ab + b² = ${de(a*a)} + ${de(2*a*b)} + ${de(b*b)} = <b>${de((a+b)**2)}</b>`});

// ---- Capitolo 5: la bilancia ----
bilancia('bal-opening','Quanto pesa un sacco?',[cur('x','peso di un sacco (kg)',0,6,1,.5)],
  (g,{x})=>{const k=bil(g,[3,4],[1,10],x);return`3x + 4 = ${de(3*x+4)} e x + 10 = ${de(x+10)}. ${esito(k)}`});
tabella('bal-true-table','Scorri: per quale x la frase è vera?',4,[cur('a','prima colonna',-10,20,0)],
  (g,{a})=>{tab(g,['x','2x + 1','7','vero?'],N(a,a+4).map(x=>[mig(x),mig(2*x+1),7,x==3?'vero':'falso']),i=>a+i==3,2.3);return a<=3&&a+4>=3?'2x + 1 = 7 è vera solo per <b>x = 3</b>.':'In queste colonne è sempre falsa.'});
bilancia('bal-tilt','Cambia il peso di una scatola in 2x + 3 = 9.',[cur('x','peso x',0,6,2,.5)],
  (g,{x})=>{const k=bil(g,[2,3],[0,9],x);return`2 · ${de(x)} + 3 = <b>${de(2*x+3)}</b>. ${esito(k)}${k?'':' 3 è una soluzione.'}`});
bilancia('bal-take-away','Togli le stesse unità dai due piatti.',[cur('s','tolte a sinistra',0,3,0),cur('d','tolte a destra',0,3,0)],
  (g,{s,d})=>{const k=bil(g,[2,3-s],[0,9-d],3);return k?esito(k)+' Togli lo stesso numero da tutti e due i piatti.':`${esito(k)} L’equazione è <b>${li(2,3-s)} = ${9-d}</b>.`});
{const P5=[[3,4,1,10,'Si parte da 3x + 4 = x + 10.'],[2,4,0,10,'Tolto un sacco da ogni piatto: 2x + 4 = 10.'],[2,0,0,6,'Tolti 4 chilogrammi da ogni piatto: 2x = 6.'],[1,0,0,3,'Metà di ogni piatto: <b>x = 3</b>.']];
bilancia('bal-steps','Un passo alla volta fino a un sacco solo.',[cur('p','passo',0,3,0)],
  (g,{p})=>{const[a,b,c,d,s]=P5[p];bil(g,[a,b],[c,d],3);return s})}
linea('bal-square-table','Quali numeri hanno questo quadrato?',[-6,6],[cur('k','x² = ',-4,36,9)],
  (g,{k})=>{const r=Math.sqrt(Math.max(k,0)),i=Number.isInteger(r);if(k<0)return'Nessun quadrato è negativo: l’insieme delle soluzioni è { }.';tratto(g,r,r,0,1,1);tratto(g,-r,-r,0,1,1);return k?`Due soluzioni: ${i?'':'circa '}<b>${mig(-r)}</b> e <b>${mig(r)}</b>.`:'Una sola soluzione: <b>0</b>.'});
{const Q=['x + 2 = 5','x² = 9','x + 1 = x','x + x = 2x'],f=[x=>[x+2,5],x=>[x*x,9],x=>[x+1,x],x=>[2*x,2*x]];
linea('bal-sets','Prova un numero in quattro equazioni.',[-5,5],[scelta('e','equazione',Q),cur('x','numero da provare',-5,5,2)],
  (g,{e,x})=>{const[a,b]=f[e](x);if(e==3)tratto(g,null,null,0);else if(e<2)(e?[-3,3]:[3]).forEach(s=>tratto(g,s,s,0,1,1));g.punto(x,0,'man',5);nome(g,x,0,mig(x),'lab');return`${mig(a)} = ${mig(b)}: ${seP(a==b,a==b?'vero':'falso')}. Soluzioni: <b>${['{3}','{−3; 3}','{ }','ogni numero'][e]}</b>.`})}
tabella('bal-never','I due membri possono coincidere?',3,[cur('a','prima colonna',-10,10,-2),cur('k','x + quanto?',0,5,1)],
  (g,{a,k})=>{tab(g,['x',li(1,k),'x'],N(a,a+5).map(x=>[x,x+k,x].map(mig)),()=>k==0,2.4);return k?`Il primo membro è sempre ${k} in più: <b>nessuna soluzione</b>.`:'I due membri sono identici: <b>ogni numero è una soluzione</b>.'});
linea('bal-times-zero','Moltiplica i due membri di x = 3 per lo stesso numero.',[-6,6],[cur('c','moltiplica per',-3,3,2)],
  (g,{c})=>{c?tratto(g,3,3,0,1,1):tratto(g,null,null,0);return c?`L’equazione ${co(c,'x')} = ${mig(3*c)} ha ancora la sola soluzione <b>3</b>.`:`0x = 0 è vera per <b class="no">ogni numero</b>: l’insieme delle soluzioni è cambiato.`});

// ---- Capitolo 6: annullare i passi ----
macchina('und-machine','Andata e ritorno.',[cur('x','entra x',-10,10,5)],
  (g,{x})=>{const r=3*x+5;mac(g,34,mig(x),[['× 3',mig(3*x)],['+ 5',mig(r)]]);mac(g,84,mig(r),[['− 5',mig(3*x)],[': 3',mig(x)]],1);return`Al ritorno le macchine sono al contrario e fanno l’operazione inversa: da ${mig(r)} si torna a <b>${mig(x)}</b>.`});
macchina('und-opening','Trova il numero segreto a partire dal risultato.',[cur('r','risultato',-13,27,11,2)],
  (g,{r})=>{const n=(r+3)/2;mac(g,34,'?',[['× 2',''],['− 3',mig(r)]]);mac(g,84,mig(r),[['+ 3',mig(r+3)],[': 2',mig(n)]],1);return`Il numero segreto è <b>${mig(n)}</b>. Verifica: 2 · ${P(n)} − 3 = ${mig(r)}.`});
linea('und-jump','x più un salto porta all’arrivo. Dov’è x?',[-12,16],[cur('a','salto',1,10,7),cur('b','arrivo',-1,15,12)],
  (g,{a,b})=>{salto(g,b-a,b,0,`+${a}`);sotto(g,b,b-a,0,`−${a}`);g.punto(b-a,0,'man',7).punto(b,0,'p1',7);return`x + ${a} = ${mig(b)}, quindi x = ${mig(b)} − ${a} = <b>${mig(b-a)}</b>.`});
barre('und-bar-times','Dividi la barra in parti uguali.',2,[cur('a','parti',1,8,4),cur('b','totale',1,40,28)],
  (g,{a,b})=>{riga(g,1.1,Array(a).fill([1,'x']),a,'',.1);riga(g,.1,[[1,b,'q3']],1,'',.1);return`${co(a,'x')} = ${b}, quindi x = ${b} : ${a} = <b>${fr(b/a)}</b>.`});
largo('und-zero','Moltiplica 1, 2, 3 e 4 per lo stesso numero.',[-1,17],[0,4],150,[cur('k','moltiplica per',0,4,2)],
  (g,{k})=>{asse(g,3.4,0,16,{p:2});asse(g,.6,0,16,{p:2});for(let n=1;n<=4;n++)g.punto(n,3.4,'p1').punto(k*n,.6,'p3').seg(n,2.7,k*n,.9,'c2');return k?`Ogni numero arriva in un posto diverso: si può tornare indietro ${k==1?'':'dividendo per '+k}.`:no('Arrivano tutti a 0: da lì non si può più tornare indietro.')});
barre('und-bar-two','Quanto vale x?',1,[cur('a','parti x',1,6,3),cur('b','unità',0,10,5),cur('c','totale',10,40,20)],
  (g,{a,b,c})=>{const x=(c-b)/a;riga(g,.1,[...Array(a).fill([x||.01,'x']),[b,b,'q3']],c,'',.1);return`${li(a,b)} = ${c}. Togli ${b}: ${co(a,'x')} = ${c-b}. ${a>1?`Dividi per ${a}: `:''}<b>x = ${fr(x)}</b>.`});
macchina('und-order','In che ordine si annullano i passi di 3x + 5 = 20?',[scelta('o','prima',['sottrai 5','dividi per 3'])],
  (g,{o})=>{mac(g,34,'20',o?[[': 3','20/3'],['− 5','5/3']]:[['− 5','15'],[': 3','5']],1);const x=o?5/3:5;mac(g,84,fr(x),[['× 3',fr(3*x)],['+ 5',fr(3*x+5)]]);return o?no('La verifica dà 10, non 20: ordine sbagliato.'):si('La verifica dà 20: si annulla prima l’ultimo passo.')});
{const Q=[[3,5,20,'3x + 5 = 20.'],[3,0,15,'Tolte 5 unità da ogni piatto: 3x = 15.'],[1,0,5,'Un terzo di ogni piatto: <b>x = 5</b>.']];
bilancia('und-balance-one','Risolvi 3x + 5 = 20 un passo alla volta.',[cur('p','passo',0,2,0)],(g,{p})=>{const[a,b,c,s]=Q[p];bil(g,[a,b],[0,c],5);return s})}
bilancia('und-one-side','Togli le unità da un solo piatto, poi anche dall’altro.',[cur('s','tolte a sinistra',0,5,5),cur('d','tolte a destra',0,5,0)],
  (g,{s,d})=>{const k=bil(g,[3,5-s],[0,20-d],5);return`${esito(k)} ${k?`${li(3,5-s)} = ${20-d} non ha più la soluzione 5.`:`${li(3,5-s)} = ${20-d} ha ancora la soluzione 5.`}`});
linea('und-neg-line','Anche una soluzione negativa si trova con un salto.',[-14,10],[cur('a','salto',1,12,9),cur('b','arrivo',-2,9,4)],
  (g,{a,b})=>{salto(g,b-a,b,0,`+${a}`);sotto(g,b,b-a,0,`−${a}`);g.punto(b-a,0,'man',7).punto(b,0,'p1',7);return`x + ${a} = ${mig(b)}: x = ${mig(b)} − ${a} = <b>${mig(b-a)}</b>.`},{p:2});
bilancia('und-check','Verifica una risposta di 2x + 7 = 19.',[cur('x','risposta x',0,14,13)],
  (g,{x})=>{const k=bil(g,[2,7],[0,19],x);return`2 · ${x} + 7 = <b>${2*x+7}</b>. ${k?no(`Non è 19: ${x} è sbagliato.`):si('È 19: la risposta è giusta.')}`});

// ---- Capitolo 7: la lettera nei due membri ----
bilancia('bot-opening','Quante biglie in ogni sacchetto?',[cur('x','biglie in un sacchetto',0,7,1)],
  (g,{x})=>{const k=bil(g,[3,4],[1,10],x);return`3x + 4 = ${3*x+4} e x + 10 = ${x+10}. ${esito(k)}`});
bilancia('bot-take-x','Togli un sacchetto dai due piatti.',[cur('s','tolti a sinistra',0,1,0),cur('d','tolti a destra',0,1,0)],
  (g,{s,d})=>{const k=bil(g,[3-s,4],[1-d,10],3);return`${esito(k)} ${k?'Il sacchetto va tolto da tutti e due i piatti.':`L’equazione è <b>${li(3-s,4)} = ${li(1-d,10)}</b>.`}`});
bilancia('bot-take-units','Togli biglie dai due piatti di 2x + 4 = 10.',[cur('u','biglie tolte da ogni piatto',0,4,0)],
  (g,{u})=>{bil(g,[2,4-u],[0,10-u],3);return`Sempre in equilibrio: <b>${li(2,4-u)} = ${10-u}</b>.${u==4?' Ora a sinistra ci sono solo sacchetti.':''}`});
bilancia('bot-check','Prova una risposta in 3x + 4 = x + 10.',[cur('x','biglie in un sacchetto',0,7,2)],
  (g,{x})=>{const k=bil(g,[3,4],[1,10],x,{s:x});return`Membri: <b>${3*x+4}</b> e <b>${x+10}</b>. ${k?no(`${x} non è la soluzione.`):si('3 è la soluzione.')}`});
tabella('bot-square-table','x² = 2x: quante colonne uguali?',3,[cur('a','prima colonna',-10,10,-1)],
  (g,{a})=>{tab(g,['x','x²','2x'],N(a,a+5).map(x=>[x,x*x,2*x].map(mig)),i=>a+i==0||a+i==2,2);const c=N(a,a+5).filter(x=>x==0||x==2);return c.length?`I due membri coincidono per x = <b>${c.join(' e x = ')}</b>.`:'In queste colonne non coincidono.'});
linea('bot-move','Aggiungi un numero ai due membri di 5x − 3 = 2x + 9.',[-4,14],[cur('k','aggiungi',0,5,3)],
  (g,{k})=>{salto(g,-3,-3+k,0,`+${k}`);salto(g,9,9+k,0,`+${k}`);g.punto(-3+k,0,'p1',7).punto(9+k,0,'p2',7);return`<b>${li(5,k-3)} = ${li(2,9+k)}</b>. ${k==3?'Il −3 è scomparso a sinistra, e il 9 è diventato 12.':'A sinistra resta ancora un numero.'}`});
tabella('bot-sign-table','Trova la colonna in cui i membri coincidono.',4,[cur('a','prima colonna',-10,10,-1)],
  (g,{a})=>{tab(g,['x','5x − 3','2x + 9','divario'],N(a,a+3).map(x=>[x,5*x-3,2*x+9,3*x-12].map(mig)),i=>a+i==4,3);return a<=4&&a+3>=4?'Per <b>x = 4</b> entrambi i membri valgono 17.':'Il divario cambia di 3 a ogni colonna: cerca dove diventa 0.'});
tabella('bot-table','Cambia quanto Ana mette da parte ogni settimana.',4,[cur('a','Ana: euro a settimana',1,6,3),cur('p','prima settimana',0,10,0)],
  (g,{a,p})=>{tab(g,['settimana','Ana','Ben','divario'],N(p,p+4).map(t=>[t,a*t+4,t+10,mig((a-1)*t-6)]),i=>(a-1)*(p+i)==6,3);return a==1?'Il divario resta sempre −6: Ana non raggiunge mai Ben.':`Il divario cresce di ${a-1} a settimana: è 0 dopo <b>${fr(6/(a-1))}</b> settimane.`});
piano('bot-graph','Le due rette si incrociano nella soluzione.',{x:[-1,7],y:[-2,24],libero:1,campi:[cur('a','pendenza della prima',0,5,3),cur('b','intercetta della prima',0,9,4)],disegna:(g,{a,b})=>{g.retta(a,b,'c1').retta(1,10,'c2');if(a==1)return'Stessa pendenza: le rette sono parallele, <b>nessuna soluzione</b>.';const x=(10-b)/(a-1),y=x+10;if(x>=-1&&x<=7&&y<=24)g.seg(x,0,x,y,'tratt').punto(x,y,'man',7);return`${li(a,b)} = x + 10 per <b>x = ${fr(x)}</b>, dove i membri valgono ${fr(y)}${x<-1||x>7?' (fuori dal disegno)':''}.`}});
tabella('bot-between','6x + 5 = 2x + 7: la soluzione sta tra 0 e 1.',3,[cur('q','passo 1/q, q =',2,5,4)],
  (g,{q})=>{tab(g,['x','6x + 5','2x + 7'],N(0,q).map(i=>[fr(i/q),de(6*i/q+5),de(2*i/q+7)]),i=>2*i==q,2.5);return q%2?'Con questo passo la tabella salta la soluzione, che è 1/2.':'Con questo passo la tabella trova <b>x = 1/2</b>, dove entrambi valgono 8.'});
piano('bot-parallel','Il divario tra le rette cambia?',{x:[-1,7],y:[-1,14],libero:1,campi:[cur('x','x',0,6,2,.5),cur('m','pendenza della seconda',0,3,1,.5)],disegna:(g,{x,m})=>{g.retta(1,5,'c1').retta(m,2,'c2').seg(x,x+5,x,m*x+2,'tratt').punto(x,x+5,'p1').punto(x,m*x+2,'p2');return m==1?`Divario: <b>3</b> per ogni x. Le rette sono parallele.`:`Divario: <b>${de(Math.abs((1-m)*x+3))}</b>. Con pendenze diverse le rette si incontrano per x = ${de(3/(m-1))}.`}});
pari('bot-candles','Quando le due candele sono alte uguali?',[0,24],[-1,32],230,[cur('t','ore trascorse',0,15,0,.5)],
  (g,{t})=>{const a=30-2*t,b=18-t;g.seg(0,0,24,0,'rg');if(a)g.rett(6,0,3,a,'q1');if(b)g.rett(15,0,3,b,'q3');g.testo(g.X(7.5),g.Y(a)-8,`${de(a)} cm`,'tk').testo(g.X(16.5),g.Y(b)-8,`${de(b)} cm`,'tk');return`30 − 2t = ${de(a)} e 18 − t = ${de(b)}. ${t==12?si('Dopo 12 ore sono alte uguali, 6 cm.'):t==15?'La candela alta è finita, l’altra misura 3 cm.':`Differenza: ${de(Math.abs(a-b))} cm.`}`});

// ---- Capitolo 8: frazioni e parentesi ----
barre('fra-opening','Prova un conto: le parti devono fare il totale.',2,[cur('x','conto x',6,120,30,6)],
  (g,{x})=>{const p=x/6;riga(g,1.1,[[3,`Ana ${x/2}`],[2,`Ben ${x/3}`,'q3'],[1,p,'q2']],6,'',.1);riga(g,.1,Array(6).fill([1,p]),6,'',.1);return`A Chris resta un sesto del conto: <b>${p} euro</b>. ${p==10?si('Sono i suoi 10 euro: il conto è 60.'):no('Dovrebbero essere 10.')}`});
lav('fra-expand-tiles','Ogni riga è una copia della parentesi.',[cur('k','copie',1,4,3),cur('b','numero nella parentesi',-4,4,-2)],
  (g,{k,b})=>{const n=Math.abs(b);for(let i=0;i<k;i++){const y=12+i*36,w=60+n*20,x=(g.w-w)/2;quadro(g,x-8,y-4,w+16,28,'q0');quadro(g,x,y,52,20,'q1','x','tk');for(let j=0;j<n;j++)quadro(g,x+60+j*20,y+1,17,17,b<0?'q2':'q3',b<0?'−':'+','tk')}return`${k==1?'':k}(${li(1,b)}) = <b>${li(k,k*b)}</b>`},100);
tabella('fra-brackets-table','La prima riga raggiunge la seconda.',3,[cur('a','prima colonna',-10,15,5)],
  (g,{a})=>{tab(g,['x','3(x − 2)','2(x + 1)'],N(a,a+4).map(x=>[x,3*x-6,2*x+2].map(mig)),i=>a+i==8,2.6);return a<=8&&a+4>=8?'Coincidono per <b>x = 8</b>, dove valgono 18.':`Qui la prima riga è ${a>8?'maggiore':'minore'}.`});
barre('fra-bar-thirds','Un terzo di x più un quarto di x deve fare 7.',2,[cur('u','valore di una parte',1,4,2)],
  (g,{u})=>{riga(g,1.1,[[4,`x/3 = ${4*u}`],[3,`x/4 = ${3*u}`,'q3'],[5,'','q0']],12,'',.1);riga(g,.1,Array(12).fill([1,u]),12,'',.1);const x=12*u;return`x = ${x}: ${4*u} + ${3*u} = <b>${7*u}</b>. ${u==1?si('Fa 7: x = 12.'):no('È troppo.')}`});
tabella('fra-times12','Per quale numero moltiplichi i due membri?',2,[cur('m','moltiplica per',1,24,6)],
  (g,{m})=>{const c=v=>Number.isInteger(m/v)?co(m/v,'x'):fr(m/v)+' x';tab(g,['prima','dopo'],[['x/3',c(3)],['x/4',c(4)],['7',7*m]],()=>0,2.2);const a=m%3==0,b=m%4==0;return a&&b?si(`Niente più frazioni: ${li(7*m/12,0)} = ${7*m}, quindi x = 12.`):no(a?'Resta la frazione con il 4.':b?'Resta la frazione con il 3.':'Restano tutte e due le frazioni.')});
barre('fra-every-term','Raddoppia ogni termine di x/2 + 3 = 5.',2,[scelta('m','raddoppia',['niente','solo x/2','tutto il primo membro','tutti e due i membri'],1)],
  (g,{m})=>{const x=4,A=m==0?[[2,'x/2'],[3,'3','q3']]:m==1?[[4,'x'],[3,'3','q3']]:[[4,'x'],[6,'6','q3']],B=m==3?10:5,s=[5,7,10,10][m];riga(g,1.1,A,10,'',.1);riga(g,.1,[[B,B,'q2']],10,'',.1);return`Con x = ${x}, il primo membro vale ${s} e il secondo ${B}. ${seP(s==B,s==B?'Le barre sono uguali.':'Le barre non sono più uguali.')}`});
barre('fra-numerator','(x + 1)/2 oppure x/2 + 1?',2,[cur('x','x',0,12,6)],
  (g,{x})=>{const a=(x+1)/2,b=x/2+1;riga(g,1.1,[[a,de(a)],[a,'','q0']],14,'(x+1)/2',2.2);riga(g,.1,[...(x?[[x/2,de(x/2)]]:[]),[1,1,'q3']],14,'x/2+1',2.2);return`(x + 1)/2 = <b>${de(a)}</b> e x/2 + 1 = <b>${de(b)}</b>: la linea di frazione divide tutto x + 1.`});
tabella('fra-times10','Sposta la virgola in ogni termine.',2,[cur('p','moltiplica per 10, volte',0,2,0)],
  (g,{p})=>{const m=10**p;tab(g,['termini',`per ${m}`],[['0,4x',de(.4*m)+'x'],['1,5',de(1.5*m)],['3,1',de(3.1*m)]],()=>0,2.6);return`<b>${de(.4*m)}x + ${de(1.5*m)} = ${de(3.1*m)}</b>. ${p?`La soluzione è sempre x = 4${p==1?', e 10 basta.':'.'}`:'Ci sono ancora numeri decimali.'}`});
barre('fra-percent','Il prezzo dopo lo sconto è 64 euro.',1,[cur('n','sconto (%)',0,60,20,20),cur('x','prezzo precedente x',50,200,100,5)],
  (g,{n,x})=>{const k=n/20;riga(g,.1,N(1,5).map(i=>[1,de(x/5),i>5-k?'q0':'q1']),5,'',.1);const r=x*(1-n/100);return`Resta il ${100-n}% di ${x}: <b>${de(r)} euro</b>. ${Math.abs(r-64)<1e-9?si('È il prezzo giusto.'):no(r>64?'È troppo.':'È troppo poco.')}`});
piano('fra-ratios','Quali rettangoli hanno la stessa forma?',{x:[0,13],y:[0,10],libero:1,campi:[cur('w','larghezza',1,12,6),cur('h','altezza',1,9,4)],disegna:(g,{w,h})=>{g.retta(2/3,0,'tratt').poli([[0,0],[w,0],[w,h],[0,h]],'ar-se').punto(w,h,'man',7);return`${h}/${w}${fr(h/w)==`${h}/${w}`?'':` = ${fr(h/w)}`}. ${3*h==2*w?si('Stessa forma di 3 per 2: il vertice è sulla retta.'):no('Forma diversa: il vertice non è sulla retta.')}`}});
lav('fra-cross','Moltiplica in croce: è una proporzione?',[cur('a','a',1,12,4),cur('b','b',1,12,6),cur('c','c',1,15,10),cur('d','d',1,15,12)],
  (g,{a,b,c,d})=>{const x=g.w*.3,X=g.w*.7;[[x,a,b],[X,c,d]].forEach(([p,u,v])=>{g.testo(p,30,u,'lab').linea(p-20,48,p+20,48,'rg').testo(p,76,v,'lab')});punta(g,x+16,32,X-20,68);punta(g,X-16,32,x+20,68);const p=a*d,q=b*c;return`${a} · ${d} = <b>${p}</b> e ${b} · ${c} = <b>${q}</b>. ${p==q?si('Le frazioni sono uguali.'):no(`${a}/${b} è ${p>q?'maggiore':'minore'} di ${c}/${d}.`)}`},45);

// ---- Capitolo 9: problemi a parole ----
barre('wor-opening','Le tre parti devono fare 52.',3,[cur('a','parte di Ana (a)',1,20,8)],
  (g,{a})=>{riga(g,2.1,[[a,a]],40,'Ana');riga(g,1.1,[[a,a],[4,4,'q3']],40,'Ben');riga(g,.1,[[a,a],[a,a]],40,'Cleo');const s=4*a+4;return`${a} + ${a+4} + ${2*a} = <b>${s}</b>. ${s==52?si('È 52: Ana 12, Ben 16, Cleo 24.'):no(s<52?'Troppo poco.':'Troppo.')}`});
largo('wor-buses','Quanti pullman servono?',[0,10],[0,2],80,[cur('p','persone',1,400,230),cur('c','posti per pullman',20,60,50,5)],
  (g,{p,c})=>{const n=Math.ceil(p/c),k=Math.min(n,10);if(n>10)g.testo(g.w/2,g.Y(1)+5,`${n} pullman`,'lab');else for(let i=0;i<k;i++){const x=(i%5)*2+.1,y=i<5?1.1:.1,q=Math.min(c,p-i*c);g.rett(x,y,1.8,.8,'q0').rett(x,y,1.8*q/c,.8,q<c?'q3':'q1').testo(g.X(x+.9),g.Y(y+.4)+5,q,'lab')}return`${p} : ${c} = ${de(p/c)}, ma i pullman sono interi: ne servono <b>${n}</b>. Posti vuoti: ${n*c-p}.`});
barre('wor-ages','Mia ha il triplo degli anni di Leo. Insieme fanno 32.',2,[cur('l','età di Leo',1,15,5)],
  (g,{l})=>{riga(g,1.1,[[l,l]],45,'Leo');riga(g,.1,[[l,l],[l,l],[l,l]],45,'Mia');return`${l} + ${3*l} = <b>${4*l}</b> anni. ${l==8?si('Leo ha 8 anni e Mia 24.'):no(l<8?'Troppo pochi.':'Troppi.')}`});
barre('wor-sum-diff','Due numeri con somma e differenza date.',2,[cur('s','somma',20,60,50),cur('d','differenza',0,20,14)],
  (g,{s,d})=>{const m=(s-d)/2;if(m)riga(g,1.1,[[m,de(m)]],s,'minore',2.4);riga(g,.1,[...(m?[[m,de(m)]]:[]),...(d?[[d,d,'q3']]:[])],s,'maggiore',2.4);return`Togli ${d}: restano due parti uguali da ${s-d} : 2 = <b>${de(m)}</b>. I numeri sono ${de(m)} e ${de(m+d)}.`});
barre('wor-twice','Sam ha il doppio di Tia. Quanto le dà per pareggiare?',2,[cur('t','soldi di Tia',4,40,20,2),cur('k','euro dati da Sam',0,20,6)],
  (g,{t,k})=>{const h=Math.min(k,2*t);riga(g,1.1,[...(2*t-h?[[2*t-h,2*t-h]]:[]),...(h?[[h,'','q0']]:[])],80,'Sam');riga(g,.1,[[t,t],...(h?[[h,h,'q3']]:[])],80,'Tia');const a=2*t-h,b=t+h;return`Sam ${a}, Tia ${b}. ${a==b?si(`Pari: Sam ha dato metà dei soldi che aveva Tia.`):`Differenza: <b>${Math.abs(a-b)}</b> euro.`}`});
linea('wor-consecutive','Tre numeri consecutivi con somma 72.',[14,34],[cur('n','n',15,30,20)],
  (g,{n})=>{[0,1,2].forEach(i=>g.punto(n+i,0,'p1',7));const s=3*n+3;return`${n} + ${n+1} + ${n+2} = <b>${s}</b>. ${s==72?si('È 72.'):no(s<72?'Troppo poco.':'Troppo.')} In lettere: 3n + 3.`},{p:2});
pari('wor-rectangle','La lunghezza è 4 cm più della larghezza. Perimetro 40 cm.',[-1.5,18],[-1.5,13],230,[cur('w','larghezza w (cm)',1,12,5,.5)],
  (g,{w})=>{g.rett(0,0,w+4,w,'q1').testo(g.X((w+4)/2),g.Y(0)+18,de(w+4),'lab').testo(g.X(0)-14,g.Y(w/2)+5,de(w),'lab');const p=4*w+8;return`2 · ${de(w)} + 2 · ${de(w+4)} = <b>${de(p)}</b> cm. ${p==40?si('È il perimetro giusto.'):no(p<40?'Troppo poco.':'Troppo.')}`});
{const rad=Math.PI/180;
pari('wor-triangle','Gli angoli sono x, 2x e x + 20 gradi.',[-1,11],[-1,7],210,[cur('x','x (gradi)',20,55,30)],
  (g,{x})=>{const a=x*rad,b=(x+20)*rad,s=4*x+20,L=10;const P=[0,0],Q=[L,0],t=L*Math.sin(b)/Math.sin(a+b),h=[t*Math.cos(a),t*Math.sin(a)];if(s==180)g.poli([P,Q,h],'q1');else{const u=(o,v,k)=>g.seg(o[0],o[1],o[0]+6*Math.cos(v),o[1]+6*Math.sin(v),k);g.seg(0,0,L,0,'rg');u(P,a,'c1');u(Q,Math.PI-b,'c2')}g.testo(g.X(1.7),g.Y(0)+18,`${x}°`,'lab').testo(g.X(8.6),g.Y(0)+18,`${x+20}°`,'lab');if(s==180)g.testo(g.X(h[0]),g.Y(h[1])-7,`${2*x}°`,'lab');return`${x} + ${2*x} + ${x+20} = <b>${s}°</b>. ${s==180?si('Fa 180°: il triangolo si chiude.'):no('Deve fare 180°.')}`})}
linea('wor-cyclists','Due ciclisti si vengono incontro su una strada di 60 km.',[0,60],[cur('t','ore',0,3,0,.25)],
  (g,{t})=>{const a=18*t,b=60-12*t;salto(g,0,a,0,`${de(a)}`,'c1');salto(g,60,b,0,`${de(12*t)}`,'c2');g.punto(a,0,'p1',7).punto(b,0,'p2',7);return`A è a <b>${de(a)}</b> km e B a <b>${de(b)}</b> km. ${t==2?si('Si incontrano dopo 2 ore, a 36 km.'):t<2?`Distano ${de(b-a)} km.`:'Si sono già incrociati.'}`},{p:10,alto:120});
piano('wor-meet-graph','Cambia le velocità e guarda dove si incrociano le rette.',{x:[0,5],y:[0,60],libero:1,nx:'t',ny:'km',campi:[cur('a','velocità di A (km/h)',6,30,18,2),cur('b','velocità di B (km/h)',6,30,12,2)],disegna:(g,{a,b})=>{const t=60/(a+b);g.retta(a,0,'c1').retta(-b,60,'c2').seg(t,0,t,a*t,'tratt').punto(t,a*t,'man',7);return`${a}t = 60 − ${b}t: si incontrano dopo <b>${fr(t)}</b> ore, a ${fr(a*t)} km.`}});
barre('wor-discount','Il prezzo scontato è l’80 per cento di p.',1,[cur('p','prezzo pieno p',10,100,50,5)],
  (g,{p})=>{riga(g,.1,N(1,5).map(i=>[1,p/5,i==5?'q0':'q1']),5,'',.1);const s=.8*p;return`0,8 · ${p} = <b>${de(s)} euro</b>. ${p==60?si('Il prezzo pieno è 60 euro.'):no(`Deve fare 48: ${s<48?'troppo poco':'troppo'}.`)}`});
tabella('wor-savings','Quando hanno gli stessi soldi?',3,[cur('p','prima settimana',0,8,0),cur('a','Ana mette da parte',2,12,6)],
  (g,{p,a})=>{tab(g,['settimana','Ana','Ben'],N(p,p+4).map(w=>[w,40+a*w,70-4*w]),i=>40+a*(p+i)==70-4*(p+i),2.8);const t=30/(a+4);return`40 + ${a}w = 70 − 4w per <b>w = ${fr(t)}</b>${Number.isInteger(t)?`: ${40+a*t} euro ciascuno.`:', che non è un numero intero di settimane.'}`});

// ---- Capitolo 10: disequazioni ----
largo('ine-opening','Chi arriva alla linea può salire.',[0,10],[0,150],180,[cur('m','altezza minima (cm)',90,145,120)],
  (g,{m})=>{const H=[['Ana',104],['Ben',115],['Chen',120],['Dara',128],['Eli',139]];H.forEach(([n,h],i)=>{g.rett(i*2+.4,18,1.2,h-18,h>=m?'q4':'q1').testo(g.X(i*2+1),g.Y(4),n,'tk').testo(g.X(i*2+1),g.Y(24),h,'tk')});g.linea(g.X(0),g.Y(m),g.X(10),g.Y(m),'c1');const s=H.filter(x=>x[1]>=m).map(x=>x[0]);return s.length?`h ≥ ${m} è vera per <b>${s.join(', ')}</b>.`:`h ≥ ${m} è falsa per tutti.`});
bilancia('ine-balance','Confronta 2x + 3 con 11.',[cur('x','x',0,8,3,.5)],
  (g,{x})=>{const k=bil(g,[2,3],[0,11],x),v=2*x+3;return`${de(v)} ${k<0?'<':k?'>':'='} 11. ${esito(k)} 2x + 3 < 11 è ${seP(k<0,k<0?'vera':'falsa')}.`});
linea('ine-four-signs','Cambia segno e numero.',[-7,7],[scelta('s','segno',segni.map(x=>`x ${x} a`)),cur('a','a',-5,5,2)],
  (g,{s,a})=>{const d=s%2,p=s>1;tratto(g,d?a:null,d?null:a,0,p,p);return`x ${segni[s]} ${mig(a)}: tutti i numeri a ${d?'destra':'sinistra'} di ${mig(a)}. Il punto è <b>${p?'pieno':'vuoto'}</b>, quindi ${mig(a)} ${p?'':'non '}è una soluzione.`});
linea('ine-test-numbers','Prova un numero in 2x + 1 < 9.',[-3,8],[cur('x','numero di prova',-3,8,3,.5)],
  (g,{x})=>{tratto(g,null,4,0,0,0);g.punto(x,0,'man',7);const v=2*x+1;return`2 · ${P(x)} + 1 = ${de(v)}, e ${de(v)} < 9 è ${seP(v<9,v<9?'vera':'falsa')}.${x==4?' Qui i membri sono uguali: è il confine.':''}`});
linea('ine-add','Aggiungi lo stesso numero a 2 e a 5.',[-6,13],[cur('k','aggiungi',-6,6,3)],
  (g,{k})=>{salto(g,2,2+k,0,mig(k),'c1');salto(g,5,5+k,0,mig(k),'c2');g.punto(2+k,0,'p1',7).punto(5+k,0,'p2',7);return`2 < 5 diventa <b>${mig(2+k)} < ${mig(5+k)}</b>: il verso non cambia mai.`},{alto:120,p:2});
linea('ine-mirror','Moltiplica 2 e 5 per lo stesso numero.',[-10,10],[cur('k','moltiplica per',-2,2,-1,.5)],
  (g,{k})=>{g.punto(2*k,0,'p1',8).punto(5*k,0,'p2',8);return k?`2 < 5 diventa <b>${mig(2*k)} ${k>0?'<':'>'} ${mig(5*k)}</b>: il verso ${k>0?'resta uguale':'si inverte'}.`:no('Con 0 si ottiene 0 = 0: la disequazione va persa.')},{p:2});
tabella('ine-moves-table','Prova altre mosse su a < b.',4,[cur('a','a',-9,8,2),cur('d','b = a più',1,9,3),cur('k','numero k',1,6,2)],
  (g,{a,d,k})=>{const b=a+d,R=(x,y)=>`${mig(x)} ${x<y?'<':'>'} ${mig(y)}`;tab(g,['+ k','− k',`× ${k}`,`× (−${k})`],[[R(a+k,b+k),R(a-k,b-k),R(a*k,b*k),R(-a*k,-b*k)]],()=>0,4);return`Partenza: ${mig(a)} < ${mig(b)}. Solo il <b>numero negativo</b> inverte il verso.`});
linea('ine-solve-1','Verifica l’insieme delle soluzioni di 3x − 4 < 11.',[-3,9],[cur('x','numero di prova',-3,9,2,.5)],
  (g,{x})=>{tratto(g,null,5,0,0,0);g.punto(x,0,'man',7);const v=3*x-4;return`3 · ${P(x)} − 4 = ${de(v)}: ${de(v)} < 11 è ${seP(v<11,v<11?'vera':'falsa')}. La soluzione è <b>x < 5</b>.`});
linea('ine-solve-2','Verifica l’insieme delle soluzioni di −2x + 1 ≥ 7.',[-8,4],[cur('x','numero di prova',-8,4,0,.5)],
  (g,{x})=>{tratto(g,null,-3,0,0,1);g.punto(x,0,'man',7);const v=-2*x+1;return`−2 · ${P(x)} + 1 = ${de(v)}: ${de(v)} ≥ 7 è ${seP(v>=7,v>=7?'vera':'falsa')}. La soluzione è <b>x ≤ −3</b>.`});
largo('ine-double','Solo i numeri che stanno in tutte e due le semirette.',[-7,7],[-.6,3],160,[cur('a','x maggiore di',-6,6,-2),cur('b','x minore o uguale a',-6,6,3)],
  (g,{a,b})=>{asse(g,0,-6,6,{p:2});tratto(g,a,null,2.6,0,0,'c1');tratto(g,null,b,1.7,0,1,'c2');if(a<b)tratto(g,a,b,.8,0,1,'c3');return a<b?`Insieme: <b>${mig(a)} < x ≤ ${mig(b)}</b>.`:'Le due semirette non hanno numeri in comune: <b>nessuna soluzione</b>.'});
linea('ine-double-solve','1 ≤ 2x + 3 < 9: prova un numero.',[-4,6],[cur('x','numero di prova',-4,6,0,.5)],
  (g,{x})=>{tratto(g,-1,3,0,1,0);g.punto(x,0,'man',6);const v=2*x+3,o=v>=1&&v<9;return`2 · ${P(x)} + 3 = ${de(v)}: 1 ≤ ${de(v)} < 9 è ${seP(o,o?'vera':'falsa')}. La soluzione è <b>−1 ≤ x < 3</b>.`});
barre('ine-tickets','Un biglietto costa 7 euro. Quanti con i soldi che hai?',2,[cur('B','soldi (euro)',7,70,50),cur('n','biglietti',1,10,5)],
  (g,{B,n})=>{riga(g,1.1,[[B,B+' €','q3']],70,'',.1);riga(g,.1,Array(n).fill([7,7]),70,'',.1);return`7 · ${n} = ${7*n} euro: ${7*n<=B?si('bastano.'):no('non bastano.')} Al massimo <b>${Math.floor(B/7)}</b> biglietti.`});
linea('ine-lift','Una persona di 80 kg e scatole da 25 kg. Limite 600 kg.',[0,24],[cur('b','scatole b',0,24,10)],
  (g,{b})=>{tratto(g,0,20.8,0,1,1);g.punto(b,0,'man',7);const k=80+25*b;return`80 + 25 · ${b} = <b>${k} kg</b>. ${k<=600?si('Si può salire.'):no('Troppo pesante.')} Il confine 20,8 non è intero, quindi al massimo 20 scatole.`},{p:4});

// ---- Capitolo 11: formule ----
{const C=[-20,110],due2=(g,c,f)=>{asse(g,2.4,...C,{p:20});g.seg(...[C[0],.6,C[1],.6],'rg');for(let k=0;k<=220;k+=40){const x=g.X((k-32)/1.8);if((k-32)/1.8>=C[0])g.linea(x,g.Y(.6)-5,x,g.Y(.6)+5,'rg').testo(x,g.Y(.6)+22,k,'tk')}g.testo(g.X(C[1])-4,g.Y(2.4)-12,'C','lab').testo(g.X(C[1])-4,g.Y(.6)-12,'F','lab');g.punto(c,2.4,'man',7).punto(c,.6,'p2',7).seg(c,2.4,c,.6,'tratt')};
largo('for-opening','Leggi le due scale nello stesso punto.',[-24,114],[-.4,3.2],140,[cur('c','gradi Celsius',-20,105,20)],
  (g,{c})=>{due2(g,c);const f=1.8*c+32;return`${mig(c)} °C = <b>${de(f)} °F</b>.`})}
pari('for-rectangle','Le formule del rettangolo.',[-1,11],[-1,8],230,[cur('l','l',1,10,5),cur('w','w',1,7,3)],
  (g,{l,w})=>{for(let i=0;i<l;i++)for(let j=0;j<w;j++)g.rett(i,j,1,1,'q1');g.quo(0,l,0,'l').testo(g.X(0)-12,g.Y(w/2)+5,'w','lab');return`P = 2 · ${l} + 2 · ${w} = <b>${2*l+2*w}</b> e A = ${l} · ${w} = <b>${l*w}</b>.`});
barre('for-taxi','Quota di partenza 3 euro, poi 2 euro al chilometro.',1,[cur('k','chilometri k',0,10,6)],
  (g,{k})=>{riga(g,.1,[[3,3,'q3'],...Array(k).fill([2,2])],23,'',.1);return`C = 3 + 2 · ${k} = <b>${3+2*k} euro</b>.`});
linea('for-distance','Un’auto va a velocità costante.',[0,360],[cur('v','velocità v (km/h)',20,90,60,10),cur('t','tempo t (ore)',0,4,2,.5)],
  (g,{v,t})=>{for(let i=0;i<Math.floor(t);i++)salto(g,i*v,(i+1)*v,0,g.X(v)-g.X(0)>34?'1 h':'');g.punto(v*t,0,'man',8);return`d = vt = ${v} · ${de(t)} = <b>${de(v*t)} km</b>.`},{p:60});
pari('for-area-rect','24 quadrati in file uguali.',[-1,13],[-1,9],220,[scelta('i','quadrati in una fila (l)',[3,4,5,6,8,12],3)],
  (g,{i})=>{const l=[3,4,5,6,8,12][i];for(let k=0;k<24;k++)g.rett(k%l,Math.floor(k/l),1,1,24%l&&k>=24-24%l?'q3':'q1');return`w = A/l = 24/${l} = <b>${fr(24/l)}</b> file${24%l?': l’ultima non è completa.':'.'}`});
macchina('for-temp-machine','Dai gradi Celsius ai Fahrenheit e ritorno.',[cur('c','C',-40,120,100,5)],
  (g,{c})=>{const p=1.8*c,f=p+32;mac(g,34,mig(c),[['× 1,8',de(p)],['+ 32',de(f)]]);mac(g,84,de(f),[['− 32',de(p)],[': 1,8',mig(c)]],1);return`F = 1,8C + 32 = <b>${de(f)}</b>. Al ritorno C = (F − 32) : 1,8 = ${mig(c)}.`});
tabella('for-speed-table','Più vai veloce, meno tempo serve.',2,[cur('d','distanza (km)',30,300,120,30),cur('p','prima velocità',10,60,20,10)],
  (g,{d,p})=>{tab(g,['v (km/h)','t (ore)'],N(0,4).map(i=>[p+20*i,de(d/(p+20*i))]),()=>0,2.9);return`t = ${d}/v. Con ${p} km/h servono <b>${de(d/p)}</b> ore. Il prodotto v · t è sempre ${d}.`});
lav('for-triangle','Copri la lettera che vuoi ricavare.',[scelta('c','copri',['niente','d','v','t'])],
  (g,{c})=>{const m=g.w/2,h=[15,75,135],w=y=>(y-15)*.8;g.add(`<path d="M${m} 10L${m+100} 140H${m-100}z" class="q1"/>`).linea(m-w(77),77,m+w(77),77,'rg').linea(m,77,m,140,'rg');[['d',m,60,1],['v',m-42,118,2],['t',m+42,118,3]].forEach(([s,x,y,k])=>c==k?g.add(`<circle cx="${x}" cy="${y-6}" r="17" class="q3"/>`):g.testo(x,y,s,'lab'));return['Il triangolo contiene d = vt.','d coperta: restano v e t affiancate, <b>d = vt</b>.','v coperta: resta d sopra t, <b>v = d/t</b>.','t coperta: resta d sopra v, <b>t = d/v</b>.'][c]},95);
tabella('for-temp-table','La regola rapida 2C + 30 quanto sbaglia?',4,[cur('a','prima colonna',-20,40,0,10)],
  (g,{a})=>{tab(g,['C','1,8C + 32','2C + 30','errore'],N(0,3).map(i=>{const c=a+10*i;return[c,1.8*c+32,2*c+30,.2*c-2].map(x=>de(x))}),i=>a+10*i==10,3.2);return'La regola rapida è esatta solo per <b>C = 10</b>. L’errore cresce di 2 gradi ogni 10 °C.'});
piano('for-temp-graph','Leggi il grafico al contrario.',{x:[-20,110],y:[0,230],libero:1,nx:'C',ny:'F',campi:[cur('f','F',14,212,86,9)],disegna:(g,{f})=>{const c=(f-32)/1.8;g.retta(1.8,32,'c1').seg(0,f,c,f,'tratt').seg(c,f,c,0,'tratt').punto(c,f,'man',7);return`F = ${f}: vai alla retta, poi all’asse C. <b>C = ${de(c)}</b>.`}});
piano('for-taxi-graph','Dal costo ai chilometri.',{x:[0,11],y:[0,25],libero:1,nx:'k',ny:'C',campi:[cur('c','costo C (euro)',3,23,19,2)],disegna:(g,{c})=>{conPunti(g,k=>3+2*k,0,10,'p1');const k=(c-3)/2;g.seg(0,c,k,c,'tratt').seg(k,c,k,0,'tratt').punto(k,c,'man',8);return`k = (${c} − 3) : 2 = <b>${de(k)} km</b>.`}});
pari('for-trapezium','Cambia i lati paralleli e l’altezza.',[-1,18],[-1,7],230,[cur('a','a',1,8,4),cur('b','b',1,9,8),cur('h','h',1,6,3),scelta('d','copia capovolta',['no','sì'])],
  (g,{a,b,h,d})=>{const s=(b-a)/2;g.poli([[0,0],[b,0],[b-s,h],[s,h]],'q1');if(d)g.poli([[b,0],[b+a,0],[b+a+s,h],[b-s,h]],'q3');g.testo(g.X(b/2),g.Y(0)+18,`b = ${b}`,'tk').testo(g.X(b/2),g.Y(h)-7,`a = ${a}`,'tk');return d?`Le due copie formano un parallelogramma di base ${a+b} e altezza ${h}: area ${(a+b)*h}, il doppio di <b>${de((a+b)*h/2)}</b>.`:`A = (${a} + ${b}) · ${h} : 2 = <b>${de((a+b)*h/2)}</b>.`});

// ---- Capitolo 12: quante soluzioni? ----
{const E=[['2x + 3','5',2,3,0,5],['2x + 3','2x + 5',2,3,2,5],['2(x + 3)','2x + 6',2,6,2,6]],V=E.map(e=>`${e[0]} = ${e[1]}`),R=['Una soluzione: <b>x = 1</b>.','<b>Nessuna soluzione</b>: a destra ci sono sempre 2 unità in più.','<b>Ogni numero</b> è una soluzione: i due membri sono identici.'];
bilancia('how-opening','Cambia x: quando c’è equilibrio?',[scelta('e','equazione',V),cur('x','x',0,5,2,.5)],
  (g,{e,x})=>{const[,,a,b,c,d]=E[e];return`${esito(bil(g,[a,b],[c,d],x))} ${R[e]}`});
tabella('how-tables','Quante colonne uguali?',3,[scelta('e','equazione',V),cur('p','prima colonna',-10,10,-1)],
  (g,{e,p})=>{const[s,t,a,b,c,d]=E[e];tab(g,['x',s,t],N(p,p+4).map(x=>[x,a*x+b,c*x+d].map(mig)),i=>a*(p+i)+b==c*(p+i)+d,2.7);return R[e]})}
piano('how-lines','Muovi la seconda retta.',{x:[-4,5],y:[-4,12],libero:1,campi:[cur('m','pendenza',-2,3,2,.5),cur('q','intercetta',-3,8,5)],disegna:(g,{m,q})=>{g.retta(2,3,'c1').retta(m,q,m==2&&q==3?'tratt':'c2');if(m==2)return q==3?'Una sola retta: 2x + 3 = 2x + 3 è vera per <b>ogni numero</b>.':'Rette parallele: <b>nessuna soluzione</b>.';const x=(q-3)/(2-m),y=2*x+3;if(x>=-4&&x<=5&&y>=-4&&y<=12)g.punto(x,y,'man',7);return`Si incontrano in un punto: <b>una soluzione</b>, x = ${fr(x)}.`}});
pari('how-area','Due modi di scrivere la stessa area.',[-1,11],[-1,3],150,[cur('x','x',.5,7,4,.5)],
  (g,{x})=>{g.rett(0,0,x,2,'q1','2x').rett(x,0,3,2,'q3','6').quo(0,x,0,'x').quo(x,x+3,0,'3').testo(g.X(0)-12,g.Y(1)+5,2,'lab');return`2(x + 3) = 2 · ${de(x+3)} = <b>${de(2*x+6)}</b> e 2x + 6 = <b>${de(2*x+6)}</b>, per ogni x.`});
bilancia('how-axb','ax = b: cambia a, b e x.',[cur('a','a',0,4,3),cur('b','b',0,12,12),cur('x','x',0,6,2)],
  (g,{a,b,x})=>{const k=bil(g,[a,0],[0,b],x);return`${esito(k)} ${a?`Una soluzione: x = <b>${fr(b/a)}</b>.`:b?'0x non può valere '+b+': <b>nessuna soluzione</b>.':'0x = 0: <b>ogni numero</b> va bene.'}`});
lav('how-decide','Segui le due domande per ax = b.',[cur('a','a',-3,3,0),cur('b','b',-5,5,2)],
  (g,{a,b})=>{const w=g.w,Q=(x,y,s,o,l=86)=>quadro(g,x-l/2,y,l,32,o?'q4':'q0',s,'tk'),r=a?0:b?2:1;Q(w/2,6,'a ≠ 0?',1);punta(g,w/2-20,38,w*.17,112);punta(g,w/2+20,38,w*.66,60);g.testo(w*.26,72,'sì','tk').testo(w*.68,50,'no','tk');Q(w*.66,60,'b = 0?',!a);punta(g,w*.62,92,w*.5,112);punta(g,w*.7,92,w*.83,112);g.testo(w*.5,100,'sì','tk').testo(w*.85,102,'no','tk');const l=w*.3;Q(w*.17,112,'x = b/a',r==0,l);Q(w*.5,112,'ogni numero',r==1,l);Q(w*.83,112,'nessuna',r==2,l);return`${mig(a)}x = ${mig(b)}: ${a?`una soluzione, <b>x = ${fr(b/a)}</b>.`:b?'<b>nessuna soluzione</b>.':'<b>ogni numero</b> è una soluzione.'}`},100);
tabella('how-reduce','Porta ax + b = cx + d alla forma ax = b.',3,[cur('a','a',-5,5,2),cur('b','b',-9,9,3),cur('c','c',-5,5,2),cur('d','d',-9,9,5)],
  (g,{a,b,c,d})=>{const A=a-c,B=d-b;tab(g,['equazione','forma','soluzioni'],[[`${li(a,b)} = ${li(c,d)}`],[`${A?co(A,'x'):'0x'} = ${mig(B)}`],[A?`x = ${fr(B/A)}`:B?'nessuna':'ogni numero']].reduce((s,x)=>[s[0].concat(x)],[[]]),()=>0,3);return A?'Il coefficiente non è 0: <b>una soluzione</b>.':B?'0 volte x non può dare un numero diverso da 0: <b>nessuna soluzione</b>.':'I due membri sono identici: <b>ogni numero</b>.'});
linea('how-zero','Moltiplica i due membri di x + 1 = 4.',[-5,8],[cur('k','moltiplica per',-2,2,1)],
  (g,{k})=>{k?tratto(g,3,3,0,1,1):tratto(g,null,null,0);return k?'L’unica soluzione resta <b>3</b>.':no('0 = 0 è vera per ogni numero: la soluzione 3 si perde in mezzo a tutte le altre.')});
tabella('how-divide','x² = 3x: che cosa si perde dividendo per x?',3,[scelta('e','equazione',['x² = 3x','x = 3 (diviso x)']),cur('p','prima colonna',-5,8,-1)],
  (g,{e,p})=>{const f=x=>e?[x,3]:[x*x,3*x];tab(g,['x',e?'x':'x²',e?'3':'3x'],N(p,p+5).map(x=>[x,...f(x)].map(mig)),i=>{const[a,b]=f(p+i);return a==b},2);return e?no('Resta solo x = 3: la soluzione 0 è andata persa.'):'Vera per <b>x = 0</b> e <b>x = 3</b>.'});
linea('how-square','Eleva al quadrato i due membri di x = a.',[-7,7],[cur('a','a',-6,6,3),scelta('q','equazione',['x = a','x² = a²'])],
  (g,{a,q})=>{tratto(g,a,a,0,1,1);if(q&&a){g.punto(-a,0,'p3',7)}return q?a?`x² = ${a*a} ha due soluzioni: ${mig(a)} e la <b>soluzione aggiunta ${mig(-a)}</b>.`:'x² = 0 ha una sola soluzione: 0.':`x = ${mig(a)} ha una soluzione.`});
piano('how-parabola','Quante volte la retta orizzontale incontra la curva?',{x:[-4,4],y:[-3,12],libero:1,campi:[scelta('f','curva',['y = x','y = x²'],1),cur('h','altezza h',-3,12,9)],disegna:(g,{f,h})=>{f?g.curva(x=>x*x,-4,4,'c1'):g.retta(1,0,'c1');g.retta(0,h,'c2');const S=f?h<0?[]:h?[-Math.sqrt(h),Math.sqrt(h)]:[0]:[h];S.filter(x=>Math.abs(x)<=4).forEach(x=>g.punto(x,h,'man',7));return`${f?'x²':'x'} = ${mig(h)}: <b>${['nessuna soluzione','una soluzione','due soluzioni'][S.length]}</b>${S.length?`, x = ${S.map(x=>mig(x)).join(' e x = ')}`:''}.`}});
piano('how-param-lines','La retta y = ax incontra y = 6?',{x:[-7,7],y:[-3,9],libero:1,campi:[cur('a','a',-4,4,2,.5)],disegna:(g,{a})=>{g.retta(0,6,'c2').retta(a,0,'c1');if(!a)return'Per a = 0 la retta è l’asse x: <b>nessuna soluzione</b>.';const x=6/a;if(Math.abs(x)<=7)g.punto(x,6,'man',7);return`${co(a,'x')} = 6 per <b>x = ${fr(x)}</b>${Math.abs(x)>7?', fuori dal disegno':''}.`}});
tabella('how-param-table','(k − 2)x = k − 2: scorri i valori di k.',3,[cur('p','prima colonna',-8,8,0)],
  (g,{p})=>{tab(g,['k','k − 2','x'],N(p,p+4).map(k=>[mig(k),mig(k-2),k==2?'tutti':1]),i=>p+i==2,2);return p<=2&&p+4>=2?'Per k = 2 l’equazione è 0x = 0: <b>ogni numero</b>. Per gli altri k, x = 1.':'Qui k − 2 non è 0, quindi <b>x = 1</b>.'});
