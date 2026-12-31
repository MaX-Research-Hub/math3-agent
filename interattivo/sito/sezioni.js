// Le sezioni del sito: la pagina iniziale con le porte, i libri, le applicazioni, i problemi e i problemi interattivi.
// La chiama sito.js quando i volumi sono già costruiti; legge da lì capitoli, esercizi e figure.
// Le applicazioni si scelgono in sezioni.json; i problemi e i giochi di domande della primaria si trovano da soli.
// I problemi interattivi del liceo stanno in ../problemi/, un file per volume (S15.js): una pagina per volume e una scheda per problema.
const fs=require('fs'),path=require('path'),copertina=require('./copertine.js');
const leggi=f=>fs.readFileSync(f,'utf8'),QUI=__dirname;
const RAMI={algebra:'Numeri e algebra',geometria:'Geometria',funzioni:'Funzioni e analisi',dati:'Dati e probabilità'};
const FRECCIA='<svg class="fr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
// i disegni delle porte, nello stile delle copertine
const PORTE={
  libri:'<path class="pi" d="M12 10h20v50H12zM36 4h22v56H36z"/><path d="M12 10h20v50H12zM36 4h22v56H36zM64 14l19-5 12 47-19 5zM2 62h96M18 20h8M42 15h10M42 23h10"/>',
  applicazioni:'<path class="fi" d="M2 33H98M50 3V63"/><circle class="fi" cx="22" cy="33" r="18"/><path d="M4 33a18 18 0 0 1 32-11"/><path d="M50 33C58 9 66 9 74 33S90 57 98 33"/><path class="fi" d="M36 22H56"/><circle class="pt" cx="36" cy="22" r="6"/>',
  problemi:'<path class="pi" d="M10 58L58 58 58 12z"/><path d="M10 58L58 58 58 12zM50 58v-8h8M78 24c0-13 18-13 18 0 0 8-9 8-9 17"/><circle class="pt" cx="87" cy="53" r="3.500"/>',
  interattivi:'<rect x="4" y="6" width="92" height="22" rx="11"/><rect class="pi" x="4" y="38" width="92" height="22" rx="11"/><rect x="4" y="38" width="92" height="22" rx="11"/><path d="M38 49l8 7 15-15M42 17h16"/>'};
const disegno=k=>`<svg class="ds" viewBox="-3 -2 106 70" aria-hidden="true">${PORTE[k]}</svg>`;

module.exports=({OUT,conf,testa,cura,FONT,ICONA,CASA,esc,testo,indice})=>{
  const scelte=JSON.parse(leggi(QUI+'/sezioni.json')),ant=JSON.parse(leggi(QUI+'/anteprime.json'));
  const gradi=conf.gradi.map((g,i)=>({i,nome:g.nome,volumi:g.volumi.filter(v=>v.pronto)})),tutti=gradi.flatMap(g=>g.volumi.map(v=>({...v,g:g.i,ramo:copertina(v.v).ramo})));
  const num=n=>n>=1e4?n.toLocaleString('it-IT').replace(/\./g,'\u00a0'):''+n;
  // ---- che cosa c'è nei volumi costruiti ----
  let esercizi=0;const visti=new Set(),quiz=[],dove={};
  for(const v of tutti){const D=path.join(OUT,v.pagina);v.cap=[];
    const js=fs.existsSync(D+'/figure.js')?leggi(D+'/figure.js'):'',dom=new Set([...js.matchAll(/\b(?:domande|memory)\('([\w-]+)'/g)].map(m=>m[1]));
    for(const f of fs.readdirSync(D).filter(f=>/^(cap\d\d|inizio|fine)\.html$/.test(f)).sort()){const h=leggi(path.join(D,f)),tit=testo(h.match(/<h1>([\s\S]*?)<\/h1>/)[1]),n=+(f.match(/\d\d/)||[0])[0];
      const E=[...h.matchAll(/<section class="exr" id="([^"]*)"><h4>Esercizio ([\w.]+) <span[^>]*aria-label="Livello (\d)/g)].map(m=>[m[2],m[1],+m[3]]);
      if(E.length){v.cap.push([n,tit,f,E]);for(const e of E)if(!visti.has(e[1])){visti.add(e[1]);esercizi++}}
      for(const m of h.matchAll(/data-w="([^"]*)"/g)){const q={v,id:m[1],n,cap:tit,href:`${v.pagina}/${f}`};dove[v.v+' '+m[1]]??=q;if(dom.has(m[1]))quiz.push(q)}}}
  const app=scelte.applicazioni.filter(a=>tutti.some(v=>v.v==a.v)).map(a=>{const q=dove[a.v+' '+a.id];if(!q)throw Error(`sezioni.json: nessuna figura ${a.id} in ${a.v}`);return{...q,nome:a.nome}}).sort((a,b)=>a.v.g-b.v.g);
  for(const q of[...app,...quiz])Object.assign(q,ant[q.v.v+' '+q.id]||{});
  const manca=[...app,...quiz].filter(q=>!q.svg);if(manca.length)console.log('senza anteprima (node sito/anteprime.js):',manca.map(q=>q.v.v+' '+q.id).join(', '));
  for(const q of quiz)q.nome=q.testo||q.cap;
  // ---- pezzi comuni ----
  const SEZ=[['libri.html','Libri'],['applicazioni.html','Applicazioni'],['problemi.html','Problemi'],['problemi-interattivi.html','Problemi interattivi']];
  const guscio=({su='',css='',file,titolo,cerca,classe,corpo,script='',barra=''})=>fs.writeFileSync(path.join(OUT,file),`<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>${esc(titolo)}</title>
<meta name="claude:search" content="${esc(cerca)}"><meta name="description" content="${esc(cerca)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${FONT}
${['stile','veste','casa','sezioni'].map(c=>`<link rel="stylesheet" href="${su}${c}.css">`).join('')}${css}${ICONA}</head><body class="${classe}">
${testa(su)}${barra}
<main>${corpo}</main>
<footer><div class="dentro"><h2>Fonte e licenza</h2>${cura}
<p>Traduzione e adattamento di <a href="https://github.com/tamnd/math3-handbook">Math 3.0</a> di Duc-Tam Nguyen (<a href="https://math3.tamnd.com">math3.tamnd.com</a>). Distribuito, come l’originale, con licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">CC BY-NC-SA 4.0</a>: puoi copiarlo e modificarlo citando l’autore, senza scopo commerciale e con la stessa licenza.</p>
<p>Modifiche rispetto all’originale: il testo è tradotto in italiano con l’aiuto dell’IA, molte figure sono rese interattive, la veste grafica è diversa. L’autore dell’originale non ha partecipato a questa edizione.</p></div></footer>
${script}</body></html>`);
  const barra=(su,qui)=>`<div class="sopra"><div><a class="home" href="${su}index.html">${CASA}Home</a>${SEZ.map(([h,t])=>`<a href="${su}${h}"${h==qui?' aria-current="page"':''}>${t}</a>`).join('')}</div></div>`;
  const testata=(k,h1,p)=>`<section class="testa-s ${k}"><div class="dentro"><div><h1>${h1}</h1><p>${p}</p></div>${disegno(k)}</div></section>`;
  // i pulsanti per filtrare: solo le voci che hanno qualcosa
  const pulsanti=(nome,k,voci,tutto='Tutti')=>voci.length<2?'':`<div class="filtro" role="group" aria-label="${nome}" data-f="${k}"><span>${nome}</span><button type="button" data-v="" aria-pressed="true">${tutto}</button>${voci.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="false">${t}</button>`).join('')}</div>`;
  const filtri=(L,altri='')=>`<div class="filtri">${pulsanti('Scuola','g',gradi.filter(g=>L.some(x=>x.g==g.i)).map(g=>[g.i,g.nome]),'Tutte')}${pulsanti('Argomento','r',Object.entries(RAMI).filter(([r])=>L.some(x=>x.ramo==r)))}${altri}</div>`;
  const breve=v=>gradi[v.g].nome.replace('Scuola ','').replace(' e oltre','').replace(/^./,c=>c.toUpperCase());
  // ---- pagine di una figura da sola ----
  const elenco=(L,dir)=>`<ul class="schede">${L.map(q=>`<li data-g="${q.v.g}" data-r="${q.v.ramo}"><a href="${dir}/${q.file}"><span class="mini ${q.v.ramo}">${q.svg||copertina(q.v.v).disegno}</span><strong>${esc(q.nome)}</strong>${q.testo&&q.testo!=q.nome?`<span class="che">${esc(q.testo)}</span>`:''}<small>${breve(q.v)} · ${esc(q.v.titolo)}</small></a></li>`).join('')}</ul><p class="vuoto" hidden>Nessun risultato con questi filtri.</p>`;
  const pagine=(L,dir,sez,nomi)=>{fs.mkdirSync(path.join(OUT,dir),{recursive:true});
    const usati=new Set();for(const q of L){q.file=q.id+'.html';if(usati.has(q.file))q.file=`${q.v.v.toLowerCase()}-${q.id}.html`;usati.add(q.file)}
    L.forEach((q,i)=>{const a=L[i-1],b=L[i+1];guscio({su:'../',file:`${dir}/${q.file}`,titolo:q.nome,cerca:`${q.nome}. ${q.testo||''} ${nomi} di matematica dal libro «${q.v.titolo}».`,classe:'pagina sola',barra:barra('../',sez),
      corpo:`<h1>${esc(q.nome)}</h1><div class="w" id="w-${q.id}" data-k="${q.v.v} ${q.id}"></div>
<p class="da"><a href="../${q.href}#w-${q.id}">Leggi la spiegazione nel libro «${esc(q.v.titolo)}»${q.n?`, capitolo ${q.n}`:''}</a></p>
<nav class="giro" aria-label="Altre pagine">${a?`<a href="${a.file}"><small>Precedente</small>${esc(a.nome)}</a>`:'<span></span>'}${b?`<a class="poi" href="${b.file}"><small>Successiva</small>${esc(b.nome)}</a>`:''}</nav>`,
      script:`<script src="../${q.v.pagina}/base.js"></script><script src="../${q.v.pagina}/figure.js"></script>`});
      indice.push([q.nome,`${nomi}, ${breve(q.v)}`,`${dir}/${q.file}`])})};
  pagine(app,'applicazioni','applicazioni.html','Applicazione interattiva');pagine(quiz,'problemi-interattivi','problemi-interattivi.html','Problema interattivo');
  // ---- problemi con dati che cambiano ----
  const PI=path.join(QUI,'../problemi'),MOT=require(PI+'/motore.js'),prob=[],pv=fs.readdirSync(PI).filter(f=>/^[A-Z]+\d+\.js$/.test(f)).map(f=>[f,require(path.join(PI,f)),tutti.find(v=>v.v==path.basename(f,'.js'))]).filter(x=>x[2]);
  for(const[f,P,v]of pv){const D=OUT+'/problemi-interattivi/';fs.mkdirSync(D,{recursive:true});for(const x of['motore.js','pagina.js','problemi.css',f])fs.copyFileSync(path.join(PI,x),D+x);
    guscio({su:'../',file:`problemi-interattivi/${v.pagina}.html`,css:'<link rel="stylesheet" href="problemi.css">',titolo:`Problemi interattivi, ${v.titolo}`,cerca:`${P.problemi.length} problemi interattivi di matematica su «${v.titolo}»: scrivi la risposta, leggi perché è sbagliata, apri gli aiuti o lavora un passo alla volta. I dati cambiano a ogni prova.`,classe:'pagina sezione',barra:barra('../','problemi-interattivi.html'),
      corpo:`<section class="testa-s interattivi intro"><div class="dentro"><div><h1>Problemi interattivi</h1><p>${esc(v.titolo)}</p></div>${disegno('interattivi')}</div></section><div class="dentro corpo"><div id="problemi" data-titolo="Problemi interattivi, ${esc(v.titolo)}" data-libro="../${v.pagina}/"></div></div>`,
      script:`<script src="../${v.pagina}/base.js"></script><script src="motore.js"></script><script src="${f}"></script><script src="pagina.js"></script>`});
    for(const p of P.problemi){prob.push({v,...p});indice.push([p.nome,`Problema interattivo, ${breve(v)}`,`problemi-interattivi/${v.pagina}.html#${p.id}`])}}
  const schedeP=prob.map(p=>`<li data-g="${p.v.g}" data-r="${p.v.ramo}"><a href="problemi-interattivi/${p.v.pagina}.html#${p.id}"><span class="mini ${p.v.ramo} formula" aria-hidden="true">${MOT.mf(p.mini)}</span><strong>${esc(p.nome)}</strong><span class="che">${esc(p.che)}</span><small>${breve(p.v)} · ${esc(p.v.titolo)} · <span aria-label="Livello ${p.livello} su 4">${'★'.repeat(p.livello)}</span></small></a></li>`).join('');
  const vq=L=>L.map(q=>({g:q.v.g,ramo:q.v.ramo})),FILTRI='<script src="filtri.js"></script>';
  guscio({file:'applicazioni.html',titolo:'Applicazioni interattive',cerca:`${app.length} applicazioni interattive di matematica in italiano, divise per scuola e argomento: punti da trascinare, cursori, esperimenti.`,classe:'sezione',barra:barra('','applicazioni.html'),script:FILTRI,
    corpo:testata('applicazioni','Applicazioni interattive',`${app.length} figure scelte dai libri, da usare da sole: trascina, prova, guarda che cosa cambia.`)+`<div class="dentro corpo">${filtri(vq(app))}${elenco(app,'applicazioni')}</div>`});
  guscio({file:'problemi-interattivi.html',titolo:'Problemi interattivi',cerca:`${quiz.length+prob.length} problemi interattivi di matematica in italiano: rispondi e sai subito se è giusto e, al liceo, perché è sbagliato.`,css:prob.length?'<link rel="stylesheet" href="problemi-interattivi/problemi.css">':'',classe:'sezione',barra:barra('','problemi-interattivi.html'),script:FILTRI,
    corpo:testata('interattivi','Problemi interattivi',`${prob.length?`${prob.length} problemi per il liceo, con aiuti, passaggi guidati e dati che cambiano ogni volta, e `:''}${quiz.length} giochi di domande per la primaria. Rispondi e sai subito se è giusto.`)+`<div class="dentro corpo">${filtri(vq([...quiz,...prob]))}${elenco(quiz,'problemi-interattivi').replace('<ul class="schede">',m=>m+schedeP)}</div>`});
  // ---- problemi: libro, capitolo, esercizi per livello; l'elenco si disegna quando si apre il libro ----
  const conE=tutti.filter(v=>v.cap.length);
  fs.writeFileSync(OUT+'/problemi.js','// pagina del libro: capitoli, con numero, titolo, file ed esercizi (numero, ancora, livello)\nconst PROBLEMI={\n'+conE.map(v=>`${JSON.stringify(v.pagina)}:${JSON.stringify(v.cap)}`).join(',\n')+'};\n');
  guscio({file:'problemi.html',titolo:'Problemi',cerca:`${num(esercizi)} esercizi e problemi di matematica in italiano con le soluzioni, divisi per scuola, libro, capitolo e livello di difficoltà.`,classe:'sezione',barra:barra('','problemi.html'),script:'<script src="problemi.js"></script>'+FILTRI,
    corpo:testata('problemi','Problemi',`${num(esercizi)} esercizi, quasi tutti con la soluzione. Scegli il libro e il capitolo; le stelle dicono quanto è difficile.`)+`<div class="dentro corpo">${filtri(conE,pulsanti('Livello','l',[1,2,3,4].map(l=>[l,`<span aria-label="${l} su 4">${'★'.repeat(l)}</span>`])))}
${gradi.map(g=>{const L=conE.filter(v=>v.g==g.i);return L.length?`<section class="gruppo"><h2>${g.nome}</h2>${L.map(v=>`<details class="lib" data-g="${v.g}" data-r="${v.ramo}" data-p="${v.pagina}"><summary><i class="${v.ramo}"></i><span>${esc(v.titolo)}</span><small></small></summary><div></div></details>`).join('')}</section>`:''}).join('')}<p class="vuoto" hidden>Nessun esercizio con questi filtri.</p></div>`});
  // ---- libri: lo scaffale ----
  const libro=v=>{if(!v.pronto)return`<li class="costa"><span>${v.titolo}</span></li>`;const c=copertina(v.v);
    return`<li><a class="libro-c ${c.ramo}" href="${v.pagina}/index.html" title="${esc(v.testo||'')}"><strong>${v.titolo}</strong><small>${v.per}</small>${c.disegno}</a></li>`};
  const ancora=g=>g.nome.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ /g,'-');
  guscio({file:'libri.html',titolo:'Libri',cerca:`${tutti.length} libri di matematica in italiano con figure interattive, dalla primaria all’università, su uno scaffale diviso per scuola.`,classe:'sezione',barra:barra('','libri.html'),script:'<script src="scaffale.js"></script>',
    corpo:testata('libri','Libri',`${tutti.length} volumi con spiegazioni, dimostrazioni ed esercizi. Si leggono qui o si scaricano in PDF ed ePub dalla pagina di ogni libro.`)+`<div class="libreria"><div class="dentro"><div class="gradi">${conf.gradi.map(g=>`<a href="#${ancora(g)}">${g.nome}</a>`).join('')}</div>${conf.gradi.map(g=>`<section class="ripiano" id="${ancora(g)}"><h2>${g.nome}</h2><ul class="scaffale">${g.volumi.map(libro).join('')}</ul></section>`).join('')}<p>I libri grigi sono in preparazione.</p></div></div>`});
  // ---- pagina iniziale ----
  const porta=(k,href,t,n,p)=>`<li><a class="porta ${k}" href="${href}">${disegno(k)}<span><strong>${t}</strong><b>${n}</b><span>${p}</span></span></a></li>`;
  guscio({file:'index.html',titolo:'Libro di matematica con figure interattive',classe:'casa',
    cerca:'Libro di matematica con figure interattive, in italiano, edizione italiana di Math 3.0. Dalla pagina iniziale si va ai libri, alle applicazioni interattive, ai problemi con soluzione e ai problemi interattivi, oppure si cerca un argomento. Quattro grandi riquadri colorati e un punto rosso da trascinare su una curva.',
    corpo:`<section class="apre"><div class="dentro"><div class="due"><div><h1>Libro di matematica con figure interattive</h1>
<p>Dalla primaria all’università, in italiano. Scegli una sezione o cerca un argomento.</p></div>
<div><div class="cerca"><label for="cerca">Cerca un argomento</label><input id="cerca" type="search" autocomplete="off" placeholder="pendenza, seno, sistemi"><ul id="trovati" hidden></ul></div>
<p id="riprendi" hidden></p></div></div></div></section>
<section class="porte"><div class="dentro"><ul>${porta('libri','libri.html','Libri',tutti.length+' volumi','Spiegazioni, dimostrazioni e figure da muovere.')}${porta('applicazioni','applicazioni.html','Applicazioni interattive',app.length+' da provare','Una figura alla volta, pronta per la lezione.')}${porta('problemi','problemi.html','Problemi',num(esercizi)+' esercizi','Con le soluzioni, per capitolo e per difficoltà.')}${porta('interattivi','problemi-interattivi.html','Problemi interattivi',quiz.length+prob.length+' da risolvere','Rispondi e sai subito se è giusto.')}</ul>
<div class="dopo"><h2>In preparazione</h2><dl>${scelte.preparazione.map(x=>`<div><dt>${esc(x.nome)}</dt><dd>${esc(x.testo)}</dd></div>`).join('')}</dl></div></div></section>
<section class="prova"><div class="dentro"><h2>Prova una figura</h2><p>Trascina il punto rosso: è così che funzionano le figure.</p></div>
<div class="curva"><svg id="quadro" data-curve="${tutti.map(v=>v.curva).filter(Boolean).join(' ')}"></svg></div></section>
<div class="sotto"><div class="dentro"><p id="dice"></p><div class="scelte" id="scelte" role="group" aria-label="Scegli la curva"></div></div></div>`,
    script:`<script>if(/^#(${conf.gradi.map(ancora).join('|')})$/.test(location.hash))location.replace('libri.html'+location.hash)</script><script src="indice.js"></script><script src="casa.js"></script>`});
  console.log(`sezioni: ${tutti.length} libri, ${app.length} applicazioni, ${esercizi} esercizi, ${quiz.length} giochi di domande, ${prob.length} problemi interattivi`);
};
