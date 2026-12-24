// Figure interattive di S14, Funzioni lineari. Il nome è quello della figura del libro che sostituiscono.
const cur=(k,n,a,b,v,s,f=it1)=>({k,n,a,b,v,s,f});
const no=s=>`<b class="no">${s}</b>`,si=s=>`<b class="si">${s}</b>`;

// ---- Capitolo 1 ----
piano('fn-plot','Cambia la regola y = mx + b: quanto sale ogni passo di 1?',{x:[-.4,5.4],y:[-8,20],libero:1,ty:[-5,5,10,15,20],tx:[1,2,3,4,5],
  campi:[cur('m','m',-3,4,3,.5),cur('b','b',-4,5,1,1)],bottoni:[['Confronta con y = x²',(F,b)=>{F.v.q=!F.v.q;b.textContent=F.v.q?'Torna a y = mx + b':'Confronta con y = x²'}]],
  disegna(g,v){const f=v.q?x=>x*x:x=>v.m*x+v.b,P=[0,1,2,3,4].map(x=>[x,f(x)]);
    for(let x=0;x<4;x++){g.seg(x,f(x),x+1,f(x),'lato').seg(x+1,f(x),x+1,f(x+1),'lato');const d=f(x+1)-f(x);g.nome(x+1,(f(x)+f(x+1))/2,(d<0?'−':'+')+fr(Math.abs(d)),7,5)}
    P.forEach(p=>g.punto(...p,'p1',6));
    return v.q?'y = x²: i passi in su sono 1, 3, 5, 7. Non sono uguali, quindi i punti <b>non</b> stanno su una retta.':`${retta(v.m,v.b)}: ogni passo di 1 verso destra cambia y sempre di <b>${fr(v.m)}</b>. I punti stanno su una retta.`}});
piano('fn-read','Leggi il grafico di c = 4h + 6 nei due sensi.',{x:[0,8],y:[0,40],libero:1,nx:'h (ore)',ny:'c',campi:[cur('h','ore h',0,8,5,.25,x=>fr(x))],
  bottoni:[['Parti dal costo',(F,b)=>{F.v.r=!F.v.r;b.textContent=F.v.r?'Parti dalle ore':'Parti dal costo'}]],
  disegna(g,v){const c=4*v.h+6;g.seg(0,6,8,38,'c1');v.r?g.seg(0,c,v.h,c,'pun').seg(v.h,c,v.h,0,'pun'):g.seg(v.h,0,v.h,c,'pun').seg(v.h,c,0,c,'pun');g.punto(v.h,c,'man',7);
    return v.r?`Dal costo <b>${fr(c)}</b> vai in orizzontale fino alla retta, poi scendi: <b>${fr(v.h)}</b> ore. Infatti (${fr(c)} − 6) : 4 = ${fr(v.h)}.`:`Da <b>${fr(v.h)}</b> ore sali fino alla retta, poi vai in orizzontale: il costo è <b>${fr(c)}</b>. Infatti 4 · ${fr(v.h)} + 6 = ${fr(c)}.`}});

// ---- Capitolo 2 ----
piano('slp-rise-run','Trascina P e Q: la pendenza è variazione verticale divisa per variazione orizzontale.',{x:[-1,9],y:[-3,6],punti:{P:[1,2],Q:[5,4]},
  disegna(g,v,F){const{P,Q}=F.p,dx=Q[0]-P[0],dy=Q[1]-P[1];if(dx)g.retta(dy/dx,P[1]-dy/dx*P[0],'c1');else if(dy)g.gen(1,0,P[0],'c1');
    g.poli([P,[Q[0],P[1]],Q],'area').seg(...P,Q[0],P[1],'hs').seg(Q[0],P[1],...Q,'ht');if(dx)g.nome((P[0]+Q[0])/2,P[1],fr(dx),0,dy<0?-8:20);if(dy)g.nome(Q[0],(P[1]+Q[1])/2,fr(dy),dx<0?-9:9,5);
    if(!dx&&!dy)return'P e Q sono lo stesso punto: servono due punti diversi.';
    return dx?`Variazione orizzontale <b class="se">${fr(dx)}</b>, variazione verticale <b class="ta">${fr(dy)}</b>. Pendenza ${fr(dy)} : ${dx<0?`(${fr(dx)})`:fr(dx)} = <b>${fr(dy/dx)}</b>.${dy?'':' La retta è orizzontale.'}`:'La variazione orizzontale è 0: la retta è verticale e <b>non ha pendenza</b>.'}});
piano('slp-similar','Trascina i quattro punti lungo la retta: i due triangoli restano simili.',{x:[-1,9],y:[-2,11],alto:470,punti:{A:[0,0],B:[2,3],C:[4,6],D:[6,9]},passo:.5,
  vincolo(F,k,x){x=clamp(x,-1,7);const c={A:'B',B:'A',C:'D',D:'C'}[k];return x==F.p[c][0]?null:[x,1.5*x]},
  disegna(g,v,F){g.retta(1.5,0,'c1');let s='';for(const[a,b,k]of[['A','B','hs'],['C','D','ht']]){const p=F.p[a],q=F.p[b];g.poli([p,[q[0],p[1]],q],'area').seg(...p,q[0],p[1],k).seg(q[0],p[1],...q,k);const dx=q[0]-p[0],dy=q[1]-p[1];s+=`Da ${a} a ${b}: ${fr(dy)} : ${dx<0?`(${fr(dx)})`:fr(dx)} = <b>${fr(dy/dx)}</b>. `}
    return s+'La pendenza non dipende dai punti che scegli.'}});
piano('slp-steeper','Cambia la pendenza della retta per l’origine.',{x:[-5,5],y:[-4,4],campi:[cur('m','pendenza m',-5,5,1,.25,x=>fr(x))],
  disegna(g,{m}){for(const k of[1/3,1,3,-1])g.retta(k,0,'tratt');g.retta(m,0,'c1').seg(0,0,1,0,'hs').seg(1,0,1,clamp(m,-4,4),'ht');
    return`Per ogni passo di 1 a destra la retta ${m>0?'sale':m<0?'scende':'non sale e non scende'}${m?` di <b>${fr(Math.abs(m))}</b>`:''}. ${Math.abs(m)>1?'È più ripida di y = x':Math.abs(m)==1?'È ripida come y = x':'È meno ripida di y = x'}${m<0?', ma va nella direzione opposta':''}.`}});

// ---- Capitolo 3 ----
{const V={k:'t',n:'tempo t',a:0,b:10,v:3,s:.1,f:x=>it(x,1)+' h'};
figura('yeq-opening','Accendi la candela: l’altezza scende di 2 cm ogni ora.',[V],(v,w)=>{const st=w<620,H=st?260:310,g=new Dis(w,H).vista(0,12,0,24,st?96:150,12,w-14,H-26),h=20-2*v.t,cx=st?34:66,b=g.Y(0),u=b-g.Y(1),l=st?12:18;
  g.linea(0,b,cx*2,b,'terra').add(`<rect x="${cx-l}" y="${(b-h*u).toFixed(1)}" width="${2*l}" height="${(h*u).toFixed(1)}" class="barra"/>`);if(h>.05)g.linea(cx,b-h*u,cx,b-h*u-6,'ax');if(h>.05&&v.t>0)g.add(`<path d="M${cx} ${b-h*u-26}q9 13 0 20q-9 -7 0 -20z" class="man"/>`);
  g.assi([2,4,6,8,10,12],[4,8,12,16,20,24],x=>x,y=>y,'t (ore)','h (cm)').seg(0,20,10,0,'c1').linea(cx+l,b-h*u,g.X(v.t),b-h*u,'pun').punto(0,20,'p1',5).punto(10,0,'p1',5).punto(v.t,h,'man',7);
  return[g.html(`Candela alta ${it(h,1)} centimetri dopo ${it(v.t,1)} ore`),`Dopo <b>${it(v.t,1)}</b> ore l’altezza è 20 − 2 · ${it(v.t,1)} = <b>${it(h,1)} cm</b>. L’intercetta verticale 20 è l’altezza iniziale, quella orizzontale 10 è l’ora in cui si consuma.`]},{bottoni:[anima('t',1.2)]})}
{let z=null;piano('yeq-draw','Costruisci la retta y = mx + b con i cursori, poi prova la sfida.',{x:[-6,6],y:[-5,5],campi:[cur('m','pendenza m',-3,3,.75,.25,x=>fr(x)),cur('b','intercetta verticale b',-4,4,-2,1)],
  bottoni:[['Nuova sfida',F=>{const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));do z=[r(-8,8)/4,r(-3,3)];while(!z[0]);F.set({m:0,b:0})}],['Esempio del libro',F=>{z=null;F.set({m:.75,b:-2})}]],
  disegna(g,{m,b}){if(z)g.retta(...z,'t2');const q=[4,3,2,1].find(q=>Math.abs(m*q-Math.round(m*q))<1e-9)||1,ok=q=>g.retta(m,b,q);ok('c1');g.seg(0,b,q,b,'hs').seg(q,b,q,b+m*q,'ht').punto(0,b,'p1',6).punto(q,b+m*q,'p1',6);
    const t=`<b>${retta(m,b)}</b>. Parti da (0; ${fr(b)}), poi vai di ${q} a destra e di ${fr(Math.abs(m*q))} ${m<0?'in basso':'in alto'}.`;return z?t+'<br>'+(Math.abs(z[0]-m)+Math.abs(z[1]-b)<1e-9?si('Trovata! Le due rette coincidono.'):'Sfida: copri la retta tratteggiata.'):t}})}
piano('yeq-two-intercepts','Cambia i coefficienti di ax + by = c e guarda dove la retta incontra gli assi.',{x:[-7,7],y:[-5,5],campi:[cur('a','a',-4,4,2,1),cur('b','b',-4,4,3,1),cur('c','c',-12,12,6,1)],
  disegna(g,{a,b,c}){if(!a&&!b)return c?'0 = '+fr(c)+' è falsa: nessun punto è soluzione.':'0 = 0 è sempre vera: ogni punto del piano è soluzione.';g.gen(a,b,c,'c1');let s=[];if(b){g.punto(0,c/b,'p2',6);s.push(`x = 0 dà y = <b class="co">${fr(c/b)}</b>`)}if(a){g.punto(c/a,0,'p3',6);s.push(`y = 0 dà x = <b class="ta">${fr(c/a)}</b>`)}
    return`<b>${gen(a,b,c)}</b>. ${s.join('; ')}. ${b?`Pendenza ${fr(-a/b)}.`:'La retta è verticale: non ha pendenza.'}`}});
piano('yeq-same-b','Cambia la pendenza: la retta gira attorno a (0; 2).',{x:[-5,5],y:[-3,6],campi:[cur('m','pendenza m',-4,4,1,.25,x=>fr(x))],disegna(g,{m}){for(const k of[2,.5,0,-1])g.retta(k,2,'tratt');g.retta(m,2,'c1').punto(0,2,'p1',7);return`<b>${retta(m,2)}</b>. L’intercetta verticale resta 2 per ogni valore di m.`}});
piano('yeq-same-m','Cambia l’intercetta: la retta si sposta senza girare.',{x:[-5,5],y:[-4,4],campi:[cur('b','intercetta verticale b',-4,4,1,.5,x=>fr(x))],disegna(g,{b}){g.retta(.5,0,'tratt').retta(.5,b,'c1').seg(0,0,0,b,'spo').seg(2,1,2,1+b,'spo').punto(0,b,'p1',6);return`<b>${retta(.5,b)}</b>. Ogni punto di y = x/2 si sposta di ${fr(Math.abs(b))} ${b<0?'in basso':'in alto'}: le due rette ${b?'non si incontrano mai':'coincidono'}.`}});

// ---- Capitolo 4 ----
piano('tpt-two-points','Trascina i due punti: il libro ricava l’equazione passo per passo.',{x:[-5,6],y:[-4,9],alto:460,punti:{P:[1,2],Q:[3,8]},
  disegna(g,v,F){const{P,Q}=F.p,dx=Q[0]-P[0],dy=Q[1]-P[1];if(!dx&&!dy)return'I due punti coincidono: per un punto passano infinite rette.';if(!dx){g.gen(1,0,P[0],'c1');return`Stessa prima coordinata: la retta è verticale, <b>x = ${fr(P[0])}</b>, e nessuna equazione y = mx + b la descrive.`}
    const m=dy/dx,b=P[1]-m*P[0];g.retta(m,b,'c1').seg(...P,Q[0],P[1],'hs').seg(Q[0],P[1],...Q,'ht');if(b>=-4&&b<=9)g.punto(0,b,'p1',5);
    return`m = ${fr(dy)} : ${dx<0?`(${fr(dx)})`:fr(dx)} = <b>${fr(m)}</b>, poi b = ${fr(P[1])} − ${m<0||/\//.test(fr(m))?`(${fr(m)})`:fr(m)} · ${P[0]<0?`(${fr(P[0])})`:fr(P[0])} = <b>${fr(b)}</b>.<br>La retta è <b>${retta(m,b)}</b>.`}});
piano('tpt-between','Quanto era alta la pianta nei giorni senza misura?',{x:[0,12],y:[0,30],libero:1,nx:'giorno',ny:'altezza (cm)',campi:[cur('x','giorno x',4,8,5,.5,x=>fr(x))],
  disegna(g,{x}){const y=2*x+4,t=(x-4)/4;g.seg(0,4,12,28,'tratt').seg(4,12,8,20,'c1').seg(4,0,x,0,'spo').seg(x,0,x,y,'pun').seg(x,y,0,y,'pun').punto(4,12,'p1',7).punto(8,20,'p1',7).punto(x,y,'man',7);
    return`Il giorno ${fr(x)} è a <b>${fr(t)}</b> del percorso da 4 a 8. L’altezza stimata è 12 + ${fr(t)} · 8 = <b>${fr(y)} cm</b>.`}});
piano('tpt-beyond','Allunga la retta oltre i dati: fin dove ti fidi?',{x:[0,32],y:[0,300],libero:1,nx:'età (anni)',ny:'altezza (cm)',campi:[cur('x','età',2,30,8,1,x=>x+' anni')],
  disegna(g,{x}){const y=86+7*(x-2);g.seg(0,72,32,296,'tratt').seg(2,86,6,114,'c1').seg(16,170,32,170,'med').seg(x,0,x,y,'pun').punto(2,86,'p1',6).punto(6,114,'p1',6).punto(x,y,'man',7);
    return`A ${x} anni la retta dà <b>${y} cm</b>. ${x<=6?'Sei tra i due dati: è una buona stima.':x<=10?'Sei vicino ai dati: la stima è ancora ragionevole.':y<=200?'Sei lontano dai dati: la crescita rallenta, e la retta non lo sa.':no('Impossibile: nessuno è così alto.')}`}});

// ---- Capitolo 5 ----
piano('ppl-parallel','Cambia le due rette: quando non si incontrano?',{x:[-7,7],y:[-5,5],campi:[cur('m','pendenza di r',-2,2,.5,.25,x=>fr(x)),cur('b','intercetta di r',-4,4,2,1),cur('n','pendenza di s',-2,2,1,.25,x=>fr(x)),cur('c','intercetta di s',-4,4,-1,1)],
  disegna(g,{m,b,n,c}){g.retta(m,b,'c1').retta(n,c,'c2');const T=`<b class="se">r: ${retta(m,b)}</b>; <b class="co">s: ${retta(n,c)}</b>. `;if(m==n)return T+(b==c?'Stessa pendenza e stessa intercetta: è <b>una sola retta</b>.':'Stessa pendenza, intercette diverse: sono <b>parallele</b>.');const x=(c-b)/(m-n),y=m*x+b,f=Math.abs(x)>7||Math.abs(y)>5;if(!f)g.punto(x,y,'man',7);return T+`Pendenze diverse: si incontrano in <b>${pt(x,y)}</b>${f?', fuori dal disegno':''}.`}});
piano('ppl-turn','Trascina A, poi fai girare il triangolo di un angolo retto attorno a P.',{x:[-5,8],y:[-4,7],alto:440,punti:{A:[4,5]},campi:[cur('g','rotazione',0,90,90,1,x=>x+'°')],vincolo(F,k,x,y){return x==2&&y==1?null:[x,y]},
  bottoni:[['Gira',(F,b)=>{let t0;const p=t=>{t0=t0||t;const q=Math.min(90,(t-t0)/12);F.set({g:Math.round(q)});if(q<90)requestAnimationFrame(p)};requestAnimationFrame(p)}]],
  disegna(g,v,F){const P=[2,1],A=F.p.A,a=v.g*PI/180,R=([x,y])=>[2+(x-2)*Math.cos(a)-(y-1)*Math.sin(a),1+(x-2)*Math.sin(a)+(y-1)*Math.cos(a)],E=[A[0],1],u=A[0]-2,w=A[1]-1;
    const r=(d,k)=>g.gen(-d[1],d[0],-d[1]*2+d[0],k);r([u,w],'c1');const B=R(A),D=[B[0]-2,B[1]-1];r(D,'c2');g.poli([P,E,A],'area').seg(...P,...E,'lato').seg(...E,...A,'lato').poli([P,R(E),B],'area').seg(...P,...R(E),'lato').seg(...R(E),...B,'lato').punto(...P,'p1',6).nome(...P,'P',10,20).punto(...B,'p2',6).nome(...B,'A′',-10,-8);
    if(v.g==90)g.retto(P,[u,w],[-w,u]);const m=u?fr(w/u):'non esiste';
    if(v.g!=90)return`Rotazione di ${v.g}°. Pendenza di PA: <b class="se">${m}</b>. Porta la rotazione a 90°.`;
    return`A = ${pt(...A)} va in A′ = <b>${pt(2-w,1+u)}</b>. Pendenza di PA: <b class="se">${m}</b>; pendenza di PA′: <b class="co">${w?fr(-u/w):'non esiste'}</b>.${u&&w?` Il prodotto è <b>−1</b>.`:' Una retta è orizzontale e l’altra è verticale.'}`}});
piano('ppl-perp','Trascina B e C: quando le due rette per A formano un angolo retto?',{x:[-4,8],y:[-3,7],alto:430,punti:{B:[3,5],C:[4,3]},vincolo(F,k,x,y){return x==2&&y==3?null:[x,y]},
  disegna(g,v,F){const A=[2,3],{B,C}=F.p,u=[B[0]-2,B[1]-3],w=[C[0]-2,C[1]-3],r=(d,k)=>g.gen(-d[1],d[0],-d[1]*2+d[0]*3,k),z=u[0]*w[0]+u[1]*w[1];r(u,'c1');r(w,'c2');g.punto(...A,'p1',6).nome(...A,'A',-10,-8);if(!z)g.retto(A,u,w);
    const m=u[0]?u[1]/u[0]:null,n=w[0]?w[1]/w[0]:null,T=`Pendenze: <b class="se">${m===null?'non esiste':fr(m)}</b> e <b class="co">${n===null?'non esiste':fr(n)}</b>. `;
    if(m===null||n===null)return T+(!z?si('Una è verticale e l’altra orizzontale: sono perpendicolari.'):'Una retta è verticale: guarda se l’altra è orizzontale.');return T+`Prodotto: <b>${fr(m*n)}</b>. ${!z?si('Sono perpendicolari.'):'Non è −1, quindi non sono perpendicolari.'}`}});
piano('ppl-through','Trascina P: la parallela e la perpendicolare alla retta y = 2x − 1.',{x:[-2,11],y:[-4,8],alto:430,punti:{P:[7,3]},
  disegna(g,v,F){const[p,q]=F.p.P,hx=(p+2*(q+1))/5,hy=2*hx-1,d=(2*p-q-1)**2/5,c=q-2*p,e=q+p/2;g.retta(2,-1,'c1');if(d)g.retta(2,c,'t1');g.retta(-.5,e,'c2');if(d)g.seg(p,q,hx,hy,'spo').retto([hx,hy],[1,2],[p-hx,q-hy]);g.punto(hx,hy,'p2',6);
    return d?`Parallela: <b>${retta(2,c)}</b>. Perpendicolare: <b class="co">${retta(-.5,e)}</b>. Il punto della retta più vicino a P è ${pt(hx,hy)}, a distanza √${/\//.test(fr(d))?`(${fr(d)})`:fr(d)} ≈ <b>${it(Math.sqrt(d))}</b>.`:`P sta sulla retta: la parallela per P è la retta stessa. Perpendicolare: <b class="co">${retta(-.5,e)}</b>.`}});
piano('ppl-bisector','Trascina A, B e C: quali punti stanno alla stessa distanza da A e da B?',{x:[-3,9],y:[-2,7],punti:{A:[1,2],B:[5,4],C:[4,1]},vincolo(F,k,x,y){const o={A:'B',B:'A'}[k];return o&&F.p[o][0]==x&&F.p[o][1]==y?null:[x,y]},
  disegna(g,v,F){const{A,B,C}=F.p,M=[(A[0]+B[0])/2,(A[1]+B[1])/2],u=[B[0]-A[0],B[1]-A[1]],k=u[0]*M[0]+u[1]*M[1];g.gen(...u,k,'c2').seg(...A,...B,'c1').seg(...C,...A,'pun').seg(...C,...B,'pun').punto(...M,'p1',5).nome(...M,'M',8,-9).retto(M,u,[-u[1],u[0]]);
    const a=(C[0]-A[0])**2+(C[1]-A[1])**2,b=(C[0]-B[0])**2+(C[1]-B[1])**2;return`Punto medio ${pt(...M)}, asse <b class="co">${u[1]?retta(-u[0]/u[1],k/u[1]):'x = '+fr(M[0])}</b>. CA² = ${a}, CB² = ${b}: ${a==b?si('C sta sull’asse.'):'C è più vicino '+(a<b?'ad A':'a B')+', quindi non sta sull’asse.'}`}});
piano('ppl-shapes','Trascina i vertici: parallelogramma, rettangolo o quadrato? Decidono le pendenze.',{x:[-4,8],y:[-3,7],punti:{A:[0,0],B:[4,2],C:[3,4],D:[-1,2]},
  disegna(g,v,F){const{A,B,C,D}=F.p,s=(p,q)=>[q[0]-p[0],q[1]-p[1]],x=(p,q)=>p[0]*q[1]-p[1]*q[0],L=[s(A,B),s(B,C),s(C,D),s(D,A)],n='AB BC CD DA'.split(' ');g.poli([A,B,C,D],'area').seg(...A,...B,'c1').seg(...C,...D,'c1').seg(...B,...C,'c2').seg(...D,...A,'c2');
    const T='Pendenze: '+L.map((l,i)=>`${n[i]} <b class="${i%2?'co':'se'}">${l[0]?fr(l[1]/l[0]):'non esiste'}</b>`).join(', ')+'. ';if(L.some(l=>!l[0]&&!l[1])||!x(L[0],L[1]))return T+'Tre vertici sono allineati: non è un quadrilatero.';
    const pp=L[0][0]==-L[2][0]&&L[0][1]==-L[2][1];if(!pp)return T+(!x(L[0],L[2])||!x(L[1],L[3])?'Una sola coppia di lati paralleli: non è un parallelogramma.':'I lati opposti non sono paralleli: non è un parallelogramma.');
    const re=L[0][0]*L[1][0]+L[0][1]*L[1][1]==0,eq=Math.hypot(...L[0])==Math.hypot(...L[1]);return T+(re?si(eq?'È un quadrato.':'È un rettangolo.'):`È un parallelogramma${eq?' con quattro lati uguali, cioè un rombo':''}, ma non un rettangolo.`)}});

// ---- Capitolo 6 ----
piano('tcs-opening','Dieci monete, da 2 e da 5, valgono 32. Muovi il punto sulla prima retta.',{x:[0,16],y:[0,11],nx:'da 2',ny:'monete da 5',campi:[cur('x','monete da 2',0,10,2,1,x=>x)],
  disegna(g,{x}){const y=10-x,s=2*x+5*y;g.gen(1,1,10,'c1').gen(2,5,32,'c2').punto(x,y,'man',8);return`${x} monete da 2 e ${y} da 5: sono 10, e valgono 2 · ${x} + 5 · ${y} = <b>${s}</b>. ${s==32?si('Tutte e due le condizioni sono vere: hai trovato la soluzione.'):s>32?'Troppo: scambia qualche moneta da 5 con una da 2.':'Troppo poco: scambia qualche moneta da 2 con una da 5.'}`}});
piano('tcs-three-cases','Costruisci un sistema: una soluzione, nessuna o infinite?',{x:[-7,7],y:[-5,5],campi:[cur('m','pendenza di r',-2,2,1,.5,x=>fr(x)),cur('b','intercetta di r',-4,4,1,1),cur('n','pendenza di s',-2,2,-1,.5,x=>fr(x)),cur('c','intercetta di s',-4,4,3,1)],
  bottoni:[['Una',F=>F.set({m:1,b:1,n:-1,c:3})],['Nessuna',F=>F.set({m:.5,b:2,n:.5,c:-1})],['Infinite',F=>F.set({m:-.5,b:1,n:-.5,c:1})]],
  disegna(g,{m,b,n,c}){g.retta(m,b,'c1').retta(n,c,m==n&&b==c?'t2':'c2');const T=`<b class="se">${retta(m,b)}</b> e <b class="co">${retta(n,c)}</b>. `;if(m==n)return T+(b==c?'È la stessa retta: <b>infinite soluzioni</b>.':'Rette parallele: <b>nessuna soluzione</b>.');const x=(c-b)/(m-n),y=m*x+b;if(Math.abs(x)<=7&&Math.abs(y)<=5)g.punto(x,y,'man',7);return T+`<b>Una soluzione</b>: ${pt(x,y)}${Math.abs(x)<=7&&Math.abs(y)<=5?'':', fuori dal disegno'}.`}});

// ---- Capitolo 7 ----
piano('sub-opening','Muovi un punto su y = 2x + 1: quando soddisfa anche x + y = 7?',{x:[-3,9],y:[-2,9],alto:420,campi:[cur('x','x',-1.5,4,0,.25,x=>fr(x))],
  disegna(g,{x}){const y=2*x+1,s=x+y;g.retta(2,1,'c1').gen(1,1,7,'c2').punto(x,y,'man',8);return`Al posto di y metti 2x + 1: x + (2x + 1) = ${fr(x)} + ${y<0?`(${fr(y)})`:fr(y)} = <b>${fr(s)}</b>. ${s==7?si('È 7: la soluzione è (2; 5).'):`Deve fare 7: ${s<7?'aumenta':'diminuisci'} x.`}`}});
figura('sub-field','Un campo lungo 4 m meno del triplo della larghezza: quando il perimetro è 64 m?',[cur('x','larghezza x',2,14,5,.5,x=>fr(x)+' m')],({x},w)=>{const y=3*x-4,u=Math.min((w-90)/40,11),H=16*u+40,g=new Dis(w,H),l=(w-y*u)/2,t=(H-x*u)/2,p=2*(x+y);
  g.add(`<rect x="${l}" y="${t}" width="${y*u}" height="${x*u}" class="area"/><rect x="${l}" y="${t}" width="${y*u}" height="${x*u}" class="cir"/>`).testo(w/2,t-8,`y = ${fr(y)} m`,'lab').testo(l-8,H/2+5,fr(x),'lab','end');
  return[g.html(`Rettangolo largo ${it1(x)} metri e lungo ${it1(y)} metri`),`y = 3 · ${fr(x)} − 4 = <b>${fr(y)}</b> m. Perimetro 2 · (${fr(x)} + ${fr(y)}) = <b>${fr(p)}</b> m. ${p==64?si('Ecco il campo: 9 m per 23 m.'):p<64?'Serve un campo più grande.':'Serve un campo più piccolo.'}`]});
figura('sub-ratio','Dividi una quantità in parti proporzionali.',[cur('s','totale',8,80,40,1,x=>x),cur('a','parti di x',1,8,3,1,x=>x),cur('b','parti di y',1,8,5,1,x=>x)],({s,a,b},w)=>{const n=a+b,g=new Dis(w,104),u=(w-20)/n,q=s/n;for(let i=0;i<n;i++)g.add(`<rect x="${10+i*u}" y="34" width="${u-3}" height="40" class="${i<a?'p1':'p2'}"/>`);
  g.testo(10+a*u/2,24,`x = ${fr(a*q)}`,'lab').testo(10+(a+b/2)*u,24,`y = ${fr(b*q)}`,'lab').testo(w/2,98,`${n} parti uguali da ${fr(q)}`,'tk');
  return[g.html(`${s} diviso nel rapporto ${a} a ${b}`),`Ogni parte vale ${s} : ${n} = <b>${fr(q)}</b>. Quindi x = ${a} · ${fr(q)} = <b class="se">${fr(a*q)}</b> e y = ${b} · ${fr(q)} = <b class="co">${fr(b*q)}</b>.`]});

// ---- Capitolo 8 ----
piano('elm-family','Somma alla prima equazione k volte la seconda: la nuova retta passa sempre per lo stesso punto.',{x:[-1,12],y:[-3,9],alto:430,campi:[cur('k','k',-3,3,1,.25,x=>fr(x))],bottoni:[['Somma (k = 1)',F=>F.set({k:1})],['Differenza (k = −1)',F=>F.set({k:-1})]],
  disegna(g,{k}){const a=1+k,b=1-k,c=10+4*k;g.gen(1,1,10,'c1').gen(1,-1,4,'c2').gen(a,b,c,'t1').punto(7,3,'man',7);return`(x + y) + k(x − y) = 10 + 4k diventa <b>${gen(a,b,c)}</b>. ${k==1?si('La y è sparita: x = 7.'):k==-1?si('La x è sparita: y = 3.'):'Restano tutte e due le incognite, ma il punto (7; 3) è ancora soluzione.'}`}});
figura('elm-boat','La corrente aiuta all’andata e frena al ritorno.',[cur('b','velocità della barca b',4,20,12,1,x=>x+' km/h'),cur('c','velocità della corrente c',0,8,3,1,x=>x+' km/h')],({b,c},w)=>{const H=150,g=new Dis(w,H),u=(w-60)/28,F=(y,x0,n,k)=>g.add(`<path d="M${x0} ${y}h${n*u}" class="c ${k}"/>`);
  g.add(`<rect x="0" y="10" width="${w}" height="${H-20}" class="acq"/>`);F(42,20,b,'sen');if(c)F(42,20+b*u,c,'cos');F(100,20,b,'sen');if(c)F(112,20+(b-c)*u,c,'cos');g.testo(20,32,`andata: ${b} + ${c} = ${b+c} km/h`,'lab','start').testo(20,90,`ritorno: ${b} − ${c} = ${b-c} km/h`,'lab','start');
  const d=b-c;return[g.html(`Barca a ${b} km/h, corrente a ${c} km/h`),`A favore di corrente <b>${b+c} km/h</b>, contro corrente <b>${d} km/h</b>. ${d<0?no('La corrente è più veloce: la barca torna indietro.'):d==0?no('La barca resta ferma.'):`Somma ${2*b} = 2b, differenza ${2*c} = 2c: dalle due velocità ricavi b e c.`}`]});

// ---- Capitolo 9 ----
{const S=[[150,152],[154,154],[158,160],[162,158],[164,163],[166,170],[168,166],[174,173]];
piano('trd-errors','Cerca la retta che segue meglio gli otto punti.',{x:[146,178],y:[146,178],libero:1,tx:[150,155,160,165,170,175],ty:[150,155,160,165,170,175],nx:'apertura delle braccia (cm)',ny:'altezza (cm)',campi:[cur('m','pendenza m',0,2,.5,.1),cur('h','altezza della retta per x = 162',154,170,162,.5)],
  bottoni:[['Retta del libro, y = x',F=>F.set({m:1,h:162})]],
  disegna(g,{m,h}){const e=S.map(([x,y])=>y-(h+m*(x-162))),t=x=>it1(x);g.retta(m,h-162*m,'c1');S.forEach(([x,y],i)=>g.seg(x,y,x,y-e[i],'ht').punto(x,y,'dat',5));
    return`Errori: ${e.map(t).join('; ')}.<br>Somma <b>${t(e.reduce((a,b)=>a+b))}</b>, somma delle distanze <b>${t(e.reduce((a,b)=>a+Math.abs(b),0))}</b>. ${Math.abs(m-1)<1e-9&&h==162?'La somma degli errori è 0 e le distanze sono piccole.':'Una somma vicina a 0 non basta: guarda anche le distanze.'}`}});}
piano('trd-plant','Usa la retta di tendenza per stimare l’altezza della pianta di fagiolo.',{x:[0,30],y:[0,48],libero:1,nx:'giorno',ny:'altezza (cm)',campi:[cur('x','giorno',0,30,7,1,x=>x)],
  disegna(g,{x}){const y=1.5*x+1;g.retta(1.5,1,'c1');for(const p of[[2,5],[4,6],[6,10],[8,14],[10,15],[12,19]])g.punto(...p,'dat',5);g.seg(x,0,x,y,'pun').seg(x,y,0,y,'pun').punto(x,y,'man',7);return`Giorno ${x}: la retta dà 3/2 · ${x} + 1 = <b>${it1(y)} cm</b>. ${x>=2&&x<=12?'Sei tra i dati: stima affidabile.':x<2?'Sei prima dei dati.':x<=15?'Sei poco oltre i dati: con prudenza.':no('Sei lontano dai dati: la pianta potrebbe smettere di crescere.')}`}});

// ---- Capitolo 10 ----
piano('mdl-tank','Apri il rubinetto: 25 litri in meno ogni minuto.',{x:[0,30],y:[-150,650],libero:1,nx:'t (min)',ny:'V (litri)',ty:[-100,100,200,300,400,500,600],campi:[cur('t','tempo t',0,30,8,1,x=>x+' min')],bottoni:[],
  disegna(g,{t}){const f=600-25*t;g.seg(24,0,30,-150,'tratt').seg(0,600,24,0,'c1').seg(24,0,30,0,'c1').punto(t,Math.max(0,f),'man',7);return t<=24?`Dopo ${t} minuti restano 600 − 25 · ${t} = <b>${f} litri</b>.`:`La formula darebbe ${fr(f)} litri, ma il serbatoio è vuoto da ${t-24} ${t==25?'minuto':'minuti'}: il modello vale solo per t da 0 a 24.`}});
piano('mdl-opening','Quale tariffa conviene? Dipende dai gigabyte.',{x:[0,40],y:[0,220],libero:1,nx:'gigabyte',ny:'costo al mese',campi:[cur('x','gigabyte x',0,40,10,1,x=>x)],
  disegna(g,{x}){const a=4*x+50,b=x+110;g.retta(4,50,'c1').retta(1,110,'c2').seg(x,0,x,Math.max(a,b),'pun').punto(x,a,'p1',6).punto(x,b,'p2',6);return`<b class="se">Tariffa A</b>: 4 · ${x} + 50 = <b>${a}</b>. <b class="co">Tariffa B</b>: ${x} + 110 = <b>${b}</b>. ${a==b?'Costano uguale: è il punto di pareggio.':`Conviene <b>${a<b?'A':'B'}</b>, risparmi ${Math.abs(a-b)}.`}`}});
piano('mdl-three','Tre modi di pagare la piscina: qual è il più economico?',{x:[0,14],y:[0,220],libero:1,nx:'ingressi al mese',ny:'costo',campi:[cur('x','ingressi x',0,14,4,1,x=>x)],
  disegna(g,{x}){const c=[20*x,10*x+60,150],m=Math.min(...c),n=['ogni ingresso','la tessera','l’abbonamento'];g.retta(20,0,'t1').retta(10,60,'t2').retta(0,150,'med').seg(0,0,6,120,'c4').seg(6,120,9,150,'c4').seg(9,150,14,150,'c4');c.forEach((y,i)=>{if(y<=220)g.punto(x,y,'p'+(i+1),6)});const q=n.filter((_,i)=>c[i]==m);
    return`Singoli ingressi <b class="se">${c[0]}</b>, tessera <b class="co">${c[1]}</b>, abbonamento <b class="ta">${c[2]}</b>. Conviene pagare ${q.length>1?'<b>'+q.join('</b> o <b>')+'</b>: costano uguale':'<b>'+q[0]+'</b>'}.`}});
piano('mdl-profit','Da quanti braccialetti in poi si guadagna?',{x:[0,50],y:[0,420],libero:1,nx:'braccialetti n',ny:'euro',campi:[cur('n','braccialetti n',0,50,10,1,x=>x),cur('p','prezzo',4,12,8,1,x=>x)],
  disegna(g,{n,p}){const C=3*n+120,R=p*n,z=120/(p-3);g.retta(3,120,'c2').retta(p,0,'c1');if(z<=50)g.punto(z,p*z,'p4',6);g.seg(n,Math.min(C,R),n,Math.min(420,Math.max(C,R)),'spo').punto(n,C,'p2',6);if(R<=420)g.punto(n,R,'p1',6);return`<b class="co">Costo</b> 3 · ${n} + 120 = <b>${C}</b>; <b class="se">ricavo</b> ${p} · ${n} = <b>${R}</b>. ${R==C?si('Pareggio.'):R<C?no('Perdita di '+(C-R)+'.'):si('Guadagno di '+(R-C)+'.')} Il pareggio è a ${fr(z)}${Number.isInteger(z)?'':`, quindi servono almeno ${Math.ceil(z)}`} braccialetti.`}});

// ---- Capitolo 11 ----
piano('hpl-test','Trascina il punto di prova: 3x − 2y > 6 è vera o falsa?',{x:[-5,7],y:[-5,4],punti:{T:[0,0]},
  disegna(g,v,F){const[x,y]=F.p.T,s=3*x-2*y,Q=[[-5,-5],[7,-5],[7,4],[-5,4]];g.poli(taglia(Q,-3,2,-6),'area').gen(3,-2,6,'t1');return`In ${pt(x,y)}: 3 · ${x<0?`(${fr(x)})`:x} − 2 · ${y<0?`(${fr(y)})`:y} = <b>${fr(s)}</b>. ${s>6?si('È maggiore di 6: il punto è una soluzione.'):s==6?'È uguale a 6: il punto è sulla retta di confine, che qui non fa parte delle soluzioni.':'Non è maggiore di 6: il punto non è una soluzione.'}`}});
piano('hpl-triangle','Trascina il punto: quali delle tre condizioni soddisfa?',{x:[-2,8],y:[-1,7],punti:{T:[3,2]},
  disegna(g,v,F){const[x,y]=F.p.T;g.poli([[0,1],[6,1],[3,4]],'area').gen(0,1,1,'c1').retta(1,1,'c2').gen(1,1,7,'c3');const c=[[y>=1,'y ≥ 1','se'],[y<=x+1,'y ≤ x + 1','co'],[x+y<=7,'x + y ≤ 7','ta']],n=c.filter(k=>k[0]).length;return c.map(k=>`<b class="${k[2]}">${k[1]}</b> ${k[0]?'sì':'no'}`).join(', ')+`. ${n==3?si('Tutte e tre: il punto è una soluzione del sistema.'):'Non bastano '+['zero condizioni','una condizione','due condizioni'][n]+': il punto è fuori dalla regione.'}`}});
piano('hpl-workshop','Cerca il piano di lavoro che rende di più.',{x:[-1,15],y:[-1,14],alto:470,punti:{P:[4,4]},vincolo(F,k,x,y){return[Math.max(0,x),Math.max(0,y)]},
  bottoni:[['Vai al vertice (8; 4)',F=>F.metti({P:[8,4]})]],
  disegna(g,v,F){const[x,y]=F.p.P,ok=2*x+y<=20&&x+y<=12,e=30*x+20*y;g.poli([[0,0],[10,0],[8,4],[0,12]],'area').gen(2,1,20,'c1').gen(1,1,12,'c2').gen(30,20,e,'pun');return`2x + y = ${2*x+y} (al massimo 20), x + y = ${x+y} (al massimo 12). ${ok?`Piano possibile, guadagno 30 · ${x} + 20 · ${y} = <b>${e}</b>. ${e==320?si('È il massimo.'):'Si può fare meglio: sposta la retta tratteggiata verso l’alto.'}`:no('Piano impossibile: il punto è fuori dalla regione.')}`}});
