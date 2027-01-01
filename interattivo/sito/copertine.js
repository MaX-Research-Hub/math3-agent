// Copertine dei volumi per lo scaffale della pagina iniziale: un colore per ramo e un disegno per volume.
// Un volume senza voce qui riceve la copertina generica.
const W=100,H=66,f1=v=>+v.toFixed(1);
const linea=(f,a,b,n=60)=>{let p='';for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,[x,y]=f(t);p+=(i?'L':'M')+f1(x)+' '+f1(y)}return`<path d="${p}"/>`};
const punto=(x,y)=>`<circle class="pt" cx="${f1(x)}" cy="${f1(y)}" r="5"/>`;
const assi=(x,y)=>`<path class="fi" d="M0 ${y}H${W}M${x} 0V${H}"/>`;
const freccia=(x,y,a,b)=>{const g=Math.atan2(b-y,a-x),l=9,p=d=>`${f1(a-l*Math.cos(g+d))} ${f1(b-l*Math.sin(g+d))}`;return`<path d="M${x} ${y}L${a} ${b}M${p(.5)}L${a} ${b}L${p(-.5)}"/>`};
const campana=x=>54*Math.exp(-((x-50)**2)/600);
// quadrati e spirale di Fibonacci: angolo, lato, estremi dell'arco
const FIB=[[0,0,8,0,8,8,0],[8,0,5,8,0,13,5],[10,5,3,13,5,10,8],[8,6,2,10,8,8,6],[8,5,1,8,6,9,5],[9,5,1,9,5,10,6]],q=8;
const DISEGNI={
  // tre rettangoli simili con la diagonale in comune
  S9:['algebra','<path class="pi" d="M8 60h28V41H8z"/><path class="fi" d="M8 60h56V22H8z"/><path d="M8 60H92V4H8z"/><path d="M8 60L92 4"/>'+punto(36,41.3)+punto(64,22.7)],
  // la retta dei numeri: due numeri opposti, alla stessa distanza dallo zero
  S10:['algebra','<path d="M0 46H100"/><path class="fi" d="M14 40v12M26 40v12M38 40v12M62 40v12M74 40v12M86 40v12"/><path d="M50 36v20"/><path class="fi" d="M14 46A18 26 0 0 1 50 46A18 26 0 0 1 86 46"/>'+punto(14,46)+punto(86,46)],
  // la bilancia in equilibrio: i due membri di un'equazione
  S11:['algebra','<path d="M50 12V60M34 60H66M14 18H86"/><path class="fi" d="M14 18L4 42M14 18L24 42M86 18L76 42M86 18L96 42"/><path d="M2 42H26M74 42H98"/><path class="pi" d="M8 31h12v10H8zM80 31h12v10H80z"/>'+punto(50,14)],
  // un triangolo e la sua immagine nella simmetria rispetto a una retta
  S12:['geometria','<path class="fi" d="M50 0V66M40 8H60M8 38H92M30 60H70"/><path d="M40 8L8 38L30 60Z"/><path class="pi" d="M60 8L92 38L70 60Z"/><path d="M60 8L92 38L70 60Z"/>'+punto(40,8)+punto(60,8)],
  // un dado accanto a un grafico a barre
  S13:['dati','<rect x="4" y="16" width="46" height="46" rx="8"/>'+[[16,28],[38,28],[27,39],[16,50],[38,50]].map(([x,y])=>`<circle class="pt" cx="${x}" cy="${y}" r="4"/>`).join('')+'<path class="pi" d="M60 62V40h9V62zM73 62V12h9V62zM86 62V28h9V62z"/><path d="M57 62H98"/>'],
  S14:['funzioni',assi(18,54)+'<path class="fi" d="M36 47.4H70V25.7"/><path d="M4 67.8L98 7.8" transform="translate(0 -2)"/>'+punto(36,45.4)],
  S15:['algebra',assi(50,54)+linea(x=>[x,60-(x-50)**2/28],10,90)+punto(50,60)],
  S16:['geometria','<circle class="fi" cx="50" cy="35" r="30"/><path d="M20 35H80L65 9Z"/>'+punto(65,9)],
  S17:['funzioni',assi(50,33)+linea(t=>[50+15*t,33-9*(t**3/1.6-2*t)],-2.45,2.45)+punto(35,33+9*(1/1.6-2))],
  S18:['funzioni',assi(30,58)+linea(x=>[x,58-5*Math.exp((x-30)/25)],2,91)+punto(30,53)],
  S19:['geometria',assi(10,33)+linea(x=>[x,33-23*Math.sin((x-10)/14)],0,100)+punto(10+14*Math.PI/2,10)],
  S20:['algebra',FIB.map(([x,y,l])=>`<path class="fi" d="M${x*q-2} ${y*q+1}h${l*q}v${l*q}h${-l*q}z"/>`).join('')+FIB.map(([,,l,a,b,c,d])=>`<path d="M${a*q-2} ${b*q+1}A${l*q} ${l*q} 0 0 1 ${c*q-2} ${d*q+1}"/>`).join('')],
  S21:['dati',[0,1,2,3,4].flatMap(r=>Array.from({length:r+1},(_,k)=>`<circle class="${k==[0,0,1,1,2][r]?'pt':'pi'}" cx="${50+(k-r/2)*18}" cy="${7+r*13}" r="5"/>`)).join('')],
  S22:['dati',Array.from({length:9},(_,i)=>{const x=6+i*10,h=f1(campana(x+4));return`<path class="pi" d="M${x} 62V${f1(62-h)}h8V62z"/>`}).join('')+linea(x=>[x,60-campana(x)],2,98)],
  S23:['geometria','<path class="fi" d="M46 8L94 20M56 47L94 20"/>'+freccia(8,35,56,47).replace('M8 35','M8 35')+freccia(8,35,46,8)+freccia(8,35,92,21)],
  S24:['funzioni',[0,1,2,3,4,5].map(i=>{const x=22+i*10,y=f1(52-34*Math.sin((x+5)/38));return`<path class="pi" d="M${x} 60V${y}h9V60z"/>`}).join('')+linea(x=>[x,52-34*Math.sin(x/38)],4,98)],
  // il limite: vicino al punto mancante la curva resta nella striscia
  ANALISI1:['funzioni','<path class="pi" d="M0 21H100V37H0z"/><path class="fi" d="M0 29H100M52 0V66"/>'+linea(x=>[x,29-24*Math.tanh((x-52)/26)-(x-52)/12],3,47)+linea(x=>[x,29-24*Math.tanh((x-52)/26)-(x-52)/12],57,97)+'<circle cx="52" cy="29" r="5"/>'],
  // la derivata: una curva e la sua tangente
  ANALISI2:['funzioni','<path class="fi" d="M0 60H100M10 0V66"/>'+linea(x=>[x,14+(x-60)**2/45],15,96)+'<path d="M6 58.8L58 3.3"/>'+punto(36,26.8)],
  // l'integrale: il segno e l'area sotto una curva
  ANALISI3:['funzioni','<path d="M26 8C22 0 15 3 14.500 14L11.500 52C10.500 63 4 66 0 58"/><path class="fi" d="M32 60H100"/><path class="pi" '+linea(x=>[x,30-14*Math.sin((x-34)/11)],42,90).slice(6,-3).replace('M','M42 60L')+'L90 60z"/>'+linea(x=>[x,30-14*Math.sin((x-34)/11)],34,98)+'<path d="M42 60V22M90 60V43"/>'],
  // una matrice ridotta a gradini: i pivot sulla diagonale, sotto la parte vuota
  MATRICI:['algebra','<path d="M20 5H8V61H20M80 5H92V61H80"/><path class="pi" d="M23 8H77V58H59V41H41V25H23z"/><path class="fi" d="M23 25H41V41H59V58H77"/>'+punto(32,16.5)+punto(50,33)+punto(68,49.5)],
  // una circonferenza nel piano cartesiano e la sua tangente, perpendicolare al raggio
  ANALITICA1:['geometria',assi(16,54)+'<circle cx="46" cy="36" r="20"/><path d="M46 36L60.1 21.9M38 0L98 60"/>'+punto(46,36)+punto(60.1,21.9)],
  // il campo di direzioni di un'equazione differenziale e una sua soluzione
  ANALISI4:['funzioni','<path class="fi" d="M4.0 12.0L16.0 12.0M5.4 27.8L14.6 20.2M6.0 40.4L14.0 31.6M5.4 51.8L14.6 44.2M4.0 60.0L16.0 60.0M24.0 12.0L36.0 12.0M25.4 27.8L34.6 20.2M26.0 40.4L34.0 31.6M25.4 51.8L34.6 44.2M24.0 60.0L36.0 60.0M44.0 12.0L56.0 12.0M45.4 27.8L54.6 20.2M46.0 40.4L54.0 31.6M45.4 51.8L54.6 44.2M44.0 60.0L56.0 60.0M64.0 12.0L76.0 12.0M65.4 27.8L74.6 20.2M66.0 40.4L74.0 31.6M65.4 51.8L74.6 44.2M64.0 60.0L76.0 60.0M84.0 12.0L96.0 12.0M85.4 27.8L94.6 20.2M86.0 40.4L94.0 31.6M85.4 51.8L94.6 44.2M84.0 60.0L96.0 60.0"/>'+linea(x=>[x,60-48/(1+Math.exp(-(x-46)*.0917))],2,98)+punto(46,36)],
  // un'ellisse con i due fuochi: la somma delle distanze da un suo punto non cambia
  ANALITICA2:['geometria',assi(50,36)+'<ellipse cx="50" cy="36" rx="45" ry="27"/><path d="M14 36L68 11.3L86 36"/>'+punto(14,36)+punto(86,36)+punto(68,11.3)],
  // un piano che taglia i tre assi dello spazio
  ANALITICA3:['geometria','<path class="fi" d="M46 40V0M46 40L4 64M46 40L98 58"/><path class="pi" d="M46 8L16 57L88 54.5Z"/><path d="M46 8L16 57L88 54.5Z"/>'+punto(46,8)+punto(16,57)+punto(88,54.5)],
  // la tabella del dieci con sette gettoni
  S1:['algebra','<path class="pi" d="M5 14H95V50H5z"/><path class="fi" d="M5 32H95M23 14V50M41 14V50M59 14V50M77 14V50"/><path d="M5 14H95V50H5z"/>'+[14,32,50,68,86].map(x=>punto(x,23)).join('')+punto(14,41)+punto(32,41)],
  // i salti sulla linea dei numeri: due da dieci e tre da uno
  S2:['algebra','<path d="M0 48H100"/><path class="fi" d="M8 42v12M38 42v12M68 42v12M77 42v12M86 42v12M95 42v12"/><path d="M8 46C14 14 32 14 38 46M38 46C44 14 62 14 68 46"/><path class="fi" d="M68 46C70 34 75 34 77 46M77 46C79 34 84 34 86 46M86 46C88 34 93 34 95 46"/>'+punto(8,48)+punto(95,48)],
  // tre gruppi uguali da quattro
  S3:['algebra',[16,50,84].map(x=>`<circle class="pi" cx="${x}" cy="33" r="13.5"/><circle cx="${x}" cy="33" r="13.5"/>`).join('')+[16,50,84].flatMap(x=>[[-4.8,-4.8],[4.8,-4.8],[-4.8,4.8],[4.8,4.8]].map(([a,b])=>`<circle class="pt" cx="${x+a}" cy="${33+b}" r="3.2"/>`)).join('')],
  // un abaco: ogni asta vale dieci volte quella alla sua destra
  S4:['algebra','<path d="M2 62H98"/><path class="fi" d="M14 6V60M38 6V60M62 6V60M86 6V60"/>'+[[14,2],[38,4],[62,1],[86,3]].flatMap(([x,n])=>[0,1,2,3].slice(0,n).map(k=>`<rect class="pt" x="${x-9}" y="${49-k*12}" width="18" height="9" rx="4.5"/>`)).join('')],
  // tre quarti di un cerchio
  S5:['algebra','<path class="pi" d="M50 33V4A29 29 0 1 0 79 33Z"/><circle cx="50" cy="33" r="29"/><path d="M50 4V62M21 33H79"/>'],
  // un quadrato di cento caselle: 40 per cento
  S6:['algebra','<path class="pi" d="M20 39H80V63H20z"/><path class="fi" d="'+[1,2,3,4,5,6,7,8,9].map(k=>`M${20+6*k} 3V63M20 ${3+6*k}H80`).join('')+'"/><path d="M20 3H80V63H20zM20 39H80"/>'],
  // una scatola di cubetti: due per due per tre
  S7:['geometria','<path class="pi" d="M14 24H62V60H14z"/><path class="fi" d="M30 24V60M46 24V60M14 42H62M22 15H70M30 24L46 6M46 24L62 6M70 15V51M62 42L78 24"/><path d="M14 24H62V60H14zM14 24L30 6H78L62 24M78 6V42L62 60"/>'],
  // i numeri triangolari: ogni riga ha un punto in più
  S8:['algebra','<path class="pi" d="M50 2L92 64H8z"/>'+[0,1,2,3].flatMap(r=>Array.from({length:r+1},(_,k)=>punto(50+(k-r/2)*20,15+r*14))).join('')],
  // il seno e i suoi polinomi di Taylor di grado 1, 3 e 5, sempre più vicini
  N1:['funzioni',assi(50,33)+[[14.5],[29.5,1/6],[41,1/6,1/120]].map(([r,a=0,b=0])=>linea(x=>{const t=(x-50)/12;return[x,33-24*(t-a*t**3+b*t**5)]},50-r,50+r).replace('<path','<path class="fi"')).join('')+linea(x=>[x,33-24*Math.sin((x-50)/12)],1,99)+punto(50,33)],
  // una trasformazione lineare: il reticolo inclinato e le immagini dei due vettori della base
  A1:['algebra','<path class="fi" d="M2 58L95.6 29.2M16.6 31.2L97.2 6.4M22 63L48.4 5.8M44.4 62.8L72 3M68 60L94.4 2.8"/><path class="pi" d="M28 50L54 42L66 16L40 24Z"/>'+freccia(28,50,54,42)+freccia(28,50,40,24)],
  // la circonferenza dei nove punti: passa per i punti medi dei lati e per i piedi delle altezze
  G2:['geometria','<circle class="pi" cx="43.5" cy="39.6" r="23.6"/><path class="fi" d="M36.0 3.0L36.0 62.0M6.0 62.0L50.2 17.0M96.0 62.0L24.5 25.6"/><path d="M36.0 3.0L6.0 62.0L96.0 62.0Z"/><circle cx="43.5" cy="39.6" r="23.6"/>'+[[21.0,32.5],[51.0,62.0],[66.0,32.5],[36.0,62.0],[50.2,17.0],[24.5,25.6]].map(([x,y])=>punto(x,y).replace('r="5"','r="3.6"')).join('')],
  // il pendolo nel piano delle fasi: oscillazioni chiuse, la separatrice e le rotazioni
  N4:['funzioni','<path class="fi" d="M0 33H100"/>'+[22,78].flatMap(c=>[.8,1.7].map(a=>linea(t=>{const x=a*Math.sin(t),v=Math.sign(Math.cos(t))*Math.sqrt(Math.max(0,2*(Math.cos(x)-Math.cos(a))));return[c+x*8.913,33-v*13]},0,2*Math.PI,96))).map(p=>p.replace('<path','<path class="fi"')).join('')+[1,-1].map(s=>linea(x=>[x,33-s*26*Math.cos((x-22)/17.825)],0,100)).join('')+punto(50,33)],
  // una dimostrazione senza parole: 1 + 3 + 5 + 7 = 4 per 4
  F1:['algebra','<path class="pi" d="M20 48h15v15H20zM20 18h45v45H50V33H20z"/><path class="fi" d="M35 3V63M50 3V63M65 3V63M20 18H80M20 33H80M20 48H80"/><path d="M20 48H35V63M20 33H50V63M20 18H65V63M20 3H80V63H20z"/>'],
  // la tavola di verità di «se p, allora q»: falsa in un solo caso
  F2:['algebra','<path class="pi" d="M63 2H87V64H63z"/><path class="fi" d="M13 17.5H87M13 33H87M13 48.5H87M38 2V64"/><path d="M63 2V64"/>'+[[1,1,1],[1,0,0],[0,1,1],[0,0,1]].flatMap((r,i)=>r.map((v,k)=>v?punto(25.5+25*k,9.75+15.5*i):`<circle class="fi" cx="${25.5+25*k}" cy="${9.75+15.5*i}" r="4.5"/>`)).join('')],
  // tre insiemi e le loro intersezioni
  F3:['algebra',[[50,22],[38,43],[62,43]].map(([x,y])=>`<circle class="pi" cx="${x}" cy="${y}" r="20"/>`).join('')+[[50,22],[38,43],[62,43]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20"/>`).join('')+punto(50,36)],
  // le ipotesi e, sotto, l'obiettivo da dimostrare, con il suo segno ⊢
  F4:['algebra','<path class="pi" d="M6 38H94V63H6z"/><path class="fi" d="M26 8H70M26 18H84M26 28H58"/><path d="M6 38H94V63H6zM17 43.5V57.5M17 50.5H31M42 50.5H84"/>'+[8,18,28].map(y=>punto(14,y).replace('r="5"','r="3.4"')).join('')],
  // una macchina di Turing: il nastro e, sotto, la testina con il suo stato
  F5:['algebra','<path class="pi" d="M42 12H58V30H42z"/><path class="fi" d="M26 12V30M42 12V30M58 12V30M74 12V30"/><path d="M2 12H98M2 30H98M10 12V30M90 12V30M50 33L43 42H57ZM34 42H66V63H34z"/>'+[[18,1],[34,0],[50,1],[66,1],[82,0]].map(([x,v])=>v?`<path d="M${x} 16.5V25.5"/>`:`<ellipse cx="${x}" cy="21" rx="3.4" ry="4.8"/>`).join('')+punto(50,52.5)],
  // un quadrato commutativo: i due cammini dal primo oggetto all'ultimo sono uguali
  F6:['algebra','<path class="pi" d="M20 10H80V56H20z"/>'+[[27,10,72,10],[27,56,72,56],[20,16,20,48],[80,16,80,48]].map(a=>freccia(...a)).join('')+[[20,10],[80,10],[20,56],[80,56]].map(p=>punto(...p)).join('')],
  // il tipo dell'uguaglianza: due cammini tra gli stessi punti e, in mezzo, il passaggio dall'uno all'altro
  F7:['algebra','<path class="pi" d="M12 33C30 -4 70 -4 88 33C70 70 30 70 12 33z"/><path class="fi" d="M12 33C32 16 68 16 88 33M12 33C32 50 68 50 88 33"/><path d="M12 33C30 -4 70 -4 88 33M12 33C30 70 70 70 88 33"/>'+freccia(50,14,50,52)+punto(12,33)+punto(88,33)],
  // la forma di Jordan: i blocchi lungo la diagonale di una matrice
  A2:['algebra','<path class="pi" d="M26 7H49V30H26zM49 30H64V45H49zM64 45H74V59H64z"/><path class="fi" d="M26 7H49V30H26zM49 30H64V45H49zM64 45H74V59H64z"/><path d="M24 2H17V64H24M76 2H83V64H76"/>'+[[30,11],[37.5,18.5],[45,26],[53,34],[60,41],[69,52]].map(([x,y])=>punto(x,y).replace('r="5"','r="2.8"')).join('')],
  // il grafo di Cayley delle simmetrie del triangolo: tre rotazioni fuori, tre ribaltamenti dentro
  A3:['algebra','<path class="pi" d="M50 4L86 62H14z"/><path class="fi" d="M50 4V26M86 62L62 47M14 62L38 47"/>'+[[53,9,82.5,57],[80,62,21,62],[17.5,57,47,9]].map(a=>freccia(...a)).join('')+'<path d="M50 26L62 47H38z"/>'+[[50,4],[86,62],[14,62]].map(p=>punto(...p)).join('')+[[50,26],[62,47],[38,47]].map(p=>punto(...p).replace('r="5"','r="4"')).join('')],
  // gli interi di Gauss e, in grande, l'ideale dei multipli di 2 + i
  A4:['algebra','<path class="pi" d="M38 45 62 33 50 9 26 21z"/><path d="M2 57h.01M2 45h.01M2 33h.01M2 21h.01M2 9h.01M14 57h.01M14 45h.01M14 33h.01M14 21h.01M14 9h.01M26 57h.01M26 45h.01M26 33h.01M26 21h.01M26 9h.01M38 57h.01M38 45h.01M38 33h.01M38 21h.01M38 9h.01M50 57h.01M50 45h.01M50 33h.01M50 21h.01M50 9h.01M62 57h.01M62 45h.01M62 33h.01M62 21h.01M62 9h.01M74 57h.01M74 45h.01M74 33h.01M74 21h.01M74 9h.01M86 57h.01M86 45h.01M86 33h.01M86 21h.01M86 9h.01M98 57h.01M98 45h.01M98 33h.01M98 21h.01M98 9h.01"/><path class="fi" d="M38 45 62 33 50 9 26 21z"/>'+[[2, 33], [14, 57], [26, 21], [38, 45], [50, 9], [62, 33], [74, 57], [86, 21], [98, 45]].map(p=>punto(...p)).join('')],
  // le radici quinte dell'unità e una loro permutazione
  A5:['algebra','<circle class="pi" cx="50" cy="33" r="29"/><circle class="fi" cx="50" cy="33" r="29"/><path d="M79.0 33.0L26.5 16.0L59.0 60.6L59.0 5.4L26.5 50.0Z"/>'+[[79.0, 33.0], [59.0, 5.4], [26.5, 16.0], [26.5, 50.0], [59.0, 60.6]].map(p=>punto(...p)).join('')],
  // il lemma del serpente: due righe esatte e il cammino che le unisce
  A6:['algebra','<path class="fi" d="M20 22H80M20 44H80M20 22V44M50 22V44M80 22V44"/><path d="M4 8H86C100 8 100 22 80 22"/><path d="M20 44C0 44 0 58 14 58H86"/><path d="M80 22C64 34 36 32 20 44"/>'+freccia(86,58,96,58)+[[20,22],[50,22],[80,22],[20,44],[50,44],[80,44]].map(p=>punto(...p)).join('')],
  // la scala di un ideale di monomi: sopra i gradini i monomi dell'ideale, sotto la base del quoziente
  A7:['algebra','<path class="pi" d="M14 2V13H38V25H62V49H86V58H98V2z"/><path d="M14 2V58H98"/><path d="M14 13H38V25H62V49H86V58"/>'+[[14,58],[26,58],[38,58],[50,58],[62,58],[74,58],[14,46],[26,46],[38,46],[50,46],[14,34],[26,34],[38,34],[50,34],[14,22],[26,22]].map(([x,y])=>punto(x,y).replace('r="5"','r="2.6"')).join('')],
  // un gruppo che agisce sullo spazio: il cubo e un suo asse di rotazione
  A8:['algebra','<path class="pi" d="M50 14L74 24L50 34L26 24z"/><path d="M50 14L74 24V48L50 58L26 48V24z"/><path d="M26 24L50 34L74 24M50 34V58"/><path class="fi" d="M50 1V14M50 58V65"/><path class="fi" d="M80 30C94 36 90 46 78 52M20 52C8 46 6 36 20 30"/>'+punto(50,14)+punto(50,58)],
  // il sistema di radici G2: sei radici corte e sei lunghe
  A9:['algebra',Array.from({length:12},(_,k)=>{const r=k%2?31:18,g=k*Math.PI/6,x=f1(50+r*Math.cos(g)),y=f1(33-r*Math.sin(g));return `<path ${k%2?'':'class="fi" '}d="M50 33L${x} ${y}"/>`+punto(x,y).replace('r="5"','r="3.6"')}).join('')],
  // le curve di livello di una funzione di due variabili e il suo gradiente
  N2:['funzioni','<g transform="rotate(-18 46 36)"><ellipse class="fi" cx="46" cy="36" rx="42" ry="25"/><ellipse cx="46" cy="36" rx="28" ry="16.5"/><ellipse class="pi" cx="46" cy="36" rx="14" ry="8"/></g>'+punto(65.5,18)+freccia(65.5,18,79,1)],
  // l'insieme di Cantor: a ogni passo si toglie il terzo centrale
  N3:['funzioni',(()=>{let r='',a=[[3,97]];for(let k=0;k<4;k++){r+=a.map(([x,y])=>`<path style="stroke-linecap:butt" d="M${f1(x)} ${9+16*k}H${f1(y)}"/>`).join('');a=a.flatMap(([x,y])=>[[x,x+(y-x)/3],[y-(y-x)/3,y]])}return r})()],
  // un cammino chiuso percorso in senso antiorario attorno a due poli, e un terzo polo fuori
  N5:['funzioni','<path class="fi" d="M2 40H98M34 2V64"/><path class="pi" d="M12 36C10 16 34 4 54 10S80 26 74 42S46 62 32 58S13 48 12 36z"/><path d="M12 36C10 16 34 4 54 10S80 26 74 42S46 62 32 58S13 48 12 36z"/><path d="M54 3L45 9L54 15"/>'+[[30,28],[56,34],[89,16]].map(([x,y])=>`<path d="M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}"/>`).join('')],
  // l'integrale di Lebesgue: l'area sotto una curva tagliata in strati orizzontali
  N6:['funzioni',(()=>{const m=t=>20*Math.sqrt(-Math.log(t)),r=[.2,.4,.6,.8].map(t=>`<path class="pi" d="M${f1(50-m(t))} ${f1(60-52*(t-.2))}h${f1(2*m(t))}v-9h-${f1(2*m(t))}z"/>`).join('');return r+'<path class="fi" d="M2 60H98"/>'+linea(x=>[x,60-52*Math.exp(-(((x-50)/20)**2))],4,96)})()],
  // le palle unitarie di tre norme: massimo, euclidea e somma
  N7:['funzioni','<path d="M20 3H80V63H20z"/><circle cx="50" cy="33" r="30"/><path class="pi" d="M50 3L80 33L50 63L20 33z"/><path d="M50 3L80 33L50 63L20 33z"/>'],
  // un'onda quadra e la somma dei primi termini della sua serie di Fourier, con il fenomeno di Gibbs
  N8:['funzioni','<path class="fi" d="M2 33H98"/><path class="fi" d="M2 13H50V53H98"/>'+linea(x=>[x,33-20*4/Math.PI*[1,3,5,7].reduce((s,k)=>s+Math.sin(k*Math.PI*(x-2)/48)/k,0)],2,98)],
  // l'equazione delle onde: un impulso si divide in due metà che si allontanano
  N9:['funzioni',(()=>{const u=(c,h)=>x=>[x,56-h*Math.exp(-(((x-c)/7)**2))];return linea(u(50,46),26,74).replace('<path','<path class="fi"')+linea(x=>[x,56-23*Math.exp(-(((x-24)/7)**2))-23*Math.exp(-(((x-76)/7)**2))],2,98)+freccia(24,20,6,20)+freccia(76,20,94,20)})()],
  // l'insieme di Mandelbrot: la cardioide, i dischi più grandi e l'antenna
  N10:['funzioni',(()=>{const X=x=>f1(75+35*x),Y=y=>f1(33-35*y),D=[[-1,0,.25],[-.1226,.7449,.0945],[-.1226,-.7449,.0945],[-1.3107,0,.0588],[.282,.53,.044],[.282,-.53,.044],[-.504,.563,.036],[-.504,-.563,.036]].map(([x,y,r])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="${f1(35*r)}"/>`).join(''),c=linea(t=>[75+35*(Math.cos(t)/2-Math.cos(2*t)/4),33-35*(Math.sin(t)/2-Math.sin(2*t)/4)],0,2*Math.PI);return '<g class="pi">'+(c+D).replace(/<(path|circle)/g,'<$1 class="pi"')+'</g><path class="fi" d="M5 33H26"/>'+c+D})()],
  // il toro, con un meridiano e un parallelo: due lacci che non si possono stringere in un punto
  G1:['geometria','<path class="pi" fill-rule="evenodd" d="M4 33A46 28 0 0 1 96 33A46 28 0 0 1 4 33zM32 35C40 24 60 24 68 35C60 42 40 42 32 35z"/><ellipse class="fi" cx="50" cy="36" rx="34" ry="17"/><path class="fi" d="M50 41C42 43 42 59 50 61"/><ellipse cx="50" cy="33" rx="46" ry="28"/><path d="M26 29C34 44 66 44 74 29M32 35C40 24 60 24 68 35"/>'],
  // una sella, con le sue linee coordinate e il vettore normale nel punto di sella
  G3:['geometria',(()=>{const P=(u,v)=>[50+30*u-17*v,37+5*u+14*v-12*(u*u-v*v)],l=(g,a=-1,b=1)=>linea(g,a,b),fi=s=>s.replace('<path','<path class="fi"'),B=[];for(const[g,a,b]of[[t=>P(t,-1),-1,1],[t=>P(1,t),-1,1],[t=>P(-t,1),-1,1],[t=>P(-1,-t),-1,1]])for(let k=0;k<=24;k++)B.push(g(a+(b-a)*k/24).map(f1).join(' '));return `<path class="pi" d="M${B.join('L')}z"/>`+[-.5,0,.5].map(c=>fi(l(t=>P(t,c)))+fi(l(t=>P(c,t)))).join('')+`<path d="M${B.join('L')}z"/>`+freccia(50,37,53,7)+punto(50,37)})()],
  // una carta: un pezzo di sfera disteso su un quadrato del piano
  G4:['geometria','<path class="fi" d="M2 33C12 42 44 42 54 33M28 7C18 18 18 48 28 59M28 7C38 18 38 48 28 59"/><path class="pi" d="M21.5 22C29 24 37 23 43 20C46 27 46 34 44.5 40C37 43 29 43 21 41C20 34 20 28 21.5 22z"/><circle cx="28" cy="33" r="26"/><path d="M21.5 22C29 24 37 23 43 20C46 27 46 34 44.5 40C37 43 29 43 21 41C20 34 20 28 21.5 22z"/><path class="pi" d="M72 21H98V47H72z"/><path class="fi" d="M80.7 21V47M89.3 21V47M72 29.7H98M72 38.3H98"/><path d="M72 21H98V47H72z"/><path d="M50 12C58 5 68 5 75 11"/>'+freccia(74,10,77,13)],
  // il rivestimento universale della circonferenza: l'elica che si avvolge sopra il cerchio
  G5:['geometria',linea(t=>[50+30*Math.cos(t),27+6*Math.sin(t)-t*2.4],-Math.PI*1.5,Math.PI*2.5)+'<path class="fi" d="M20 34V57M80 28V57"/><ellipse class="pi" cx="50" cy="56" rx="30" ry="7.5"/><ellipse cx="50" cy="56" rx="30" ry="7.5"/>'],
  // una superficie di genere due
  G6:['geometria','<path class="pi" fill-rule="evenodd" d="M4 33C4 16 14 7 28 7C38 7 43 14 50 14S62 7 72 7C86 7 96 16 96 33S86 59 72 59C62 59 57 52 50 52S38 59 28 59C14 59 4 50 4 33zM19 35C23 27 33 27 37 35C33 39 23 39 19 35zM63 35C67 27 77 27 81 35C77 39 67 39 63 35z"/><path class="fi" d="M50 14C45 22 45 44 50 52"/><path d="M4 33C4 16 14 7 28 7C38 7 43 14 50 14S62 7 72 7C86 7 96 16 96 33S86 59 72 59C62 59 57 52 50 52S38 59 28 59C14 59 4 50 4 33z"/><path d="M15 31C20 42 36 42 41 31M19 35C23 27 33 27 37 35M59 31C64 42 80 42 85 31M63 35C67 27 77 27 81 35"/>'],
  // una cubica con un nodo, e una retta che la parametrizza
  G7:['geometria','<path class="fi" d="M2 33H98M42 2V64M4 49L96 10"/>'+linea(t=>[42+36*(t*t-1),33-18*t*(t*t-1)],-1.45,1.45)+punto(42,33)],
  // un triangolo geodetico sulla sfera: i lati sono archi di cerchi massimi e gli angoli superano 180 gradi
  G8:['geometria','<path class="fi" d="M19 33C30 45 70 45 81 33M50 2C36 14 36 52 50 64M50 2C64 14 64 52 50 64"/><path class="pi" d="M50 10C66 15 74 28 73 44C60 51 40 51 27 44C26 28 34 15 50 10z"/><circle cx="50" cy="33" r="31"/><path d="M50 10C66 15 74 28 73 44C60 51 40 51 27 44C26 28 34 15 50 10z"/>'+[[50,10],[73,44],[27,44]].map(p=>punto(...p)).join('')],
  // un toro in piedi e la funzione altezza: quattro punti critici e le curve di livello che passano per le due selle
  G9:['geometria','<path class="pi" fill-rule="evenodd" d="M50 8C68 8 78 19 78 33S68 58 50 58S22 47 22 33S32 8 50 8zM50 23C44 23 41 28 41 33S44 43 50 43S59 38 59 33S56 23 50 23z"/><path class="fi" d="M4 8H96M4 23H96M4 43H96M4 58H96"/><path d="M50 8C68 8 78 19 78 33S68 58 50 58S22 47 22 33S32 8 50 8zM50 23C44 23 41 28 41 33S44 43 50 43S59 38 59 33S56 23 50 23z"/>'+[8,23,43,58].map(y=>punto(50,y)).join('')],
  // le radici di SU(3) dentro una circonferenza: sei frecce e una camera colorata
  G12:['geometria','<circle class="fi" cx="50" cy="33" r="31"/><path class="pi" d="M50 33V2A31 31 0 0 1 76.8 17.5z"/>'+[0,1,2,3,4,5].map(k=>freccia(50,33,f1(50+27*Math.cos(k*Math.PI/3)),f1(33-27*Math.sin(k*Math.PI/3)))).join('')+punto(50,33)],
  // tre punti della retta e le loro fibre in un rivestimento doppio
  G13:['geometria','<path class="fi" d="M18 4V46M46 4V46M74 4V46"/><path d="M4 58H96"/>'+linea(t=>[18+14*t*t,25+9.5*t],-2.2,2.2)+[[18,25],[46,11.6],[46,38.4],[74,6],[74,44],[18,58],[46,58],[74,58]].map(p=>punto(...p)).join('')],
  // la palla di raggio 3 nell'albero di Cayley del gruppo libero con due generatori
  G17:['geometria',(()=>{const D=[[1,0],[0,-1],[-1,0],[0,1]],s=[],p=[];const f=(x,y,l,n,k)=>{p.push(punto(f1(x),f1(y)));if(n)D.forEach(([a,b],i)=>{if(k!==undefined&&i===(k+2)%4)return;s.push('M'+f1(x)+' '+f1(y)+'l'+f1(a*l*1.5)+' '+f1(b*l));f(x+a*l*1.5,y+b*l,l*.48,n-1,i)})};f(50,33,16,3);return'<path d="'+s.join('')+'" style="stroke-width:1.6"/>'})()+punto(50,33)],
  // la legge dei grandi numeri: la media di molti lanci si avvicina al valore atteso
  P1:['dati',(()=>{const b=(k,s)=>linea(x=>[x,33+s*k/Math.sqrt((x-1)/4)],5,98).replace('<path','<path class="fi"');let S=0,L=[];[...'110100001101100101011010011001010110100110010110'].forEach((c,i)=>{const n=i+1;S+=c*2-1;L.push(`${f1(4+n*1.95)} ${f1(33-28*S/n)}`)});return b(28,1)+b(28,-1)+'<path class="fi" d="M2 33H98"/><path d="M'+L.join('L')+'"/>'})()],
  // la legge delle aree: due settori uguali spazzati in tempi uguali
  C8:['funzioni',(()=>{const e=.7,a=44,b=a*Math.sqrt(1-e*e),F=[50-a*e,33],p=M=>{let E=M;for(let i=0;i<60;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return[50-a*Math.cos(E),33-b*Math.sin(E)]},g=m=>{let d=`M${F[0]} ${F[1]}`;for(let i=0;i<=20;i++)d+='L'+p(m-.4+i*.04).map(f1).join(' ');return`<path class="pi" d="${d}z"/><path class="fi" d="${d}z"/>`};
    return g(0)+g(Math.PI)+linea(t=>[50-a*Math.cos(t),33-b*Math.sin(t)],0,2*Math.PI)+punto(...F)+punto(...p(Math.PI+.4))})()],
  // i numeri da 1 a 60 in righe da dieci: spiccano i primi
  T1:['algebra',Array.from({length:60},(_,i)=>{const n=i+1,x=f1(6.4+i%10*9.7),y=f1(6+(i/10|0)*10.8);let p=n>1;for(let d=2;d*d<=n;d++)if(n%d==0)p=false;return`<circle class="${p?'pt':'pi'}" cx="${x}" cy="${y}" r="${p?4.2:2.2}"/>`}).join('')],
  // la retta dei minimi quadrati tra i dati, con gli scarti
  P2:['dati',(()=>{const D=[[10,52],[21,55],[31,37],[42,46],[53,27],[64,35],[75,17],[88,21]],n=D.length,s=f=>D.reduce((a,d)=>a+f(d),0),mx=s(d=>d[0])/n,my=s(d=>d[1])/n,b=s(d=>(d[0]-mx)*(d[1]-my))/s(d=>(d[0]-mx)**2),r=x=>my+b*(x-mx);
    return'<path class="fi" d="'+D.map(([x,y])=>`M${x} ${y}V${f1(r(x))}`).join('')+`"/><path d="M2 ${f1(r(2))}L98 ${f1(r(98))}"/>`+D.map(([x,y])=>`<circle class="pt" cx="${x}" cy="${y}" r="4"/>`).join('')})()],
  // il grafo di Petersen
  D1:['algebra',(()=>{const v=(r,k)=>[50+r*1.15*Math.sin(k*Math.PI*.4),35-r*Math.cos(k*Math.PI*.4)],l=(a,b)=>`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`,K=[0,1,2,3,4];
    return`<path class="fi" d="${K.map(k=>l(v(30,k),v(15,k))+l(v(15,k),v(15,k+2))).join('')}"/><path d="${K.map(k=>l(v(30,k),v(30,k+1))).join('')}"/>`+K.map(k=>[30,15].map(r=>{const[x,y]=v(r,k);return`<circle class="pt" cx="${f1(x)}" cy="${f1(y)}" r="${r>20?4:3}"/>`}).join('')).join('')})()],
  // il dodecaedro schiacciato sul piano,con il ciclo hamiltoniano di Hamilton
  D3:['algebra',(()=>{const P=[[34,0],[24,0],[17.5,.5],[9,.5]].flatMap(([r,f])=>[0,1,2,3,4].map(k=>[50+r*1.3*Math.sin((k+f)*Math.PI*.4),35.5-r*Math.cos((k+f)*Math.PI*.4)])),l=(a,b)=>`M${f1(P[a][0])} ${f1(P[a][1])}L${f1(P[b][0])} ${f1(P[b][1])}`,C=[0,1,2,3,4,9,14,19,15,16,17,18,13,8,12,7,11,6,10,5],K=[0,1,2,3,4];
    return`<path class="fi" d="${K.map(k=>l(k,(k+1)%5)+l(k,5+k)+l(5+k,10+k)+l(10+k,5+(k+1)%5)+l(10+k,15+k)+l(15+k,15+(k+1)%5)).join('')}"/><path style="stroke-width:2.6" d="M${C.map(i=>f1(P[i][0])+' '+f1(P[i][1])).join('L')}z"/>`+P.map(([x,y])=>`<circle class="pt" cx="${f1(x)}" cy="${f1(y)}" r="3" style="stroke-width:0"/>`).join('')})()],
  // la scacchiera senza due angoli opposti e una tessera del domino
  C1:['funzioni','<path class="fi" d="M0 52H100M92.0 52V16.4M49.8 52V44.3"/><path d="M2 57.1L6 56.8L10 56.3L14 55.8L18 55.0L22 54.2L26 53.1L30 52.0L34 50.7L38 49.3L42 47.7L46 46.0L50 44.2L54 42.2L58 40.1L62 37.8L66 35.4L70 32.9L74 30.2L78 27.4L82 24.4L86 21.3L90 18.1L94 14.7"/><path class="fi" d="M92.0 16.4L49.8 52M49.8 44.3L33.6 52"/>'+punto(92.0,16.4)+punto(49.8,44.3)+punto(30,52)],
  C5:['dati',(()=>{const P=[[-26,-3],[-22,3],[-19,-4],[-16,1],[-20,7],[-13,-6],[-29,2],[-11,4],[24,-4],[19,3],[28,2],[15,-3],[21,8],[12,5],[17,-8],[31,-2]],c=Math.cos(-.5),s=Math.sin(-.5),q=(x,y)=>[50+c*x-s*y,33+s*x+c*y].map(f1).join(' '),d=(m,a,b)=>{let r='';for(let i=0;i<=40;i++)r+=(i?'L':'M')+q(m+a*Math.cos(i*Math.PI/20),b*Math.sin(i*Math.PI/20));return r+'z'};return P.map(([x,y])=>{const[a,b]=q(x,y).split(' ');return`<circle cx="${a}" cy="${b}" r="1.9" class="pt"/>`}).join('')+`<path class="fi" d="${d(-19.5,13.5,10)}${d(21,13.5,10.5)}"/><path d="M${q(-44,0)}L${q(44,0)}"/>`})()],
  D11:['algebra',(()=>{let q='';for(let r=0;r<6;r++)for(let c=0;c<6;c++)if((r+c)%2&&!(r+c==0||r+c==10))q+=`M${20+c*10} ${3+r*10}h10v10h-10z`;
    return`<path class="pi" d="${q}"/><path class="fi" d="M30 3H80V53H70V63H20V13H30z"/><rect x="41" y="24" width="18" height="8" rx="2"/>`+'<circle class="pt" cx="45.5" cy="28" r="2"/><circle class="pt" cx="54.5" cy="28" r="2"/>'})()]};
module.exports=v=>{const[ramo,d]=DISEGNI[v]||['algebra',assi(50,33)+'<path d="M8 52L92 14"/>'+punto(50,33)];return{ramo,disegno:`<svg viewBox="-3 -2 ${W+6} ${H+4}" aria-hidden="true">${d}</svg>`}};
