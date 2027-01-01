// La pagina dei problemi interattivi di un volume: elenco, problema, passi, aiuti, tasti per scrivere le formule.
// Dopo motore.js e S15.js. L'indirizzo #formula-37 apre il problema «formula» con i dati n. 37.
{
const M=MOTORE,V=PROBLEMI_I,radice=document.getElementById('problemi'),LIBRO=radice.dataset.libro,CH='problemi '+V.v,T=M.testo;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e},bott=(t,c,f)=>{const b=el('button',c,t);b.type='button';b.addEventListener('click',f);return b};
const stelle=n=>`<span class="st" role="img" aria-label="Livello ${n} su 4">${'★'.repeat(n)}</span>`;
let fatti={};try{fatti=JSON.parse(localStorage.getItem(CH))||{}}catch(e){}
const segna=(id,solo)=>{const f=fatti[id]||={volte:0,soli:0};f.volte++;if(solo)f.soli++;try{localStorage.setItem(CH,JSON.stringify(fatti))}catch(e){}};
const stato=id=>{const f=fatti[id];return!f?'':f.soli?`Risolto da solo${f.soli>1?` ${f.soli} volte`:''}`:'Risolto con un aiuto'};
const tocco=matchMedia('(pointer:coarse)').matches;

// ---- tasti per scrivere le formule: tutti sul telefono, solo i simboli dove c'è una tastiera ----
let attivo=null,lettera='x';const tasti=el('div','tasti');tasti.setAttribute('role','group');tasti.setAttribute('aria-label','Tasti per scrivere la risposta');
const TASTI=[['7','8','9','(',')','⌫'],['4','5','6','+','-','√'],['1','2','3','·','/','x²'],['0',',','x','^','±','OK']],NOMI={'⌫':'Cancella','√':'Radice','x²':'Al quadrato','^':'Elevato a','±':'Più o meno','·':'Per','/':'Fratto','OK':'Controlla','-':'Meno','+':'Più'};
const piu=el('div','piu'),EXTRA={log:'log(',ln:'ln(',sin:'sin(',cos:'cos(',tan:'tan(','logₐ':'log_',o:' o '};Object.assign(NOMI,{log:'Logaritmo decimale','logₐ':'Logaritmo in una base',ln:'Logaritmo naturale',e:'Numero e','π':'Pi greco','°':'Gradi',sin:'Seno',cos:'Coseno',tan:'Tangente',y:'y','=':'Uguale','<':'Minore','≤':'Minore o uguale','>':'Maggiore','≥':'Maggiore o uguale',o:'Oppure'});tasti.append(piu);
// tasti in più di un volume: logaritmi, seno e coseno
const altriTasti=L=>{piu.replaceChildren(...(L||[]).map(k=>tasto(k,'')))};
const tasto=(k,cl)=>{const b=bott(k=='x²'?'<i>x</i>²':k=='-'?'−':k=='logₐ'?'log<sub>a</sub>':k=='e'||k=='y'?`<i>${k}</i>`:k.replace('<','&lt;').replace('>','&gt;'),cl,()=>{const i=attivo;if(!i)return;if(k=='OK')return i.form.requestSubmit();
    const a=i.selectionStart??i.value.length,z=i.selectionEnd??a;if(k=='⌫')i.setRangeText('',a==z?Math.max(0,a-1):a,z,'end');else i.setRangeText(k=='x²'?'^2':k=='x'?lettera:EXTRA[k]||k,a,z,'end');i.dispatchEvent(new Event('input'));i.focus()});
  if(NOMI[k])b.setAttribute('aria-label',NOMI[k]);b.dataset.k=k;b.addEventListener('pointerdown',e=>e.preventDefault());return b};
for(const r of TASTI)for(const k of r)tasti.append(tasto(k,(/^[\d,x+\-⌫]$|OK/.test(k)?'cifra':'')+(k=='OK'?' ok':'')));
function casella(nome,o={}){const w=el('div','cas-w'),i=el('input');i.type='text';i.autocomplete='off';i.spellcheck=false;i.setAttribute('autocapitalize','off');i.setAttribute('aria-label',nome.replace(/<[^>]*>|\$/g,''));i.size=o.larga?18:7;if(tocco)i.inputMode='none';
  const leggo=el('div','leggo');const r=el('div','riga-c');if(o.prima)r.append(el('span','eti',T(o.prima)));r.append(i);if(o.dopo)r.append(el('span','eti',o.dopo));w.append(r,leggo);if(o.larga)w.classList.add('larga');
  i.addEventListener('input',()=>{w.classList.remove('male');let h='';if(/[\/^√²³±·*:]|\d[a-z(]|\)|[a-z]{2}|[π°_=<>≤≥]/i.test(i.value))try{h=M.anteprima(i.value)}catch(e){}leggo.innerHTML=h});
  i.addEventListener('focus',()=>{attivo=i;lettera=o.lettera||'x';tasti.querySelector('[data-k=x]').innerHTML=`<i>${lettera}</i>`;const c=i.closest('.campo');if(tasti.parentElement!=c)c.append(tasti)});
  w.valore=()=>i.value;w.fuoco=()=>i.focus();return w}
const scelta=(nome,voci,f,c='opz')=>{const g=el('div',c);g.setAttribute('role','group');g.setAttribute('aria-label',nome);let v=null;const B=voci.map(([t,x])=>bott(t,'',()=>{v=x;B.forEach(b=>b.setAttribute('aria-pressed',b==B[voci.findIndex(y=>y[1]===x)]));f&&f(x)}));B.forEach(b=>b.setAttribute('aria-pressed','false'));g.append(...B);g.valore=()=>v;return g};

// ---- un campo per ogni tipo di risposta: {el, leggi, segna, fuoco} ----
function campo(C,p){const box=el('div','campo '+C.tipo);let leggi,segnala=()=>{},prima=null;const l=C.lettera||'x';
  if(['num','esp','fun','eqz','ins'].includes(C.tipo)){const c=casella('Risposta',{larga:C.tipo!='num'||C.forma||C.larga||C.dec!=null,prima:C.prima,dopo:C.unita||(C.zero?'= 0':''),lettera:l});box.append(c);leggi=()=>c.valore();prima=c}
  if(C.tipo=='multi'){const L=C.campi.map(c=>casella(c.nome,{larga:c.tipo&&c.tipo!='num',prima:c.nome+(/\$/.test(c.nome)?' =':''),dopo:c.unita,lettera:l}));box.append(...L);leggi=()=>L.map(c=>c.valore());prima=L[0]}
  if(C.tipo=='sol'||C.tipo=='punti'){const pu=C.tipo=='punti',nomi=pu?['Nessuno','Un punto','Due punti']:C.quali=='istanti'?['Mai','Una volta','Due volte']:C.quali=='valori'?['Nessun valore','Un valore','Due valori']:['Nessuna','Una','Due','Tre','Quattro'].slice(0,(C.max||2)+1),righe=el('div','sotto-c');let n=null,L=[];
    const nuova=i=>pu?(()=>{const w=el('div','coppia'),a=casella(`Punto ${i+1}, x`),b=casella(`Punto ${i+1}, y`);w.append(el('span','eti','('),a,el('span','eti',';'),b,el('span','eti',')'));w.valore=()=>[a.valore(),b.valore()];w.fuoco=a.fuoco;return w})():casella(`Soluzione ${i+1}`,{prima:`$${l}$ =`,dopo:C.unita,lettera:l});
    const g=scelta(pu?'Quanti punti in comune':'Quante soluzioni',nomi.map((t,i)=>[t,i]),v=>{n=v;while(L.length>v)L.pop().remove();while(L.length<v){const c=nuova(L.length);L.push(c);righe.append(c)}if(v&&!L.some(c=>[].concat(c.valore()).some(Boolean)))L[0].fuoco();if(!v&&box.contains(tasti))tasti.remove()});
    box.append(el('p','quante',pu?'Quanti sono?':C.quali=='istanti'?'Quante volte ci passa?':C.quali=='valori'?'Quanti valori?':C.quante||'Quante soluzioni reali?'),g,righe);leggi=()=>({n,v:L.map(c=>c.valore())})}
  if(C.tipo=='scelta'){const g=scelta('Risposta',C.opzioni.map((o,i)=>[T(o[0]),i]),()=>p.invia(),C.righe?'opz righe':'opz');box.append(g);leggi=()=>g.valore()}
  if(C.tipo=='dis'){const g=scelta('Segno',['<','≤','>','≥'].map(o=>[o.replace('<','&lt;').replace('>','&gt;'),o]),null,'opz segni'),c=casella('Numero',{lettera:l}),r=el('div','disu');[...g.children].forEach((b,i)=>b.setAttribute('aria-label',['minore','minore o uguale','maggiore','maggiore o uguale'][i]));r.append(el('span','eti',T(`$${l}$`)),g,c);box.append(r);leggi=()=>({op:g.valore(),v:c.valore()})}
  if(C.tipo=='griglia'){const t=el('div','tab');t.style.setProperty('--n',C.colonne.length);const L=[];t.append(el('span'));C.colonne.forEach(c=>t.append(el('span','te',T(`$${c}$`))));C.righe.forEach((r,i)=>{t.append(el('span','te',T(`$${r}$`)));C.colonne.forEach((c,j)=>{const k=casella(`${r} per ${c}`);L.push(k);t.append(k)})});box.append(t);leggi=()=>L.map(c=>c.valore());segnala=r=>L.forEach((c,i)=>c.classList.toggle('male',!!r.celle?.includes(i)));prima=L[0]}
  if(C.tipo=='grafico'){const g=pianoParabola(C);box.append(g.el);leggi=()=>g.stato;box.dopo=g.ferma}
  return{C,el:box,leggi,segna:r=>segnala(r),fuoco:()=>prima&&prima.fuoco(),ferma(){box.querySelectorAll('input,button').forEach(e=>e.disabled=true);if(box.contains(tasti))tasti.remove();box.dopo&&box.dopo()}}}

// ---- disegni ----
const NS='http://www.w3.org/2000/svg';
function tela(alto,disegna){const w=el('div','tela'),s=document.createElementNS(NS,'svg');w.append(s);const agg=()=>{const L=w.clientWidth;if(!L)return;const H=alto(L);s.setAttribute('width',L);s.setAttribute('height',H);s.setAttribute('viewBox',`0 0 ${L} ${H}`);disegna(s,L,H)};const oss=new ResizeObserver(agg);oss.observe(w);w.agg=agg;return w}
const sg=(t,a)=>`<${t} ${Object.entries(a).map(([k,v])=>`${k}="${typeof v=='number'?+v.toFixed(2):v}"`).join(' ')}/>`,scr=(x,y,t,c='tk',a='middle')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${c}" text-anchor="${a}">${t}</text>`,nu=x=>String(+x.toFixed(3)).replace('-','−').replace('.',',');
const curva=([a,b,c],X,Y,x0,x1)=>{let d='';for(let i=0;i<=120;i++){const x=x0+(x1-x0)*i/120;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Math.max(-4e3,Math.min(4e3,Y(a*x*x+b*x+c))).toFixed(1)}return d};
const traccia=(f,X,Y,x0,x1,n=240)=>{let d='',su=false;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=f(x);if(Number.isNaN(y)){su=false;continue}d+=(su?'L':'M')+X(x).toFixed(1)+' '+Math.max(-4e3,Math.min(4e3,Y(y))).toFixed(1);su=true}return d};
let conta=0;
// parabola da costruire: V è il vertice (rosso), P un altro punto (blu); si spostano di 1 con il dito, il mouse o le frecce
function pianoParabola(C){const cu=C.curva,ond=cu=='onda',[NV,NP]=cu=='retta'?['Punto rosso','Punto blu']:ond?['Linea media','Cresta']:['Vertice','Altro punto'],gr=x=>ond?nu(x*45)+'°':nu(x),S={V:[0,0],P:[2,2]},id='rit'+conta++;let fermo=false,u,ox,oy,presa=null;
  const w=tela(L=>Math.min(L,460)*15.4/13.4,(s,L)=>{u=Math.min(L,460)/13.4;ox=L/2;oy=u*7.7;const X=x=>ox+x*u,Y=y=>oy-y*u;let h=`<clipPath id="${id}">${sg('rect',{x:X(-6.6),y:Y(7.6),width:13.2*u,height:15.2*u})}</clipPath>`;
    for(let i=-6;i<=6;i++)h+=sg('line',{x1:X(i),x2:X(i),y1:Y(-7.5),y2:Y(7.5),class:i?'gr':'ax'});for(let i=-7;i<=7;i++)h+=sg('line',{y1:Y(i),y2:Y(i),x1:X(-6.5),x2:X(6.5),class:i?'gr':'ax'});
    for(let i=-6;i<=6;i+=2)if(i)h+=(ond&&i%4?'':scr(X(i),Y(0)+15,gr(i)))+scr(X(0)-7,Y(i)+5,nu(i),'tk','end');h+=scr(X(6.4),Y(0)-8,'x','i')+scr(X(0)+12,Y(7)+2,'y','i');
    const[a,b]=S.V,[c,d]=S.P;if(a!=c&&cu)h+=`<path clip-path="url(#${id})" class="c sen" d="${traccia(M.CURVE[cu](S.V,S.P),X,Y,-6.6,6.6)}"/>`;else if(a!=c){const k=(d-b)/(c-a)**2;h+=`<path clip-path="url(#${id})" class="c sen" d="${curva([k,-2*a*k,k*a*a+b],X,Y,-6.6,6.6)}"/>`}
    for(const[n,[x,y],cl]of[['P',S.P,'ps'],['V',S.V,'man']])h+=`<g class="punto" data-p="${n}" tabindex="${fermo?-1:0}" role="button" aria-label="${n=='V'?NV:NP}: ${gr(x)}; ${nu(y)}. Usa le frecce."><circle cx="${X(x)}" cy="${Y(y)}" r="22" fill="transparent"/><circle cx="${X(x)}" cy="${Y(y)}" r="9" class="${cl}"/></g>`;
    const f=document.activeElement?.dataset?.p;s.innerHTML=h;if(f&&w.contains(s))s.querySelector(`[data-p=${f}]`)?.focus();dice.innerHTML=`<span><i class="pal-v"></i>${NV} (${gr(a)}; ${nu(b)})</span><span><i class="pal-p"></i>${NP} (${gr(c)}; ${nu(d)})</span>`}),dice=el('p','dice'),s=w.firstChild;
  const metti=(n,x,y)=>{x=Math.max(-6,Math.min(6,x));y=Math.max(-7,Math.min(7,y));if(S[n][0]!=x||S[n][1]!=y){S[n]=[x,y];w.agg()}};
  s.addEventListener('pointerdown',e=>{if(fermo)return;const r=s.getBoundingClientRect(),x=(e.clientX-r.left-ox)/u,y=(oy-(e.clientY-r.top))/u,D=['V','P'].map(n=>[Math.hypot(S[n][0]-x,S[n][1]-y)*u,n]).sort((a,b)=>a[0]-b[0])[0];if(D[0]>34)return;presa=D[1];s.setPointerCapture(e.pointerId);e.preventDefault()});
  s.addEventListener('pointermove',e=>{if(!presa)return;const r=s.getBoundingClientRect();metti(presa,Math.round((e.clientX-r.left-ox)/u),Math.round((oy-(e.clientY-r.top))/u))});for(const t of['pointerup','pointercancel'])s.addEventListener(t,()=>presa=null);
  s.addEventListener('touchstart',e=>{const t=e.touches[0],r=s.getBoundingClientRect(),x=(t.clientX-r.left-ox)/u,y=(oy-(t.clientY-r.top))/u;if(!fermo&&['V','P'].some(n=>Math.hypot(S[n][0]-x,S[n][1]-y)*u<=34))e.preventDefault()},{passive:false});
  s.addEventListener('keydown',e=>{const n=e.target.dataset?.p,d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!n||!d||fermo)return;e.preventDefault();metti(n,S[n][0]+d[0],S[n][1]+d[1])});
  const box=el('div','piano');box.append(w,dice);return{el:box,stato:S,ferma(){fermo=true;w.agg()}}}
// grafico di controllo dopo la risposta: parabola, retta facoltativa, punti
// curve: funzioni qualsiasi, oppure [a,b,r] per una circonferenza, con la finestra [x0,x1,y0,y1]; nome: che cosa si vede, per chi ascolta
function grafico({f,curve,nome,px:passoX,retta,punti=[],zeri=[],assi=['x','y'],finestra}){const q=f?f[0]:[1,0,0],F=x=>q[0]*x*x+q[1]*x+q[2],P=[...punti,...zeri.map(z=>[M.num(z),0])],vx=-q[1]/(2*q[0]);let x0,x1,y0,y1;
  if(finestra)[x0,x1,y0,y1]=finestra;else{const xs=[vx,0,...P.map(p=>p[0])];x0=Math.min(...xs);x1=Math.max(...xs);const m=Math.max(1.5,(x1-x0)*.25);x0-=m;x1+=m;const ys=[0,F(vx),...P.map(p=>p[1]),F(0)];if(!P.length){ys.push(F(vx+1.5));if(retta)ys.push(retta[0]*vx+retta[1])}y0=Math.min(...ys);y1=Math.max(...ys);const n=(y1-y0||2)*.18;y0-=n;y1+=n}
  const passo=d=>{const p=10**Math.floor(Math.log10(d));return d/p<1.5?p/5:d/p<3.5?p/2:d/p<7.5?p:2*p},id='rit'+conta++;
  return tela(L=>Math.min(300,L*.62),(s,L,H)=>{const X=x=>14+(x-x0)/(x1-x0)*(L-28),Y=y=>H-14-(y-y0)/(y1-y0)*(H-28);const AX=Math.max(8,Math.min(L-8,X(0))),AY=Math.max(8,Math.min(H-8,Y(0))),sotto=Y(0)+15<=H-6;let te='',h=`<clipPath id="${id}">${sg('rect',{x:4,y:4,width:L-8,height:H-8})}</clipPath>`;const px=passoX||Math.max(1,passo(x1-x0)),py=passo(y1-y0);
    for(let i=Math.ceil(x0/px)*px;i<=x1;i+=px){h+=sg('line',{x1:X(i),x2:X(i),y1:8,y2:H-8,class:'gr'});if(Math.abs(i)>1e-9&&X(i)<L-24)te+=scr(X(i),sotto?AY+15:AY-6,nu(i))}for(let i=Math.ceil(y0/py)*py;i<=y1;i+=py){h+=sg('line',{y1:Y(i),y2:Y(i),x1:8,x2:L-8,class:'gr'});const t=nu(i),de=AX<14+t.length*8;if(Math.abs(i)>1e-9&&Y(i)>(de?36:26)&&(Y(0)==AY||Math.abs(Y(i)-AY)>20))te+=scr(AX+(de?6:-6),Y(i)+(de?-4:5),t,'tk',de?'start':'end')}
    h+=sg('line',{x1:8,x2:L-8,y1:Y(0),y2:Y(0),class:'ax'})+sg('line',{y1:8,y2:H-8,x1:X(0),x2:X(0),class:'ax'});te+=scr(L-10,Math.max(18,AY-7),assi[0],'i','end')+(AX>L-20?scr(AX-5,17,assi[1],'i','end'):scr(AX+7,17,assi[1],'i','start'));
    h+=`<g clip-path="url(#${id})">${curve?curve.map((g,i)=>Array.isArray(g)?sg('ellipse',{cx:X(g[0]),cy:Y(g[1]),rx:X(g[2])-X(0),ry:Y(0)-Y(g[2]),class:'c sen'}):`<path class="c ${i?'c2':'sen'}" d="${traccia(g,X,Y,x0,x1)}"/>`).join(''):`<path class="c sen" d="${curva(q,X,Y,finestra?0:x0-1,x1+(finestra?0:1))}"/>`}${retta?sg('line',{x1:X(x0-1),x2:X(x1+1),y1:Y(retta[0]*(x0-1)+retta[1]),y2:Y(retta[0]*(x1+1)+retta[1]),class:'c2'}):''}</g><g class="alone">${te}</g>`+P.map(p=>sg('circle',{cx:X(p[0]),cy:Y(p[1]),r:6,class:'man'})).join('');
    s.innerHTML=h;s.setAttribute('role','img');s.setAttribute('aria-label',(nome||'Grafico della parabola')+(retta?' e della retta':'')+(P.length?`, con ${P.length==1?'un punto':P.length+' punti'} in evidenza`:''))})}
// il recinto: il cursore cambia x, la rete resta la stessa
function recinto({n,L:R}){const max=R/n,box=el('div','rec');let x=Math.max(1,Math.round(max*.35));const w=tela(L=>max*Math.min(3.2*60/max,(L-90)/R)+62,(s,L,H)=>{const lun=R-n*x,k=(H-62)/max,a=lun*k,b=x*k,X=L/2-a/2,Y=26;let h=sg('rect',{x:6,y:Y-14,width:L-12,height:14,class:'muro'});h+=sg('rect',{x:X,y:Y,width:a,height:b,class:'prato'});
    h+=`<path class="rete" d="M${X} ${Y}v${b}h${a}v${-b}${Array.from({length:n-2},(_,i)=>`M${X+a*(i+1)/(n-1)} ${Y}v${b}`).join('')}"/>`;h+=scr(L/2,Y+b+22,nu(lun)+' m','lab')+scr(X-8,Y+b/2+6,nu(x)+' m','lab','end')+scr(14,Y-3.5,'muro','tk muro-t','start');s.innerHTML=h;s.setAttribute('role','img');s.setAttribute('aria-label',`Recinto contro il muro: tratti di ${x} m, lato lungo ${lun} m`)});
  const lab=el('label','cur'),i=el('input'),o=el('output');i.type='range';i.min=1;i.max=Math.ceil(max)-1;i.step=1;i.value=x;const di=()=>{o.innerHTML=T(`$x$ = ${nu(x)} m`)};di();i.addEventListener('input',()=>{x=+i.value;di();w.agg()});lab.append(el('span','','Tratti perpendicolari al muro'),o,i);box.append(w,lab);return box}

// schizzo: punti [x,y,nome,dove], lati [i,j,scritta,dove,classe], angoli [vertice,i,j,scritta]; dove è 's','g','d','n' (sinistra, giù, destra, su)
function schizzo({punti:P,lati=[],angoli=[],nome}){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),W=Math.max(...xs)-x0,A=Math.max(...ys)-y0,k=L=>Math.min((L-120)/W,230/A,60*8/W);
  return tela(L=>A*k(L)+76,(s,L,H)=>{const u=k(L),ox=(L-W*u)/2,Q=P.map(p=>[ox+(p[0]-x0)*u,H-38-(p[1]-y0)*u]),D={s:[-9,5,'end'],d:[9,5,'start'],g:[0,21,'middle'],n:[0,-9,'middle']};let h='',t='';
    for(const[i,j,w,d='g',c='']of lati){const a=Q[i],b=Q[j];h+=sg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:'lato '+c});if(w){const[q,r,m]=D[d];t+=scr((a[0]+b[0])/2+q,(a[1]+b[1])/2+r,w,'lab',m)}}
    for(const[v,i,j,w]of angoli){const c=Q[v],[p,q]=[i,j].map(n=>Math.atan2(Q[n][1]-c[1],Q[n][0]-c[0]));let d=q-p;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const R=w?30:15,e=n=>`${(c[0]+R*Math.cos(n)).toFixed(1)} ${(c[1]+R*Math.sin(n)).toFixed(1)}`;h+=w?`<path class="arco" d="M${e(p)}A${R} ${R} 0 0 ${d>0?1:0} ${e(q)}"/>`:`<path class="arco" d="M${e(p)}L${(c[0]+R*(Math.cos(p)+Math.cos(q))).toFixed(1)} ${(c[1]+R*(Math.sin(p)+Math.sin(q))).toFixed(1)}L${e(q)}"/>`;
      if(w){const m=p+d/2,r=Math.abs(d)<.7?54:50;t+=scr(c[0]+r*Math.cos(m),c[1]+r*Math.sin(m)+5,w,'lab')}}
    P.forEach((p,i)=>{if(p[2]){const[q,r,m]=D[p[3]||'g'];t+=scr(Q[i][0]+q,Q[i][1]+r,p[2],'lab nome-p',m)}});s.innerHTML=h+t;s.setAttribute('role','img');s.setAttribute('aria-label',nome||'Disegno del problema')})}
const tabella=R=>el('div','dt',`<table>${R.map(r=>`<tr>${r.map((c,i)=>i?`<td>${T(`$${c}$`)}</td>`:`<th scope="row">${T(c)}</th>`).join('')}</tr>`).join('')}</table>`);

// ---- elenco ----
function elenco(){document.title=radice.dataset.titolo;const n=V.problemi.filter(p=>fatti[p.id]).length,box=el('div','elenco');
  box.append(el('p','quanti',n?`Ne hai risolti ${n} su ${V.problemi.length}.`:'Ogni volta i dati cambiano, quindi puoi rifare lo stesso problema quanto vuoi. Se ti blocchi ci sono gli aiuti e i passaggi guidati.'));
  let ul,gruppo=null;for(const p of V.problemi){if(!ul||(p.gruppo||'')!=gruppo){gruppo=p.gruppo||'';if(gruppo)box.append(el('h2','gruppo',gruppo));ul=el('ol','lista');box.append(ul)}const li=el('li'),a=el('a','',`<span class="cap-n"><small>Cap.</small>${p.cap}</span><span class="tit"><strong>${p.nome}</strong><span>${p.che}</span><small>${stelle(p.livello)}${stato(p.id)?` <b>✓ ${stato(p.id)}</b>`:''}</small></span><span class="for" aria-hidden="true">${M.mf(p.mini)}</span>`);a.href='#'+p.id;li.append(a);ul.append(li)}
  radice.replaceChildren(box);const h=document.querySelector('.intro');if(h)h.hidden=false}

// ---- un problema ----
function problema(P,n,mostra){const L=P.varianti(),i0=V.problemi.indexOf(P);n=Math.min(L.length,Math.max(1,n||1+Math.floor(Math.random()*L.length)));const c=P.crea(L[n-1]),h=document.querySelector('.intro');if(h)h.hidden=true;document.title=P.nome;
  let aiuti=0,passi=!!P.guidato,k=0,sbagli=0,finito=false,aiutato=false;tasti.remove();altriTasti(P.tasti||V.tasti);
  const box=el('article','problema'),su=el('p','su','<a href="#elenco">Tutti i problemi</a>');box.append(su,el('h2','nome',P.nome),el('p','meta',`${stelle(P.livello)} <span>Capitolo ${P.cap}</span> <a href="${P.libro||LIBRO}cap${String(P.cap).padStart(2,'0')}.html">Ripassa nel libro</a>`));
  const carta=el('div','carta');carta.append(el('p','testo',T(c.testo)));if(c.tabella)carta.append(tabella(c.tabella));if(c.disegno){const g=el('div','rec');g.append(schizzo(c.disegno));carta.append(g)}if(c.figura){const g=el('div','rec');g.append(grafico(c.figura));carta.append(g)}if(P.figura=='recinto')carta.append(recinto(c.dati));
  const lista=el('ol','passi'),zona=el('div','zona-r'),aiu=el('div','aiuti'),fine=el('div','fine');aiu.setAttribute('aria-live','polite');carta.append(lista,zona,aiu,fine);box.append(carta);
  const dati=el('details','dati');dati.append(el('summary','',`Dati n. ${n} di ${L.length}`));const df=el('form'),di=el('input');di.type='number';di.min=1;di.max=L.length;di.value=n;di.inputMode='numeric';di.setAttribute('aria-label','Numero dei dati');const db=el('button','','Apri');df.append(el('p','','Con lo stesso numero tutta la classe vede gli stessi dati.'),di,db);df.addEventListener('submit',e=>{e.preventDefault();apri(P.id,+di.value)});dati.append(df);box.append(dati);
  const giro=el('nav','giro');for(const[d,t]of[[-1,'Precedente'],[1,'Successivo']]){const q=V.problemi[i0+d];giro.append(q?el('a',d>0?'poi':'',`<small>${t}</small>${q.nome}`):el('span'));if(q)giro.lastChild.href='#'+q.id}box.append(giro);
  const altri=bott('Altri dati','pieno',()=>{let m;do m=1+Math.floor(Math.random()*L.length);while(m==n&&L.length>1);apri(P.id,m)});
  const altri2=bott('Altri dati','',()=>altri.click());
  // una domanda: campo, esito, pulsanti
  function domanda(C,testo,quandoOk,extra){const f=el('form','dom'),esito=el('div','esito'),bt=el('div','bt');esito.setAttribute('role','status');if(testo)f.append(el('p','chiede',T(testo)));const p={invia:()=>f.requestSubmit()},x=campo(C,p);let no=0;
    if(C.tipo!='scelta'){const b=el('button','pieno','Controlla');b.type='submit';bt.append(b)}f.append(x.el,esito,bt);extra(bt);
    f.addEventListener('submit',e=>{e.preventDefault();if(f.dataset.ok)return;const r=M.correggi(C,x.leggi());x.segna(r);if(r.ok){f.dataset.ok=1;x.ferma();quandoOk(f,x);return}no++;esito.className='esito no';esito.innerHTML='';requestAnimationFrame(()=>esito.innerHTML=T(r.msg));f.dispatchEvent(new CustomEvent('sbaglio',{detail:no}))});
    return{f,x,bt,esito}}
  function soluzione(aperta){const d=el('details','sol-t');d.open=aperta;d.append(el('summary','',aperta?'Soluzione':'Vedi i passaggi'));const o=el('ol');c.soluzione.forEach(s=>o.append(el('li','',T(s))));d.append(o);return d}
  function chiudi(ok){finito=true;aiu.replaceChildren();if(ok){segna(P.id,!aiutato);fine.append(el('p','giusto',`<b>Giusto!</b> ${aiutato?'':'Senza aiuti. '}${T(c.chiusura||'')}`))}else if(c.chiusura)fine.append(soluzione(true),el('p','nota',T(c.chiusura)));else fine.append(soluzione(true));
    if(c.grafico){const g=el('div','graf');g.append(grafico(c.grafico));fine.append(g)}if(ok)fine.append(soluzione(false));const b=el('div','bt');b.append(altri);const q=V.problemi[i0+1];if(q&&ok)b.append(bott('Problema successivo','',()=>apri(q.id)));fine.append(b);if(!ok)fine.insertBefore(el('p','nota','Ora prova tu con altri dati.'),b);fine.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  function ultima(fuoco){zona.replaceChildren();const guidato=lista.children.length>0;let ba,bs;
    const vedi=()=>{if(bs)return;bs=bott('Vedi la soluzione','',()=>{D.x.ferma();D.f.remove();chiudi(false)});D.bt.append(bs)};
    const D=domanda(c.finale,c.finale.domanda||(guidato?'Ora la risposta finale.':''),f=>{f.querySelector('.bt').remove();f.querySelector('.esito').remove();chiudi(true)},bt=>{ba=bott(`Aiuto`,'',()=>{aiutato=true;aiu.append(el('p','',T(c.aiuti[aiuti++])));dice();if(aiuti==c.aiuti.length)vedi()});const dice=()=>{const r=c.aiuti.length-aiuti;ba.textContent=aiuti?`Altro aiuto (${r})`:'Aiuto';if(!r)ba.remove()};dice();if(ba.isConnected||aiuti<c.aiuti.length)bt.append(ba);
      if(!guidato&&c.passi.length)bt.append(bott('Un passo alla volta','',()=>{passi=true;aiutato=true;aiu.replaceChildren();passo(true)}));if(!guidato)bt.append(altri2)});
    if(aiuti>=c.aiuti.length)vedi();D.f.addEventListener('sbaglio',e=>{if(e.detail>=2)vedi()});zona.append(D.f);if(fuoco||!tocco)D.x.fuoco()}
  function passo(fuoco){zona.replaceChildren();if(k>=c.passi.length)return ultima(fuoco);const p=c.passi[k];let bs;const avanti=mio=>{const li=el('li','',`<span class="${mio?'si':'dato'}">${T(p.fatto)}</span>`);lista.append(li);k++;tasti.remove();passo(true);zona.scrollIntoView({block:'nearest'})};
    const D=domanda(p.campo,p.domanda,()=>avanti(true),bt=>{const b=bott('Aiuto','',()=>{if(!P.guidato)aiutato=true;aiutato=true;D.f.insertBefore(el('p','sugg',T(p.aiuto)),D.esito);b.remove()});bt.append(b)});
    D.f.prepend(el('p','conta',`Passo ${k+1} di ${c.passi.length+1}`));D.f.addEventListener('sbaglio',e=>{if(e.detail>=2&&!bs){bs=bott('Mostra questo passo','',()=>{aiutato=true;avanti(false)});D.bt.append(bs)}});zona.append(D.f);if(fuoco||!tocco)D.x.fuoco()}
  radice.replaceChildren(box);passi?passo(false):ultima(false);if(mostra)scrollTo(0,Math.max(0,radice.getBoundingClientRect().top+scrollY-12));return n}
// ---- indirizzi ----
let mio='';
function vai(mostra){const h=decodeURIComponent(location.hash.slice(1)),m=/^(.*?)(?:-(\d+))?$/.exec(h),P=V.problemi.find(p=>p.id==h)||V.problemi.find(p=>p.id==m[1]);if(!P)return elenco();const n=problema(P,P.id==h?0:+m[2],mostra);mio='#'+P.id+'-'+n;try{history.replaceState(null,'',mio)}catch(e){}}
function apri(id,n){const h='#'+id+(n?'-'+n:'');if(location.hash==h)vai(true);else location.hash=h}
addEventListener('hashchange',()=>{if(location.hash!=mio||!radice.querySelector('.problema'))vai(true)});
vai(false);
}
