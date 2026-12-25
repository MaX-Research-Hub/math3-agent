// Disegni e giochi per i volumi della primaria: oggetti da contare, da toccare e da spostare.
const N=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const caso=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mescola=L=>{const M=[...L];for(let i=M.length-1;i>0;i--){const j=caso(0,i);[M[i],M[j]]=[M[j],M[i]]}return M};
const cur=(k,n,a,b,v,s=1,f=x=>x)=>({k,n,a,b,v,s,f});
const no=s=>`<b class="no">${s}</b>`,si=s=>`<b class="si">${s}</b>`;
const una=(n,s,p)=>`${n} ${n==1?s:p}`;
const PAR=['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove','venti'];
const DEC=['','dieci','venti','trenta','quaranta','cinquanta','sessanta','settanta','ottanta','novanta'];
const parola=n=>{if(n<=20)return PAR[n];if(n==100)return'cento';const d=DEC[Math.floor(n/10)],u=n%10;return!u?d:(u==1||u==8?d.slice(0,-1):d)+(u==3?'tré':PAR[u])};
// Tela in pixel. o.alto: numero o funzione di (larghezza, valori); o.tocco(F, nome): che cosa succede toccando una zona g.tap(...)
function gioco(id,titolo,o){
  const F=figura(id,titolo,o.campi||[],(v,w,F)=>{const g=new Dis(w,Math.round(typeof o.alto=='function'?o.alto(w,v):o.alto)),t=o.disegna(g,v,F);return[o.tocco?g.html(titolo).replace('role="img"','role="group"'):g.html(titolo),t]},{bottoni:o.bottoni});
  if(F)F.el.g=F;
  if(F&&o.tocco){const fai=k=>{o.tocco(F,k);F.agg()};
    F.tela.addEventListener('click',e=>{const k=e.target.closest('[data-t]');if(k)fai(k.dataset.t)});
    F.tela.addEventListener('keydown',e=>{const k=e.target.closest('[data-t]');if(k&&(e.key=='Enter'||e.key==' ')){e.preventDefault();const n=k.dataset.t;fai(n);const q=F.tela.querySelector(`[data-t="${n}"]`);if(q)q.focus()}})}
  return F}
Object.assign(Dis.prototype,{
  cer(x,y,r,k,o=''){return this.add(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="${k}" ${o}/>`)},
  ret(x,y,w,h,k,r=0){return this.add(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${r}" class="${k}"/>`)},
  via(d,k,o=''){return this.add(`<path d="${d}" class="${k}" ${o}/>`)},
  // testo di grandezza n centrato in altezza su y; k 'eti' per le parole accanto ai disegni
  scr(x,y,s,n=22,k='lab',a='middle'){return this.add(`<text x="${x.toFixed(1)}" y="${(y+n*.35).toFixed(1)}" text-anchor="${a}" class="${k}" style="font-size:calc(${n}px/var(--z,1))">${s}</text>`)},
  // zona da toccare, larga e alta almeno 44 pixel
  tap(x,y,w,h,k,nome=''){const W=Math.max(w,44),H=Math.max(h,44);return this.add(`<rect x="${(x-(W-w)/2).toFixed(1)}" y="${(y-(H-h)/2).toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="transparent" data-t="${k}" role="button" tabindex="0" aria-label="${nome||k}" style="cursor:pointer"/>`)},
  // gettone: 1 scuro, 2 bianco, 3 scuro con la croce, 0 niente
  gett(x,y,r,k=1){if(!k)return this;if(k==2)return this.cer(x,y,r-1,'gb').cer(x,y,r*.18,'pi');this.cer(x,y,r,'p1');if(k==3){const q=r*.8;this.linea(x-q,y-q,x+q,y+q,'cro').linea(x-q,y+q,x+q,y-q,'cro')}return this},
  // tabella del dieci con le caselle di lato u; A: i dieci posti; tocco: nome comune delle zone
  tab10(x,y,u,A=[],tocco=''){N(0,9).forEach(i=>{const a=x+i%5*u,b=y+Math.floor(i/5)*u;this.ret(a,b,u,u,'cas').gett(a+u/2,b+u/2,u*.38,A[i]||0);if(tocco)this.tap(a,b,u,u,tocco+i,'posto '+(i+1))});return this.ret(x,y,5*u,2*u,'bor')},
  mela(x,y,s){const r=s*.36;return this.via(`M${x} ${y-r*.62}C${x-r*.5} ${y-r*1.15} ${x-r*1.35} ${y-r*.7} ${x-r*1.05} ${y+r*.25}C${x-r*.8} ${y+r*1.1} ${x-r*.3} ${y+r*1.15} ${x} ${y+r*.92}C${x+r*.3} ${y+r*1.15} ${x+r*.8} ${y+r*1.1} ${x+r*1.05} ${y+r*.25}C${x+r*1.35} ${y-r*.7} ${x+r*.5} ${y-r*1.15} ${x} ${y-r*.62}Z`,'mel').via(`M${x} ${y-r*.6}q0 ${-r*.5} ${r*.25} ${-r*.7}`,'fil')},
  uccello(x,y,s,d=1){const X=a=>(x+d*a*s).toFixed(1),Y=a=>(y+a*s).toFixed(1);return this.via(`M${X(-.5)} ${Y(-.12)}Q${X(-.2)} ${Y(.38)} ${X(.12)} ${Y(.26)}Q${X(.36)} ${Y(.16)} ${X(.34)} ${Y(-.16)}Q${X(.06)} ${Y(-.12)} ${X(-.5)} ${Y(-.12)}Z`,'q1').cer(x+d*.24*s,y-.2*s,.17*s,'q1').via(`M${X(.4)} ${Y(-.24)}L${X(.56)} ${Y(-.17)}L${X(.39)} ${Y(-.12)}Z`,'p3').cer(x+d*.28*s,y-.24*s,.03*s+1,'pi').linea(x,y+.28*s,x,y+.44*s,'rg').linea(x+d*.1*s,y+.26*s,x+d*.1*s,y+.44*s,'rg')},
  auto(x,y,s,k='q1'){return this.via(`M${x-.3*s} ${y-.08*s}L${x-.18*s} ${y-.3*s}H${x+.14*s}L${x+.27*s} ${y-.08*s}Z`,'q0f').ret(x-.48*s,y-.09*s,.96*s,.24*s,k,.07*s).cer(x-.26*s,y+.16*s,.1*s,'ruota').cer(x+.26*s,y+.16*s,.1*s,'ruota')},
  pesce(x,y,s,d=1){return this.via(`M${x-d*.28*s} ${y}L${x-d*.5*s} ${y-.18*s}V${y+.18*s}Z`,'q1').add(`<ellipse cx="${x+d*.05*s}" cy="${y}" rx="${.38*s}" ry="${.2*s}" class="q1"/>`).cer(x+d*.27*s,y-.05*s,.03*s+1,'pi')},
  stella(x,y,r,k='q3'){return this.via('M'+N(0,9).map(i=>{const a=-PI/2+i*PI/5,q=i%2?r*.45:r;return`${(x+q*Math.cos(a)).toFixed(1)} ${(y+q*Math.sin(a)).toFixed(1)}`}).join('L')+'Z',k)},
  biscotto(x,y,r){this.cer(x,y,r,'q3');[[-.4,-.3],[.35,-.4],[0,.05],[-.35,.4],[.4,.35]].forEach(p=>this.cer(x+p[0]*r,y+p[1]*r,r*.12,'pi'));return this},
  bottone(x,y,r){this.cer(x,y,r,'q1');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>this.cer(x+p[0]*r*.27,y+p[1]*r*.27,r*.11,'pi'));return this},
  uovo(x,y,s){return this.add(`<ellipse cx="${x}" cy="${y}" rx="${s*.3}" ry="${s*.39}" class="uov"/>`)},
  piatto(x,y,a,b){return this.add(`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" class="pia"/><ellipse cx="${x}" cy="${y}" rx="${a*.8}" ry="${b*.78}" class="pia"/>`)},
  persona(x,y,s,nome,k='q2'){this.via(`M${x-.3*s} ${y}V${y-.3*s}Q${x-.3*s} ${y-.52*s} ${x} ${y-.52*s}Q${x+.3*s} ${y-.52*s} ${x+.3*s} ${y-.3*s}V${y}Z`,k).cer(x,y-.72*s,.2*s,'uov').cer(x-.07*s,y-.74*s,1.5,'pi').cer(x+.07*s,y-.74*s,1.5,'pi').via(`M${x-.08*s} ${y-.65*s}q${.08*s} ${.07*s} ${.16*s} 0`,'fil');return nome?this.scr(x,y+13,nome,15):this},
  // bastoncino sciolto e mazzo di dieci (largo 0,55 h), con il centro in x e il piede in y
  bast(x,y,h,k='q3'){return this.ret(x-h*.035,y-h,h*.07,h,k,2)},
  mazzo(x,y,h,k='q3'){N(0,9).forEach(i=>this.bast(x+(i-4.5)*h*.05,y,h,k));return this.ret(x-h*.27,y-h*.58,h*.54,h*.14,k=='q3'?'fas':'fas2',2)},
  // d mazzi e u bastoncini da x in poi; torna la larghezza. k(i): stile dell'i-esimo mazzo
  mazzi(x,y,h,d,u,k=()=>'q3',ku=()=>'q3'){const p=h*.62;N(0,d-1).forEach(i=>this.mazzo(x+(i+.5)*p,y,h,k(i)));N(0,u-1).forEach(i=>this.bast(x+d*p+(i+.6)*h*.15,y,h,ku(i)));return d*p+u*h*.15},
  // torre di n cubi di lato u con il piede in y
  torre(x,y,u,n,k=()=>'q1'){N(0,n-1).forEach(i=>this.ret(x,y-(i+1)*u,u,u,k(i),2));return this},
  dado(x,y,s,n){const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]}[n]||[];this.ret(x-s/2,y-s/2,s,s,'car',s*.15);P.forEach(p=>this.cer(x+p[0]*s*.26,y+p[1]*s*.26,s*.085,'pi'));return this},
  carta(x,y,w,h,s,k='car',n=0){return this.ret(x-w/2,y-h/2,w,h,k,7).scr(x,y,s,n||Math.min(h*.5,w*.62))},
  // schema parti-tutto con il tutto in (x, y)
  legame(x,y,r,t,a,b){const d=r*1.7,e=r*2.5;this.linea(x,y,x-d,y+e,'rg').linea(x,y,x+d,y+e,'rg');[[x,y,t,'q3f'],[x-d,y+e,a,'q1f'],[x+d,y+e,b,'uov']].forEach(([p,q,s,k])=>this.cer(p,q,r,k).scr(p,q,s,r*.95));return this},
  tratti(x,y,h,n){N(0,n-1).forEach(i=>{const g=Math.floor(i/5),c=x+g*h*1.15;if(i%5<4)this.linea(c+(i%5)*h*.2,y,c+(i%5)*h*.2,y+h,'tra');else this.linea(c-h*.14,y+h*.85,c+h*.74,y+h*.15,'tra')});return this},
  // linea dei numeri da a a b, a passi p, all'altezza y; torna la funzione numero → ascissa
  lin(a,b,y,p=1,f=x=>x,l=18){const X=x=>l+(x-a)*(this.w-2*l)/(b-a),q=X(a+p)-X(a),m=[1,2,5,10].find(m=>q*m>=String(b).length*9+6)||10;this.linea(l-10,y,this.w-l+10,y,'rg');for(let i=0,x=a;x<=b;x+=p,i++){this.linea(X(x),y-6,X(x),y+6,'rg');const s=f(x);if(s!==''&&(i%m==0))this.scr(X(x),y+20,s,16,'lab')}return X},
  salto(X,a,b,y,s='',k='c2'){const p=X(a),q=X(b),h=Math.min(34,Math.max(14,Math.abs(q-p)*.6));this.via(`M${p.toFixed(1)} ${y-3}Q${((p+q)/2).toFixed(1)} ${(y-2*h).toFixed(1)} ${q.toFixed(1)} ${y-3}`,k,'style="fill:none"');const d=q>p?1:-1;this.via(`M${q.toFixed(1)} ${y-2}l${-8*d} -4l${5*d} -6z`,'pi');return s===''?this:this.scr((p+q)/2,y-h-11,s,14)},
  orologio(x,y,r,h,m=0){this.cer(x,y,r,'uov');N(1,12).forEach(i=>{const a=i*PI/6;this.scr(x+.8*r*Math.sin(a),y-.8*r*Math.cos(a),i,Math.max(9,r*.21),'')});const L=(a,l,k)=>this.linea(x,y,x+l*r*Math.sin(a),y-l*r*Math.cos(a),k);L((h%12+m/60)*PI/6,.45,'lor');L(m*PI/30,.66,'lmi');return this.cer(x,y,r*.05+1,'pi')},
  matita(x,y,l,h,k='q1'){return this.ret(x,y,l*.08,h,'q2').ret(x+l*.08,y,l*.78,h,k).via(`M${x+l*.86} ${y}L${x+l} ${y+h/2}L${x+l*.86} ${y+h}Z`,'uov').via(`M${x+l*.955} ${y+h*.34}L${x+l} ${y+h/2}L${x+l*.955} ${y+h*.66}Z`,'pi')},
  graffetta(x,y,l,h){return this.ret(x+2,y,l-4,h,'gra',h/2).via(`M${x+l*.25} ${y+h*.3}H${x+l*.75}a${h*.2} ${h*.2} 0 0 1 0 ${h*.4}H${x+l*.2}`,'gra')},
  // file di tasti con le risposte L, centrate; e: quella scelta, ok: quella giusta. torna l'altezza usata
  tasti(y,L,e,ok,o={}){const{w=52,h=48,s=8,n=20}=o,m=Math.min(L.length,Math.max(1,Math.floor((this.w+s)/(w+s)))),R=Math.ceil(L.length/m);L.forEach((t,i)=>{const r=Math.floor(i/m),c=Math.min(m,L.length-r*m),x=(this.w-c*(w+s)+s)/2+(i%m)*(w+s),q=y+r*(h+s);this.ret(x,q,w,h,e===i?(i===ok?'tasi':'tano'):'tas',8).scr(x+w/2,q+h/2,t,n).tap(x,q,w,h,'r'+i,String(t))});return R*(h+s)}
});
// Domanda dopo domanda. o.prima: la prima domanda; o.nuova(): le altre; ogni domanda q ha L (risposte) e ok (indice della giusta)
// o.disegna(g,q,e): disegno, torna la domanda scritta; o.y(w): dove cominciano i tasti; o.bene(q): la spiegazione; o.male(q,e): il suggerimento
function domande(id,titolo,o){let q=o.prima,e=null;const y=w=>typeof o.y=='function'?o.y(w):o.y,k=o.tasti||{};
  return gioco(id,titolo,{alto:w=>{const{w:a=52,h=48,s=8}=k,m=Math.max(1,Math.floor((w+s)/(a+s)));return y(w)+Math.ceil(q.L.length/m)*(h+s)},
    disegna:(g,v,F)=>{const t=o.disegna(g,q,e);g.tasti(y(g.w),q.L,e,q.ok,k);return e===null?t:e===q.ok?`${si('Giusto!')} ${o.bene(q)}`:`${no('Riprova.')} ${o.male?o.male(q,e):t}`},
    tocco:(F,t)=>{if(t[0]=='r')e=+t.slice(1)},bottoni:[['Un’altra domanda',()=>{let n,i=0;do n=o.nuova();while(JSON.stringify(n)==JSON.stringify(q)&&i++<9);q=n;e=null}]]})}
// Conta toccando: n oggetti in posti P(w) → [[x, y]]; o.uno(g,x,y,i,contato) disegna l'oggetto; o.sfondo(g)
function conta(id,titolo,o){let C=[...(o.inizio||[])];const r=o.r||24;
  return gioco(id,titolo,{alto:o.alto,disegna:(g,v,F)=>{const P=o.posti(g.w);o.sfondo&&o.sfondo(g,P,C);P.forEach(([x,y],i)=>{const c=C.indexOf(i);o.uno(g,x,y,i,c);if(c>=0&&!o.muto)g.cer(x+r*.75,y-r*.75,12,'num').scr(x+r*.75,y-r*.75,c+1,14);g.tap(x-r,y-r,2*r,2*r,i,'oggetto '+(i+1))});
      const n=C.length,T=P.length;return o.testo?o.testo(n,T,C):!n?`Tocca ${o.quali||'gli oggetti'} e conta.`:n<T?`Hai contato fino a <b>${parola(n)}</b>.`:`L’ultima parola è <b>«${parola(n)}»</b>: ${o.fine||`sono ${n}`}.`},
    tocco:(F,k)=>{k=+k;if(!C.includes(k))C.push(k);else if(o.togli)C=C.filter(x=>x!=k)},
    bottoni:[['Ricomincia',()=>{C=[]}],...(o.bottoni||[])]})}
