// Figure interattive del capitolo «Onde». Nessuna libreria: SVG disegnato alla larghezza disponibile.
const PI=Math.PI,NS='http://www.w3.org/2000/svg';
const it=(x,d=2)=>{const r=(Math.abs(x)<.5*10**-d?0:x).toFixed(d);return r.replace('.',',').replace('-','−')};
const it1=x=>it(x,1).replace(/,0$/,''); // senza lo zero finale: 2 e non 2,0
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function mcd(a,b){return b?mcd(b,a%b):a}
// scrive x come frazione di π quando lo è (denominatori fino a 12), altrimenti in decimale
function pi(x){for(const q of[1,2,3,4,6,12]){const p=Math.round(x/PI*q);if(Math.abs(x-p*PI/q)<1e-6){if(!p)return'0';const g=mcd(Math.abs(p),q),n=Math.abs(p)/g,d=q/g;return(p<0?'−':'')+(n==1?'':n)+'π'+(d==1?'':'/'+d)}}return it(x)}
const ore=t=>{let m=Math.round(t*60);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};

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
    this.linea(l,Y0,r,Y0,'ax').linea(X0,t,X0,b,'ax');
    for(const x of xt){const p=this.X(x);this.linea(p,Y0-4,p,Y0+4,'ax');if(Math.abs(p-X0)>3)this.testo(p,Math.min(Y0+19,this.h-3),fx(x),'tk')}
    for(const y of yt)if(Math.abs(this.Y(y)-Y0)>3)this.linea(X0-4,this.Y(y),X0+4,this.Y(y),'ax').testo(X0-8,this.Y(y)+5,fy(y),'tk','end');
    return this.testo(r,Y0-8,nx,'tk i','end').testo(X0+9,t+11,ny,'tk i','start')}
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
    const[svg,txt]=disegna(v,w,F);tela.innerHTML=svg;let_.innerHTML=txt}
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

// La ruota panoramica: geometria comune a due figure. Un metro ha la stessa scala nella ruota e sull'asse delle altezze.
function ruota(t,w,basso,soglia){
  const stretto=w<620,u=stretto?w*.02:286/24,H=24*u+44,g=new Dis(w,H),terra=H-24,ym=y=>terra-y*u;
  const R=10*u,cx=R+18,cy=ym(12),a0=basso?-PI/2:0,a=a0+PI*t/4,h=basso?12-10*Math.cos(PI*t/4):12+10*Math.sin(PI*t/4);
  const l=cx+R+(stretto?34:64),r=w-14;
  g.linea(0,terra,w,terra,'terra').linea(cx,cy,cx-R*.55,terra,'pal').linea(cx,cy,cx+R*.55,terra,'pal');
  g.add(`<circle cx="${cx}" cy="${cy}" r="${R}" class="ruo"/><circle cx="${cx}" cy="${cy}" r="${R*.88}" class="ruo2"/>`);
  for(let i=0;i<12;i++){const b=a+i*PI/6,x=cx+R*Math.cos(b),y=cy-R*Math.sin(b);g.linea(cx,cy,x,y,'rag')}
  for(let i=1;i<12;i++){const b=a+i*PI/6,x=cx+R*Math.cos(b),y=cy-R*Math.sin(b);g.add(`<path d="M${(x-R*.085).toFixed(1)} ${y.toFixed(1)}h${(R*.17).toFixed(1)}v${(R*.07).toFixed(1)}a${(R*.085).toFixed(1)} ${(R*.075).toFixed(1)} 0 0 1 ${(-R*.17).toFixed(1)} 0z" class="cab${i%2}"/>`)}
  g.vista(0,16,0,24,l,terra-24*u,r,terra);
  const f=basso?x=>12-10*Math.cos(PI*x/4):x=>12+10*Math.sin(PI*x/4);
  if(soglia!=null){const d=soglia<=2?8:soglia>=22?0:8/PI*Math.acos((soglia-12)/10);for(const c of[4,12])if(d>0)g.add(`<rect x="${g.X(c-d/2)}" y="${g.Y(24)}" width="${g.X(d)-g.X(0)}" height="${g.Y(0)-g.Y(24)}" class="fascia"/>`);g.seg(0,soglia,16,soglia,'sog')}
  g.linea(l,terra,r,terra,'ax').linea(l,ym(24),l,terra,'ax');
  for(const x of stretto?[4,8,12,16]:[2,4,6,8,10,12,14,16])g.linea(g.X(x),terra-4,g.X(x),terra+4,'ax').testo(g.X(x),terra+18,x,'tk');
  for(const y of[2,12,22])g.linea(l-4,ym(y),l+4,ym(y),'ax').testo(l-8,ym(y)+5,y,'tk','end');
  g.seg(0,12,16,12,'med');g.testo(r,terra-7,stretto?'t (min)':'t (minuti)','tk i','end').testo(l+8,ym(24)+10,'h (m)','tk i','start');
  g.curva(f,0,16,'tenue').curva(f,0,t,'sen');
  const sx=cx+R*Math.cos(a),sy=ym(h);g.linea(sx,sy,g.X(t),sy,'pun');
  g.add(`<circle cx="${sx}" cy="${sy}" r="9" class="man"/>`).punto(t,h,'man',7);
  return[g,h]}
figura('ruota','Avvia la ruota, o scegli tu l’istante: il sedile rosso disegna l’onda.',[{k:'t',n:'tempo t',a:0,b:16,v:5.5,g:[2,4,6,8,10,12,14],f:t=>it(t,1)+' min'}],(v,w)=>{const[g,h]=ruota(v.t,w,false);return[g.html(`Ruota panoramica e grafico dell’altezza: dopo ${it(v.t,1)} minuti il sedile è a ${it(h,1)} metri`),`Dopo <b>${it(v.t,1)}</b> minuti il sedile è a <b>${it(h,1)} m</b> da terra.`]},{bottoni:[anima('t',1.6)]});
figura('soglia','Si sale dal basso. Sposta la soglia: per quanto tempo resti più in alto?',[{k:'t',n:'tempo t',a:0,b:16,v:3,g:[4,8,12],f:t=>it(t,1)+' min'},{k:'s',n:'soglia',a:2,b:22,v:17,s:.5,f:s=>it(s,1)+' m'}],(v,w)=>{const[g,h]=ruota(v.t,w,true,v.s),d=v.s<=2?8:v.s>=22?0:8/PI*Math.acos((v.s-12)/10);return[g.html(`Altezza del sedile con partenza dal basso e soglia di ${it(v.s,1)} metri`),`Il sedile è a <b>${it(h,1)} m</b>. In ogni giro resta sopra ${it(v.s,1)} m per <b>${it(d)} minuti</b>, cioè per il ${it(d/8*100,0)}% del tempo.`]},{bottoni:[anima('t',1.6)]});

// Dalla circonferenza al grafico
figura('srotola','Trascina il punto P sulla circonferenza: l’arco t si srotola sull’asse x.',[{k:'t',n:'arco t',a:0,b:4*PI,v:2*PI/3,g:Array.from({length:49},(_,i)=>i*PI/12),f:t=>pi(t)+(pi(t).includes('π')?' ≈ '+it(t):'')}],(v,w,F)=>{
  const st=w<620,r=st?Math.min(58,w*.15):92,H=2*r+58,g=new Dis(w,H),cx=r+16,cy=H/2-4,t=v.t,cs=!!v.cos,P=[Math.cos(t),Math.sin(t)];F.c=[cx,cy,r];
  g.linea(cx-r-10,cy,cx+r+10,cy,'ax').linea(cx,cy-r-10,cx,cy+r+10,'ax').add(`<circle cx="${cx}" cy="${cy}" r="${r}" class="cir"/>`);
  let p='';const tt=Math.min(t,2*PI);for(let i=0;i<=90;i++){const a=tt*i/90;p+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy-r*Math.sin(a)).toFixed(1)}g.add(`<path d="${p}" class="c arc"/>`);
  const px=cx+r*P[0],py=cy-r*P[1];g.linea(cx,cy,px,py,'rg');
  g.linea(px,py,px,cy,cs?'pun':'hs');if(cs)g.linea(cx,cy,px,cy,'hc');
  const l=cx+r+(st?30:48),R=w-16;g.vista(0,4*PI,-1,1,l,cy-r,R,cy+r).assi(st?[PI,2*PI,3*PI,4*PI]:[1,2,3,4,5,6,7,8].map(k=>k*PI/2),[-1,1]);
  g.linea(l,cy,g.X(t),cy,'arcl');
  const f=cs?Math.cos:Math.sin;g.curva(f,0,4*PI,'tenue').curva(f,0,t,cs?'cos':'sen').seg(t,0,t,f(t),cs?'hc':'hs');
  if(!cs)g.linea(px,py,g.X(t),py,'pun');
  g.punto(t,f(t),cs?'pc':'ps',6).add(`<circle cx="${px}" cy="${py}" r="10" class="man"/>`).testo(px+(P[0]<0?-16:16),py-10,'P','lab');
  return[g.html(`Circonferenza goniometrica e grafico del ${cs?'coseno':'seno'} con t = ${it(t)}`),`P(t) = (cos t; sin t) = (<b class="co">${it(P[0])}</b>; <b class="se">${it(P[1])}</b>)${t>2*PI?'. Hai superato un giro: i valori si ripetono.':''}`]},
 {bottoni:[anima('t',1.3),['Mostra il coseno',(F,b)=>{F.v.cos=!F.v.cos;b.textContent=F.v.cos?'Mostra il seno':'Mostra il coseno'}]],
  presa:(F,x,y)=>Math.hypot(x-F.c[0],y-F.c[1])<F.c[2]+26,
  trascina:(F,x,y)=>{let a=Math.atan2(F.c[1]-y,x-F.c[0]);a+=2*PI*Math.round((F.v.t-a)/(2*PI));const q=Math.round(a/(PI/12))*PI/12;if(Math.abs(a-q)<.05)a=q;F.v.t=clamp(a,0,4*PI)}});

// Copia spostata del seno: confronto con il seno o con il coseno
const pisi=(st)=>st?[-2,-1,1,2].map(k=>k*PI):[-4,-3,-2,-1,1,2,3,4].map(k=>k*PI/2);
function copia(v,w,cs){const st=w<620,H=st?190:230,g=new Dis(w,H).vista(-2*PI,2*PI,-1.25,1.25,12,8,w-12,H-12);
  const s=cs?v.h:-v.p,f=x=>Math.sin(x-s),b=cs?Math.cos:Math.sin,sc=2*Math.abs(Math.sin(cs?(v.h+PI/2)/2:v.p/2)),ok=sc<1e-6;
  g.assi(pisi(st),[-1,1]);if(cs)g.curva(Math.sin,-2*PI,2*PI,'tratt');g.curva(b,-2*PI,2*PI,cs?'cos':'sen').curva(f,-2*PI,2*PI,ok?'ok':'cop');
  const q=s,mx=clamp(q,-2*PI,2*PI);if(Math.abs(s)>1e-6)g.seg(0,0,mx,0,'spo').punto(mx,0,'man',5);return[g,sc,ok]}
figura('periodo','Sposta una copia del seno: per quali p si sovrappone all’originale?',[{k:'p',n:'spostamento p',a:0,b:4*PI,v:0,g:Array.from({length:25},(_,i)=>i*PI/6),f:pi}],(v,w)=>{const[g,sc,ok]=copia(v,w,false);
  return[g.html(`Il seno e la sua copia sin(x + p) con p = ${pi(v.p)}`),ok?(v.p<1e-6?'Con p = 0 la copia coincide con il seno. Ora spostala.':`Con p = <b>${pi(v.p)}</b> sin(x + p) = sin x per ogni x: ${pi(v.p)} è <b>un periodo</b>${Math.abs(v.p-2*PI)<1e-6?', il più piccolo':', ma non il più piccolo'}.`):`Con p = ${pi(v.p)} la distanza massima tra le due curve è <b>${it(sc)}</b>: p non è un periodo.`]});
figura('coseno','Sposta il seno di h: quando diventa il coseno?',[{k:'h',n:'spostamento h',a:-2*PI,b:2*PI,v:0,g:Array.from({length:25},(_,i)=>(i-12)*PI/6),f:pi}],(v,w)=>{const[g,sc,ok]=copia(v,w,true);
  return[g.html(`Il coseno, il seno e la copia sin(x − h) con h = ${pi(v.h)}`),ok?`Con h = <b>${pi(v.h)}</b> la copia del seno <b>coincide</b> con il coseno${v.h<0?', spostandosi verso sinistra.':'. Si arriva allo stesso punto anche verso destra, perché il periodo è 2π.'}`:`Con h = ${pi(v.h)} la distanza massima dal coseno è <b>${it(sc)}</b>.`]});

// Ampiezza e periodo
figura('dilata','Cambia A e B: quale dei due cambia l’altezza, quale la lunghezza dell’onda?',[{k:'A',n:'A',a:-3,b:3,v:2,s:.1,no0:1,f:it1},{k:'B',n:'B',a:.5,b:4,v:1,s:.1,f:it1}],(v,w)=>{
  const st=w<620,H=st?230:280,g=new Dis(w,H).vista(-.4,4*PI,-3.2,3.2,24,6,w-12,H-6),T=2*PI/v.B;
  g.assi((st?[1,2,3,4]:[1,2,3,4,5,6,7,8].map(k=>k/2)).map(k=>k*PI),[-3,-2,-1,1,2,3]);
  if(T<=4*PI+.001)g.add(`<rect x="${g.X(0)}" y="${g.Y(Math.abs(v.A))}" width="${g.X(T)-g.X(0)}" height="${g.Y(-Math.abs(v.A))-g.Y(Math.abs(v.A))}" class="fascia"/>`);
  g.curva(Math.sin,-.4,4*PI,'tratt').curva(x=>v.A*Math.sin(v.B*x),-.4,4*PI,'sen',400);
  for(let i=0;i<5;i++)if(i*T/4<=4*PI+.01)g.punto(i*T/4,v.A*Math.sin(i*PI/2),'ps',5);
  return[g.html(`Grafico di y = ${it1(v.A)} sin ${it1(v.B)}x`),`y = ${it1(v.A)} sin(${it1(v.B)} x): ampiezza <b>${it1(Math.abs(v.A))}</b>, periodo 2π/B ≈ <b>${it(T)}</b>. La fascia è un’onda completa, con i suoi cinque punti.`]},
 {bottoni:[['(a) y = 2 sin x',F=>F.set({A:2,B:1})],['(b) y = sin 2x',F=>F.set({A:1,B:2})],['Ribalta A',F=>F.set({A:-F.v.A})]]});

// Il suono
{let ac,osc,gan;const vol=a=>a*.12;
const S=figura('suono','Ascolta il la, poi cambia l’ampiezza e la frequenza.',[{k:'f',n:'frequenza',a:110,b:880,v:440,s:1,g:[220,440,880],f:x=>it(x,0)+' Hz'},{k:'a',n:'ampiezza a',a:0,b:1,v:.5,s:.05,f:x=>it(x)}],(v,w)=>{
  if(osc){osc.frequency.setTargetAtTime(v.f,ac.currentTime,.02);gan.gain.setTargetAtTime(vol(v.a),ac.currentTime,.02)}
  const H=w<620?170:200,g=new Dis(w,H).vista(0,10,-1.1,1.1,26,6,w-14,H-10);const T=1000/v.f;g.add(`<rect x="${g.X(0)}" y="${g.Y(1)}" width="${g.X(T)-g.X(0)}" height="${g.Y(-1)-g.Y(1)}" class="fascia"/>`).assi([2,4,6,8,10],[-1,1],x=>x,y=>it(y,0),'t (ms)','').curva(t=>v.a*Math.sin(2*PI*v.f*t/1000),0,10,'sen',700);
  return[g.html(`Onda sonora di frequenza ${it(v.f,0)} hertz`),`Periodo 1/${it(v.f,0)} s ≈ <b>${it(T)} millesimi di secondo</b>. La fascia è un periodo.`]},
 {bottoni:[['Ascolta',(F,b)=>{try{if(osc){const o=osc;gan.gain.setTargetAtTime(0,ac.currentTime,.03);o.stop(ac.currentTime+.2);osc=null;b.textContent='Ascolta';return}
   ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();osc=ac.createOscillator();gan=ac.createGain();gan.gain.value=0;osc.frequency.value=F.v.f;osc.connect(gan).connect(ac.destination);osc.start();b.textContent='Silenzio'}catch(e){b.textContent='Audio non disponibile'}}],['La (440 Hz)',F=>F.set({f:440})],['La più grave (220 Hz)',F=>F.set({f:220})]]});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&osc)S.el.querySelector('[data-b="0"]').click()})}

// La sinusoide completa, con la sfida
const scrivi=v=>{const s=x=>(x<0?' − ':' + ')+it1(Math.abs(x)),h=v.h;return`${it1(v.A)} sin(${it1(v.B)}(x${Math.abs(h)<1e-6?'':(h>0?' − ':' + ')+pi(Math.abs(h))}))${Math.abs(v.D)<.05?'':s(v.D)}`};
figura('sinusoide','Muovi i quattro numeri della sinusoide, poi prova la sfida.',[{k:'A',n:'ampiezza A',a:.5,b:3.5,v:3,s:.5,f:it1},{k:'B',n:'B',a:.5,b:3,v:2,s:.5,f:it1},{k:'h',n:'sfasamento h',a:-PI,b:PI,v:PI/6,s:PI/12,f:pi},{k:'D',n:'linea media D',a:-2,b:2,v:1,s:.5,f:it1}],(v,w,F)=>{
  const st=w<620,H=st?270:330,g=new Dis(w,H).vista(-PI,3*PI,-6,6,12,6,w-12,H-6),f=x=>v.A*Math.sin(v.B*(x-v.h))+v.D,T=2*PI/v.B,z=F.z;
  g.assi((st?[-1,1,2,3]:[-1,-.5,.5,1,1.5,2,2.5,3]).map(k=>k*PI),[-4,-2,2,4]).seg(-PI,v.D,3*PI,v.D,'med');
  if(z)g.curva(x=>z.A*Math.sin(z.B*(x-z.h))+z.D,-PI,3*PI,'cop',400);
  g.curva(f,-PI,3*PI,'sen',400).seg(v.h,v.D,v.h+T,v.D,'spo');const q=v.h+T/4;g.seg(q,v.D,q,v.D+v.A,'hs').testo(g.X(q)+7,g.Y(v.D+v.A/2)+5,'A','lab','start');
  g.punto(v.h,v.D,'man',6);if(v.h+T<=3*PI)g.punto(v.h+T,v.D,'man',6);
  let m=`y = ${scrivi(v)}<br>Periodo <b>${pi(T)}</b>, valori da <b>${it1(v.D-v.A)}</b> a <b>${it1(v.D+v.A)}</b>. Un’onda comincia in x = <b>${pi(v.h)}</b>.`;
  if(z){let e=0;for(let i=0;i<200;i++){const x=-PI+4*PI*i/200;e=Math.max(e,Math.abs(f(x)-z.A*Math.sin(z.B*(x-z.h))-z.D))}m+=e<1e-6?'<br><b class="si">Trovata! La tua onda coincide con quella tratteggiata.</b>':`<br>Sfida: copri l’onda tratteggiata. Distanza massima: <b>${it(e,1)}</b>.`}
  return[g.html(`Grafico della sinusoide y = ${scrivi(v)}`),m]},
 {bottoni:[['Esempio 7.14',F=>{F.z=null;F.set({A:3,B:2,h:PI/6,D:1})}],['Nuova sfida',F=>{const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));F.z={A:r(2,7)/2,B:r(1,4)/2,h:r(-6,6)*PI/12,D:r(-4,4)/2};F.set({A:1,B:1,h:0,D:0})}]]});

// La tangente
const TS=[-3,-1,1,3].map(k=>k*PI/2);
figura('tangente','Trascina il cursore verso un asintoto: la retta diventa sempre più ripida.',[{k:'x',n:'x',a:-3*PI/2+.01,b:3*PI/2-.01,v:PI/4,g:[-PI,-3*PI/4,-PI/4,0,PI/4,PI/3,3*PI/4,PI],f:x=>pi(x)+(pi(x).includes('π')?' ≈ '+it(x):'')}],(v,w)=>{
  const st=w<620,H=st?300:340,g=new Dis(w,H),x=v.x,u=H/8.4,cy=H/2,cx=u*1.25,t=Math.tan(x),fuori=Math.abs(t)>1e6,xt=cx+u;
  g.linea(cx-u*1.15,cy,cx+u*1.3,cy,'ax').linea(xt,6,xt,H-6,'med').add(`<circle cx="${cx}" cy="${cy}" r="${u}" class="cir"/>`);
  const ty=cy-u*clamp(t,-30,30),px=cx+u*Math.cos(x),py=cy-u*Math.sin(x),sx=Math.cos(x)<0;
  g.add(`<svg x="0" y="4" width="${cx+u*1.35}" height="${H-8}" viewBox="0 4 ${cx+u*1.35} ${H-8}"><line x1="${sx?px:cx}" y1="${sx?py:cy}" x2="${xt}" y2="${ty}" class="rg"/><line x1="${xt}" y1="${cy}" x2="${xt}" y2="${ty}" class="ht"/></svg><circle cx="${px}" cy="${py}" r="6" class="man"/>`);
  g.vista(-3*PI/2,3*PI/2,-4.1,4.1,cx+u*1.3+(st?14:40),cy-4.1*u,w-10,cy+4.1*u).assi(st?[-PI,PI]:[-PI,-PI/2,PI/2,PI],[-3,-2,-1,1,2,3]);
  for(const a of TS)g.seg(a,-4.1,a,4.1,'med');for(let k=-1;k<2;k++)g.curva(Math.tan,k*PI-1.332,k*PI+1.332,'tan');
  if(Math.abs(t)<=4.1){g.seg(x,0,x,t,'ht').linea(xt,ty,g.X(x),g.Y(t),'pun').punto(x,t,'man',6)}else g.add(`<path d="M${g.X(x)-7} ${t>0?16:H-16}h14l-7 ${t>0?-11:11}z" class="man"/>`);
  return[g.html(`Tangente di x = ${it(x)}`),fuori||Math.abs(Math.cos(x))<1e-9?'In questo punto la tangente non è definita.':`cos x = ${it(Math.cos(x),3)}, sin x = ${it(Math.sin(x),3)}, tan x = <b class="ta">${it(t)}</b>${Math.abs(t)>4.1?'. Il punto è fuori dal disegno.':''}`]},{bottoni:[['x = π/4',F=>F.set({x:PI/4})],['x = 1,5',F=>F.set({x:1.5})],['x = 1,6',F=>F.set({x:1.6})]]});
figura('asintoto','Scegli M, anche molto grande: nella striscia |tan x| supera sempre M.',[{k:'M',n:'soglia M',a:.5,b:40,v:3,s:.5,f:it1},{k:'d',n:'distanza da π/2, in rapporto a δ',a:-1,b:1,v:-.6,s:.01,f:x=>it(Math.abs(x)*100,0)+'% di δ, a '+(x<0?'sinistra':'destra')}],(v,w)=>{
  const H=w<620?290:320,y=v.M*2.4,g=new Dis(w,H).vista(PI/6-.1,5*PI/6+.1,-y,y,14,8,w-14,H-8),M=v.M,de=Math.min(PI/3,1/(2*M));let q=v.d;if(Math.abs(q)<.02)q=q<0?-.02:.02;const x=PI/2+q*de*.999,t=Math.tan(x);
  g.linea(14,g.Y(0),w-14,g.Y(0),'ax');for(const a of[PI/3,PI/2,2*PI/3])g.linea(g.X(a),g.Y(0)-4,g.X(a),g.Y(0)+4,'ax');for(const a of[PI/3,2*PI/3])g.testo(g.X(a),g.Y(0)+19,pi(a),'tk');
  g.add(`<rect x="${g.X(PI/2-de)}" y="8" width="${g.X(PI/2+de)-g.X(PI/2-de)}" height="${H-16}" class="fascia"/>`).seg(PI/2,-y,PI/2,y,'med');
  for(const s of[1,-1])g.linea(14,g.Y(s*M),w-14,g.Y(s*M),'sog').testo(18,g.Y(s*M)-7,s>0?'M':'−M','lab','start');
  const id='cl'+(++clipN);g.add(`<clipPath id="${id}"><rect x="0" y="6" width="${w}" height="${H-12}"/></clipPath><g clip-path="url(#${id})">`).curva(Math.tan,PI/6-.1,PI/2-.0005,'tan',900).curva(Math.tan,PI/2+.0005,5*PI/6+.1,'tan',900).add('</g>');
  if(Math.abs(t)<y)g.punto(x,t,'man',6);else g.add(`<path d="M${g.X(x)-7} ${t>0?20:H-20}h14l-7 ${t>0?-11:11}z" class="man"/>`);
  return[g.html(`Striscia di semiampiezza delta attorno a pi greco mezzi, con M = ${it(M,1)}`),`δ = min(π/3; 1/(2M)) = <b>${it(de,4)}</b>. In x = ${it(x,4)} si ha |tan x| = <b class="ta">${it(Math.abs(t),2)}</b> &gt; ${it1(M)}.`]});

// La marea
figura('marea','Quanta acqua serve alla tua barca? La fascia mostra quando può entrare.',[{k:'t',n:'ora',a:0,b:24,v:12,s:.05,g:[3,9.2,12,15.4,21.6],f:ore},{k:'p',n:'acqua necessaria',a:.5,b:4.8,v:2,s:.1,f:x=>it(x,1)+' m'}],(v,w)=>{
  const st=w<620,H=st?240:290,g=new Dis(w,H).vista(0,24,0,5.2,30,8,w-14,H-24),f=t=>2.7+1.9*Math.cos(2*PI*(t-3)/12.4),c=(v.p-2.7)/1.9,m=c<=-1?null:c>=1?0:12.4/(2*PI)*Math.acos(c);
  let fin=[];if(m===null)fin=[[0,24]];else if(m>0)for(let k=-1;k<3;k++){const a=Math.max(0,3+12.4*k-m),b=Math.min(24,3+12.4*k+m);if(b>a)fin.push([a,b])}
  let p='';for(let i=0;i<=120;i++)p+=(i?'L':'M')+g.X(i/5).toFixed(1)+' '+g.Y(f(i/5)).toFixed(1);g.add(`<path d="${p}L${g.X(24)} ${g.Y(0)}L${g.X(0)} ${g.Y(0)}z" class="acq"/>`);
  for(const[a,b]of fin)g.add(`<rect x="${g.X(a)}" y="8" width="${g.X(b)-g.X(a)}" height="${H-32}" class="fascia"/>`);
  g.assi(st?[6,12,18,24]:[3,6,9,12,15,18,21,24],[1,2,3,4],x=>x,y=>y,st?'t (ore)':'t (ore dopo la mezzanotte)','d (m)').seg(0,2.7,24,2.7,'med').seg(0,v.p,24,v.p,'sog').curva(f,0,24,'sen').seg(v.t,0,v.t,f(v.t),'hs').punto(v.t,f(v.t),'man',7);
  const entra=f(v.t)>=v.p-1e-9;return[g.html(`Profondità dell’acqua nelle 24 ore; alle ${ore(v.t)} è ${it(f(v.t))} metri`),`Alle <b>${ore(v.t)}</b> ci sono <b>${it(f(v.t))} m</b> d’acqua: la barca ${entra?'può':'non può'} entrare.<br>${fin.length?(m===null?'L’acqua basta per tutto il giorno.':'L’acqua basta '+fin.map(([a,b])=>`dalle ${ore(a)} alle ${ore(b)}`).join(', ')+'.'):'L’acqua non basta mai: il massimo è 4,60 m.'}`]},{bottoni:[anima('t',2.5)]});

// Richiami degli altri capitoli
{const pop=document.getElementById('pop'),cor=pop.querySelector('div');let da;
const chiudi=()=>{pop.hidden=true;da&&da.focus({preventScroll:true});da=null};
document.addEventListener('click',e=>{const b=e.target.closest('.rc');if(b){da=b;cor.replaceChildren(document.getElementById('r-'+b.dataset.r).content.cloneNode(true));pop.hidden=false;pop.querySelector('button').focus({preventScroll:true})}else if(!pop.hidden&&(!e.target.closest('#pop')||e.target.closest('#pop button')))chiudi()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!pop.hidden)chiudi()})}
