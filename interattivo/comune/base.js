// Base delle figure interattive. Nessuna libreria: SVG disegnato alla larghezza disponibile.
const PI=Math.PI,NS='http://www.w3.org/2000/svg';
const it=(x,d=2)=>{const r=(Math.abs(x)<.5*10**-d?0:x).toFixed(d);return r.replace('.',',').replace('-','−')};
const it1=x=>it(x,1).replace(/,0$/,''); // senza lo zero finale: 2 e non 2,0
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function mcd(a,b){return b?mcd(b,a%b):a}
// scrive x come frazione di π quando lo è (denominatori fino a 12), altrimenti in decimale
function pi(x){for(const q of[1,2,3,4,6,12]){const p=Math.round(x/PI*q);if(Math.abs(x-p*PI/q)<1e-6){if(!p)return'0';const g=mcd(Math.abs(p),q),n=Math.abs(p)/g,d=q/g;return(p<0?'−':'')+(n==1?'':n)+'π'+(d==1?'':'/'+d)}}return it(x)}
const ore=t=>{let m=Math.round(t*60);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};

// Certi telefoni ingrandiscono ogni testo, anche quello dentro l'SVG: --z è il fattore, misurato confrontando con canvas, che non lo subisce
function zoomTesto(){const s=document.createElementNS(NS,'svg'),t=document.createElementNS(NS,'text'),c=document.createElement('canvas').getContext('2d');
  s.style.cssText='position:absolute;visibility:hidden;width:0;height:0';t.style.cssText='font:100px sans-serif';t.textContent='mmmm';s.append(t);document.body.append(s);c.font='100px sans-serif';
  const z=t.getComputedTextLength()/c.measureText('mmmm').width;s.remove();if(z>1.02)document.documentElement.style.setProperty('--z',z.toFixed(3))}
zoomTesto();

// Disegno: raccoglie elementi SVG come testo
class Dis{
  constructor(w,h){this.w=w;this.h=h;this.s=[]}
  vista(x0,x1,y0,y1,l,t,r,b){this.X=x=>l+(x-x0)/(x1-x0)*(r-l);this.Y=y=>b-(y-y0)/(y1-y0)*(b-t);this.d=[x0,x1,y0,y1,l,t,r,b];return this}
  add(x){this.s.push(x);return this}
  linea(x1,y1,x2,y2,c){return this.add(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${c}"/>`)}
  seg(a,b,c,d,k){return this.linea(this.X(a),this.Y(b),this.X(c),this.Y(d),k)}
  curva(f,a,b,c,n=240){const[,,y0,y1]=this.d,m=(y1-y0)*2;let p='',su=false;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||y>y1+m||y<y0-m){su=false;continue}p+=(su?'L':'M')+this.X(x).toFixed(1)+' '+this.Y(y).toFixed(1);su=true}return this.add(`<path d="${p}" class="c ${c}"/>`)}
  punto(x,y,c,r=6){return this.add(`<circle cx="${this.X(x).toFixed(1)}" cy="${this.Y(y).toFixed(1)}" r="${r}" class="${c}"/>`)}
  testo(px,py,s,c='',a='middle'){return this.add(`<text x="${px.toFixed(1)}" y="${py.toFixed(1)}" text-anchor="${a}" class="${c}">${s}</text>`)}
  assi(xt,yt,fx=pi,fy=y=>it(y,0),nx='x',ny='y'){const[x0,x1,y0,y1,l,t,r,b]=this.d;const Y0=this.Y(clamp(0,y0,y1)),X0=this.X(clamp(0,x0,x1));
    // le etichette ai bordi restano dentro il disegno
    const largh=s=>String(s).length*7.6+5,dentro=(p,s)=>p<0||p>this.w?p:clamp(p,largh(s)/2,this.w-largh(s)/2);
    this.linea(l,Y0,r,Y0,'ax').linea(X0,t,X0,b,'ax');
    for(const x of xt){const p=this.X(x);this.linea(p,Y0-4,p,Y0+4,'ax');if(Math.abs(p-X0)>3)this.testo(dentro(p,fx(x)),Math.min(Y0+19,this.h-3),fx(x),'tk')}
    for(const y of yt)if(Math.abs(this.Y(y)-Y0)>3)this.linea(X0-4,this.Y(y),X0+4,this.Y(y),'ax').testo(Math.max(X0-8,largh(fy(y))-4),this.Y(y)+5,fy(y),'tk','end');
    return this.testo(r,Y0-8,nx,'tk i','end').testo(Math.min(X0+9,this.w-largh(ny)),t+11,ny,'tk i','start')}
  html(al){return`<svg viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}" role="img" aria-label="${al}">${this.s.join('')}</svg>`}
}
let clipN=0;
// Scheletro di una figura: tela, comandi, lettura
function figura(id,titolo,campi,disegna,opz={}){
  const el=document.getElementById('w-'+id);if(!el)return;
  const v={};campi.forEach(c=>v[c.k]=c.v);
  el.innerHTML=`<p class="wt">${titolo}</p><div class="tela"></div><p class="let" aria-live="off"></p><div class="cmd">${campi.map(c=>`<label for="${id}-${c.k}"><span>${c.n}</span><output id="${id}-${c.k}-o"></output><input type="range" id="${id}-${c.k}" min="${c.a}" max="${c.b}" step="${c.s||'any'}" value="${c.v}"></label>`).join('')}</div><div class="bt">${(opz.bottoni||[]).map((b,i)=>`<button type="button" data-b="${i}">${b[0]}</button>`).join('')}</div>`;
  const tela=el.querySelector('.tela'),let_=el.querySelector('.let');
  const F={v,el,tela,campi,set(o){for(const k in o){const c=campi.find(c=>c.k==k);let x=o[k];if(c)x=clamp(x,c.a,c.b);v[k]=x}agg()}};
  function agg(){const w=tela.clientWidth;if(!w)return;
    for(const c of campi){const i=document.getElementById(`${id}-${c.k}`);if(document.activeElement!==i||Math.abs(i.value-v[c.k])>1e-9)i.value=v[c.k];const t=c.f(v[c.k],v);document.getElementById(`${id}-${c.k}-o`).textContent=t;i.setAttribute('aria-valuetext',t)}
    const[svg,txt]=disegna(v,w,F);tela.innerHTML=svg;let_.innerHTML=String(txt).replace(/(\d) (km|kg|[cm]?m|g|m?L)(?![\wàèéìòù])/g,'$1&nbsp;$2').replace(/[a-zàù]{23,}/g,p=>p.replace(/(mila|mille|cento)(?=[a-z])/g,'$1&shy;'))}
  F.agg=agg;
  campi.forEach(c=>{document.getElementById(`${id}-${c.k}`).addEventListener('input',e=>{let x=+e.target.value;for(const g of c.g||[])if(Math.abs(x-g)<(c.b-c.a)*.012)x=g;if(c.no0&&Math.abs(x)<.1)x=x<0?-.1:.1;v[c.k]=x;F.ferma&&F.ferma();opz.mossa&&opz.mossa(F);agg()})});
  el.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{opz.bottoni[+b.dataset.b][1](F,b);agg()}));
  if(opz.trascina){let giu=false;const m=e=>{const r=tela.getBoundingClientRect();opz.trascina(F,e.clientX-r.left,e.clientY-r.top);agg()};
    tela.classList.add('tr');tela.addEventListener('pointerdown',e=>{if(!opz.presa||opz.presa(F,e.clientX-tela.getBoundingClientRect().left,e.clientY-tela.getBoundingClientRect().top)){giu=true;tela.setPointerCapture(e.pointerId);F.ferma&&F.ferma();m(e);e.preventDefault()}});
    tela.addEventListener('pointermove',e=>giu&&m(e));for(const t of['pointerup','pointercancel'])tela.addEventListener(t,()=>giu=false);
    tela.addEventListener('touchmove',e=>{if(giu)e.preventDefault()},{passive:false})}
  const ro=new ResizeObserver(agg);ro.observe(tela);agg();return F}
// Animazione di un parametro, con pulsante Avvia / Ferma
function anima(k,vel){return['Avvia',(F,b)=>{if(F.ferma)return F.ferma();let last=0,id;const c=F.campi.find(c=>c.k==k);b.textContent='Ferma';
  F.ferma=()=>{cancelAnimationFrame(id);b.textContent='Avvia';F.ferma=null};
  const p=t=>{if(last){let x=F.v[k]+vel*Math.min(.1,(t-last)/1000);if(x>c.b)x=c.a;F.v[k]=x;F.agg()}last=t;id=requestAnimationFrame(p)};id=requestAnimationFrame(p)}]}

// ---- Piano cartesiano con punti da trascinare ----
// numero come frazione se il denominatore è al più 12, altrimenti decimale
function fr(x,d=2){if(!isFinite(x))return'?';for(let q=1;q<=12;q++){const p=Math.round(x*q);if(Math.abs(x*q-p)<1e-7){return(p<0?'−':'')+Math.abs(p)+(q==1?'':'/'+q)}}return it(x,d)}
// coefficiente davanti a una lettera: 1 e −1 non si scrivono
const co=(a,l)=>Math.abs(a-1)<1e-9?l:Math.abs(a+1)<1e-9?'−'+l:(/\//.test(fr(a))?`(${fr(a)})`:fr(a))+l;
const seg=b=>Math.abs(b)<1e-9?'':b<0?' − '+fr(-b):' + '+fr(b);
const retta=(m,q)=>Math.abs(m)<1e-9?`y = ${fr(q)}`:`y = ${co(m,'x')}${seg(q)}`;
const gen=(a,b,c)=>{const t=[];if(a)t.push(co(a,'x'));if(b)t.push(t.length?(b<0?'− ':'+ ')+co(Math.abs(b),'y'):co(b,'y'));return`${t.join(' ')||'0'} = ${fr(c)}`};
const pt=(x,y)=>`(${fr(x)}; ${fr(y)})`;
Object.assign(Dis.prototype,{
  griglia(p=1){const[x0,x1,y0,y1]=this.d;for(let x=Math.ceil(x0/p)*p;x<=x1;x+=p)this.seg(x,y0,x,y1,'gr');for(let y=Math.ceil(y0/p)*p;y<=y1;y+=p)this.seg(x0,y,x1,y,'gr');return this},
  // a·x + b·y = c, tagliata sul riquadro
  gen(a,b,c,k){const[x0,x1,y0,y1]=this.d,P=[],e=1e-9;if(Math.abs(b)>e)for(const x of[x0,x1]){const y=(c-a*x)/b;if(y>=y0-e&&y<=y1+e)P.push([x,y])}if(Math.abs(a)>e)for(const y of[y0,y1]){const x=(c-b*y)/a;if(x>=x0-e&&x<=x1+e)P.push([x,y])}
    if(P.length<2)return this;let B=[0,P[0],P[0]];for(const p of P)for(const q of P){const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d>B[0])B=[d,p,q]}return B[0]?this.seg(...B[1],...B[2],k):this},
  retta(m,q,k){return this.gen(-m,1,q,k)},
  poli(P,k){return this.add(`<polygon points="${P.map(p=>this.X(p[0]).toFixed(1)+','+this.Y(p[1]).toFixed(1)).join(' ')}" class="${k}"/>`)},
  // semipiano a·x + b·y ≤ c (tagliato sul poligono dato)
  retto(P,u,v,s=13){const n=([a,b])=>{const l=Math.hypot(a,b)||1;return[a/l*s,-b/l*s]},a=n(u),b=n(v),x=this.X(P[0]),y=this.Y(P[1]);return this.add(`<path d="M${x+a[0]} ${y+a[1]}l${b[0]} ${b[1]}L${x+b[0]} ${y+b[1]}" class="ang"/>`)},
  nome(x,y,s,dx=12,dy=-10,k='lab'){return this.testo(this.X(x)+dx,this.Y(y)+dy,s,k,dx<0?'end':'start')}
});
function taglia(P,a,b,c){const R=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],f=a*p[0]+b*p[1]-c,g=a*q[0]+b*q[1]-c;if(f<=1e-9)R.push(p);if(f*g<-1e-15){const t=f/(f-g);R.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}});return R}
// o: {x:[a,b], y:[c,d], alto, libero (scale diverse), nudo (senza assi né griglia), nx, ny, tx, ty (tacche), punti:{A:[x,y]}, passo, campi, bottoni, vincolo(F,k,x,y), disegna(g,v,F)}
function piano(id,titolo,o){
  const nomi=Object.keys(o.punti||{}),pas=o.passo||1;
  const F=figura(id,titolo,o.campi||[],(v,w,F)=>{
    if(!F.p){F.p={};for(const k of nomi)F.p[k]=[...o.punti[k]];F.sel=nomi[0]}
    const sx=o.x[1]-o.x[0],sy=o.y[1]-o.y[0],ml=o.libero?46:18,W=w-ml-16;let u=W/sx,H=o.libero?(w<620?250:310):Math.min(u*sy,o.alto||430),l=ml,r=w-16;
    if(!o.libero&&u*sy>H){u=H/sy;const c=(w-u*sx)/2;l=c;r=w-c}
    const g=new Dis(w,H+(o.libero?42:30)).vista(...o.x,...o.y,l,14,r,14+H);F.g=g;
    const tac=(a,p)=>{const R=[];for(let x=Math.ceil(a[0]/p)*p;x<=a[1]+1e-9;x+=p)if(Math.abs(x)>1e-9)R.push(+x.toFixed(6));return R};
    if(!o.libero&&!o.nudo)g.griglia(o.gr||1);const fit=(a,px)=>{const s=a[1]-a[0];return[1,2,5,10,20,50,100,200,500].find(p=>px/s*p>=30)};
    const fuori=g.s.length;const testo=o.disegna(g,v,F);const dis=g.s.splice(fuori);
    if(!o.nudo)g.assi(o.tx||tac(o.x,fit(o.x,r-l)),o.ty||tac(o.y,fit(o.y,H)),o.fx||tacca,o.fy||tacca,o.nx||'x',o.ny||'y');g.s.push(...dis);
    for(const k of nomi){g.punto(...F.p[k],'man',8);if(k.length<3)g.nome(...F.p[k],k)}
    return[g.html(titolo),testo]},{bottoni:o.bottoni,
    presa:nomi.length?(F,x,y)=>{let m=34,s=null;for(const k of nomi){const d=Math.hypot(F.g.X(F.p[k][0])-x,F.g.Y(F.p[k][1])-y);if(d<m){m=d;s=k}}if(s)F.sel=s;return!!s}:()=>false,
    trascina:(F,x,y)=>{const[x0,x1,y0,y1,l,t,r,b]=F.g.d;F.vai(F.sel,x0+(x-l)/(r-l)*(x1-x0),y0+(b-y)/(b-t)*(y1-y0))}});
  if(!F)return;
  F.vai=(k,x,y)=>{const q=(a,[c,d])=>clamp(+(Math.round(a/pas)*pas).toFixed(6),c,d);let p=[q(x,o.x),q(y,o.y)];if(o.vincolo)p=o.vincolo(F,k,...p)||F.p[k];F.p[k]=p};
  F.metti=P=>{for(const k in P)F.p[k]=[...P[k]]};
  if(nomi.length){F.tela.tabIndex=0;F.tela.setAttribute('aria-label',`${titolo} Frecce per spostare il punto${nomi.length>1?', N per passare al punto seguente':''}.`);F.tela.setAttribute('role','application');
    F.tela.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d){F.vai(F.sel,F.p[F.sel][0]+d[0]*pas,F.p[F.sel][1]+d[1]*pas);F.agg();e.preventDefault()}else if(/^n$/i.test(e.key)){F.sel=nomi[(nomi.indexOf(F.sel)+1)%nomi.length]}})}
  else F.tela.classList.remove('tr');
  return F}

// ---- Fogli senza assi: tessere, rettangoli, rette dei numeri ----
// esponente intero in cifre alte
const esp=n=>String(n).replace(/[-−]/,'⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
// ax² + bx + c
const trin=(a,b,c)=>{let s=a?co(a,'x²'):'';if(b)s+=s?(b<0?' − ':' + ')+co(Math.abs(b),'x'):co(b,'x');return s?s+seg(c):fr(c)};
// (x − r)
// numero accanto a una tacca: una cifra decimale se basta, altrimenti due o tre
const tacca=x=>{const d=[1,2].find(n=>Math.abs(+x.toFixed(n)-x)<1e-9);return d==1?it1(x):it(x,d||3)};
const fat=r=>r?`(x${seg(-r)})`:'x';
const par=x=>x<0?`(${fr(x)})`:fr(x);
Object.assign(Dis.prototype,{
  rett(x,y,w,h,k,s=''){if(w<=1e-9||h<=1e-9)return this;const l=this.X(x),r=this.X(x+w),t=this.Y(y+h),b=this.Y(y);this.add(`<rect x="${l.toFixed(1)}" y="${t.toFixed(1)}" width="${(r-l).toFixed(1)}" height="${(b-t).toFixed(1)}" class="${k}"/>`);if(s!==''&&String(s).length*8+4<r-l&&b-t>17)this.testo((l+r)/2,(t+b)/2+5,s,'lab');return this},
  // misura di un lato, scritta fuori dalla figura: quo orizzontale (sotto, oppure sopra se su), quv verticale (a sinistra)
  quo(a,b,y,s,k='',su=0){const p=this.Y(y)+(su?-7:7);return this.linea(this.X(a),p,this.X(b),p,'ax').testo((this.X(a)+this.X(b))/2,p+(su?-6:16),s,'lab '+k)},
  quv(a,b,x,s,k=''){return this.linea(this.X(x)-7,this.Y(a),this.X(x)-7,this.Y(b),'ax').testo(this.X(x)-12,(this.Y(a)+this.Y(b))/2+5,s,'lab '+k,'end')},
  par2(a,b,c,k,x0=this.d[0],x1=this.d[1]){return this.curva(x=>(a*x+b)*x+c,x0,x1,k)}
});
// o: {x:[a,b], y:[c,d] (anche funzioni di v), alto, ml, campi, bottoni, disegna(g,v,w)}: stessa scala nelle due direzioni
function foglio(id,titolo,o){return figura(id,titolo,o.campi||[],(v,w)=>{const f=a=>typeof a=='function'?a(v):a,X=f(o.x),Y=f(o.y),ml=o.ml??56,mr=o.mr??18,sx=X[1]-X[0],sy=Y[1]-Y[0],u=Math.min((w-ml-mr)/sx,(o.alto||300)/sy),H=o.fisso?(o.alto||300):u*sy,l=ml+(w-ml-mr-u*sx)/2;
  const g=new Dis(w,H+58);o.stira?g.vista(...X,...Y,ml,30,w-mr,30+H):g.vista(...X,...Y,l,30+(H-u*sy),l+u*sx,30+H);const t=o.disegna(g,v,w);return[g.html(titolo),t]},{bottoni:o.bottoni})}

// ---- Geometria: figure con vertici da trascinare ----
const dist=(P,Q)=>Math.hypot(P[0]-Q[0],P[1]-Q[1]),medio=(P,Q)=>[(P[0]+Q[0])/2,(P[1]+Q[1])/2],lerp=(P,Q,t)=>[P[0]+t*(Q[0]-P[0]),P[1]+t*(Q[1]-P[1])];
const vet=(P,Q,R)=>(Q[0]-P[0])*(R[1]-P[1])-(Q[1]-P[1])*(R[0]-P[0]); // doppio dell'area con segno di PQR
const angolo=(A,V,B)=>{const a=dist(A,V),b=dist(B,V);return a*b?Math.acos(clamp(((A[0]-V[0])*(B[0]-V[0])+(A[1]-V[1])*(B[1]-V[1]))/a/b,-1,1))*180/PI:0};
const piede=(P,A,B)=>{const d=dist(A,B)**2||1;return lerp(A,B,((P[0]-A[0])*(B[0]-A[0])+(P[1]-A[1])*(B[1]-A[1]))/d)};
const incrocio=(P,Q,R,S)=>{const d=(Q[0]-P[0])*(S[1]-R[1])-(Q[1]-P[1])*(S[0]-R[0]);return Math.abs(d)<1e-9?null:lerp(P,Q,((R[0]-P[0])*(S[1]-R[1])-(R[1]-P[1])*(S[0]-R[0]))/d)};
const ruota=(P,C,g)=>{const a=g*PI/180,x=P[0]-C[0],y=P[1]-C[1];return[C[0]+x*Math.cos(a)-y*Math.sin(a),C[1]+x*Math.sin(a)+y*Math.cos(a)]};
const circocentro=(A,B,C)=>{const d=2*vet(A,B,C),q=P=>P[0]**2+P[1]**2;return[(q(A)*(B[1]-C[1])+q(B)*(C[1]-A[1])+q(C)*(A[1]-B[1]))/d,(q(A)*(C[0]-B[0])+q(B)*(A[0]-C[0])+q(C)*(B[0]-A[0]))/d]};
const sulCerchio=(P,C,r)=>{const d=dist(P,C);return d<1e-6?[C[0]+r,C[1]]:lerp(C,P,r/d)};
const gradi=x=>it1(x)+'°';
Object.assign(Dis.prototype,{
  sg(P,Q,k){return this.seg(...P,...Q,k)},
  rt(P,Q,k){return dist(P,Q)<1e-9?this:this.gen(Q[1]-P[1],P[0]-Q[0],(Q[1]-P[1])*P[0]+(P[0]-Q[0])*P[1],k)},
  cerchio(C,r,k='c1'){return this.add(`<circle cx="${this.X(C[0]).toFixed(1)}" cy="${this.Y(C[1]).toFixed(1)}" r="${(r*(this.X(1)-this.X(0))).toFixed(1)}" fill="none" class="${k}"/>`)},
  // arco dell'angolo AVB (quello minore di 180°), con scritta facoltativa
  arco(A,V,B,s='',k='se',r=26){const x=this.X(V[0]),y=this.Y(V[1]),d=P=>{const a=this.X(P[0])-x,b=this.Y(P[1])-y,l=Math.hypot(a,b)||1;return[a/l,b/l]},a=d(A),b=d(B),z=a[0]*b[1]-a[1]*b[0]>0?1:0;let m=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...m);if(l<.05){m=[a[1],-a[0]];l=1}
    this.add(`<path d="M${x} ${y}L${(x+a[0]*r).toFixed(1)} ${(y+a[1]*r).toFixed(1)}A${r} ${r} 0 0 ${z} ${(x+b[0]*r).toFixed(1)} ${(y+b[1]*r).toFixed(1)}Z" class="ar-${k}"/>`);return s?this.testo(x+m[0]/l*(r+19),y+m[1]/l*(r+19)+5,s,'lab'):this},
  // etichetta fuori dal centro C
  et(P,s,C,d=15){const x=this.X(P[0]),y=this.Y(P[1]),a=x-this.X(C[0]),b=y-this.Y(C[1]),l=Math.hypot(a,b)||1;return this.testo(x+a/l*d,y+b/l*d+5,s,'lab')},
  tacca(P,Q,n=1){const M=medio(P,Q),x=this.X(M[0]),y=this.Y(M[1]),a=this.X(Q[0])-this.X(P[0]),b=this.Y(Q[1])-this.Y(P[1]),l=Math.hypot(a,b)||1,u=[a/l,b/l];for(let i=0;i<n;i++){const o=(i-(n-1)/2)*5;this.linea(x+u[0]*o-u[1]*7,y+u[1]*o+u[0]*7,x+u[0]*o+u[1]*7,y+u[1]*o-u[0]*7,'rg')}return this}
});
// piano senza assi; o.tri = i tre vertici che non devono essere allineati
const geo=(id,titolo,o)=>piano(id,titolo,{x:[0,12],y:[0,8],alto:400,nudo:1,passo:.2,...o,disegna:(g,v,F)=>{const t=o.tri;if(t){const[A,B,C]=t.map(k=>F.p[k]);if(Math.abs(vet(A,B,C))<1){g.poli([A,B,C],'fil');return'I tre punti sono quasi allineati: allontana un vertice.'}}return o.disegna(g,v,F.p,F)}});
