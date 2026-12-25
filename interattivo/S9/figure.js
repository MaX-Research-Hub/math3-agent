// Figure interattive di S9, Rapporti e proporzioni. Il nome è quello della figura del libro che sostituiscono.
const de=(x,d=2)=>{const s=it(x,d);return/,/.test(s)?s.replace(/,?0+$/,''):s};
const mig=x=>{const s=de(x),[a,b]=s.split(',');return(a.length>4?a.replace(/\B(?=(\d{3})+$)/g,'\u00a0'):a)+(b?','+b:'')};
const cur=(k,n,a,b,v,s=1,f=x=>mig(x))=>({k,n,a,b,v,s,f});
const scelta=(k,n,voci,v=0)=>cur(k,n,0,voci.length-1,v,1,x=>voci[x]);
const no=s=>`<b class="no">${s}</b>`,si=s=>`<b class="si">${s}</b>`,pc=x=>de(x)+'%';
const N=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const una=(n,s,p)=>`${mig(n)} ${n==1?s:p}`;
// rapporto a : b ridotto ai minimi termini (a e b interi)
const rid=(a,b)=>{const g=mcd(a,b)||1;return`${a/g} : ${b/g}`};
const graf=(id,t,x,y,campi,disegna,o={})=>piano(id,t,{x,y,libero:1,campi,disegna,...o});
// foglio largo quanto la pagina e foglio a scala uguale nelle due direzioni
const largo=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,fisso:1,stira:1,campi,disegna,...o});
const pari=(id,t,x,y,alto,campi,disegna,o={})=>foglio(id,t,{x,y,alto,ml:14,mr:14,campi,disegna,...o});
const est=(g,x,y,s,k='tk',a='middle')=>g.testo(g.X(x),g.Y(y)+5,s,k,a);
const vert=(g,x,k='tratt')=>g.seg(x,g.d[2],x,g.d[3],k);
const punti=(g,P,k='p1',r=5)=>{P.forEach(p=>g.punto(p[0],p[1],k,r));return g};
// freccia curva da x=a a x=b, con una scritta: sopra (h > 0) o sotto (h < 0)
const freccia=(g,a,b,y,s,h=20)=>{const A=g.X(a),B=g.X(b),Y=g.Y(y),c=(A+B)/2,d=B>A?1:-1,q=h>0?-1:1;
  g.add(`<path d="M${A.toFixed(1)} ${Y.toFixed(1)}Q${c.toFixed(1)} ${(Y-2*h).toFixed(1)} ${B.toFixed(1)} ${Y.toFixed(1)}" class="c rg" style="fill:none"/><path d="M${B.toFixed(1)} ${Y.toFixed(1)}l${-9*d} ${q*3}l${4*d} ${q*7}z" fill="var(--ink)"/>`);return g.testo(c,Y-h+(h>0?-6:17),s,'lab')};
// fila di n caselle uguali che comincia in x
const fila=(g,x,y,n,k,s='',w=1,h=.8)=>{N(0,n-1).forEach(i=>g.rett(x+i*w,y,w,h,k,typeof s=='function'?s(i):s));return g};
// tabella (o.su, o.giu: spazio per le frecce sopra e sotto): righe con un nome, colonne C; ev = colonna in evidenza
const tab=(g,R,C,ev=-1,nw=2.6,y=0)=>{const w=(10-nw)/C.length;R.forEach((n,r)=>{const b=y+R.length-1-r;est(g,0,b+.5,n,'tk','start');C.forEach((c,i)=>g.rett(nw+i*w,b,w,1,i==ev?'q4':r%2?'q3':'q1',c[r]))});return i=>nw+(i+.5)*w};
const tabella=(id,t,R,campi,disegna,o={})=>{const{su=1,giu=0}=o;return largo(id,t,[0,10],[giu?-1:-.2,R+(su?1:.2)],44*(R+(su?1:.2)+(giu?1:.2)),campi,disegna)};
// due rette parallele con lo 0 allineato: sopra le tacche T, sotto f(tacca)
const rette=(g,T,f,M,o={})=>{const{yt=1.4,yb=.6,fs=mig,fg=mig,a=.3,b=9.7}=o,X=x=>a+(b-a)*x/M,st=T.length>1?(g.X(X(T[1]))-g.X(X(T[0]))):99,l=Math.max(...T.map(x=>Math.max(String(fs(x)).length,String(fg(f(x))).length)))*7.6+6,q=Math.ceil(l/st);
  g.seg(a,yt,b,yt,'rg').seg(a,yb,b,yb,'rg');T.forEach((x,i)=>{const p=g.X(X(x));for(const[y,s,d]of[[yt,fs(x),-11],[yb,fg(f(x)),22]]){g.linea(p,g.Y(y)-5,p,g.Y(y)+5,'rg');if(i%q==0)g.testo(p,g.Y(y)+d,s,'tk')}});return X};
// doppia retta dei numeri con una coppia che scorre. o: M massimo, p passo delle tacche, k rapporto (numero o funzione di v), su e giu nomi, x cursore, altri cursori, L lettura
const doppia=(id,t,o)=>largo(id,t,[0,10],[0,2],166,[o.x,...(o.campi||[])],(g,v)=>{const k=typeof o.k=='function'?o.k(v):o.k,f=x=>k*x,x=v[o.x.k],T=[];for(let i=0;i*o.p<=o.M+1e-9;i++)T.push(+(i*o.p).toFixed(6));
  g.testo(14,16,o.su,'tk se','start').testo(14,g.h-6,typeof o.giu=='function'?o.giu(v):o.giu,'tk ta','start');const X=rette(g,T,f,o.M,{yt:1.35,yb:.65,...o});g.seg(X(x),1.35,X(x),.65,'c2');g.punto(X(x),1.35,'man',7).punto(X(x),.65,'man',7);return o.L(x,f(x),v)});
// barra delle percentuali: percentuali sopra, valori sotto, parte colorata fino a p; m = percentuale massima
const barra=(g,p,W,o={})=>{const{m=100,y=.6,h=.8,k='q1',pas=10,base=0,kb='q3',u=mig}=o,X=x=>.3+9.4*x/m;g.rett(X(0),y,X(100)-X(0),h,'q0');if(base)g.rett(X(0),y,X(Math.min(base,p))-X(0),h,k),(p>base&&g.rett(X(base),y,X(p)-X(base),h,kb));else g.rett(X(0),y,X(p)-X(0),h,k);
  const st=g.X(X(pas))-g.X(X(0)),q=[1,2,5,10].find(q=>st*q>=44)||10;for(let i=0;i*pas<=m+1e-9;i++){const x=g.X(X(i*pas));g.linea(x,g.Y(y+h)-6,x,g.Y(y+h),'rg').linea(x,g.Y(y),x,g.Y(y)+6,'rg');if(i%q==0)g.testo(x,g.Y(y+h)-11,i*pas+'%','tk').testo(x,g.Y(y)+22,u(W*i*pas/100),'tk')}return X};
const perc=(id,t,campi,disegna,o={})=>largo(id,t,[0,10],[0,2],150,campi,disegna,o);
// quadrato di 100 quadretti con i primi n colorati, dall'angolo in alto a sinistra
const griglia=(g,x,n,k='q1')=>{for(let i=0;i<100;i++)g.rett(x+i%10,9-Math.floor(i/10),1,1,i<n?k:'q0');return g};
const cento=(id,t,m,campi,disegna)=>pari(id,t,[0,m*11-1],[0,10],m>1?190:260,campi,disegna);

largo('front-three-tools','La stessa ricetta in tabella e su due rette.',[0,10],[0,6],250,[cur('n','dosi',1,4,2)],
  (g,{n})=>{tab(g,['uova','tazze'],N(1,4).map(i=>[2*i,3*i]),n-1,2.6,4);const X=rette(g,[0,2,4,6,8],x=>1.5*x,8,{yt:2,yb:1});g.seg(X(2*n),2,X(2*n),1,'c2').punto(X(2*n),2,'man',7).punto(X(2*n),1,'man',7);return`${una(n,'dose','dosi')}: <b>${2*n} uova e ${3*n} tazze</b>. Sul grafico è il punto (${2*n}; ${3*n}).`});

// ---- Capitolo 1: rapporti ----
pari('rat-opening','Quante dosi prepari?',[0,20],[0,5],150,[cur('n','dosi',1,5,3)],
  (g,{n})=>{N(0,n-1).forEach(i=>{const x=4*i;g.rett(x+.1,0,3.8,4.6,'q0');N(0,2).forEach(j=>g.rett(x+.45+j*1.05,2.6,.95,1.3,'q1'));N(0,1).forEach(j=>g.punto(x+1.3+j*1.4,1.2,'p3',Math.min(11,g.w/50)))});return`${una(n,'dose','dosi')}: <b>${3*n} tazze</b> di farina e <b>${2*n} uova</b>. Sempre 3 tazze ogni 2 uova.`});
pari('rat-beads','Allunga la collana.',[0,10],[0,4],160,[cur('n','giri dello schema',1,8,4)],
  (g,{n})=>{N(0,5*n-1).forEach(i=>g.punto(i%10+.5,3.5-Math.floor(i/10),i%5<3?'p1':'p3',Math.min(15,g.w/30)));return`${una(n,'giro','giri')}: <b>${3*n} perle scure</b> e <b>${2*n} chiare</b>. Il rapporto ${3*n} : ${2*n} è sempre 3 : 2.`});
largo('rat-bars','Il numero di caselle non cambia, cambia il loro valore.',[0,10],[0,2],130,[cur('n','valore di una casella',1,8,3)],
  (g,{n})=>{est(g,0,1.5,'farina','tk','start');est(g,0,.5,'uova','tk','start');fila(g,2.6,1.1,3,'q1',n,2.3);fila(g,2.6,.1,2,'q3',n,2.3);return`Farina 3 × ${n} = <b>${3*n} tazze</b>, uova 2 × ${n} = <b>${2*n}</b>. Il rapporto è 3 : 2.`});
pari('rat-compare','Un albero di 12 m e un palo: due confronti.',[0,12],[0,12.4],280,[cur('p','altezza del palo (m)',1,12,4),scelta('m','confronto',['per differenza','per rapporto'],1)],
  (g,{p,m})=>{g.rett(1,0,2,12,'q4');est(g,2,6,'12 m','lab');if(m){let y=0,i=0;while(y<12-1e-9){const h=Math.min(p,12-y);g.rett(6,y,2,h,i?'q2':'q1',i?'':p+' m');y+=h;i++}return`12 : ${p} = <b>${rid(12,p)}</b>. L’albero è alto <b>${de(12/p)} ${p==12?'volta':'volte'}</b> il palo.`}g.rett(6,0,2,p,'q1',p+' m').rett(6,p,2,12-p,'q0',12-p?12-p+' m':'');return`12 − ${p} = <b>${12-p} m</b>: ${p==12?'sono alti uguale':'l’albero supera il palo di '+(12-p)+' m'}.`});
largo('rat-paint','Mescola blu e giallo.',[0,10],[0,3],170,[cur('b','caselle di blu',1,6,2),cur('y','caselle di giallo',1,6,3)],
  (g,{b,y})=>{const w=10/12;fila(g,0,2.1,b,'q1','',w);fila(g,0,1.15,y,'q3','',w);const s=10/(b+y);fila(g,0,.1,b,'q1','',s);fila(g,b*s,.1,y,'q3','',s);return`Blu e giallo stanno come <b>${b} : ${y}</b>${mcd(b,y)>1?', cioè '+rid(b,y):''}. Il blu è <b>${b}/${b+y}</b> della vernice, il giallo ${y}/${b+y}.`});
pari('rat-class','28 studenti: quante ragazze?',[0,7],[0,4],180,[cur('r','ragazze',0,28,12)],
  (g,{r})=>{N(0,27).forEach(i=>g.add(`<circle cx="${g.X(i%7+.5).toFixed(1)}" cy="${g.Y(3.5-Math.floor(i/7)).toFixed(1)}" r="${Math.min(15,g.w/26).toFixed(1)}" ${i<r?'class="p1"':'fill="none" stroke="var(--ta)" stroke-width="3"'}/>`));const m=28-r;return`Ragazze e ragazzi: ${r} : ${m}${r&&m?` = <b>${rid(r,m)}</b>`:''}. Ragazze e totale: ${r} : 28 = <b>${rid(r,28)}</b>.`});
largo('rat-order','Più succo o più acqua?',[0,10],[0,2],130,[cur('a','bicchieri di succo',1,5,1),cur('b','bicchieri di acqua',1,5,4)],
  (g,{a,b})=>{est(g,0,1.5,'succo','tk','start');est(g,0,.5,'acqua','tk','start');fila(g,2.2,1.1,a,'q3','',1.5);fila(g,2.2,.1,b,'q1','',1.5);return`Succo e acqua: <b>${a} : ${b}</b>. Acqua e succo: ${b} : ${a}. ${a==b?'Qui l’ordine non cambia niente, perché i due numeri sono uguali.':a<b?'Il succo è meno dell’acqua: bevanda leggera.':'Il succo è più dell’acqua: bevanda forte.'}`},{bottoni:[['Scambia i numeri',F=>F.set({a:F.v.b,b:F.v.a})]]});
largo('rat-units','Un bastoncino e una corda di 2 m.',[0,200],[0,3],140,[cur('c','bastoncino (cm)',10,100,50,10)],
  (g,{c})=>{g.rett(0,2,c,.5,'q3');for(let x=c;x<200-1e-9;x+=c)g.rett(x,2,Math.min(c,200-x),.5,'q0');g.seg(0,1.5,200,1.5,'c1');g.seg(0,.6,200,.6,'rg');N(0,4).forEach(i=>{const x=g.X(i*50);g.linea(x,g.Y(.6)-5,x,g.Y(.6)+5,'rg').testo(clamp(x,14,g.w-14),g.Y(.6)+21,i*50,'tk')});return`Nella stessa unità: ${c} cm e 200 cm, cioè ${c} : 200 = <b>${rid(c,200)}</b>. ${no(`Non ${c} : 2`)}: sarebbero centimetri e metri mescolati.`});
largo('rat-concrete','Quanti secchi per il calcestruzzo?',[0,10],[0,3],170,[cur('t','secchi in tutto',6,60,12,6)],
  (g,{t})=>{const c=t/6;['cemento','sabbia','ghiaia'].forEach((s,i)=>{est(g,0,2.5-i,s,'tk','start');fila(g,2.8,2.1-i,i+1,['q2','q3','q1'][i],c,2.2)});return`6 caselle fanno ${t} secchi: una casella vale ${t} ÷ 6 = ${c}. Cemento <b>${c}</b>, sabbia <b>${2*c}</b>, ghiaia <b>${3*c}</b>.`});
largo('rat-share','Dividi gli adesivi in un dato rapporto.',[0,10],[0,2],130,[cur('a','parti di Mai',1,6,3),cur('b','parti di Leo',1,6,4),cur('c','valore di una casella',1,12,5)],
  (g,{a,b,c})=>{est(g,0,1.5,'Mai','tk','start');est(g,0,.5,'Leo','tk','start');fila(g,1.3,1.1,a,'q1',c,1.4);fila(g,1.3,.1,b,'q3',c,1.4);return`${(a+b)*c} adesivi in ${a+b} caselle: ${(a+b)*c} ÷ ${a+b} = ${c}. Mai ne ha ${a} × ${c} = <b>${a*c}</b>, Leo ${b} × ${c} = <b>${b*c}</b>.`});
largo('rat-share-known','Il totale non c’è: quante caselle conosci?',[0,10],[0,2],130,[scelta('s','problema',['5 : 3, Mai ne ha di più','2 : 5, la parte di Mai'],0),cur('q','quantità nota',2,24,12,2)],
  (g,{s,q})=>{const a=s?2:5,b=s?5:3,c=q/2;est(g,0,1.5,'Mai','tk','start');est(g,0,.5,'Leo','tk','start');fila(g,1.5,1.1,s?2:3,s?'q4':'q1',c,1.6);if(!s)fila(g,1.5+3*1.6,1.1,2,'q4',c,1.6);fila(g,1.5,.1,b,'q3',c,1.6);return`Le 2 caselle verdi valgono ${q}: una casella vale <b>${c}</b>. Mai ha ${a} × ${c} = <b>${a*c}</b>, Leo ${b} × ${c} = <b>${b*c}</b>.`});

// ---- Capitolo 2: rapporti uguali e tabelle ----
largo('eqr-opening','Prepara una brocca e confrontala con la brocca A.',[0,10],[0,2],130,[cur('s','tazze di sciroppo',1,6,3),cur('w','tazze di acqua',1,8,5)],
  (g,{s,w})=>{est(g,0,1.5,'A','lab','start');est(g,0,.5,'tua','lab','start');const l=8.6,x=1.4;fila(g,x,1.1,2,'q2','',l/5);fila(g,x+2*l/5,1.1,3,'q1','',l/5);const u=l/(s+w);fila(g,x,.1,s,'q2','',u);fila(g,x+s*u,.1,w,'q1','',u);g.seg(x+.4*l,0,x+.4*l,2,'tratt');const d=5*s-2*(s+w);return`Nella brocca A lo sciroppo è 2/5 = 0,4 del totale. Nella tua è ${s}/${s+w} ${Math.abs(s/(s+w)-+(s/(s+w)).toFixed(2))<1e-9?'=':'≈'} ${de(s/(s+w))}: ${d>0?'<b>è più dolce</b>':d<0?'<b>è meno dolce</b>':si('ha lo stesso sapore')}.`});
largo('eqr-same-mix','Taglia ogni casella in parti uguali.',[0,10],[0,2],130,[cur('n','parti per casella',1,6,2)],
  (g,{n})=>{for(const[y,k,c]of[[1.1,2,'q2'],[.1,3,'q1']]){fila(g,2.6,y,k*n,c,'',2.4/n);N(0,k).forEach(i=>g.seg(2.6+i*2.4,y,2.6+i*2.4,y+.8,'c3'))}est(g,0,1.5,'sciroppo','tk','start');est(g,0,.5,'acqua','tk','start');return`${2*n} pezzi di sciroppo e ${3*n} di acqua: <b>${2*n} : ${3*n}</b> è la stessa miscela di 2 : 3.`});
largo('eqr-add-same','E se aggiungi lo stesso numero ai due termini?',[0,10],[0,2],130,[cur('k','tazze aggiunte a tutti e due',0,8,2)],
  (g,{k})=>{const a=2+k,b=3+k,u=10/(a+b);fila(g,0,1.1,2,'q2','',2);fila(g,4,1.1,3,'q1','',2);fila(g,0,.1,a,'q2','',u);fila(g,a*u,.1,b,'q1','',u);g.seg(4,0,4,2,'tratt');return k?`2 : 3 diventa ${a} : ${b}. Lo sciroppo passa da 2/5 a <b>${a}/${a+b}</b> del totale: ${no('la miscela cambia')}.`:'Con 0 tazze aggiunte la miscela è ancora 2 : 3.'});
largo('eqr-gcf','12 ragazze e 18 ragazzi in gruppi uguali.',[0,18],[0,2],110,[cur('d','persone per gruppo',1,9,6)],
  (g,{d})=>{fila(g,0,1.1,12,'q1');fila(g,0,.1,18,'q3');const k=12%d==0&&18%d==0;for(const[y,n]of[[1.1,12],[.1,18]])for(let i=0;i<=n;i+=d)g.seg(i,y-.08,i,y+.88,'c2');return k?`${12/d} gruppi e ${18/d} gruppi: 12 : 18 = <b>${12/d} : ${18/d}</b>. ${d==6?si('Sei è il massimo comun divisore: il rapporto è ai minimi termini.'):'Si può ancora ridurre con gruppi più grandi.'}`:`${d} ${no('non divide sia 12 sia 18')}: qualcuno resta fuori dai gruppi.`});
{const D=[[1.5,2,'1,5 : 2'],[.5,.75,'1/2 : 3/4'],[1.2,.8,'1,2 : 0,8']];
tabella('eqr-decimals','Per quale numero moltiplichi per avere due interi?',2,[scelta('s','rapporto',D.map(d=>d[2]),0),cur('n','moltiplica per',1,10,2)],
  (g,{s,n})=>{const[a,b]=D[s],c=a*n,d=b*n,X=tab(g,['primo','secondo'],[[de(a),de(b)],[de(c),de(d)]],1),k=[c,d].every(z=>Math.abs(z-Math.round(z))<1e-9);freccia(g,X(0),X(1),2,'× '+n);return k?`${si('Tutti e due interi')}: ${de(c)} : ${de(d)}${mcd(Math.round(c),Math.round(d))>1?`, cioè <b>${rid(Math.round(c),Math.round(d))}</b>`:''}.`:`${de(c)} : ${de(d)}: ${no('non sono ancora due numeri interi')}.`})}
tabella('eqr-table','Quante uova? Un salto porta alla nuova colonna.',2,[cur('u','uova',1,20,8)],
  (g,{u})=>{const X=tab(g,['uova','tazze'],[[2,3],[u,de(1.5*u)]],0),s=u%2?(u==1?'÷ 2':'× '+de(u/2)):'× '+u/2;freccia(g,X(0),X(1),2,s);freccia(g,X(0),X(1),0,s,-20);return`2 : 3 = ${u} : ${de(1.5*u)}. Per ${una(u,'uovo','uova')} servono <b>${de(1.5*u)} tazze</b> di farina.`},{giu:1});
tabella('eqr-add-columns','Somma due colonne.',2,[cur('m','prima colonna: 2 : 3 per',1,6,2),cur('n','seconda colonna: 2 : 3 per',1,6,3)],
  (g,{m,n})=>{const X=tab(g,['uova','tazze'],[[2*m,3*m],[2*n,3*n],[2*(m+n),3*(m+n)]],2);est(g,(X(0)+X(1))/2,2.4,'+','lab');est(g,(X(1)+X(2))/2,2.4,'=','lab');return`${2*m} + ${2*n} = ${2*(m+n)} e ${3*m} + ${3*n} = ${3*(m+n)}. Anche <b>${2*(m+n)} : ${3*(m+n)}</b> = 2 : 3.`});
tabella('eqr-build-up','4 penne costano 10 monete: componi il numero che vuoi.',2,[cur('p','penne',1,15,14)],
  (g,{p})=>{const C=[8,4,2,1].filter(k=>p&k),X=tab(g,['penne','monete'],[...C.map(k=>[k,de(2.5*k)]),[p,de(2.5*p)]],C.length);return C.length>1?`${C.join(' + ')} = ${p} penne: ${C.map(k=>de(2.5*k)).join(' + ')} = <b>${de(2.5*p)} monete</b>.`:`${una(p,'penna costa','penne costano')} <b>${de(2.5*p)} monete</b>: basta raddoppiare o dimezzare la coppia 4 e 10.`},{su:0});
largo('eqr-values','Il valore di un rapporto è un punto.',[0,1],[0,2],120,[cur('a','primo termine',1,10,4),cur('b','secondo termine',1,10,6)],
  (g,{a,b})=>{g.seg(0,1,1,1,'rg');N(0,10).forEach(i=>{const x=g.X(i/10);g.linea(x,g.Y(1)-5,x,g.Y(1)+5,'rg');if(g.w>520||i%2==0)g.testo(x,g.Y(1)+22,de(i/10),'tk')});[[.6,'3 : 5'],[2/3,'2 : 3']].forEach(([x,s],i)=>g.punto(x,1,'p1',6).testo(g.X(x)+(i?18:-18),g.Y(1)-13,s,'tk'));const r=a/b;if(r<=1)g.punto(r,1,'man',8);return`${a} : ${b} ha valore ${a} ÷ ${b} ${Math.abs(r-+r.toFixed(2))<1e-9?'=':'≈'} <b>${de(r)}</b>. ${Math.abs(r-2/3)<1e-9?si('È lo stesso punto di 2 : 3: i rapporti sono equivalenti.'):Math.abs(r-.6)<1e-9?si('È lo stesso punto di 3 : 5.'):r>1?'È maggiore di 1 e sta fuori dal disegno.':r<.6?'Sta prima di 3 : 5.':r<2/3?'Sta tra 3 : 5 e 2 : 3.':'Sta dopo 2 : 3.'}`},{ml:22,mr:22});
largo('eqr-common-term','Porta le due brocche allo stesso sciroppo.',[0,20],[0,4.4],230,[cur('m','brocca A: 2 : 3 per',1,6,1),cur('n','brocca B: 3 : 5 per',1,4,1)],
  (g,{m,n})=>{const u=17.4/20;est(g,0,3.4,'A','lab','start');est(g,0,1,'B','lab','start');fila(g,2.4,3.4,2*m,'q2','',u);fila(g,2.4,2.5,3*m,'q1','',u);fila(g,2.4,1,3*n,'q2','',u);fila(g,2.4,.1,5*n,'q1','',u);const a=2*m,b=3*n;return`A: ${a} : ${3*m}. B: ${b} : ${5*n}. ${a==b?`${si('Stesso sciroppo')}: B ha più acqua (${5*n} contro ${3*m}), quindi <b>B è meno concentrata</b>.`:3*m==5*n?`${si('Stessa acqua')}: A ha più sciroppo, quindi <b>A è più concentrata</b>.`:'Cerca due numeri di sciroppo uguali.'}`});
pari('eqr-cross','2 : 3 = 4 : d. Quando i due prodotti sono uguali?',[0,16],[0,4],170,[cur('d','d',1,10,6)],
  (g,{d})=>{N(0,1).forEach(r=>fila(g,0,r,d,'q1','',1,1));N(0,2).forEach(r=>fila(g,11.5,r,4,'q3','',1,1));return`Estremi: 2 × ${d} = <b>${2*d}</b>. Medi: 3 × 4 = <b>12</b>. ${d==6?si('Uguali: 2 : 3 = 4 : 6 è una proporzione.'):no('Diversi: non è una proporzione.')}`});
tabella('eqr-missing','3 tazze di sciroppo ogni 5 di acqua: trova il termine mancante.',2,[cur('w','tazze di acqua',5,60,40,5)],
  (g,{w})=>{const n=w/5,X=tab(g,['sciroppo','acqua'],[[3,5],[3*n,w]],1,3);freccia(g,X(0),X(1),2,'× '+n);freccia(g,X(0),X(1),0,'× '+n,-20);return`Da 5 a ${w} si moltiplica per ${n}: lo sciroppo è 3 × ${n} = <b>${3*n} tazze</b>.`},{giu:1});

// ---- Capitolo 3: valori unitari ----
{const conv=(p)=>p/8<9?`<b>Conviene la confezione da 8</b>`:p==72?'<b>Costano uguale</b>':`<b>Conviene la confezione da 6</b>`;
largo('urt-opening','Cambia il prezzo della confezione grande.',[0,10],[0,2],130,[cur('p','prezzo di 8 vasetti',48,88,64,4)],
  (g,{p})=>{fila(g,0,1.1,6,'q1',9,1.2);fila(g,0,.1,8,'q3',de(p/8),1.2);return`6 vasetti a 54: 9 l’uno. 8 vasetti a ${p}: ${p} ÷ 8 = ${de(p/8)} l’uno. ${conv(p)}.`})}
pari('urt-tap','Apri il rubinetto.',[0,10],[0,6.2],240,[cur('t','minuti',0,6,3,.5)],
  (g,{t})=>{const h=t*4/24*5.6;g.rett(3,0,4,h,'q1');g.seg(3,0,3,6,'rg').seg(7,0,7,6,'rg').seg(3,0,7,0,'rg');N(1,6).forEach(i=>g.seg(6.6,i*5.6/6,7,i*5.6/6,'rg').testo(g.X(7)+10,g.Y(i*5.6/6)+5,4*i+' L','tk','start'));return`In ${una(t,'minuto','minuti')} escono 4 × ${de(t)} = <b>${de(4*t)} litri</b>: il rapporto è 4 litri al minuto.`});
largo('urt-unit-bars','Prima 1 kg, poi quanti ne vuoi.',[0,10],[0,2],130,[cur('p','prezzo di 3 kg',3,30,12,3),cur('n','kg da comprare',1,8,5)],
  (g,{p,n})=>{fila(g,0,1.1,3,'q1',p/3,1.25);fila(g,0,.1,n,'q3',p/3,1.25);return`${p} ÷ 3 = <b>${p/3}</b> al chilogrammo. Per ${n} kg: ${n} × ${p/3} = <b>${n*p/3}</b>.`});
tabella('urt-two-unit-rates','Due valori unitari da una sola coppia.',2,[cur('m','kg',1,8,3),cur('p','prezzo',1,24,12)],
  (g,{m,p})=>{const X=tab(g,['kg','prezzo'],[[de(1),de(p/m)],[m,p],[de(m/p),de(1)]],1);freccia(g,X(1),X(0),2,'÷ '+m);freccia(g,X(1),X(2),0,'÷ '+p,-20);return`<b>${de(p/m)}</b> per 1 kg, oppure <b>${de(m/p)} kg</b> per 1 unità di denaro. I due numeri sono reciproci.`},{giu:1});
largo('urt-common-amount','Porta le confezioni allo stesso numero di vasetti.',[0,48],[0,2],130,[cur('m','confezioni da 6 (54 l’una)',1,8,1),cur('n','confezioni da 8 (64 l’una)',1,6,1)],
  (g,{m,n})=>{fila(g,0,1.1,m,'q1',g.w>420?'54':'',6);fila(g,0,.1,n,'q3','64',8);const a=6*m,b=8*n;return`${a} vasetti a ${54*m}; ${b} vasetti a ${64*n}. ${a==b?`${si('Stesso numero di vasetti')}: le confezioni da 8 costano <b>${54*m-64*n} in meno</b>.`:'Cerca due quantità uguali di vasetti.'}`});
largo('urt-rice','Il prezzo di 1 kg in tre sacchi.',[0,3],[0,22],220,[cur('p','prezzo del sacco da 4 kg',48,84,60,2)],
  (g,{p})=>{const V=[18,16,p/4];V.forEach((v,i)=>{g.rett(i+.2,0,.6,v,v==Math.min(...V)?'q4':'q1',de(v));g.testo(g.X(i+.5),g.Y(0)+19,['1 kg','2,5 kg','4 kg'][i],'tk')});return`4 kg a ${p}: ${p} ÷ 4 = <b>${de(p/4)}</b> al kg. ${p/4<16?'Conviene il sacco da 4 kg.':p/4==16?'I sacchi da 2,5 kg e da 4 kg costano uguale al kg.':'Conviene il sacco da 2,5 kg: il più grande non è sempre il più conveniente.'}`});
largo('urt-per-100g','Il prezzo di 100 g.',[0,500],[0,2],130,[cur('g','grammi del barattolo B',200,500,400,50),cur('p','prezzo di B',20,70,44,1)],
  (g,{g:m,p})=>{const f=(y,M,P,k)=>{for(let i=0;i<M;i+=100){const w=Math.min(100,M-i);g.rett(i,y,w,.8,k,de(P/M*w,1))}};f(1.1,250,30,'q1');f(.1,m,p,'q3');const u=p/m*100;return`A: 30 per 250 g, cioè 12 ogni 100 g. B: ${p} per ${m} g, cioè <b>${de(u)}</b> ogni 100 g. ${Math.abs(u-12)<1e-9?'Costano uguale.':u<12?'Conviene B.':'Conviene A.'}`});
doppia('urt-to-one','La paga è 60 per 5 ore. E per le altre?',{M:10,p:1,k:12,su:'ore',giu:'paga',x:cur('x','ore',0,10,8,.5),L:(x,y)=>`1 ora vale 60 ÷ 5 = 12. ${una(x,'ora','ore')}: ${de(x)} × 12 = <b>${de(y)}</b>.`});
tabella('urt-paint-table','4 L di vernice coprono 30 m². Passa per 1 L.',2,[cur('n','litri',1,20,10)],
  (g,{n})=>{const X=tab(g,['litri','m²'],[[4,30],[1,de(7.5)],[n,de(7.5*n)]],1,2);freccia(g,X(0),X(1),2,'÷ 4');freccia(g,X(1),X(2),2,'× '+n);return`1 L copre 30 ÷ 4 = 7,5 m². ${n} L coprono ${n} × 7,5 = <b>${de(7.5*n)} m²</b>.`});
tabella('urt-fuel','6 L ogni 100 km. Passa per 50 km.',2,[cur('n','km',50,700,350,50)],
  (g,{n})=>{const k=n/50,X=tab(g,['km','litri'],[[100,6],[50,3],[n,3*k]],1,2);freccia(g,X(0),X(1),2,'÷ 2');freccia(g,X(1),X(2),2,'× '+k);return`Per 50 km servono 3 L; ${n} km sono ${una(k,'volta','volte')} 50 km: ${k} × 3 = <b>${3*k} L</b>.`});
tabella('urt-taxi','Quota fissa 3, poi 2 al km: con il doppio dei km il prezzo raddoppia?',2,[cur('d','km della prima corsa',1,12,3)],
  (g,{d})=>{const a=3+2*d,b=3+4*d,X=tab(g,['km','prezzo'],[[d,a],[2*d,b]]);freccia(g,X(0),X(1),2,'× 2');freccia(g,X(0),X(1),0,'non × 2',-20);return`${d} km costano 3 + 2 × ${d} = ${a}; ${2*d} km costano <b>${b}</b>, non 2 × ${a} = ${2*a}. ${no('Non è un rapporto costante')}: la quota fissa si paga una volta sola.`},{giu:1});

// ---- Capitolo 4: velocità ----
largo('spd-opening','Mai a piedi e Leo in bicicletta.',[0,4],[0,3],140,[cur('t','minuti',0,15,12,3)],
  (g,{t})=>{for(const[y,v,k,s]of[[2.3,.08,'p1','Mai'],[1.3,.25,'p3','Leo']]){g.seg(0,y,4,y,'ax');for(let i=0;i<=t;i+=3)g.punto(v*i,y,i==t?'man':k,i==t?7:5);g.testo(g.X(0),g.Y(y)-13,s,'tk','start')}N(0,4).forEach(i=>{const x=g.X(i);g.linea(x,g.Y(.5)-4,x,g.Y(.5)+4,'rg').testo(clamp(x,14,g.w-18),g.Y(.5)+20,i+' km','tk')});g.seg(0,.5,4,.5,'rg');return`Dopo ${t} minuti Mai ha fatto <b>${de(.08*t)} km</b> e Leo <b>${de(.25*t)} km</b>.`});
doppia('spd-steady','A velocità costante la distanza cresce in modo uguale.',{M:5,p:1,k:v=>v.v,su:'tempo (h)',giu:'distanza (km)',x:cur('x','ore',0,5,3,.25),campi:[cur('v','velocità (km/h)',10,120,60,10)],L:(x,y,{v})=>`${v} km ogni ora: in ${de(x)} h si fanno ${v} × ${de(x)} = <b>${de(y)} km</b>.`});
{const B=[0,1.5,1.5,2.5,4.5,5,6];
largo('spd-not-steady','Un’auto e un autobus, minuto per minuto.',[0,6],[0,3],140,[cur('t','minuti',0,6,6)],
  (g,{t})=>{const D=[2.2,1.1];D.forEach((y,j)=>{g.seg(0,y,6,y,'ax');g.testo(g.X(0),g.Y(y)-15,j?'autobus':'auto','tk','start');for(let i=0;i<=t;i++)g.punto(j?B[i]:i,y,i==t?'man':j?'p3':'p1',i==t?7:5)});if(!t)return'Tutti e due partono da 0 km.';const a=B[t]-B[t-1];return`Nel minuto ${t} l’auto fa 1 km e l’autobus <b>${a?de(a)+' km':'0 km: è fermo'}</b>. L’auto va a velocità costante, l’autobus no.`})}
largo('spd-three-facts','Distanza, velocità e tempo.',[0,8],[0,1.4],90,[cur('v','velocità (km/h)',10,120,60,10),cur('t','ore',1,8,3)],
  (g,{v,t})=>{fila(g,0,.2,t,'q1',v,1,1);return`Distanza = ${v} × ${t} = <b>${v*t} km</b>. Velocità = ${v*t} ÷ ${t} = ${v} km/h. Tempo = ${v*t} ÷ ${v} = ${t} h.`});
doppia('spd-time-line','Minuti e ore.',{M:120,p:10,k:1/60,su:'minuti',giu:'ore',x:cur('x','minuti',0,120,20,1),fg:x=>fr(x),L:(x,y)=>{const g=mcd(x,60);return`${x} minuti = ${x}/60 di ora${x?`${g>1?` = <b>${x/g}${60/g>1?'/'+60/g:''}</b>`:''}, ${Math.abs(y-+y.toFixed(2))<1e-9?'cioè':'circa'} <b>${de(y)} h</b>`:''}.`}});
tabella('spd-convert','Da km/h a m/s, dividendo per 60 due volte.',2,[cur('v','km/h',18,108,36,18)],
  (g,{v})=>{const X=tab(g,['metri','secondi'],[[mig(1000*v),'3600'],[de(1000*v/60),'60'],[de(v/3.6),'1']],2);freccia(g,X(0),X(1),2,'÷ 60');freccia(g,X(1),X(2),2,'÷ 60');return`${v} km/h sono ${mig(1000*v)} m in 3600 s, cioè <b>${de(v/3.6)} m/s</b>.`});
doppia('spd-chart','Metri al secondo e chilometri all’ora.',{M:25,p:5,k:3.6,su:'m/s',giu:'km/h',x:cur('x','m/s',0,25,10,.5),L:(x,y)=>`${de(x)} m/s × 3,6 = <b>${de(y)} km/h</b>. ${x<2?'È un’andatura a piedi.':x<9?'Così va una bicicletta o un corridore.':x<14?'Così va un’auto o un motorino in città.':'Così va un’auto fuori città.'}`});
largo('spd-there-back','La velocità media non è sempre la media delle velocità.',[0,12],[0,2],110,[scelta('s','viaggio',['stessa distanza, 120 km','stesso tempo, 1 ora'],0),cur('a','andata (km/h)',20,120,60,10),cur('b','ritorno (km/h)',20,120,40,10)],
  (g,{s,a,b})=>{const t=s?1:120/a,u=s?1:120/b,D=s?a+b:240,m=D/(t+u),w=12/(t+u);g.rett(0,.5,t*w,1,'q1',a+' km/h').rett(t*w,.5,u*w,1,'q3',b+' km/h');g.testo(g.X(t*w/2),g.Y(.5)+19,de(t)+' h','tk').testo(g.X((t+u/2)*w),g.Y(.5)+19,de(u)+' h','tk');return`${D} km in ${de(t+u)} h: media <b>${de(m)} km/h</b>. La media dei due numeri è ${de((a+b)/2)}: ${Math.abs(m-(a+b)/2)<1e-9?si('qui coincide'):no('qui non coincide, perché si viaggia più a lungo alla velocità minore')}.`});
graf('spd-graph-steady','Più veloce, più ripida.',[0,3],[0,60],[cur('v','velocità (km/h)',4,40,12,2),cur('t','ore',0,3,1,.25)],
  (g,{v,t})=>{[4,12,20].forEach((k,i)=>g.retta(k,0,'t'+(i%2+1)));g.retta(v,0,'c1');if(v*t<=60)g.seg(t,0,t,v*t,'ht').punto(t,v*t,'man',7);return`In ${de(t)} h, a ${v} km/h: ${v} × ${de(t)} = <b>${de(v*t)} km</b>. Le rette tratteggiate sono a 4, 12 e 20 km/h.`},{nx:'ore',ny:'km',tx:[.5,1,1.5,2,2.5,3]});
graf('spd-graph-stop','Il viaggio di Leo.',[0,70],[0,11],[cur('t','minuti',0,65,30,1)],
  (g,{t})=>{const f=t=>t<30?t/5:t<45?6:6+(t-45)/5;[[0,30],[30,45],[45,65]].forEach(([a,b],i)=>g.seg(a,f(a),b,f(b),i==1?'c3':'c1'));g.punto(t,f(t),'man',7);return`Dopo ${t} minuti Leo è a <b>${de(f(t))} km</b> da casa. ${t<30||t>=45?'Si muove a 12 km/h: la retta sale.':'È fermo: il tratto è piatto.'}`},{nx:'min',ny:'km'});
graf('spd-meet','Quando si incontrano?',[0,60],[0,13],[cur('a','Mai (km/h)',3,8,5),cur('b','Leo (km/h)',10,20,15),cur('t','minuti',0,60,36,1)],
  (g,{a,b,t})=>{const T=720/(a+b);g.retta(a/60,0,'c1').retta(-b/60,12,'c3');vert(g,t);const x=a*t/60,y=Math.max(0,12-b*t/60);g.punto(t,x,'p1',6).punto(t,y,'p3',6).punto(T,a*T/60,'man',7);return`Insieme si avvicinano di ${a} + ${b} = ${a+b} km ogni ora: 12 ÷ ${a+b} = ${de(12/(a+b))} h, cioè <b>${de(T,0)} minuti</b>. Al minuto ${t} la distanza tra loro è ${de(Math.abs(12-(a+b)*t/60),1)} km.`},{nx:'min',ny:'km'});

// ---- Capitolo 5: doppie rette dei numeri ----
doppia('dnl-opening','3 kg di riso costano 8. E gli altri pesi?',{M:9,p:1.5,k:8/3,su:'massa (kg)',giu:'prezzo',x:cur('x','kg',0,9,4.5,.75),L:(x,y)=>`${de(x)} kg ÷ 3 × 8 = <b>${de(y)}</b>. La coppia ${de(x)} e ${de(y)} è nello stesso rapporto di 3 e 8.`});
largo('dnl-uneven','Sposta la retta di sotto: lo 0 resta sotto lo 0?',[0,10],[0,2],170,[cur('s','spostamento',0,1.5,0,.5,x=>x?de(x):'nessuno')],
  (g,{s})=>{g.testo(14,16,'ore','tk se','start').testo(14,g.h-6,'km','tk ta','start');g.seg(.3,1.35,9.7,1.35,'rg').seg(.3,.65,9.7,.65,'rg');N(0,4).forEach(i=>{const a=g.X(.4+i*2.2),b=g.X(.4+i*2.2+s*(.4+(i%2)*.4));if(b<g.w-10){g.linea(b,g.Y(.65)-5,b,g.Y(.65)+5,'rg').testo(b,g.Y(.65)+22,10*i,'tk');g.linea(a,g.Y(1.35)+6,b,g.Y(.65)-6,s?'t2':'tratt')}g.linea(a,g.Y(1.35)-5,a,g.Y(1.35)+5,'rg').testo(a,g.Y(1.35)-11,2*i,'tk')});return s?`${no('Così non va')}: lo 0 non sta sotto lo 0 e i passi di sotto non sono uguali. Il disegno non mostra nessun rapporto.`:`${si('Va bene')}: lo 0 sta sotto lo 0 e a ogni passo di 2 h corrisponde un passo di 10 km.`});
largo('dnl-build','6 m di stoffa costano 9. Costruisci le rette.',[0,10],[0,2],170,[cur('n','parti tra 0 e 6 m',1,6,3)],
  (g,{n})=>{g.testo(14,16,'metri','tk se','start').testo(14,g.h-6,'prezzo','tk ta','start');rette(g,N(0,n).map(i=>6*i/n),x=>1.5*x,6,{yt:1.35,yb:.65});return n==1?'Hai la coppia che conosci: 6 m sopra 9, e 0 sopra 0.':`${n} parti uguali su tutte e due le rette: ogni parte è <b>${de(6/n)} m sopra ${de(9/n)}</b>.`});
doppia('dnl-steps','Passi uguali sulle due rette.',{M:12,p:3,k:8/3,su:'massa (kg)',giu:'prezzo',x:cur('x','kg',0,12,1.5,1.5),L:(x,y)=>`${de(x)} kg sono ${una(x/3,'passo','passi')} da 3 kg: ${de(x/3)} × 8 = <b>${de(y)}</b>.`});
doppia('dnl-strategies','8 min e 12 L: dimezza, vai all’unità, somma.',{M:10,p:1,k:1.5,su:'minuti',giu:'litri',x:cur('x','minuti',0,10,5,.5),L:(x,y)=>`${x==4?'Dimezza la coppia 8 e 12: ':x==1?'Vai all’unità, 12 ÷ 8: ':x==5?'Somma le coppie di 4 min e di 1 min: 6 + 1,5: ':x==8?'È la coppia di partenza: ':''}in ${de(x)} min escono <b>${de(y)} L</b>.`});
doppia('dnl-part-step','6 L di carburante ogni 100 km.',{M:400,p:100,k:.06,su:'distanza (km)',giu:'carburante (L)',x:cur('x','km',0,400,250,25),L:(x,y)=>`${x} km sono ${de(x/100)} passi da 100 km: ${de(x/100)} × 6 = <b>${de(y)} L</b>.`});
doppia('dnl-km-m','Chilometri e metri.',{M:3,p:.5,k:1000,su:'km',giu:'m',x:cur('x','km',0,3,2.4,.05),L:(x,y)=>`${de(x)} km × 1000 = <b>${de(y,0)} m</b>.`});
doppia('dnl-hours','Ore e minuti.',{M:3,p:.5,k:60,su:'ore',giu:'minuti',x:cur('x','ore',0,3,.25,.05),L:(x,y)=>{const o=Math.floor(x+1e-9),m=Math.round(y-60*o);return`${de(x)} h × 60 = <b>${de(y,0)} minuti</b>${x>=1&&m?`, cioè ${una(o,'ora','ore')} e ${m} minuti`:''}. ${no(`Non ${de(x).replace(',',':')}`)}: i decimali non sono minuti.`}});
doppia('dnl-speed','Km/h sopra, m/s sotto.',{M:108,p:18,k:1/3.6,su:'km/h',giu:'m/s',x:cur('x','km/h',0,108,72,9),L:(x,y)=>`${x} km/h ÷ 3,6 = <b>${de(y)} m/s</b>. Ogni 18 km/h sono 5 m/s.`});
largo('dnl-three-tools','5 quaderni costano 35: tre strumenti insieme.',[0,10],[0,5],250,[cur('n','quaderni',1,10,8)],
  (g,{n})=>{fila(g,0,4.1,n,'q1',7,.98);tab(g,['quaderni','prezzo'],[[5,35],[1,7],[n,7*n]],2,3,1.9);const X=rette(g,N(0,10),x=>7*x,10,{yt:1.05,yb:.35});g.seg(X(n),1.05,X(n),.35,'c2').punto(X(n),1.05,'man',6).punto(X(n),.35,'man',6);return`Un quaderno costa 35 ÷ 5 = 7. ${una(n,'quaderno','quaderni')}: ${n} × 7 = <b>${7*n}</b>, con tutti e tre gli strumenti.`});

// ---- Capitolo 6: percentuali ----
cento('pct-opening','Due punteggi portati su 100.',2,[cur('a','Mai, punti su 25',0,25,18),cur('b','Leo, punti su 50',0,50,34)],
  (g,{a,b})=>{griglia(g,0,4*a);griglia(g,11,2*b,'q3');return`Mai ${a}/25 = <b>${4*a}%</b>; Leo ${b}/50 = <b>${2*b}%</b>. ${4*a==2*b?'I due punteggi sono uguali.':4*a>2*b?'È andata meglio Mai.':'È andata meglio a Leo.'}`});
cento('pct-grid','Quanti quadretti su 100?',1,[cur('p','quadretti colorati',0,100,37)],(g,{p})=>{griglia(g,0,p);const m=mcd(p,100);return`${p} su 100 è il <b>${p}%</b>, cioè ${p}/100${p&&m>1?` = ${p/m}${100/m>1?'/'+100/m:''}`:''} = ${de(p/100)}.`});
perc('pct-three-forms','Percentuale, decimale e frazione.',[cur('p','percentuale',0,100,75,5,pc)],(g,{p})=>{barra(g,p,1,{pas:25,u:x=>de(x)});const m=mcd(p,100);return`${p}% = <b>${de(p/100)}</b> = <b>${p?p/m+(100/m>1?'/'+100/m:''):0}</b>.`});
{const D=[2,4,5,10,20,25,50];
cento('pct-fractions','Dalla frazione alla percentuale.',1,[scelta('d','frazione',D.map(d=>'1/'+d),1),cur('n','quante volte',1,10,1)],(g,{d,n})=>{const q=D[d];n=Math.min(n,q);griglia(g,0,100/q*n);return`1/${q} sono 100 ÷ ${q} = ${100/q} quadretti: <b>${n}/${q} = ${100/q*n}%</b>.`})}
cento('pct-over','Oltre l’intero.',2,[cur('p','percentuale',0,200,130,5,pc)],(g,{p})=>{griglia(g,0,Math.min(100,p));griglia(g,11,Math.max(0,p-100),'q3');return`${p}% = ${p}/100 = <b>${de(p/100)}</b>. ${p>100?`Un intero e il ${p-100}% di un altro.`:p==100?'È l’intero.':'È meno di un intero.'}`});
perc('pct-bar','Una parte di 240 g di riso.',[cur('p','percentuale',0,100,30,5,pc)],(g,{p})=>{barra(g,p,240);return`Il 10% è 240 ÷ 10 = 24 g. Il ${p}% è ${de(p/10)} × 24 = <b>${de(2.4*p)} g</b>.`});
perc('pct-steps','Componi la percentuale con passi da 10% e da 5%.',[cur('p','percentuale',5,100,35,5,pc)],(g,{p})=>{barra(g,p,60);const d=Math.floor(p/10),c=p%10;return`Il 10% di 60 è 6, il 5% è 3. ${d?`${d} × 6${c?' + 3':''}`:'3'} = <b>${de(.6*p)}</b>.`});
largo('pct-swap','Scambia i due numeri.',[0,100],[0,2],130,[cur('a','a',2,100,8,2),cur('b','b',2,100,50,2)],
  (g,{a,b})=>{g.rett(0,1.1,b,.7,'q0').rett(0,1.1,a*b/100,.7,'q1').rett(0,.1,a,.7,'q0').rett(0,.1,a*b/100,.7,'q3');return`Il ${a}% di ${b} è <b>${de(a*b/100)}</b>. Il ${b}% di ${a} è <b>${de(a*b/100)}</b>. Le due parti sono lunghe uguale.`});
perc('pct-whole','Conosci una parte: trova l’intero.',[scelta('p','la parte è',['10%','20%','30%','40%','50%'],2),cur('q','alunni in quella parte',6,60,42,6)],(g,{p,q})=>{p=10*(p+1);const W=q*100/p;barra(g,p,W);return`Il ${p}% sono ${q}. Il 10% sono ${q} ÷ ${p/10} = ${de(W/10)}. Il 100% sono 10 × ${de(W/10)} = <b>${de(W)} alunni</b>.`});
tabella('pct-table','Lo stesso problema in tabella.',2,[cur('p','percentuale nota',10,90,30,10,pc),cur('q','alunni',6,90,42,6)],
  (g,{p,q})=>{const X=tab(g,['%','alunni'],[[p,q],[10,de(q*10/p)],[100,de(q*100/p)]],2,2);freccia(g,X(0),X(1),2,'÷ '+p/10);freccia(g,X(1),X(2),2,'× 10');return`Se il ${p}% sono ${q} alunni, il 100% sono <b>${Number.isInteger(q*100/p)?q*100/p:'circa '+de(q*100/p)}</b>.`});
perc('pct-what','Che percentuale di 24 partite?',[cur('q','partite vinte',0,24,18)],(g,{q})=>{barra(g,q/.24,24,{pas:25});return`${q} ÷ 24 = ${de(q/24,3)}${q%3?'…':''}: ${q%3?'circa ':''}il <b>${de(q/.24,1)}%</b>.`});

// ---- Capitolo 7: aumento e diminuzione percentuale ----
perc('pch-opening','Il prezzo aumenta.',[cur('p','aumento',0,100,25,5,pc)],(g,{p})=>{barra(g,100+p,80,{m:200,base:100,pas:25});return`Il ${p}% di 80 è ${de(.8*p)}. Prezzo nuovo: 80 + ${de(.8*p)} = <b>${de(80+.8*p)}</b>, cioè ${de(1+p/100)} × 80.`});
perc('pch-increase','60 aumenta: due passi o uno solo.',[cur('p','aumento',0,100,15,5,pc)],(g,{p})=>{barra(g,100+p,60,{m:200,base:100,pas:25});return`Due passi: 60 + ${de(.6*p)}. Un passo: ${de(1+p/100)} × 60. In tutti e due i casi <b>${de(60+.6*p)}</b>.`});
perc('pch-decrease','80 diminuisce.',[cur('p','diminuzione',0,100,20,5,pc)],(g,{p})=>{barra(g,100-p,80);return`Si toglie il ${p}%, cioè ${de(.8*p)}; resta il ${100-p}%: ${de(1-p/100)} × 80 = <b>${de(80-.8*p)}</b>.`});
largo('pch-multipliers','Ogni variazione ha il suo fattore.',[0,200],[0,2],120,[cur('p','variazione',-100,100,-20,5,x=>(x>0?'+':'')+pc(x))],
  (g,{p})=>{g.seg(0,.7,200,.7,'rg');N(0,8).forEach(i=>{const x=g.X(i*25);g.linea(x,g.Y(.7)-5,x,g.Y(.7)+5,'rg');if(i%2==0||g.w>560)g.testo(x,g.Y(.7)+22,i*25+'%','tk')});if(p)freccia(g,100,100+p,.7,'× '+de(1+p/100),26);g.punto(100,.7,'p1',6).punto(100+p,.7,'man',8);return p?`${p>0?'Aumento':'Diminuzione'} del ${Math.abs(p)}%: 100% ${p>0?'+':'−'} ${Math.abs(p)}% = ${100+p}%, il fattore è <b>${de(1+p/100)}</b>.`:'Nessuna variazione: il fattore è <b>1</b>.'},{ml:24,mr:24});
perc('pch-discount','Uno sconto su 50.',[cur('p','sconto',0,90,30,5,pc)],(g,{p})=>{barra(g,100-p,50);return`Il cliente paga il ${100-p}%: ${de(1-p/100)} × 50 = <b>${de(50-.5*p)}</b> e risparmia ${de(.5*p)}.`});
perc('pch-find','Il girasole era alto 40 cm. E adesso?',[cur('n','altezza nuova (cm)',20,80,52)],(g,{n})=>{const p=(n-40)/.4;barra(g,100+p,40,{m:200,base:100,pas:25});return`Variazione: ${n} − 40 = ${de(n-40)} cm. ${de(n-40)} ÷ 40 = ${de((n-40)/40,3)}, cioè <b>${p>0?'+':''}${de(p,1)}%</b> rispetto ai 40 cm di prima.`});
perc('pch-back','Dal prezzo nuovo torna a quello vecchio.',[cur('n','prezzo nuovo',30,180,90,6),cur('p','aumento',0,100,20,5,pc)],(g,{n,p})=>{const V=n/(1+p/100);barra(g,100+p,V,{m:200,base:100,pas:25,u:x=>de(x,1)});return`Il ${100+p}% è ${n}: il prezzo vecchio era ${n} ÷ ${de(1+p/100)} ${Math.abs(V-+V.toFixed(2))<1e-9?'=':'≈'} <b>${de(V)}</b>. ${p?no(`Non basta togliere il ${p}% di ${n}`)+`: darebbe ${de(n*(1-p/100))}.`:''}`});
{const tre=(g,V,x,m)=>V.forEach((v,i)=>{g.rett(0,2.1-i,v,.8,['q1','q3','q4'][i]);const s=de(v);g.testo(g.X(v)+(v>m*.8?-8:8),g.Y(2.5-i)+5,s,'lab',v>m*.8?'end':'start')});
largo('pch-row','Prima un aumento, poi una diminuzione.',[0,300],[0,3],150,[cur('p','aumento',0,50,10,5,pc),cur('q','diminuzione',0,50,10,5,pc)],
  (g,{p,q})=>{const a=200*(1+p/100),b=a*(1-q/100);tre(g,[200,a,b],0,300);const t=(b/200-1)*100;return`200 → ${de(a)} → <b>${de(b)}</b>. Fattore ${de(1+p/100)} × ${de(1-q/100)} = ${de(b/200,4)}: in tutto ${Math.abs(t)<1e-9?'nessuna variazione':`<b>${t>0?'+':''}${de(t)}%</b>`}. ${p==q&&p?no('Le due variazioni non si annullano.'):''}`});
largo('pch-order','L’ordine conta?',[0,185],[0,6.6],260,[cur('p','aumento',0,60,20,5,pc),cur('q','diminuzione',0,60,50,5,pc)],
  (g,{p,q})=>{const a=1+p/100,b=1-q/100,S=(V,y)=>V.forEach((v,i)=>{g.rett(0,y+2-i,v,.8,['q1','q3','q4'][i]);g.testo(g.X(v)+8,g.Y(y+2.4-i)+5,de(v),'lab','start')});S([100,100*a,100*a*b],3.6);S([100,100*b,100*a*b],0);return`Prima su e poi giù: 100, ${de(100*a)}, <b>${de(100*a*b)}</b>. Prima giù e poi su: 100, ${de(100*b)}, <b>${de(100*a*b)}</b>. L’ordine dei fattori non cambia il prodotto.`})}
pari('pch-square','Su del p%, giù del p%: quanto si perde?',[0,1.6],[0,1.05],270,[cur('p','p',0,50,20,5,pc)],
  (g,{p})=>{const r=p/100;g.rett(0,0,1,1-r,'q1').rett(0,1-r,1,r,'q0').rett(1,0,r,1-r,'q3');return`Area nuova: ${de(1+r)} × ${de(1-r)} = <b>${de(1-r*r,4)}</b>. La striscia persa è più lunga di quella aggiunta: manca un quadratino di lato ${de(r)}, cioè il <b>${de(100*r*r)}%</b>.`});

// ---- Capitolo 8: interesse semplice ----
{
largo('sint-opening','2000 in banca: gli anni passano.',[0,9],[0,3700],240,[cur('r','tasso',1,10,5,1,pc),cur('t','anni',0,8,4)],
  (g,{r,t})=>{const I=20*r;N(0,t).forEach(i=>{g.rett(i+.1,0,.8,2000,'q1');N(0,i-1).forEach(j=>g.rett(i+.1,2000+j*I,.8,I,'q3'));g.testo(g.X(i+.5),g.Y(0)+19,i,'tk')});return`Ogni anno ${r}% di 2000 = ${I}. Dopo ${una(t,'anno','anni')}: 2000 + ${t} × ${I} = <b>${2000+t*I}</b>.`})}
tabella('sint-rate','L’interesse di un anno.',2,[cur('P','capitale',500,8000,2000,500),cur('r','tasso',1,10,5,1,pc)],
  (g,{P,r})=>{const X=tab(g,['%','denaro'],[[100,P],[1,P/100],[r,P*r/100]],2,2.2);freccia(g,X(0),X(1),2,'÷ 100');freccia(g,X(1),X(2),2,'× '+r);return`L’1% di ${P} è ${P/100}; il ${r}% è <b>${P*r/100}</b>: è l’interesse di un anno.`});
largo('sint-chain','Interesse semplice in due passi.',[0,10],[0,2],110,[cur('r','tasso',1,10,5,1,pc),cur('t','anni',1,10,4)],
  (g,{r,t})=>{const a=20*r,V=[['2000','capitale'],[a,'1 anno'],[a*t,una(t,'anno','anni')]];V.forEach(([v,s],i)=>{g.rett(.2+i*3.6,.6,2.4,.8,['q1','q3','q4'][i],v);g.testo(g.X(1.4+i*3.6),g.Y(.6)+20,s,'tk')});[`× ${r}/100`,'× '+t].forEach((s,i)=>freccia(g,1.4+i*3.6,4.8+i*3.6,1.5,s,14));return`I = 2000 × ${r}/100 × ${t} = <b>${a*t}</b>. Montante: 2000 + ${a*t} = <b>${2000+a*t}</b>.`});
doppia('sint-find-rate','Il capitale è 1500. Qual è il tasso?',{M:10,p:1,k:15,su:'percentuale',giu:'interesse di un anno',x:cur('x','tasso',0,10,6,.5,pc),L:(x,y)=>`Interesse ${de(y)}: ${de(y)} ÷ 1500 × 100 = <b>${de(x)}%</b>. L’1% di 1500 è 15.`});
largo('sint-find-time','Da 800 a 1000 con 40 all’anno.',[790,1210],[0,2],110,[cur('n','anni',0,10,5)],
  (g,{n})=>{g.seg(790,.6,1210,.6,'rg');N(0,10).forEach(i=>{const x=g.X(800+40*i);g.linea(x,g.Y(.6)-5,x,g.Y(.6)+5,'rg');if(i%5==0||g.w>620)g.testo(x,g.Y(.6)+21,800+40*i,'tk')});N(1,n).forEach(i=>freccia(g,760+40*i,800+40*i,.7,'',14));g.punto(800+40*n,.6,'man',7);return`Dopo ${una(n,'anno','anni')}: 800 + ${n} × 40 = <b>${800+40*n}</b>. ${n==5?si('Obiettivo raggiunto: 200 ÷ 40 = 5 anni.'):n<5?`Mancano ancora ${200-40*n}.`:`Sono ${40*n-200} in più dell’obiettivo.`}`},{ml:20,mr:24});
doppia('sint-months','1200 al 10% all’anno, mese per mese.',{M:12,p:1,k:10,su:'mesi',giu:'interesse',x:cur('x','mesi',0,12,6),L:(x,y)=>`In un anno 120, in un mese 120 ÷ 12 = 10. In ${una(x,'mese','mesi')}: 120 × ${x}/12 = <b>${y}</b>.`});
graf('sint-graph','Interesse e montante, 2000 al 5% all’anno.',[0,6],[0,2600],[cur('t','anni',0,5,2)],
  (g,{t})=>{g.retta(100,0,'t1').retta(100,2000,'t2');punti(g,N(0,5).map(i=>[i,100*i]),'p1');punti(g,N(0,5).map(i=>[i,2000+100*i]),'p2');g.punto(t,100*t,'man',7).punto(t,2000+100*t,'man',7);return`Dopo ${una(t,'anno','anni')}: interesse <b>${100*t}</b>, montante <b>${2000+100*t}</b>. La retta dell’interesse passa per 0: è una proporzionalità. Quella del montante parte da 2000: non lo è.`},{nx:'anni',ny:'denaro'});
largo('sint-compound','10 000 per qualche anno: semplice o composto?',[0,11],[0,20000],240,[cur('r','tasso',5,20,10,1,pc),cur('t','anni',0,3,3)],
  (g,{r,t})=>{const I=100*r;N(0,t).forEach(i=>{const x=i*2.75,c=1e4*(1+r/100)**i;for(const[a,k]of[[x+.2,0],[x+1.4,1]]){g.rett(a,0,1.1,1e4,'q1');N(0,i-1).forEach(j=>g.rett(a,1e4+j*I,1.1,I,'q3'));if(k&&c-1e4-i*I>1)g.rett(a,1e4+i*I,1.1,c-1e4-i*I,'q2');g.testo(g.X(a+.55),g.Y(k?c:1e4+i*I)-6,k?'C':'S','tk')}g.testo(g.X(x+1.35),g.Y(0)+19,'anno '+i,'tk')});const s=1e4+t*I,c=1e4*(1+r/100)**t;return`Semplice <b>${mig(s)}</b>, composto <b>${mig(+c.toFixed(2))}</b>. La differenza, ${mig(+(c-s).toFixed(2))}, è l’interesse sull’interesse.`});
pari('sint-square','Due anni di interesse composto come area.',[0,1.6],[0,1.55],290,[cur('p','tasso',5,50,20,5,pc)],
  (g,{p})=>{const r=p/100;g.rett(0,0,1,1,'q1','1').rett(1,0,r,1,'q3').rett(0,1,1,r,'q3').rett(1,1,r,r,'q2');return`${de(1+r)} × ${de(1+r)} = <b>${de((1+r)**2,4)}</b>: il capitale 1, due strisce da ${de(r)} e il quadratino ${de(r*r,4)}, l’interesse sull’interesse.`});
graf('sint-compare','1000 per 10 anni.',[0,10.5],[0,4200],[cur('r','tasso',1,15,10,1,pc),cur('t','anni',0,10,8)],
  (g,{r,t})=>{const s=n=>1000+10*r*n,c=n=>1000*(1+r/100)**n;punti(g,N(0,10).map(n=>[n,c(n)]),'p2');punti(g,N(0,10).map(n=>[n,s(n)]),'p1');g.punto(t,s(t),'man',6).punto(t,c(t),'man',6);const n=N(1,80).find(n=>c(n)>=2000);return`Dopo ${una(t,'anno','anni')}: semplice <b>${s(t)}</b>, composto <b>circa ${de(c(t),0)}</b>. Con l’interesse composto i 1000 raddoppiano entro ${n} anni, con quello semplice in ${de(100/r,1)}.`},{nx:'anni',ny:'denaro'});

// ---- Capitolo 9: proporzionalità diretta ----
graf('prp-opening','Il prezzo delle mele.',[0,6],[0,26],[cur('k','prezzo di 1 kg',1,5,4,.5),cur('x','kg',0,5,3,.5)],
  (g,{k,x})=>{g.retta(k,0,'t1');punti(g,[1,2,3,5].map(m=>[m,k*m]));g.punto(x,k*x,'man',7);return`${de(x)} kg costano ${de(k)} × ${de(x)} = <b>${de(k*x)}</b>. Tutti i punti stanno su una retta che passa per l’origine.`},{nx:'kg',ny:'prezzo'});
tabella('prp-table','Prezzo diviso massa: sempre lo stesso numero.',3,[cur('k','prezzo di 1 kg',1,9,4)],
  (g,{k})=>{tab(g,['kg','prezzo','prezzo ÷ kg'],[1,2,3,5].map(m=>[m,k*m,k]),-1,3.6);return`In ogni colonna il prezzo diviso la massa dà <b>${k}</b>: ${si('proporzionalità diretta')}, con costante k = ${k}.`},{su:0});
tabella('prp-not-table','Ben ha 3 anni più di Leo. Le età sono proporzionali?',3,[cur('a','età di Leo',1,60,20)],
  (g,{a})=>{tab(g,['Leo','Ben','Ben ÷ Leo'],[5,10,a].map(x=>[x,x+3,de((x+3)/x)]),2,3.4);return`${a+3} ÷ ${a} ${Number.isInteger(100*(a+3)/a)?'=':'≈'} <b>${de((a+3)/a)}</b>. ${no('Il valore cambia')}: a restare uguale è la differenza, 3 anni.`},{su:0});
doppia('prp-k','Un rubinetto e la sua costante.',{M:6,p:1,k:v=>v.k,su:'minuti',giu:'litri',x:cur('x','minuti',0,6,5,.5),campi:[cur('k','litri al minuto, k',1,8,3)],L:(x,y,{k})=>`Verso il basso × ${k}: ${de(x)} × ${k} = <b>${de(y)} L</b>. Verso l’alto ÷ ${k}: ${de(y)} ÷ ${k} = ${de(x)} min.`});
graf('prp-steps','Una scala di gradini uguali.',[0,5],[0,10],[cur('k','k',.5,2,1.5,.25,x=>de(x)),cur('n','gradini',1,5,4)],
  (g,{k,n})=>{g.retta(k,0,'c1');N(0,n-1).forEach(i=>g.seg(i,k*i,i+1,k*i,'hs').seg(i+1,k*i,i+1,k*i+k,'ht'));g.punto(1,k,'man',7);return`A ogni passo di 1 in orizzontale si sale di <b>${de(k)}</b>. Dopo ${una(n,'gradino','gradini')} si è nel punto (${n}; ${de(k*n)}).`});
graf('prp-steep','Più grande è k, più ripida è la retta.',[0,5],[0,10],[cur('k','k',.25,5,3,.25,x=>de(x))],
  (g,{k})=>{[.5,1,2].forEach((m,i)=>g.retta(m,0,'t'+(i%2+1)));vert(g,1);g.retta(k,0,'c3').punto(1,k,'man',7);return`y = ${de(k)}x. Sopra x = 1 la retta è alta <b>${de(k)}</b>: è la costante. Le tratteggiate hanno k = 0,5, 1 e 2.`});
graf('prp-compare','Quale auto è più veloce?',[0,4],[0,400],[cur('a','auto A (km/h)',30,100,80,5),cur('b','auto B (km/h)',30,100,60,5),cur('t','ore',0,4,2,.5)],
  (g,{a,b,t})=>{g.retta(a,0,'c1').retta(b,0,'c3').punto(t,a*t,'man',6).punto(t,b*t,'man',6);return`Dopo ${de(t)} h: A <b>${de(a*t)} km</b>, B <b>${de(b*t)} km</b>. ${a==b?'Le due rette coincidono.':`La retta di ${a>b?'A':'B'} è più ripida: va più veloce di ${Math.abs(a-b)} km/h.`}`},{nx:'ore',ny:'km',tx:[1,2,3,4]});
graf('prp-not-origin','Due relazioni che non sono di proporzionalità diretta.',[0,5],[0,26],[scelta('s','relazione',['taxi: 5 + 2 al km','area del quadrato'],0),cur('x','x',1,5,2)],
  (g,{s,x})=>{const f=s?x=>x*x:x=>5+2*x;g.curva(f,0,5,'c1');punti(g,N(0,5).map(i=>[i,f(i)]));g.punto(x,f(x),'man',7);return`y ÷ x = ${f(x)} ÷ ${x} = <b>${de(f(x)/x)}</b>: cambia da punto a punto. ${s?'Passa per l’origine, ma non è una retta.':'È una retta, ma parte da 5 e non dall’origine.'}`},{nx:'x',ny:''});
graf('prp-four','Una relazione, quattro punti di vista.',[0,5],[0,150],[cur('k','km ogni ora',5,30,15,5),cur('t','ore',0,5,2,.5)],
  (g,{k,t})=>{g.retta(k,0,'c1');punti(g,N(1,4).map(i=>[i,k*i]));g.punto(t,k*t,'man',7);return`Parole: ${k} km ogni ora. Equazione: <b>d = ${k} × t</b>. Tabella: ${de(t)} h e ${de(k*t)} km. Grafico: il punto (${de(t)}; ${de(k*t)}).`},{nx:'ore',ny:'km'});
doppia('prp-same-pairs','Le coppie del ciclista.',{M:5,p:1,k:15,su:'ore',giu:'km',x:cur('x','ore',0,5,2,.5),L:(x,y)=>`${de(x)} h sta sopra ${de(y)} km. La stessa coppia, sul grafico, è il punto <b>(${de(x)}; ${de(y)})</b>.`});

// ---- Capitolo 10: disegni in scala ----
piano('scl-opening','Trascina il letto sulla pianta, in scala 1 : 50.',{x:[0,8],y:[0,6],alto:300,nudo:1,passo:.5,punti:{letto:[0,4]},campi:[scelta('r','letto',['4 × 2 cm','girato, 2 × 4 cm'],0)],
  vincolo:(F,k,x,y)=>[clamp(x,0,F.v.r?6:4),clamp(y,0,F.v.r?2:4)],
  disegna:(g,{r},F)=>{const w=r?2:4,h=r?4:2,x=clamp(F.p.letto[0],0,8-w),y=clamp(F.p.letto[1],0,6-h);F.p.letto=[x,y];g.rett(0,0,8,6,'q0');N(1,7).forEach(i=>g.seg(i,0,i,6,'gr'));N(1,5).forEach(i=>g.seg(0,i,8,i,'gr'));g.rett(x,y,w,h,'q3','letto');return`Sulla pianta il letto è a ${de(x)} cm dalla parete sinistra e a ${de(y)} cm da quella in basso. Nella stanza: ${de(x)} × 50 = <b>${de(50*x)} cm</b> e <b>${de(50*y)} cm</b>.`}});
{const S=[10,20,50,100,200];
doppia('scl-lines','Dalla pianta alla realtà.',{M:10,p:1,k:v=>S[v.s],su:'pianta (cm)',giu:'realtà (cm)',x:cur('x','cm sulla pianta',0,10,4,.5),campi:[scelta('s','scala',S.map(n=>'1 : '+n),2)],L:(x,y,{s})=>`${de(x)} cm × ${S[s]} = ${mig(y)} cm, cioè <b>${de(y/100)} m</b> nella realtà.`})}
{const S=[10000,20000,25000,50000];
largo('scl-map','Un sentiero sulla mappa.',[0,12],[0,4],180,[cur('d','sentiero (cm sulla mappa)',1,10,6.4,.1,x=>de(x)),scelta('s','scala',S.map(n=>'1 : '+mig(n)),2)],
  (g,{d,s})=>{g.seg(1,2.8,1+d,2.8,'c2');g.punto(1,2.8,'p2',7).punto(1+d,2.8,'p1',10);g.testo(clamp(g.X(1),34,g.w),g.Y(2.8)-17,'villaggio','tk').testo(clamp(g.X(1+d),0,g.w-24)+(d<2?24:0),g.Y(2.8)+26,'lago','tk');const m=S[s]/100;N(0,4).forEach(i=>{if(i<4)g.rett(1+i*2,.7,2,.25,i%2?'q0':'q1');g.testo(g.X(1+i*2),g.Y(.7)+20,i*2*m<1000?i*2*m+(i==4?' m':''):de(i*2*m/1000)+(i==4?' km':' km'),'tk')});return`1 cm sulla mappa sono ${m} m. ${de(d)} × ${m} = ${mig(d*m)} m, cioè <b>${de(d*m/1000)} km</b>.`})}
largo('scl-bar','Una striscia di carta sulla scala grafica.',[0,9],[0,3],130,[cur('d','striscia (cm)',0,8,6.4,.1,x=>de(x))],
  (g,{d})=>{g.rett(.3,1.8,d,.6,'q3');g.seg(.3,1,8.3,1,'rg');N(0,4).forEach(i=>{const x=g.X(.3+2*i);g.linea(x,g.Y(1)-7,x,g.Y(1)+5,'rg').testo(x,g.Y(1)+22,i<2?500*i+(i?' m':''):de(i/2)+' km','tk')});g.seg(.3+d,1.8,.3+d,1,'tratt');return`2 cm valgono 500 m, quindi 1 cm vale 250 m: la striscia di ${de(d)} cm arriva a <b>${mig(250*d)} m</b>.`});
largo('scl-copy','Copia la mappa più grande o più piccola.',[0,10],[0,4],180,[cur('c','grandezza della copia',.5,3,2,.25,x=>'× '+de(x))],
  (g,{c})=>{for(const[y,k]of[[2.4,1],[.4,c]]){g.seg(.3,y+.75,.3+3*k,y+.75,'c2');g.punto(.3,y+.75,'p2',5).punto(.3+3*k,y+.75,'p2',5);N(0,2).forEach(i=>g.rett(.3+i*k,y,k,.25,i%2?'q0':'q1'))}g.testo(g.X(0),g.Y(3.9),'originale','tk','start').testo(g.X(0),g.Y(1.9),'copia','tk','start');return`Nella copia il sentiero è lungo ${de(3*c)} cm, ma arriva sempre alla terza tacca: <b>750 m</b>. ${c==1?'':`${no('La scala scritta 1 : 25 000 darebbe')} ${de(3*c)} × 250 = ${de(750*c)} m.`}`});
pari('scl-factor','Ingrandisci o riduci la figura a L.',[0,12],[0,9.2],290,[cur('k','fattore di scala',.25,3,2,.25,x=>de(x))],
  (g,{k})=>{const L=(x,c,q)=>g.poli([[0,0],[2,0],[2,1],[1,1],[1,3],[0,3]].map(p=>[x+p[0]*c,p[1]*c]),q);L(0,1,'q1');L(4,k,k>1?'q3':'q4');return`Le lunghezze 2 e 3 diventano ${de(2*k)} e ${de(3*k)}: <b>${k>1?'ingrandimento':k<1?'riduzione':'copia uguale'}</b>. Per tornare indietro il fattore è 1 ÷ ${de(k)} ${Math.abs(1/k-+(1/k).toFixed(2))<1e-9?'=':'≈'} ${de(1/k)}.`});
{const S=[50,75,100,150,200];
pari('scl-plan','La pianta di un’aula su un foglio di 20 cm per 15 cm.',[0,20],[0,15],290,[cur('a','lunghezza (m)',5,12,9,.5),cur('b','larghezza (m)',4,9,6,.5),scelta('s','scala',S.map(n=>'1 : '+n),2)],
  (g,{a,b,s})=>{const c=100/S[s],w=a*c,h=b*c,k=w<=20&&h<=15;g.rett(0,0,20,15,'q0');if(k){g.rett(0,0,w,h,'q1');g.seg(c,h,4*c,h,'c3').seg(2*c,0,3*c,0,'c2')}return`Sulla pianta: ${de(w)} cm per ${de(h)} cm. ${k?`${si('Ci sta')}. La lavagna di 3 m (arancione) è ${de(3*c)} cm, la porta di 1 m (viola) ${de(c)} cm.`:no('Non ci sta nel foglio')+': scegli una scala più piccola.'}`});
const T=[50,60,75,100,200];
pari('scl-fit','Un giardino di 12 m per 8 m in 20 cm per 15 cm.',[0,24.5],[0,16.5],270,[scelta('s','scala',T.map(n=>'1 : '+n),3)],
  (g,{s})=>{const w=1200/T[s],h=800/T[s],k=w<=20&&h<=15;g.rett(0,0,w,h,k?'q4':'q2').rett(0,0,20,15,'q0');return`1200 ÷ ${T[s]} = ${de(w)} cm e 800 ÷ ${T[s]} = ${de(h)} cm: ${k?si('ci sta')+(w>15?', e riempie bene il foglio':w<8?', ma è piccolo':''):no('non ci sta')}.`})}
pari('scl-area','Un quadrato di lato 1 ingrandito.',[0,6],[0,6],270,[cur('k','fattore di scala',1,6,3)],
  (g,{k})=>{N(0,k-1).forEach(i=>N(0,k-1).forEach(j=>g.rett(i,j,1,1,i+j?'q1':'q3')));return`Il lato è ${k} ${k==1?'volta':'volte'} più grande, l’area ${k} × ${k} = <b>${k*k}</b> ${k==1?'volta':'volte'}: ${una(k*k,'quadratino','quadratini')}.`});
pari('scl-volume','Un cubo di lato 1 ingrandito.',[-4,4],[-.2,8.2],290,[cur('k','fattore di scala',1,4,2)],
  (g,{k})=>{const P=(x,y,z)=>[(x-y)*.87,(x+y)*.5+z];for(let z=0;z<k;z++)for(let x=k-1;x>=0;x--)for(let y=k-1;y>=0;y--){if(x&&y&&z<k-1)continue;g.poli([P(x,y,z+1),P(x+1,y,z+1),P(x+1,y+1,z+1),P(x,y+1,z+1)],'q1');if(!x)g.poli([P(0,y,z),P(0,y+1,z),P(0,y+1,z+1),P(0,y,z+1)],'q3');if(!y)g.poli([P(x,0,z),P(x+1,0,z),P(x+1,0,z+1),P(x,0,z+1)],'q4')}return`${k} strati da ${k*k} cubetti: ${k} × ${k} × ${k} = <b>${k**3}</b>. Il volume è ${k**3} ${k==1?'volta':'volte'} quello del cubo piccolo.`});

// ---- Capitolo 11: proporzionalità inversa ----
{const D=[1,2,3,4,6,8,12,24];
pari('ivp-opening','Più imbianchini, meno ore.',[0,24.5],[0,24.5],290,[scelta('i','imbianchini',D,3)],
  (g,{i})=>{const n=D[i],h=24/n;for(let a=0;a<n;a++)for(let b=0;b<h;b++)g.rett(a,b,1,1,'q1');return`${una(n,'imbianchino','imbianchini')} per ${una(h,'ora','ore')}: ${n} × ${h} = <b>24</b> quadratini, sempre lo stesso lavoro.`});
pari('ivp-double-half','Stessa area, forme diverse.',[0,24.5],[0,12.2],260,[scelta('i','larghezza',D.slice(1),2)],
  (g,{i})=>{const n=D[i+1],h=24/n;for(let a=0;a<n;a++)for(let b=0;b<h;b++)g.rett(a,b,1,1,b<h/2?'q1':'q3');return`Largo ${n}, alto ${h}: ${n} × ${h} = <b>24</b>. ${h%2?'':`Metti la metà di sopra accanto a quella di sotto: ${2*n} × ${h/2}, ancora 24.`}`})}
{const D=[1,2,3,4,6,12];
pari('ivp-cookies','12 biscotti in parti uguali.',[0,12],[0,12],280,[scelta('i','amiche',D,2)],
  (g,{i})=>{const n=D[i],m=12/n;for(let r=0;r<n;r++)for(let c=0;c<m;c++)g.punto(c+.5,11.5-r,r%2?'p3':'p1',Math.min(9,g.w/40));return`${una(n,'amica','amiche')}, ${una(m,'biscotto','biscotti')} a testa: ${n} × ${m} = <b>12</b>.`})}
graf('ivp-tank','Il serbatoio si svuota: è una proporzionalità inversa?',[0,6.6],[0,66],[cur('t','minuti',0,6,3,.5)],
  (g,{t})=>{g.seg(0,60,6,0,'c1');punti(g,N(0,6).map(i=>[i,60-10*i]));g.punto(t,60-10*t,'man',7);const a=60-10*t;return`Restano ${de(a)} L. Il prodotto ${de(t)} × ${de(a)} = <b>${de(t*a)}</b> ${no('cambia')}; resta uguale la somma tra acqua rimasta e acqua uscita: ${de(a)} + ${de(10*t)} = 60.`},{nx:'min',ny:'litri'});
tabella('ivp-trip','120 km: se cambia la velocità, cambia il tempo.',3,[cur('v','velocità (km/h)',10,120,40,10)],
  (g,{v})=>{const n=v/20,X=tab(g,['km/h','ore','prodotto'],[[20,6,120],[v,de(120/v),120]],1,3),f=n>=1?`${de(n)}`:de(n);freccia(g,X(0),X(1),3,'× '+f);return`Velocità × ${f}, tempo ÷ ${f}: ${v} km/h per ${de(120/v)} h fanno sempre <b>120 km</b>.`});
graf('ivp-graph','Imbianchini e ore: x × y = 24.',[0,25],[0,26],[cur('x','imbianchini',1,24,4)],
  (g,{x})=>{g.curva(t=>24/t,.9,25,'c1');punti(g,[1,2,3,4,6,8,12,24].map(i=>[i,24/i]));g.punto(x,24/x,'man',7);return`${una(x,'imbianchino','imbianchini')}: 24 ÷ ${x} ${Number.isInteger(2400/x)?'=':'≈'} <b>${de(24/x)} ore</b>. La curva scende, ma non arriva mai a 0.`},{nx:'x',ny:'ore'});
graf('ivp-rects','Il rettangolo sotto la curva.',[0,25],[0,26],[cur('x','x',1,24,4,.5)],
  (g,{x})=>{const y=24/x;g.rett(0,0,x,y,'q3');g.curva(t=>24/t,.9,25,'c1').punto(x,y,'man',7);return`Larghezza ${de(x)}, altezza ${Number.isInteger(2400/x)?'':'circa '}${de(y)}: l’area è sempre <b>24</b>.`});
graf('ivp-two-graphs','Diretta e inversa a confronto.',[0,12.5],[0,25],[cur('x','x',.5,12,2,.5)],
  (g,{x})=>{g.retta(2,0,'c1').curva(t=>12/t,.4,12.5,'c3').punto(x,2*x,'p1',7).punto(x,12/x,'p3',7);return`x = ${de(x)}. Diretta: y = 2 × ${de(x)} = <b>${de(2*x)}</b>. Inversa: y = 12 ÷ ${de(x)} ${Number.isInteger(1200/x)?'=':'≈'} <b>${de(12/x)}</b>. Se x raddoppia, la prima raddoppia e la seconda si dimezza.`});
{const T=[[[1,3],[2,6],[4,12]],[[2,18],[3,12],[6,6]],[[1,9],[2,7],[4,3]]];
tabella('ivp-tests','Che cosa resta uguale?',4,[scelta('s','tabella',['prima','seconda','terza'],0)],
  (g,{s})=>{tab(g,['x','y','y ÷ x','x × y'],T[s].map(([x,y])=>[x,y,de(y/x),x*y]),-1,2.4);return[`y ÷ x è sempre 3: ${si('proporzionalità diretta')}.`,`x × y è sempre 36: ${si('proporzionalità inversa')}.`,`Né y ÷ x né x × y restano uguali: ${no('nessuna delle due')}.`][s]},{su:0})}
largo('ivp-food','Cibo per 6 persone per 10 giorni, poi arriva qualcuno.',[0,10],[0,12],250,[cur('d','dopo quanti giorni',0,8,2),cur('e','persone che arrivano',0,6,2)],
  (g,{d,e})=>{for(let i=0;i<10;i++)for(let j=0;j<6;j++)g.rett(i,j+3,1,1,i<d?'q0':'q1');const r=60-6*d;return`Consumate 6 × ${d} = ${6*d} giornate-persona su 60: ne restano ${r}. Per ${6+e} persone: ${r} ÷ ${6+e} ${Number.isInteger(100*r/(6+e))?'=':'≈'} <b>${de(r/(6+e))} giorni</b>.`});
{const L=[10,15,20,30,60];
pari('ivp-tiles','Un pavimento di 120 cm per 180 cm.',[0,180],[0,120],250,[scelta('i','lato della piastrella',L.map(l=>l+' cm'),3)],
  (g,{i})=>{const l=L[i];for(let x=0;x<180;x+=l)for(let y=0;y<120;y+=l)g.rett(x,y,l,l,(x+y)/l%2?'q1':'q0');const n=21600/l/l;return`${120/l} per ${180/l}: <b>${n} piastrelle</b>. L’area di una piastrella per il loro numero: ${l*l} × ${n} = ${mig(21600)} cm².`})}
