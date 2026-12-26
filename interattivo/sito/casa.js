// Pagina iniziale: il punto sulla curva, la ricerca, il segnalibro.
{
const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg';
const n=(x,d=2)=>(Math.abs(x)<.5*10**-d?0:x).toFixed(d).replace('.',',').replace('-','−');
// ogni curva: funzione, derivata, nome del pulsante, commento
const CURVE={
  retta:{nome:'Retta',f:x=>x/2,d:()=>.5,x0:2.2,dice:()=>'Sulla retta la pendenza è 0,50 in ogni punto: spostalo e controlla.'},
  parabola:{nome:'Parabola',f:x=>2-x*x/5,d:x=>-2*x/5,x0:-1.8},
  cubica:{nome:'Cubica',f:x=>x*x*x/12-x,d:x=>x*x/4-1,x0:-3},
  esponenziale:{nome:'Esponenziale',f:x=>Math.exp(x/2)/2-2,d:x=>Math.exp(x/2)/4,x0:1.5},
  onda:{nome:'Onda',f:x=>1.5*Math.sin(x),d:x=>1.5*Math.cos(x),x0:.75}};
const q=$('quadro'),nomi=q.dataset.curve.split(' ');let c=CURVE[nomi[nomi.length-1]],x=c.x0,vista;
q.innerHTML='<line class="asse" id="ox"/><line class="asse" id="oy"/><path class="f"/><line class="tg"/><path class="cat"/><text id="uno">1</text><text id="pen"></text><circle id="punto" r="17" tabindex="0" role="slider" aria-label="Punto sulla curva"/>';
const met=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
function disegna(){
  const w=q.clientWidth,h=w<620?250:330,u=w<620?w/8.6:Math.min(w/15,84),X=t=>w/2+t*u,Y=t=>h/2-t*Math.min(u,h/5.2),L=w/2/u;
  vista={w,u,L};met(q,{viewBox:`0 0 ${w} ${h}`,height:h});x=Math.max(-L+.5,Math.min(L-.5,x));
  let p='';for(let i=0;i<=260;i++){const t=-L-.2+(2*L+.4)*i/260;p+=(i?'L':'M')+X(t).toFixed(1)+' '+Math.max(-999,Math.min(9999,Y(c.f(t)))).toFixed(1)}
  q.querySelector('.f').setAttribute('d',p);met($('ox'),{x1:0,x2:w,y1:Y(0),y2:Y(0)});met($('oy'),{x1:X(0),x2:X(0),y1:0,y2:h});
  const y=c.f(x),m=c.d(x),r=2.4/Math.hypot(1,m);met(q.querySelector('.tg'),{x1:X(x-r),y1:Y(y-m*r),x2:X(x+r),y2:Y(y+m*r)});
  // triangolo della pendenza: un passo a destra, m in verticale
  const s=x+1.4<L?1:-1,vede=Math.abs(m)>.12;q.querySelector('.cat').setAttribute('d',`M${X(x)} ${Y(y)}H${X(x+s)}V${Y(y+s*m)}`);
  met($('uno'),{x:X(x+s/2),y:Y(y)+(s*m>0?24:-14),'text-anchor':'middle'});met($('pen'),{x:X(x+s)+s*10,y:Y(y+s*m/2)+5,'text-anchor':s>0?'start':'end'});$('pen').textContent=vede?n(s*m):'';$('uno').textContent=s>0?'1':'−1';
  met($('punto'),{cx:X(x),cy:Y(y),'aria-valuemin':-Math.floor(L),'aria-valuemax':Math.floor(L),'aria-valuenow':x.toFixed(2),'aria-valuetext':`x = ${n(x)}, pendenza ${n(m)}`});
  $('dice').textContent=c.dice?c.dice():Math.abs(m)<.04?`In x = ${n(x)} la tangente è orizzontale: la pendenza è 0.`:`In x = ${n(x)} la curva ${m>0?'sale':'scende'}: la pendenza è ${n(m)}.`}
let giu=false;
const muovi=e=>{x=(e.clientX-q.getBoundingClientRect().left-vista.w/2)/vista.u;disegna()};
q.addEventListener('pointerdown',e=>{if(e.target.id!='punto'&&e.pointerType!='mouse')return;giu=true;q.setPointerCapture(e.pointerId);muovi(e);$('punto').focus({preventScroll:true});e.preventDefault()});
q.addEventListener('pointermove',e=>giu&&muovi(e));for(const t of['pointerup','pointercancel'])q.addEventListener(t,()=>giu=false);
q.addEventListener('touchmove',e=>{if(giu)e.preventDefault()},{passive:false});
$('punto').addEventListener('keydown',e=>{const k={ArrowLeft:-.1,ArrowDown:-.1,ArrowRight:.1,ArrowUp:.1}[e.key];if(k){x+=k;disegna();e.preventDefault()}});
for(const k of nomi){const b=document.createElement('button');b.type='button';b.textContent=CURVE[k].nome;b.setAttribute('aria-pressed',CURVE[k]==c);
  b.addEventListener('click',()=>{c=CURVE[k];x=c.x0;for(const z of $('scelte').children)z.setAttribute('aria-pressed',z==b);disegna()});$('scelte').append(b)}
const occhio=new ResizeObserver(disegna);occhio.observe(q.parentElement);disegna();

// scaffale: se il telefono ingrandisce il testo, i titoli devono restare dentro le copertine: prima si allargano i libri, poi si rimpicciolisce il titolo; l'altezza segue il libro più alto
const lib=document.querySelector('.libreria'),libri=[...lib.querySelectorAll('.libro-c')],alto=e=>e.getBoundingClientRect().height;
const coste=[...lib.querySelectorAll('.costa span')];
const fuori=()=>libri.some(b=>{const r=document.createRange();r.selectNodeContents(b.firstElementChild);return r.getBoundingClientRect().right>b.getBoundingClientRect().right-3});
function scaffale(){const S=lib.querySelectorAll('.scaffale');lib.classList.remove('larghi');lib.style.removeProperty('--s');for(const s of S)s.style.removeProperty('--a');
  if(fuori())lib.classList.add('larghi');for(let s=.95;s>.5&&fuori();s-=.05)lib.style.setProperty('--s',s);
  const serve=Math.ceil(Math.max(...coste.map(c=>{const r=document.createRange();r.selectNodeContents(c);return alto(r)+16>alto(c)?(alto(r)+24)/.82:0}),...libri.map(b=>{const c=getComputedStyle(b),d=b.querySelector('svg');return parseFloat(c.paddingTop)+parseFloat(c.paddingBottom)+[...b.children].reduce((t,e)=>t+(e==d?d.getBoundingClientRect().width*.66+10:alto(e)),0)})));
  const a=parseFloat(getComputedStyle(S[0]).getPropertyValue('--a'));if(serve>a)for(const s of S)s.style.setProperty('--a',serve+'px')}
let largo=0;const guarda=new ResizeObserver(()=>{if(lib.clientWidth!=largo){largo=lib.clientWidth;scaffale()}});guarda.observe(lib);document.fonts.ready.then(scaffale);

// ricerca: tutte le parole devono comparire, senza badare agli accenti
const piano=s=>s.normalize('NFKD').replace(/[\u0300-\u036f_^]/g,'').toLowerCase(),IND=INDICE.map(r=>[...r,piano(r[0]+' '+r[1])]),lista=$('trovati'),campo=$('cerca');
function cerca(){const p=piano(campo.value).split(/\s+/).filter(Boolean);lista.replaceChildren();lista.hidden=!p.length||campo.value.trim().length<2;if(lista.hidden)return;
  const T=IND.filter(r=>p.every(w=>r[3].includes(w))).sort((a,b)=>p.every(w=>piano(b[0]).includes(w))-p.every(w=>piano(a[0]).includes(w))).slice(0,12);
  for(const[t,dove,href]of T){const li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('small');a.href=href;a.textContent=t;s.textContent=dove;a.append(s);li.append(a);lista.append(li)}
  if(!T.length){const li=document.createElement('li');li.textContent='Nessun risultato nei volumi pubblicati. Prova con una parola sola, per esempio «pendenza».';lista.append(li)}}
campo.addEventListener('input',cerca);campo.addEventListener('focus',cerca);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.cerca'))lista.hidden=true});
document.querySelector('.cerca').addEventListener('keydown',e=>{if(e.key=='Escape'){campo.focus();lista.hidden=true}});

try{const r=JSON.parse(localStorage.getItem('math3-it-pagina')||'null');if(r&&/^[\w-]+\/[\w-]+\.html$/.test(r.href)){const a=document.createElement('a');a.href=r.href;a.textContent=r.titolo;$('riprendi').append('Riprendi da: ',a);$('riprendi').hidden=false}}catch(e){}
}
