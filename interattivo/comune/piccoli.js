// Disegni e giochi per i volumi della primaria: oggetti da contare, da toccare e da spostare.
const N=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const caso=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mescola=L=>{const M=[...L];for(let i=M.length-1;i>0;i--){const j=caso(0,i);[M[i],M[j]]=[M[j],M[i]]}return M};
const cur=(k,n,a,b,v,s=1,f=x=>x)=>({k,n,a,b,v,s,f});
const no=s=>`<b class="no">${s}</b>`,si=s=>`<b class="si">${s}</b>`;
const una=(n,s,p)=>`${n} ${n==1?s:p}`;
const PAR=['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove','venti'];
const DEC=['','dieci','venti','trenta','quaranta','cinquanta','sessanta','settanta','ottanta','novanta'];
const CEN=['','cento','duecento','trecento','quattrocento','cinquecento','seicento','settecento','ottocento','novecento'];
const parola=n=>{if(n<=20)return PAR[n];if(n>999)return parolone(n);if(n>99){const r=n%100,c=CEN[Math.floor(n/100)];return!r?c:r==3?c+'tré':(r==8||r>79&&r<90?c.slice(0,-1):c)+parola(r)}const d=DEC[Math.floor(n/10)],u=n%10;return!u?d:(u==1||u==8?d.slice(0,-1):d)+(u==3?'tré':PAR[u])};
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
  scr(x,y,s,n=22,k='lab',a='middle'){if(Array.isArray(s))return this.fraz(x,y,s,n,k);if(typeof s=='function'){s(this,x,y,n);return this}return this.add(`<text x="${x.toFixed(1)}" y="${(y+n*.35).toFixed(1)}" text-anchor="${a}" class="${k}" style="font-size:calc(${n}px/var(--z,1))">${s}</text>`)},
  // zona da toccare, larga e alta almeno 44 pixel (min: 0 nelle griglie fitte)
  tap(x,y,w,h,k,nome='',min=44){const W=Math.max(w,min),H=Math.max(h,min);return this.add(`<rect x="${(x-(W-w)/2).toFixed(1)}" y="${(y-(H-h)/2).toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="transparent" data-t="${k}" role="button" tabindex="0" aria-label="${nome||k}" style="cursor:pointer"/>`)},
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
  lin(a,b,y,p=1,f=x=>x,l=b<1000?18:5*String(b).length+3){const X=x=>l+(x-a)*(this.w-2*l)/(b-a),q=X(a+p)-X(a),m=[1,2,5,10].find(m=>q*m>=String(b).length*9+6)||10;this.linea(l-10,y,this.w-l+10,y,'rg');for(let i=0,x=a;x<=b;x+=p,i++){this.linea(X(x),y-6,X(x),y+6,'rg');const s=f(x);if(s!==''&&(i%m==0))this.scr(X(x),y+20,s,16,'lab')}return X},
  salto(X,a,b,y,s='',k='c2'){const p=X(a),q=X(b),h=Math.min(34,Math.max(14,Math.abs(q-p)*.6));this.via(`M${p.toFixed(1)} ${y-3}Q${((p+q)/2).toFixed(1)} ${(y-2*h).toFixed(1)} ${q.toFixed(1)} ${y-3}`,k,'style="fill:none"');const d=q>p?1:-1;this.via(`M${q.toFixed(1)} ${y-2}l${-8*d} -4l${5*d} -6z`,'pi');return s===''?this:this.scr((p+q)/2,y-h-(Array.isArray(s)?20:11),s,Array.isArray(s)?16:14)},
  orologio(x,y,r,h,m=0){this.cer(x,y,r,'uov');N(1,12).forEach(i=>{const a=i*PI/6;this.scr(x+.8*r*Math.sin(a),y-.8*r*Math.cos(a),i,Math.max(9,r*.21),'')});const L=(a,l,k)=>this.linea(x,y,x+l*r*Math.sin(a),y-l*r*Math.cos(a),k);L((h%12+m/60)*PI/6,.45,'lor');L(m*PI/30,.66,'lmi');return this.cer(x,y,r*.05+1,'pi')},
  matita(x,y,l,h,k='q1'){return this.ret(x,y,l*.08,h,'q2').ret(x+l*.08,y,l*.78,h,k).via(`M${x+l*.86} ${y}L${x+l} ${y+h/2}L${x+l*.86} ${y+h}Z`,'uov').via(`M${x+l*.955} ${y+h*.34}L${x+l} ${y+h/2}L${x+l*.955} ${y+h*.66}Z`,'pi')},
  graffetta(x,y,l,h){return this.ret(x+2,y,l-4,h,'gra',h/2).via(`M${x+l*.25} ${y+h*.3}H${x+l*.75}a${h*.2} ${h*.2} 0 0 1 0 ${h*.4}H${x+l*.2}`,'gra')},
  // file di tasti con le risposte L, centrate; e: quella scelta, ok: quella giusta. torna l'altezza usata
  tasti(y,L,e,ok,o={}){const{w=52,h=48,s=8,n=20}=o,m=Math.min(L.length,Math.max(1,Math.floor((this.w+s)/(w+s)))),R=Math.ceil(L.length/m);L.forEach((t,i)=>{const r=Math.floor(i/m),c=Math.min(m,L.length-r*m),x=(this.w-c*(w+s)+s)/2+(i%m)*(w+s),q=y+r*(h+s);this.ret(x,q,w,h,e===i?(i===ok?'tasi':'tano'):'tas',8).scr(x+w/2,q+h/2,t,n).tap(x,q,w,h,'r'+i,nomeT(t))});return R*(h+s)}
});
// ---- Blocchi in base dieci, calcoli in colonna, schemi a barre, soldi, righello ----
const B10={1:'b1',2:'b2',3:'b1',4:'b2'};
// lato del cubetto per disegnare [piastre, barre, cubetti] in larghezza w; due: le piastre stanno in una fila a parte
const lato10=(w,[c,d,u],M=9,riga)=>{const r=d*1.6+Math.ceil(u/5)*1.35+(d&&u?.8:0),a=Math.min(M,w/((c?c*10.8+.8:0)+r)),b=Math.min(M,w/Math.max(Math.min(c,5)*10.8,r));return!riga&&(c>5||c&&r&&a<5.5&&b>a*1.2)?{a:b,due:1}:{a,due:0}};
const alto10=(w,[c,d,u],M)=>{const{a,due}=lato10(w,[c,d,u],M);return a*(due?10.8*Math.ceil(c/5)+(d||u?10:-.8):c||d?10:5)+4};
Object.assign(Dis.prototype,{
  b10(x,y,a,p,q,k=1){let s='';if(a>2.4){for(let i=1;i<p;i++)s+=`M${(x+i*a).toFixed(1)} ${y.toFixed(1)}v${(q*a).toFixed(1)}`;for(let i=1;i<q;i++)s+=`M${x.toFixed(1)} ${(y+i*a).toFixed(1)}h${(p*a).toFixed(1)}`}this.ret(x,y,p*a,q*a,B10[k]);if(s)this.via(s,'b0');if(k>2){const o=p*q>1?2:0;this.linea(x+o,y+o,x+p*a-o,y+q*a-o,'cro2').linea(x+p*a-o,y+o,x+o,y+q*a-o,'cro2')}return this},
  // blocchi [c, d, u] centrati tra x e x + w, dal bordo y in giù. o.K(tipo, i): 1 scuro, 2 bianco, 3 e 4 tolti; o.max: la quantità più grande, che decide la misura
  blocchi(y,[c,d,u],o={}){const{K=()=>1,max=[c,d,u],M=9,x=0,w=this.w}=o,{a,due}=lato10(w,max,M,o.riga),n=Math.ceil(u/5),r=d*1.6+n*1.35+(d&&u?.8:0)-.4,m=due?5:9,lc=Math.min(c,m)*10.8-.8,y2=due?y+Math.ceil(c/5)*10.8*a:y,h=max[0]||max[1]?10:5;
    let q=x+(w-(due?lc:c?lc+(r>0?1.6+r:0):r)*a)/2;N(0,c-1).forEach(i=>this.b10(q+i%m*10.8*a,y+Math.floor(i/m)*10.8*a,a,10,10,K('c',i)));q=due?x+(w-r*a)/2:c?q+(lc+1.6)*a:q;
    N(0,d-1).forEach(i=>this.b10(q+i*1.6*a,y2,a,1,10,K('d',i)));if(d)q+=(d*1.6+.8)*a;N(0,u-1).forEach(i=>this.b10(q+Math.floor(i/5)*1.35*a,y2+(h-1-i%5*1.15)*a,a,1,1,K('u',i)));return y2+h*a},
  // tabella del valore posizionale con i blocchi (o.due: solo decine e unità); torna l'altezza
  tabella(y,[c,d,u],o={}){const{K=()=>1,cifre=[c,d,u],H=[9,9,9],due}=o,w=this.w,L=due?[0,w*.6,w*.4]:[w*.46,w*.32,w*.22],T=w<360?['centin.','decine','unità']:['centinaia','decine','unità'],a=Math.min(due?10:6,due?99:(L[0]-8)/33,(L[1]-8)/(1.6*Math.max(9,H[1])),(L[2]-8)/(1.35*Math.max(2,Math.ceil(H[2]/5)))),h=(due?10:Math.max(Math.ceil(H[0]/3)*10.8,10))*a+14;let x=0;
    [c,d,u].forEach((n,i)=>{const l=L[i];if(!l)return;this.ret(x+1,y,l-1,h+28,'cas').ret(x+1,y,l-1,28,['q3f','q1f','q0f'][i]).scr(x+l/2,y+14,T[i],15);
      if(!i)N(0,n-1).forEach(j=>this.b10(x+(l-Math.min(n,3)*10.8*a)/2+j%3*10.8*a,y+35+Math.floor(j/3)*10.8*a,a,10,10,K('c',j)));
      if(i==1)N(0,n-1).forEach(j=>this.b10(x+(l-n*1.6*a)/2+j*1.6*a,y+35,a,1,10,K('d',j)));
      if(i==2){const s=Math.ceil(n/5);N(0,n-1).forEach(j=>this.b10(x+(l-s*1.35*a)/2+Math.floor(j/5)*1.35*a,y+35+j%5*1.2*a,a,1,1,K('u',j)))}
      this.scr(x+l/2,y+h+50,cifre[i],30);x+=l});return h+72},
  // calcolo in colonna centrato in x. su: scritte sopra le colonne, dalle unità; can: colonne cancellate; ev: colonna in evidenza
  colonna(x,y,{A,B,op='+',R='',su=[],can=[],ev=-1,p=36,n=0,v=0}){const q=30,m=n||Math.max(String(A).length,String(B).length,String(R).length),X=i=>x+(m/2-i-.5)*p+p*.35,S=(s,r)=>[...String(s)].reverse().forEach((c,i)=>c!=' '&&this.scr(X(i),y+r*q+38,c,25));if(ev>=0)this.ret(X(ev)-p/2+1,y,p-2,3*q+34,'fascia',5);S(A,0);S(B,1);S(R,2.25);if(v)[[A,0],[B,1],[R,2.25]].forEach(([s,r])=>String(s).length>=v&&s!==''&&this.scr(X(v)+p/2,y+r*q+41,',',25,'vir'));
    su.forEach((s,i)=>s!==undefined&&s!==''&&this.scr(X(i),y+11,s,17,'rip'));can.forEach(i=>this.linea(X(i)-11,y+50,X(i)+11,y+26,'cro'));return this.scr(X(m-1)-p,y+q+36,op,25).linea(X(m-1)-p*1.3,y+q+60,X(0)+p*.5,y+q+60,'rg')},
  // graffa da a a b all'altezza y, con la scritta s; v: 1 sopra, -1 sotto
  graffa(a,b,y,s,v=1){const c=(a+b)/2,h=7*v;return this.via(`M${a.toFixed(1)} ${y}q0 ${-h} ${7} ${-h}H${(c-7).toFixed(1)}q7 0 7 ${-h}q0 ${h} 7 ${h}H${(b-7).toFixed(1)}q7 0 7 ${h}`,'fil').scr(c,y-(v>0?27:-28)*(Array.isArray(s)?1.3:1),s,20)},
  // una barra: pezzi [lunghezza, scritta, stile, scritta sotto], ciascuno largo almeno 34 pixel
  barra(x,y,w,h,P){const t=P.reduce((s,p)=>s+p[0],0),m=Math.min(P.some(p=>p[3])?64:38,w/P.length),pic=P.filter(p=>p[0]/t*w<m),g=t-pic.reduce((s,p)=>s+p[0],0),lib=w-pic.length*m;let q=x;P.forEach(([v,s,k='q1',e])=>{const l=v/t*w<m?m:v/g*lib;if(v>0||s!==''){this.ret(q,y,l,h,k).scr(q+l/2,y+h/2,s,Math.min(20,h*.5));if(e)this.scr(q+l/2,y+h+14,e,15)}q+=l});return this},
  moneta(x,y,r,v,k='q3'){return this.cer(x,y,r,k).cer(x,y,r*.8,'mon').scr(x,y,v,r*.85)},
  nota(x,y,w,v){return this.ret(x-w/2,y-w*.27,w,w*.54,'q4',4).cer(x-w*.3,y,w*.12,'cas').scr(x+w*.13,y,v,w*.3)},
  // un pezzo: moneta fino a 10, altrimenti banconota, dentro un posto largo p
  pezzo(x,y,p,v){return v>10?this.nota(x,y,p*.94,v):this.moneta(x,y,p*({1:.3,2:.33,5:.37,10:.41}[v]),v)},
  // pezzi L in file centrate, posto largo p; sotto(i): scritta; tocco: nome delle zone. torna l'altezza
  soldi(y,L,p,o={}){const m=Math.max(1,Math.floor(this.w/p)),h=p*.86+(o.sotto?20:0);L.forEach((v,i)=>{const r=Math.floor(i/m),n=Math.min(m,L.length-r*m),x=(this.w-n*p)/2+(i%m+.5)*p,q=y+r*h+p*.42;if(o.scelto&&o.scelto(i))this.ret(x-p/2+1,q-p*.42,p-2,p*.84,'scelto',8);this.pezzo(x,q,p,v);if(o.sotto)this.scr(x,q+p*.42+9,o.sotto(i),15);if(o.tocco)this.tap(x-p/2,q-p*.42,p,p*.84,o.tocco+i,(v>10?'banconota':'moneta')+' da '+v)});return Math.ceil(L.length/m)*h},
  // righello da 0 a n con le tacche distanti u; torna la funzione centimetri → ascissa
  righello(x,y,u,n){this.ret(x-10,y,n*u+20,40,'q3f',3);const m=u<17?5:1;N(0,n).forEach(i=>{this.linea(x+i*u,y,x+i*u,y+(i%m?9:14),'rg');if(i%m==0)this.scr(x+i*u,y+27,i,14)});return c=>x+c*u},
  digitale(x,y,h,m){return this.ret(x-46,y-20,92,40,'q0f',7).scr(x,y,`${h}:${String(m).padStart(2,'0')}`,24)},
  faccia(x,y,r){return this.cer(x,y,r,'q3').cer(x-r*.35,y-r*.2,r*.1+.6,'pi').cer(x+r*.35,y-r*.2,r*.1+.6,'pi').via(`M${x-r*.45} ${y+r*.25}q${r*.45} ${r*.5} ${r*.9} 0`,'fil','style="stroke-width:1.5"')},
  mezzo(x,y,s,f){const i='mz'+(clipN++);this.add(`<clipPath id="${i}"><rect x="${x-s}" y="${y-s}" width="${s}" height="${2*s}"/></clipPath><g clip-path="url(#${i})">`);f();return this.add('</g>').linea(x,y-s*.45,x,y+s*.45,'rg')},
  banana(x,y,s){return this.via(`M${x-.42*s} ${y-.2*s}Q${x} ${y+.2*s} ${x+.42*s} ${y-.2*s}Q${x+.3*s} ${y+.34*s} ${x} ${y+.34*s}Q${x-.3*s} ${y+.34*s} ${x-.42*s} ${y-.2*s}Z`,'ban')},
  arancia(x,y,s){return this.cer(x,y,s*.38,'ara').cer(x,y-.28*s,s*.05+.5,'pi')},
  uva(x,y,s){[[-.22,-.18],[0,-.18],[.22,-.18],[-.11,.04],[.11,.04],[0,.26]].forEach(([a,b])=>this.cer(x+a*s,y+b*s,s*.14,'uvs'));return this},
  libro(x,y,s){return this.ret(x-.28*s,y-.36*s,.56*s,.72*s,'q1',2).linea(x-.17*s,y-.36*s,x-.17*s,y+.36*s,'rg')}
});
// Linea dei numeri vuota: parte da a, fa i salti S; torna l'ascissa dei numeri. ? al posto dei numeri in o.ig; o.mai: gli arrivi da non scrivere
Dis.prototype.vuota=function(y,a,S,o={}){const V=[a];S.forEach(s=>V.push(V.at(-1)+s));const U=[...new Set(V)].sort((p,q)=>p-q),t=U.at(-1)-U[0]||1,l=26,G=U.slice(1).map((v,i)=>Math.max(v-U[i],t*(o.min||.17))),T=G.reduce((s,g)=>s+g,0)||1,P={};let q=0;U.forEach((v,i)=>{P[v]=l+q/T*(this.w-2*l);q+=G[i]||0});const X=v=>P[v];
  this.linea(4,y,this.w-4,y,'rg');S.forEach((s,i)=>s&&this.salto(X,V[i],V[i+1],y,o.nudi?'':(s>0?'+':'−')+Math.abs(s),o.k?o.k(i):s>0?'c2':'c1'));U.forEach(v=>{this.linea(X(v),y-5,X(v),y+5,'rg').scr(X(v),y+19,(o.ig||[]).includes(v)?'?':v,17)});this.cer(X(a),y,6,'p1').cer(X(V.at(-1)),y,7,'man');return X};
// Passi di un'addizione o di una sottrazione in colonna: ogni passo ha testo, scritte sopra, colonne cancellate e risultato fin lì
const POSTI=['unità','decine','centinaia','migliaia'],ALLE=['alle unità','alle decine','alle centinaia','alle migliaia'],PUNO=['unità','decina','centinaio','migliaio'],POSTO=['un’unità','una decina','un centinaio','un migliaio'];
// nomi dei posti quando le ultime p cifre stanno dopo la virgola
const MINORI=['decimi','centesimi','millesimi','decimillesimi','centomillesimi','milionesimi'],nomiPosti=p=>{if(!p)return{POSTI,PUNO,POSTO,ALLE};const m=MINORI.slice(0,p).reverse();return{POSTI:[...m,...POSTI],PUNO:[...m.map(s=>s.slice(0,-1)+'o'),...PUNO],POSTO:[...m.map(s=>'un '+s.slice(0,-1)+'o'),...POSTO],ALLE:[...m.map(s=>'ai '+s),...ALLE]}};
// il numero n / 10^p scritto con la virgola; fisso: tiene anche gli zeri finali
const dec=(n,p=0,fisso)=>{if(!p)return sp(n);const s=String(Math.round(n)).padStart(p+1,'0'),f=fisso?s.slice(-p):s.slice(-p).replace(/0+$/,'');return sp(+s.slice(0,-p))+(f?','+f:'')};
function passiColonna(a,b,op='+',p=0){const{POSTI,PUNO,POSTO,ALLE}=nomiPosti(p),D=n=>[...String(n).padStart(p+1,'0')].reverse().map(Number),A=D(a),B=D(b),P=[{t:p?'Allinea le virgole: decimi sotto decimi, centesimi sotto centesimi.':`Incolonna le cifre: unità sotto unità, decine sotto decine${a>99?', centinaia sotto centinaia':''}.`,su:[],can:[],R:'',ev:-1}];let su=[],can=[],R='';const n=Math.max(A.length,B.length),agg=(t,ev)=>P.push({t,su:[...su],can:[...can],R,ev});
  if(op=='+'){let c=0;for(let i=0;i<n;i++){const x=A[i]||0,y=B[i]||0,s=x+y+c,e=[c||'',i<A.length?x:'',i<B.length?y:''].filter(z=>z!=='');R=(s%10)+R;const k=c;c=s>9?1:0;if(c)su[i+1]=1;const conto=e.length>1?`${e.join(' + ')} = ${s}`:`${s}`;agg(`${POSTI[i][0].toUpperCase()+POSTI[i].slice(1)}: ${conto}. ${c?`Scrivi ${s%10} e riporta 1 ${ALLE[i+1]}.`:`Scrivi ${s%10}.`}`,i)}if(c){R='1'+R;agg(`Resta il riporto: scrivi 1 al posto delle ${POSTI[n]}.`,n)}}
  else{const W=[...A];for(let i=0;i<n;i++){const y=B[i]||0;if(W[i]<y){let j=i+1;while(!W[j])j++;for(let k=j;k>i;k--){W[k]--;W[k-1]+=10;for(const z of[k,k-1]){su[z]=W[z];if(!can.includes(z))can.push(z)}agg(`${W[i]-(k-1==i?10:0)<y&&k==j?`Da ${W[i]-(k-1==i?10:0)} non puoi togliere ${y}. ${j>i+1?`${p&&i+1<p?'I':'Le'} ${POSTI[i+1]} sono 0: `:''}`:''}${k==j&&j==i+1?'Scomponi':k==j?'scomponi prima':'Ora scomponi'} ${POSTO[k]}: ${una(W[k],PUNO[k],POSTI[k])} e ${W[k-1]} ${POSTI[k-1]}.`,i)}}const r=W[i]-y;R=r+R;agg(`${POSTI[i][0].toUpperCase()+POSTI[i].slice(1)}: ${i<B.length?`${W[i]} − ${y} = ${r}`:W[i]}.`,i)}R=R.replace(p?/^0+(?=\d{3})/:/^0+(?=\d)/,z=>' '.repeat(z.length))}
  P.at(-1).t+=` <b>${dec(a,p)} ${op=='+'?'+':'−'} ${dec(b,p)} = ${dec(op=='+'?a+b:a-b,p)}</b>.`;return P}
// Calcolo in colonna un passo alla volta; nuovi(): altri due numeri
function incolonna(id,titolo,op,a,b,nuovi,i0=0,p=0){let P=passiColonna(a,b,op,p),i=i0<0?P.length-1:i0;const S=x=>String(x).padStart(p+1,'0'),n=()=>Math.max(...[a,b,op=='+'?a+b:a-b].map(x=>S(x).length));
  return gioco(id,titolo,{alto:166,disegna:g=>{const q=P[i];g.colonna(g.w/2,4,{A:S(a),B:S(b),op:op=='+'?'+':'−',R:q.R,su:q.su,can:q.can,ev:q.ev,n:n(),v:p});return q.t},bottoni:[['Passo avanti',()=>{i=Math.min(P.length-1,i+1)}],['Passo indietro',()=>{i=Math.max(0,i-1)}],['Altri numeri',()=>{[a,b]=nuovi();P=passiColonna(a,b,op,p);i=0}]]})}
// risposte mescolate: la giusta e le altre, senza doppioni
const scelte=(g,A)=>{const L=mescola([...new Set([g,...A])]);return{L,ok:L.indexOf(g)}};
// Memory: carte C, due carte stanno insieme se va(a, b)
function memory(id,titolo,C0,va,dice,o={}){let C=[...C0],G=o.G||[],T=new Set();const chiudi=()=>{if(G.length==2&&va(C[G[0]],C[G[1]]))G.forEach(i=>T.add(i))};
  return gioco(id,titolo,{alto:w=>Math.ceil(C.length/4)*Math.min(80,w/4)+6,disegna:g=>{const p=Math.min(84,g.w/4),h=Math.min(80,g.w/4),l=(g.w-4*p)/2;C.forEach((n,i)=>{const x=l+(i%4+.5)*p,y=(Math.floor(i/4)+.5)*h+2,su=G.includes(i)||T.has(i);if(su)g.carta(x,y,p-8,h-8,n,T.has(i)?'tasi':'car',o.n||26);else g.ret(x-p/2+4,y-h/2+4,p-8,h-8,'retro',7);g.tap(x-p/2+2,y-h/2+2,p-4,h-4,i,su?'carta '+nomeT(n):'carta coperta')});return T.size==C.length?`${si('Finito!')} Hai trovato tutte le coppie.`:dice(...G.map(i=>C[i]))},
    tocco:(F,k)=>{k=+k;if(T.has(k))return;if(G.length==2)G=[];if(!G.includes(k))G.push(k);chiudi()},bottoni:[['Nuova partita',()=>{C=mescola(C0);G=[];T=new Set()}]]})}
// L'ora a parole
const ora=(h,m)=>{h=(h+11)%12+1;const d=h%12+1,n=x=>x==1?'l’una':'le '+x;return m==0?n(h)+' in punto':m==15?n(h)+' e un quarto':m==30?n(h)+' e mezza':m==45?n(d)+' meno un quarto':n(h)+' e '+m};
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

// ---- Gruppi uguali, schieramenti, quadretti, grafici a barre, triangoli delle operazioni ----
// Le cose da mettere nei gruppi: f(g,x,y,s) disegna l'oggetto nel quadrato di lato s con il centro in (x, y)
const COSE={
  gettone:(g,x,y,s)=>g.gett(x,y,s*.43),
  bianco:(g,x,y,s)=>g.gett(x,y,s*.43,2),
  tortina:(g,x,y,s)=>g.cer(x,y,s*.43,'q3').cer(x,y,s*.13,'mel'),
  fragola:(g,x,y,s)=>g.via(`M${(x-s*.34).toFixed(1)} ${(y-s*.2).toFixed(1)}Q${x.toFixed(1)} ${(y-s*.46).toFixed(1)} ${(x+s*.34).toFixed(1)} ${(y-s*.2).toFixed(1)}Q${(x+s*.4).toFixed(1)} ${(y+s*.2).toFixed(1)} ${x.toFixed(1)} ${(y+s*.44).toFixed(1)}Q${(x-s*.4).toFixed(1)} ${(y+s*.2).toFixed(1)} ${(x-s*.34).toFixed(1)} ${(y-s*.2).toFixed(1)}Z`,'mel').via(`M${(x-s*.24).toFixed(1)} ${(y-s*.34).toFixed(1)}L${x.toFixed(1)} ${(y-s*.14).toFixed(1)}L${(x+s*.24).toFixed(1)} ${(y-s*.34).toFixed(1)}Z`,'q4'),
  mela:(g,x,y,s)=>g.mela(x,y+s*.05,s),
  uovo:(g,x,y,s)=>g.uovo(x,y,s*1.15),
  calzino:(g,x,y,s)=>g.via(`M${x-s*.2} ${y-s*.42}H${x+s*.1}V${y+s*.05}L${x+s*.36} ${y+s*.2}Q${x+s*.4} ${y+s*.42} ${x+s*.2} ${y+s*.42}Q${x-s*.2} ${y+s*.4} ${x-s*.2} ${y+s*.1}Z`,'q1').linea(x-s*.2,y-s*.27,x+s*.1,y-s*.27,'rg'),
  scarpa:(g,x,y,s)=>g.via(`M${x} ${y-s*.46}q${s*.22} 0 ${s*.2} ${s*.34}q${-s*.06} ${s*.2} 0 ${s*.42}q0 ${s*.16} ${-s*.2} ${s*.16}t${-s*.2} ${-s*.16}q${s*.06} ${-s*.22} 0 ${-s*.42}q${-s*.02} ${-s*.34} ${s*.2} ${-s*.34}Z`,'q2').linea(x-s*.12,y-s*.1,x+s*.12,y-s*.1,'rg').linea(x-s*.12,y+s*.04,x+s*.12,y+s*.04,'rg')
};
// posti di n cose in una griglia compatta di lato s: [[x, y]...] e lato d di un posto; m: quante per riga
const postiG=(x,y,n,s,m)=>{m=m||(n<3?n||1:n<5?2:Math.ceil(Math.sqrt(n)));const R=Math.ceil(n/m)||1,d=Math.min(s*.62,s/Math.max(m,R));return{d,P:N(0,n-1).map(i=>{const r=Math.floor(i/m),c=Math.min(m,n-r*m);return[x+(i%m-(c-1)/2)*d,y+(r-(R-1)/2)*d]})}};
// misura dei piatti: per: quanti in una riga; M: il più largo; sotto: spazio per una scritta
const latoP=(w,o={})=>Math.min(o.M||100,w/(o.per||5)),altoP=(w,n,o={})=>Math.ceil(n/(o.per||5))*(latoP(w,o)+(o.sotto?22:4))+2;
Object.assign(Dis.prototype,{
  gruppo(x,y,n,s,f=COSE.gettone,m){const{d,P}=postiG(x,y,n,s,m);P.forEach(([a,b],i)=>f(this,a,b,d*.94,i));return this},
  // n piatti con m cose ciascuno (m: numero, elenco o funzione). o.f: la cosa; o.sotto(i): scritta; o.tocco: nome delle zone; o.sacco: sacchetti al posto dei piatti
  piatti(y,n,m,o={}){const p=latoP(this.w,o),per=o.per||5,h=p+(o.sotto?22:4),q=i=>typeof m=='function'?m(i):Array.isArray(m)?m[i]:m;N(0,n-1).forEach(i=>{const r=Math.floor(i/per),c=Math.min(per,n-r*per),x=this.w/2+(i%per-(c-1)/2)*p,b=y+r*h+p/2;
      if(o.sacco)this.via(`M${x-p*.4} ${b-p*.42}l${p*.08} ${p*.06}l${p*.08} ${-p*.06}l${p*.08} ${p*.06}l${p*.08} ${-p*.06}l${p*.08} ${p*.06}l${p*.08} ${-p*.06}l${p*.08} ${p*.06}l${p*.08} ${-p*.06}l${p*.08} ${p*.06}l${p*.08} ${-p*.06}V${b+p*.46}H${x-p*.4}Z`,'q3f');
      else this.cer(x,b,p*.47,o.k&&o.k(i)||'pia').cer(x,b,p*.4,'pia');this.gruppo(x,b,q(i),p*.6,o.f||COSE.gettone);if(o.sotto)this.scr(x,y+r*h+p+10,o.sotto(i),17);if(o.tocco)this.tap(x-p/2,b-p/2,p,p,o.tocco+i,(o.sacco?'sacchetto ':'piatto ')+(i+1))});return Math.ceil(n/per)*h},
  // schieramento di r righe e c colonne di gettoni, un posto largo u; k(i, j): stile del gettone o funzione che disegna
  schiera(x,y,u,r,c,k=()=>1,f){N(0,r-1).forEach(i=>N(0,c-1).forEach(j=>{const a=x+(j+.5)*u,b=y+(i+.5)*u;f?f(this,a,b,u*.9,i,j):this.gett(a,b,u*.4,k(i,j))}));return this},
  // blocco di quadretti di lato u
  quadri(x,y,u,r,c,k=()=>'q1f'){N(0,r-1).forEach(i=>N(0,c-1).forEach(j=>{const s=k(i,j);if(s)this.ret(x+j*u,y+i*u,u,u,s)}));return this},
  // carta a quadretti vuota
  carta4(x,y,u,r,c){let d='';N(0,c).forEach(j=>d+=`M${(x+j*u).toFixed(1)} ${y.toFixed(1)}v${(r*u).toFixed(1)}`);N(0,r).forEach(i=>d+=`M${x.toFixed(1)} ${(y+i*u).toFixed(1)}h${(c*u).toFixed(1)}`);return this.via(d,'cq')},
  // graffa verticale a sinistra di x, da y1 a y2, con la scritta s
  graffaV(x,y1,y2,s){return this.via(`M${x} ${y1.toFixed(1)}h-8V${y2.toFixed(1)}h8`,'fil').scr(x-20,(y1+y2)/2,s,20)},
  // tabella di m colonne con i numeri da 1 a n; k(v): stile; torna l'altezza
  cento(y,n=100,m=10,k=()=>'cas',tocco=''){const u=Math.min(44,(this.w-2)/m),x=(this.w-m*u)/2,h=Math.min(u,38);N(1,n).forEach(v=>{const a=x+(v-1)%m*u,b=y+Math.floor((v-1)/m)*h;this.ret(a,b,u,h,k(v)).scr(a+u/2,b+h/2,v,Math.min(17,u*.46));if(tocco)this.tap(a,b,u,h,tocco+v,String(v),0)});return Math.ceil(n/m)*h},
  // grafico a barre: L [[nome, valore, stile]], scala da 0 a M a passi di p, alto h; o.letta: barra letta; o.segna: scrive i valori
  grafico(y,h,L,p,M,o={}){const x=34,w=this.w-x-2,Y=v=>y+h-v/M*h,l=w/L.length,b=Math.min(64,l*.66);for(let v=0;v<=M;v+=p){this.linea(x,Y(v),x+w,Y(v),v?'gri':'rg');if(!(o.salta&&(v/p)%o.salta))this.scr(x-8,Y(v),v,15,'lab','end')}this.linea(x,y,x,y+h,'rg');
    L.forEach(([n,v,k],i)=>{const c=x+(i+.5)*l;if(v>0)this.ret(c-b/2,Y(v),b,y+h-Y(v),o.letta===i?'q3f':k||'q1f');this.scr(c,y+h+14,n,Math.min(16,l/(Math.max(...L.map(z=>String(z[0]).length))*.56)));if(o.letta===i)this.linea(x,Y(v),c+b/2,Y(v),'tratt');if(o.tocco)this.tap(c-l/2,y,l,h+26,o.tocco+i,n)});return this},
  // triangolo di una famiglia di operazioni: il prodotto in alto, i fattori in basso; '?' è un angolo coperto
  triangolo(x,y,s,V){const h=s*.84;this.via(`M${x} ${y}L${x+s/2} ${y+h}H${x-s/2}Z`,'q3f','stroke-linejoin="round"');[[x,y+h*.32],[x-s*.29,y+h*.83],[x+s*.29,y+h*.83]].forEach(([a,b],i)=>V[i]==='?'?this.cer(a,b,s*.13,'retro').scr(a,b,'?',s*.13):this.scr(a,b,V[i],s*.15));return this},
  // cartellino con il prezzo
  prezzo(x,y,v){return this.ret(x-19,y-14,38,28,'num',6).scr(x,y,v,18)}
});

// ---- Numeri grandi, calcoli in colonna con più righe, macchine ----
// numero con lo spazio delle migliaia da cinque cifre in su
const sp=n=>n<10000?String(n):String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
// numeri da mille in su a parole: 3 040 500 è «tre milioni quarantamilacinquecento»
const parolone=n=>{const M=Math.floor(n/1e6),k=Math.floor(n/1000)%1000,r=n%1000,s=w=>w.replace('tré','tre'),t=(!k?'':k==1?'mille':s(parola(k))+'mila')+(!r?'':r==3&&k?'tré':parola(r));return(!M?'':M==1?'un milione':s(parola(M)).replace(/uno$/,'un')+' milioni')+(M&&t?' ':'')+t};
const POSTI7=['unità','decine','centinaia','migliaia','decine di migliaia','centinaia di migliaia','milioni','decine di milioni','centinaia di milioni'],CLASSI=['unità','migliaia','milioni'];
// articolo davanti a un numero in cifre: il 6, l’8, l’11; nel 6, nell’8
const conArt=(n,p='il ')=>n===0?{'il ':'lo ','nel ':'nello ','del ':'dello ','Il ':'Lo '}[p]+0:/^8\d{0,1}$|^8\d\d$|^11?$|^8\d{3}$/.test(n)?{'il ':'l’','nel ':'nell’','del ':'dell’','Il ':'L’'}[p]+n:p+n;
const intorno=(n,u)=>Math.floor(n/u+.5)*u;
Object.assign(Dis.prototype,{
  // prisma di cubi: p cubi in larghezza, q in altezza, r in profondità, lato u; (x, y): angolo in alto a sinistra dell'ingombro
  prisma(x,y,p,q,r,u,o={}){const d=u*.38,D=r*d,W=p*u,H=q*u,k=o.k||'b1',m=o.passo||1,Q=y+D,P=(a,b)=>`${a.toFixed(1)} ${b.toFixed(1)}`;this.via(`M${P(x,Q)}l${P(D,-D)}h${W.toFixed(1)}l${P(-D,D)}Z`,o.k2||'q0f').via(`M${P(x+W,Q)}l${P(D,-D)}v${H.toFixed(1)}l${P(-D,D)}Z`,o.k3||'q3f').ret(x,Q,W,H,k);
    if(u*m>3){let s='';for(let i=m;i<p;i+=m)s+=`M${P(x+i*u,Q+H)}V${Q.toFixed(1)}l${P(D,-D)}`;for(let i=m;i<q;i+=m)s+=`M${P(x,Q+i*u)}h${W.toFixed(1)}l${P(D,-D)}`;for(let i=m;i<r;i+=m)s+=`M${P(x+i*d,Q-i*d)}h${W.toFixed(1)}v${H.toFixed(1)}`;this.via(s,'b0')}return this},
  // blocchi in base dieci con i cubi grandi: [migliaia, centinaia, decine, unità] dal bordo y; torna il bordo in basso
  blocchi4(y,[m,c,d,u],o={}){const s=Math.min(o.S||56,this.w/Math.max(5,m)/1.5),L=s*1.38+6;if(m||o.fermo){N(0,m-1).forEach(i=>this.prisma((this.w-m*L)/2+i*L,y,1,1,1,s).via(N(1,4).map(j=>`M${((this.w-m*L)/2+i*L+j*s/5).toFixed(1)} ${(y+s*.38).toFixed(1)}v${s.toFixed(1)}M${((this.w-m*L)/2+i*L).toFixed(1)} ${(y+s*.38+j*s/5).toFixed(1)}h${s.toFixed(1)}`).join(''),'b0'));y+=s*1.38+12}return c||d||u?this.blocchi(y,[c,d,u],o):y},
  // tabella del valore posizionale: S ha una cifra (o uno spazio) per posto. o.classi: riga con i nomi; o.k(i), i da destra: stile; o.tocco; torna {X, c, giu}
  posti(y,S,o={}){const n=S.length,G=Math.ceil(n/3),w=this.w,c=Math.min(o.M||50,(w-(G-1)*7-2)/n),L=n*c+(G-1)*7,x0=(w-L)/2,X=i=>x0+(n-1-i)*c+(G-1-Math.floor(i/3))*7,h=c*1.05,y1=o.classi?y+26:y;
    if(o.classi)N(0,G-1).forEach(g=>{const m=Math.min(3,n-3*g),a=X(3*g+m-1);this.ret(a,y,m*c,24,['q1f','q3f','q0f'][g]).scr(a+m*c/2,y+12,m==1&&c<44?['unità','migl.','mil.'][g]:CLASSI[g],Math.min(15,m*c/4.4))});
    N(0,n-1).forEach(i=>{const a=X(i),z=S[n-1-i];this.ret(a,y1,c,22,'cas').scr(a+c/2,y1+11,'UDC'[i%3],13,'eti').ret(a,y1+22,c,h,o.k&&o.k(i)||'cas');if(z!=' ')this.scr(a+c/2,y1+22+h/2,z,Math.min(28,c*.66),o.t&&o.t(i)||'lab');if(o.tocco)this.tap(a,y1,c,h+22,o.tocco+i,POSTI7[i],0)});return{X,c,giu:y1+22+h}},
  // macchine in fila: L = [entra, '× 10', esce, ...]; i posti dispari sono macchine
  macchine(y,L,o={}){const n=L.length,w=Math.min(o.W||560,this.w),x0=(this.w-w)/2,P=L.map((s,i)=>i%2?1.15:Math.max(.8,String(s).length*.2)),t=P.reduce((a,b)=>a+b,0);let x=x0;L.forEach((s,i)=>{const l=P[i]/t*w,c=x+l/2;if(i%2)this.ret(x+4,y,l-8,44,o.k||'q1f',7).scr(c,y+22,s,Math.min(20,l/Math.max(4,String(s).length)*1.45));else this.scr(c,y+22,s,Math.min(24,l/String(s).length*1.55),s==='?'?'rip':'lab');x+=l});return this},
  // calcolo in colonna: R righe {s: cifre, e: posti lasciati liberi a destra, k: stile, op: segno a sinistra, l: linea sotto, su: riporti {posto: cifra}}. torna il bordo in basso
  calcolo(x,y,R,o={}){const p=o.p||25,q=o.q||32,m=o.n||Math.max(...R.map(r=>String(r.s).length+(r.e||0))),X=i=>x+(m/2-i-.5)*p+8;R.forEach(r=>{if(r.su)y+=18;if(r.f)this.ret(X(m-1)-p/2-2,y+1,m*p+4,q-2,'fascia',5);[...String(r.s)].reverse().forEach((c,i)=>c!=' '&&this.scr(X(i+(r.e||0)),y+q/2,c,24,r.k||(r.z&&i==0?'rip':'lab')));if(r.v)this.scr(X(r.v)+p/2,y+q/2+3,',',24);if(r.su)for(const i in r.su)r.su[i]&&this.scr(X(+i),y-8,r.su[i],16,'rip');if(r.op)this.scr(X(m-1)-p*.95,y+q/2,r.op,24);y+=q;if(r.l){this.linea(X(m-1)-p*1.3,y,X(0)+p*.55,y,'rg');y+=3}});return y},
  // griglia dei prodotti parziali: A in alto, B a sinistra, s(i, j): scritta; k(i, j): stile
  griglia(x,y,w,h,A,B,s,k=()=>'q1f'){const pesi=L=>{const v=L.map(a=>Math.max(1,Math.sqrt(a))),t=v.reduce((a,b)=>a+b,0),m=.26,q=v.map(z=>Math.max(z/t,m)),u=q.reduce((a,b)=>a+b,0);return q.map(z=>z/u)},a=pesi(A),b=pesi(B);let v=y;B.forEach((n,i)=>{let u=x;this.scr(x-22,v+b[i]*h/2,sp(n),20);A.forEach((m,j)=>{if(!i)this.scr(u+a[j]*w/2,y-14,sp(m),20);this.ret(u,v,a[j]*w,b[i]*h,k(i,j)).scr(u+a[j]*w/2,v+b[i]*h/2,s(i,j),Math.min(22,a[j]*w/3.2));u+=a[j]*w});v+=b[i]*h});return this},
  // numero n tra due multipli di u sulla linea, con il punto medio tratteggiato; o.nudo: senza distanze
  tacche(y,n,u,o={}){const a=o.a??Math.floor(n/u)*u,b=a+u,X=this.lin(a,b,y,u/10,x=>x==a||x==b||x==a+u/2&&this.w>430?sp(x):'',b<1e6?34:44);this.linea(X(a+u/2),y-54,X(a+u/2),y+8,'tratt');if(!o.nudo&&n>a&&n<b){const F=(p,q,s)=>{this.linea(p+2,y-20,q-2,y-20,p==X(a)?'c1':'c2');if(q-p>String(s).length*9+4)this.scr((p+q)/2,y-32,s,15)};F(X(a),X(n),sp(n-a));F(X(n),X(b),sp(b-n))}this.cer(X(n),y,7,'man');if(!o.zitto)this.scr(Math.min(this.w-34,Math.max(34,X(n))),y-66,o.nome||sp(n),18);return X}
});
// Moltiplicazione in colonna, passo dopo passo: per un fattore di una cifra un passo per colonna, altrimenti un passo per riga
function passiPer(a,b,p=0){const{POSTI}=nomiPosti(0),v=p;const D=n=>[...String(n)].reverse().map(Number),A=D(a),B=D(b),P=[],su=[];const base=l=>[{s:String(a).padStart(p+1,'0'),su:null,v:p},{s:b,op:'×',l:1,...l}];
  if(b<10){let c=0,R='';P.push({t:p?`Scrivi ${conArt(b)} a destra, sotto l’ultima cifra.`:`Incolonna: ${conArt(b)} sotto le unità.`,R:base()});A.forEach((x,i)=>{const v=x*b,t=v+c,ul=i==A.length-1,k=c;c=Math.floor(t/10);R=(ul?String(t):t%10)+R;if(!ul&&c)su[i+1]=c;const r=base();r[0].su={...su};r.push({s:R});P.push({t:`${POSTI[i][0].toUpperCase()+POSTI[i].slice(1)}: ${b} × ${x} = ${v}${k?`, più ${k} di riporto fa ${t}`:''}. ${ul||!c?`Scrivi ${ul?t:t%10}.`:`Scrivi ${t%10} e riporta ${c}.`}`,R:r})})}
  else{const V=B.map((x,i)=>({x,i,v:a*x})).filter(z=>z.x);P.push({t:'Incolonna: unità sotto unità, decine sotto decine.',R:base()});const f=[];V.forEach(({x,i,v},j)=>{f.push({s:String(v)+'0'.repeat(i),z:i>0});P.push({t:i?`Ora ${a} × ${x*10**i}: ${i==1?'scrivi 0 al posto delle unità':`scrivi ${i} zeri`}, poi ${a} × ${x} = ${sp(v)}. La riga è <b>${sp(v*10**i)}</b>.`:`Prima le unità: ${a} × ${x} = <b>${sp(v)}</b>.`,R:[...base(),...f.map((r,z)=>({...r,f:z==j}))]})});P.push({t:`Somma le righe: ${V.map(z=>sp(z.v*10**z.i)).join(' + ')} = ${sp(a*b)}.`,R:[...base(),...f.map((r,z)=>({...r,op:z==f.length-1?'+':'',l:z==f.length-1})),{s:a*b}]})}
  if(p){const z=P.at(-1),R=z.R.map(r=>({...r}));P[0].t+=' Per ora non pensare alla virgola.';R.at(-1).v=p;R.at(-1).s=String(a*b).padStart(p+1,'0');P.push({t:`${dec(a,p)} ha ${p==1?'una cifra decimale':p+' cifre decimali'}: anche il prodotto. Metti la virgola.`,R})}P.at(-1).t+=` <b>${dec(a,p)} × ${sp(b)} = ${dec(a*b,p)}</b>.`;return P}
function molt(id,titolo,a,b,nuovi,o={}){let P=passiPer(a,b,o.p),i=o.i0<0?P.length-1:o.i0||0;return gioco(id,titolo,{alto:()=>{const k=P.at(-1).R;return k.length*32+30},disegna:g=>{const p=P[i];g.calcolo(g.w/2,p.R[0].su?0:18,p.R,{n:String(a*b).length+1});return p.t},bottoni:[['Passo avanti',()=>{i=Math.min(P.length-1,i+1)}],['Passo indietro',()=>{i=Math.max(0,i-1)}],...(o.scambia?[['Scambia i fattori',()=>{[a,b]=[b,a];P=passiPer(a,b,o.p);i=Math.min(i,P.length-1)}]]:[]),['Altri numeri',()=>{[a,b]=nuovi();P=passiPer(a,b,o.p);i=0}]]})}
// Divisione in colonna: ogni passo ha testo, cifre del quoziente [[cifra, colonna]] e righe sotto il dividendo [{s, e: colonna dell'ultima cifra, l: linea sotto}]
function passiDivi(a,b,p=0){const{POSTI,PUNO}=nomiPosti(p),D=[...String(a).padStart(p+1,'0')].map(Number),P=[],Q=[],R=[],m=D.length,ch=i=>POSTI[m-1-i];let c=0,i=-1;const agg=(t,k)=>P.push({t,k,Q:Q.map(z=>[...z]),R:R.map(z=>({...z})),i});
  do{i++;c=c*10+D[i]}while(c<b&&i<m-1-p);P.push({t:`${dec(a,p)} diviso ${b}. ${i&&c>=b?`${conArt(b,'Il ')} ${conArt(D[0],'nel ')} non ci sta: comincia da ${una(c,PUNO[m-1-i],ch(i))}.`:`Comincia da ${una(c,PUNO[m-1],ch(0))}.`}`,k:-1,Q:[],R:[],i});
  for(;;){const q=Math.floor(c/b),p=q*b,r=c-p;Q.push([q,i]);if(q){agg(`<b>Dividi</b>: ${conArt(b)} ${conArt(c,'nel ')} sta ${una(q,'volta','volte')}. Scrivi ${q} nel quoziente.`,0);R.push({s:p,e:i,l:1});agg(`<b>Moltiplica</b>: ${q} × ${b} = ${p}.`,1);R.push({s:r,e:i});agg(`<b>Sottrai</b>: ${c} − ${p} = ${r}. ${r} è meno di ${b}.`,2)}else agg(`<b>Dividi</b>: ${conArt(b)} ${conArt(c,'nel ')} non ci sta. Scrivi <b>0</b> nel quoziente.`,0);
    if(i==m-1){c=r;break}i++;c=r*10+D[i];if(!R.length)R.push({});const u=R.at(-1);u.s=String(c);u.e=i;agg(`${p&&i==m-p?'Dopo le unità metti la <b>virgola</b>. ':''}<b>Abbassa</b> ${conArt(D[i])}: ora hai ${una(c,PUNO[m-1-i],ch(i))}.`,3)}
  const q=Math.floor(a/b);P.at(-1).t+=` ${p&&c?`Il resto è ancora ${c}: si può andare avanti. <b>${dec(a,p)} ÷ ${b} = ${dec(q,p)}…</b>`:`Le cifre sono finite: <b>${dec(a,p)} ÷ ${b} = ${dec(q,p)}${c?` r ${c}`:''}</b>.`}`;return P}
// scrittura: 0 come nel libro (divisore a sinistra, quoziente sopra), 1 all'italiana (divisore a destra, quoziente sotto)
Object.assign(Dis.prototype,{divisione(y,a,b,p,v,o={}){const pv=o.p||0,A=String(a).padStart(pv+1,'0'),m=A.length,B=String(b),h=28,qn=v?Math.max(B.length,String(Math.floor(a/b)).padStart(pv+1,'0').length):0,nc=m+B.length*(v?0:1)+qn,c=o.c||Math.min(26,(this.w-32)/nc),W=nc*c+30,x=(o.x??this.w/2)-W/2,x0=v?x:x+B.length*c+16,X=i=>x0+(i+.5)*c,y0=v?y:y+h+6;[...A].forEach((z,i)=>this.scr(X(i),y0+h/2,z,24));const VI=(x,y)=>pv&&this.scr(x,y+3,',',24,'vir');VI(X(m-pv)-c/2,y0+h/2);
  if(v){const l=x0+m*c+9;this.linea(l,y0,l,y0+h*2+12,'rg').linea(l,y0+h+4,l+qn*c+16,y0+h+4,'rg');[...B].forEach((z,i)=>this.scr(l+8+(i+.5)*c,y0+h/2,z,24));p.Q.forEach(([z],i)=>this.scr(l+8+(i+.5)*c,y0+h*1.5+7,z,24,'rip'));const u=p.Q.findIndex(z=>z[1]==m-pv);if(u>0)VI(l+8+u*c,y0+h*1.5+7)}
  else{[...B].forEach((z,i)=>this.scr(x+(i+.5)*c,y0+h/2,z,24));this.via(`M${x0-10} ${y0+h}q9 ${-h/2} 0 ${-h-2}H${x0+m*c+4}`,'fil');p.Q.forEach(([z,i])=>this.scr(X(i),y+h/2,z,24,'rip'));if(p.Q.some(z=>z[1]>=m-pv))VI(X(m-pv)-c/2,y+h/2)}
  let q=y0+h+2;p.R.forEach((r,k)=>{const s=String(r.s);[...s].reverse().forEach((z,i)=>this.scr(X(r.e-i),q+h/2-2,z,22));if(r.l){this.scr(X(r.e-s.length)+2,q+h/2-2,'−',20);this.linea(X(r.e-s.length+1)-c/2,q+h-3,X(r.e)+c/2,q+h-3,'rg')}q+=h});return this}});
function dividi(id,titolo,a,b,nuovi,o={}){let P=passiDivi(a,b,o.p),i=o.i0<0?P.length-1:o.i0||0;return gioco(id,titolo,{alto:()=>Math.max(o.tab?214:0,P.at(-1).R.length*28+(o.tab?10:0)+70),campi:[cur('v','come la scrivi',0,1,o.v||0,1,x=>x?'come a scuola in Italia':'come nel libro')],disegna:(g,{v})=>{if(o.tab){const l=Math.min(118,g.w*.36),x=(g.w-l-200)/2>0?(g.w-l-200)/2:0,p=P[i],u=p.Q.filter(z=>p.k>=0&&z[0]).map(z=>z[0]);N(1,9).forEach(k=>{const y=4+(k-1)*23;if(u.includes(k))g.ret(x,y,l,22,'fascia',4);g.scr(x+l/2,y+11,`${k} × ${b} = ${k*b}`,14)});g.divisione(4,a,b,p,v,{x:x+l+(g.w-x-l)/2,c:Math.min(26,(g.w-l-34)/(String(a).length+2.2+(v?1:0)))})}else g.divisione(4,a,b,P[i],v,{p:o.p,c:o.c});return P[i].t},bottoni:[['Passo avanti',()=>{i=Math.min(P.length-1,i+1)}],['Passo indietro',()=>{i=Math.max(0,i-1)}],['Altri numeri',()=>{[a,b]=nuovi();P=passiDivi(a,b,o.p);i=0}]]})}

// ---- Frazioni ----
// Una frazione è [numeratore, denominatore], un numero misto [interi, numeratore, denominatore]: scr, carta, tasti, graffa e memory li sanno scrivere
const mcm=(a,b)=>a/mcd(a,b)*b,val=x=>Array.isArray(x)?x.length>2?x[0]+x[1]/x[2]:x[0]/x[1]:+x;
const DENO={2:'mezz',3:'terz',4:'quart',5:'quint',6:'sest',7:'settim',8:'ottav',9:'non',10:'decim'};
const deno=(q,n=1)=>q==1?n==1?'intero':'interi':(DENO[q]||(q>20&&/[36]$/.test(q)?parola(q).replace('é','e'):parola(q).slice(0,-1))+'esim')+(n==1?'o':'i');
const fparola=(a,b)=>`${a==1?'un':parola(a)} ${deno(b,a)}`;
const nomeT=x=>Array.isArray(x)?x.length>2?`${parola(x[0])} e ${fparola(x[1],x[2])}`:fparola(...x):typeof x=='function'?x.nome||'figura':String(x);
// la frazione dentro il testo
const H=x=>Array.isArray(x)?x.length>2?`<span style="white-space:nowrap">${x[0]}${H(x.slice(1))}</span>`:`<span class="fz" role="img" aria-label="${fparola(...x)}"><span>${x[0]}</span><span>${x[1]}</span></span>`:String(x);
const fz=(a,b)=>H([a,b]),misto=(a,b)=>a%b==0?a/b:a<b?[a,b]:[Math.floor(a/b),a%b,b],mx=(a,b)=>H(misto(a,b)),sempl=(a,b)=>{const g=mcd(a,b);return[a/g,b/g]};
// la risposta giusta g e tre sbagliate, tutte di valore diverso
const opzioni=(g,A,n=3)=>{const v=x=>typeof x=='string'?x:val(x).toFixed(5),S=[v(g)],L=[];for(const a of mescola(A)){const k=v(a);if(!S.includes(k)&&(typeof a=='string'||val(a)>0)){S.push(k);L.push(a)}}return scelte(g,L.slice(0,n))};
Object.assign(Dis.prototype,{
  fraz(x,y,F,n=20,k='lab'){const[i,a,b]=F.length>2?F:['',...F],d=n*.82,l=Math.max(String(a).length,String(b).length)*d*.6+4,m=i===''?0:String(i).length*n*.62+2,X=x+m/2;if(m)this.scr(X-l/2-m/2,y,i,n,k);return this.scr(X,y-d*.64,a,d,k).scr(X,y+d*.66,b,d,k).linea(X-l/2,y,X+l/2,y,'rg')},
  // righe oblique dentro un rettangolo
  tratteggio(x,y,w,h){let d='';for(let c=-h+6;c<w;c+=9){const a=Math.max(0,-c),b=Math.min(h,w-c);if(b>a)d+=`M${(x+c+a).toFixed(1)} ${(y+h-a).toFixed(1)}L${(x+c+b).toFixed(1)} ${(y+h-b).toFixed(1)}`}return this.via(d,'trf')},
  // una parte: 0 bianca, 1 colorata, 2 tratteggiata, 3 colorata e tratteggiata
  parte(x,y,w,h,k=0){this.ret(x,y,w,h,k%2?'q1f':'q0f');return k>1?this.tratteggio(x,y,w,h):this},
  striscia(x,y,w,h,n,K=()=>0,S){const u=w/n;N(0,n-1).forEach(i=>this.parte(x+i*u,y,u,h,K(i)));if(S&&u>14)N(0,n-1).forEach(i=>{const s=S(i);if(s!=='')this.scr(x+(i+.5)*u,y+h/2,s,Math.min(20,h*.46,u*.62))});return this},
  caselle(x,y,w,h,r,c,K=()=>0){N(0,r-1).forEach(i=>N(0,c-1).forEach(j=>this.parte(x+j*w/c,y+i*h/r,w/c,h/r,K(i,j))));return this},
  torta(x,y,r,n,K=()=>0,S){const P=a=>`${(x+r*Math.sin(a)).toFixed(1)} ${(y-r*Math.cos(a)).toFixed(1)}`,C=['q0f','q1f','q3f','q3f'];if(n==1)this.cer(x,y,r,C[K(0)]);else N(0,n-1).forEach(i=>this.via(`M${x} ${y}L${P(2*PI*i/n)}A${r} ${r} 0 0 1 ${P(2*PI*(i+1)/n)}Z`,C[K(i)],'stroke-linejoin="round"'));if(S)N(0,n-1).forEach(i=>{const a=2*PI*(i+.5)/n;this.scr(x+.6*r*Math.sin(a),y-.6*r*Math.cos(a),S(i),Math.min(22,r*.36))});return this},
  // linea dei numeri da a a b divisa in parti da 1/q; o.su: interi sopra e tutte le frazioni sotto; o.nulla: niente frazioni; o.f(k): quali k/q scrivere
  lineaF(y,a,b,q,o={}){const l=o.l??22,X=x=>l+(x-a)*(this.w-2*l)/(b-a),u=X(a+1/q)-X(a),m=o.nulla?0:N(1,q).find(m=>q%m==0&&m*u>=27)||0;this.linea(l-12,y,this.w-l+12,y,'rg');
    N(0,(b-a)*q).forEach(i=>{const k=a*q+i,t=k%q==0,x=X(k/q);this.linea(x,y-(t?10:6),x,y+(t?10:6),'rg');if(t)this.scr(x,o.su?y-25:y+25,k/q,18);if((!t||o.su)&&m&&k%m==0&&(m<q||o.su)&&(!o.f||o.f(k)))this.scr(x,y+32,[k,q],17)});return X},
  // interi in fila, ognuno diviso in q parti: K(i) e S(i) contano le parti dall'inizio
  interi(x,y,w,h,M,q,K,S){const s=M>1?Math.min(10,w*.02+4):0,l=(w-s*(M-1))/M;N(0,M-1).forEach(m=>this.striscia(x+m*(l+s),y,l,h,q,i=>K(m*q+i),S&&(i=>S(m*q+i))));return this},
  // la stessa frazione in forme diverse: q = {t: 'pizza' | 'striscia' | 'quadri', n, k}
  forma(x,y,s,{t,n,k}){const G={4:[2,2],6:[2,3],8:[2,4],9:[3,3],10:[2,5],12:[3,4]}[n]||[1,n];return t=='pizza'?this.torta(x,y,s/2,n,i=>i<k?1:0):t=='quadri'?this.caselle(x-s/2*Math.min(1.5,G[1]/G[0]),y-s/2,s*Math.min(1.5,G[1]/G[0]),s,...G,(i,j)=>i*G[1]+j<k?1:0):this.striscia(x-s*.8,y-s*.18,s*1.6,s*.36,n,i=>i<k?1:0)}
});

// ---- Decimali, percentuali e grafici a linee ----
// decimale a parole, cifra per cifra: 0,35 è «zero virgola tre cinque»
const dparola=(n,p)=>{const[a,b]=dec(n,p).split(',');return parola(+a)+(b?' virgola '+[...b].map(c=>PAR[c]).join(' '):'')};
// i centesimi n a colonne e caselle: 35 sono 3 colonne e 5 caselle
const cc=n=>{const c=Math.floor(n/10),u=n%10;return[c?una(c,'colonna','colonne'):'',u||!c?una(u,'casella','caselle'):''].filter(Boolean).join(' e ')};
Object.assign(Dis.prototype,{
  // quadrato da cento di lato l: K è il numero di caselle colorate, colonna per colonna, oppure una funzione (colonna, riga) → stile di parte(); o.col: solo le colonne
  q100(x,y,l,K,o={}){const u=l/10,k=typeof K=='function'?K:(c,r)=>c*10+r<K?1:0;this.ret(x,y,l,l,'q0f');N(0,9).forEach(c=>{for(let r=0;r<10;){const s=k(c,r);let q=r+1;while(q<10&&k(c,q)==s)q++;if(s)this.parte(x+c*u,y+r*u,u,(q-r)*u,s);r=q}});let d='';N(1,9).forEach(i=>d+=`M${(x+i*u).toFixed(1)} ${y.toFixed(1)}v${l.toFixed(1)}`+(o.col?'':`M${x.toFixed(1)} ${(y+i*u).toFixed(1)}h${l.toFixed(1)}`));return this.via(d,'cq2').ret(x,y,l,l,'bor')},
  // linea dei numeri da A a B in unità da 1/10^p, una tacca ogni o.s; o.nulla: solo gli estremi; o.f: quali numeri scrivere; torna la funzione numero → ascissa
  linD(y,A,B,p,o={}){const l=o.l||28,s=o.s||1,F=o.n||(x=>dec(x,p,o.fisso)),X=x=>l+(x-A)*(this.w-2*l)/(B-A),u=X(A+s)-X(A),L=Math.max(...[A,B,A+s].map(x=>F(x).length)),n=Math.round((B-A)/s),m=o.nulla?n:[1,2,5,10,20,25,50,100].find(m=>n%m==0&&m*u>=L*8+9)||n;this.linea(l-14,y,this.w-l+14,y,'rg');
    N(0,n).forEach(i=>{const x=A+i*s,g=i%10==0;if(u>2.4||i%5==0)this.linea(X(x),y-(g?10:i%5?5:7),X(x),y+(g?10:i%5?5:7),'rg');if(i%m==0&&(!o.f||o.f(x)))this.scr(X(x),y+25,F(x),16)});return X},
  // tabella del valore posizionale con la virgola. R: righe {n, p} o {c: cifre}; o.i: quante colonne prima della virgola, o.d: quante dopo; o.k(riga, colonna): stile; o.zeri: scrive anche gli zeri finali. torna {X, Y}
  tabD(y,R,o={}){const i=o.i||1,d=o.d||2,n=i+d,l=o.lato||0,w=this.w-l-2-(o.destra||0),c=Math.min(o.M||96,w/n),x=l+(w-n*c)/2+1,T=[...['migliaia','centinaia','decine','unità'].slice(4-i),...MINORI.slice(0,d)],B=['migl.','cent.','dec.','unità','decimi','centes.','milles.'].slice(4-i),h=36,X=j=>x+(j+.5)*c,Y=r=>y+26+(r+.5)*h;
    T.forEach((s,j)=>this.ret(x+j*c,y,c,26,j<i?'q3f':'q1f').scr(X(j),y+13,c<s.length*7.6+6?B[j]:s,Math.min(14,c/(c<s.length*7.6+6?B[j]:s).length*1.65)));
    R.forEach((q,r)=>{let C=q.c;if(!C){const[a,b='']=dec(q.n,q.p,q.fisso).replace(/\u00a0/g,'').split(',');C=(a.padStart(i,' ')+b.padEnd(d,' ')).split('')}C.forEach((s,j)=>{this.ret(x+j*c,Y(r)-h/2,c,h,o.k&&o.k(r,j)||'cas');if(s!==' '&&s!=='')this.scr(X(j),Y(r),s,22,o.t&&o.t(r,j)||'lab')});if(C.slice(i).some(s=>s!==' '&&s!=='')||q.v)this.scr(x+i*c,Y(r)+1,',',26,'vir');if(q.e)this.scr(l-6,Y(r),q.e,16,'eti','end');if(q.g)this.scr(this.w-(o.destra||0)/2,Y(r),q.g,17)});return{X,Y,c,giu:y+26+R.length*h}},
  // assi di un grafico a linee: tempi T (da x[0] a x[1]), scala da o.m a M a passi p con un numero ogni q; torna {X, Y}
  assiL(y,h,x,M,p,q,o={}){const m=o.m||0,l=40,r=o.r||14,X=t=>l+6+(t-x[0])*(this.w-l-r-12)/(x[1]-x[0]),Y=v=>y+h-(v-m)/(M-m)*h;for(let i=0,v=m;v<=M+1e-9;i++,v=m+i*p){this.linea(l,Y(v),this.w-r,Y(v),i?'gri':'rg');if(Math.abs(v/q-Math.round(v/q))<1e-6)this.scr(l-7,Y(v),dec(v*10,1),15,'lab','end')}if(o.taglio)this.via(`M${l} ${y+h}l-6 -5l12 -5l-12 -5l6 -4`,'fil');this.linea(l,y-4,l,y+h-(o.taglio?19:0),'rg');
    (o.T||N(x[0],x[1])).forEach(t=>{this.linea(X(t),y+h,X(t),y+h+5,'rg').scr(X(t),y+h+17,o.f?o.f(t):t,15)});if(o.su)this.scr(l-30,y-18,o.su,15,'eti','start');if(o.giu)this.scr(l+(this.w-l)/2,y+h+37,o.giu,15,'eti');return{X,Y}},
  // spezzata P = [[t, v]...] con i punti
  spezzata({X,Y},P,k='c1',o={}){this.via('M'+P.map(([t,v])=>`${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join('L'),k,'style="fill:none"');if(!o.nudi)P.forEach(([t,v])=>this.cer(X(t),Y(v),5,o.p||'p1'));return this},
  // cartellino con una quantità
  targa(x,y,w,h,s,n=18,k='car'){return this.ret(x-w/2,y-h/2,w,h,k,6).scr(x,y,s,Math.min(n,w/String(s).length*1.6))},
  // caraffa graduata piena fino a v su M, tacche ogni p; f e g: numeri a destra e a sinistra
  caraffa(x,y,w,h,v,M,p,f,g){const Y=q=>y+h-q/M*h*.94;return this.ret(x,Y(v),w,y+h-Y(v),'acq').via(`M${x} ${y-6}V${y+h}H${x+w}V${y-6}`,'fil').add(N(1,Math.round(M/p)).map(i=>{const Z=new Dis(0,0);Z.linea(x+w-18,Y(i*p),x+w,Y(i*p),'rg');if(g)Z.linea(x,Y(i*p),x+18,Y(i*p),'rg');if(f&&f(i*p)!=='')Z.scr(x+w+6,Y(i*p),f(i*p),15,'lab','start');if(g&&g(i*p)!=='')Z.scr(x-6,Y(i*p),g(i*p),15,'lab','end');return Z.s.join('')}).join(''))}
});
