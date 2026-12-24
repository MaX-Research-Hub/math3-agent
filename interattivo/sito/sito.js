// Costruisce il sito con tutti i volumi pronti: una cartella per volume e una pagina iniziale.
// uso: node sito/sito.js HANDBOOK NUMERI OUT [TESTATA.json]
// TESTATA.json (facoltativo): immagine (percorso rispetto al file), alt, curatore, diritti
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const [,,HB,NUM,OUT,TES]=process.argv,QUI=__dirname,leggi=f=>fs.readFileSync(f,'utf8');
const conf=JSON.parse(leggi(QUI+'/volumi.json')),tes=TES?JSON.parse(leggi(TES)):null;
if(tes)tes.immagine=path.resolve(path.dirname(TES),tes.immagine);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Cabin:wght@400;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">';
const ICONA=`<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23ac0013'/%3E%3C/svg%3E">`;
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const img=tes&&'testata'+path.extname(tes.immagine);if(tes)fs.copyFileSync(tes.immagine,path.join(OUT,img));
const testa=su=>tes?`<div class="testa"><img src="${su}${img}" width="1200" height="135" alt="${esc(tes.alt)}"></div>`:'';
const cura=tes?[tes.curatore,tes.diritti].filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join(''):'';
// testo semplice di un titolo; le formule diventano la loro scrittura letta
const formula=t=>t.replace(/\\(?:d?frac)\{([^{}]*)\}\{([^{}]*)\}/g,'$1/$2').replace(/\\pi/g,'π').replace(/\\theta/g,'θ').replace(/\\alpha/g,'α').replace(/\\cdot/g,'·').replace(/\\sqrt\{([^{}]*)\}/g,'√$1').replace(/\^2/g,'²').replace(/\^\\circ|\^\{\\circ\}/g,'°').replace(/\\([a-z]+)/gi,'$1').replace(/[{}]/g,'');
const testo=h=>h.replace(/<svg[^>]*aria-label="([^"]*)"[\s\S]*?<\/svg>/g,(_,t)=>formula(t)).replace(/\$([^$]+)\$/g,(_,t)=>formula(t)).replace(/<[^>]*>/g,'').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/'/g,'’').replace(/\s+/g,' ').trim();
const tutti=conf.gradi.flatMap(g=>g.volumi),pronti=tutti.filter(v=>v.pronto),indice=[];
for(const v of pronti){const D=path.join(OUT,v.pagina);
  execFileSync('node',[QUI+'/../volume.js',HB,v.dir,NUM,D],{stdio:['ignore','ignore','inherit'],env:{...process.env,VOLUMI_PRONTI:pronti.map(v=>v.v).join(' ')}});
  v.capitoli=[];
  for(const f of fs.readdirSync(D).filter(f=>/\.html$/.test(f)).sort()){let h=leggi(path.join(D,f));const tit=testo(h.match(/<title>(.*?)<\/title>/)[1]);
    const cambia=(a,b)=>{if(!h.includes(a))throw Error(`${v.pagina}/${f}: manca ${a}`);h=h.replace(a,()=>b)};
    h=h.replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]*>/,()=>FONT);
    cambia('<link rel="stylesheet" href="stile.css">',`<link rel="stylesheet" href="stile.css"><link rel="stylesheet" href="../veste.css">${ICONA}`);
    cambia('</head><body>',`</head><body class="pagina">${testa('../')}<div class="sopra"><div><a href="../index.html">Tutti i volumi</a>${f=='index.html'?'':`<a href="index.html">Indice di ${esc(v.titolo)}</a>`}</div></div>`);
    cambia('</footer>',cura+'</footer>');cambia('</body>','<script src="../pagina.js"></script></body>');
    if(f!='index.html')h=h.replace(/<title>(.*?)<\/title>/,()=>`<title>${esc(tit)}, ${esc(v.titolo)}</title>`);
    fs.writeFileSync(path.join(D,f),h);
    if(f=='index.html')continue;
    const cap=f.match(/^cap(\d\d)/),dove=`${v.titolo}${cap?', capitolo '+ +cap[1]:''}`,href=v.pagina+'/'+f;
    if(cap){v.capitoli.push([+cap[1],h.match(/<h1>([\s\S]*?)<\/h1>/)[1],href]);indice.push([tit.replace(/^\d+\. /,''),dove,href]);
      const visti=new Set();
      for(const m of h.matchAll(/<section class="cap" id="([^"]*)"><h2><span class="n">([\d.]+)<\/span> ([\s\S]*?)<\/h2>/g))indice.push([testo(m[3]),`${dove}, sezione ${m[2]}`,`${href}#${m[1]}`]);
      for(const m of h.matchAll(/<section class="st-(?:definition|theorem|proposition|lemma|corollary|example)" id="([^"]*)"><h4>([^<]*) <span class="tt">([\s\S]*?)<\/span><\/h4>/g)){const t=testo(m[3]);if(!visti.has(t)){visti.add(t);indice.push([t,`${dove}, ${m[2].replace(/\.$/,'')}`,`${href}#${m[1]}`])}}}}
}
// i titoli dei capitoli con formule usano SVG con definizioni nella loro pagina: qui diventano testo
const riga=v=>`<article class="vol"><div><h3><a href="${v.pagina}/index.html">${v.titolo}</a></h3><p class="per">${v.per}. Volume ${v.v} di Math 3.0.</p><p>${v.testo}</p><a class="apri" href="${v.pagina}/index.html">Apri il volume</a></div><ol>${v.capitoli.map(([n,t,h])=>`<li><a href="${h}"><span>${n}</span>${esc(testo(t))}</a></li>`).join('')}</ol></article>`;
const attesa=conf.gradi.map(g=>[g.nome,g.volumi.filter(v=>!v.pronto)]).filter(g=>g[1].length);
fs.writeFileSync(OUT+'/index.html',`<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>Libro di matematica con figure interattive</title>
<meta name="claude:search" content="Libro di matematica con figure interattive, in italiano, edizione italiana di Math 3.0: ${pronti.map(v=>v.titolo.toLowerCase()).join(', ')}. Si sfogliano i volumi per capitoli, si cercano gli argomenti, si trascinano punti e cursori nelle figure, si aprono le soluzioni degli esercizi. Bianco, grigio e rosso scuro, con un punto rosso da trascinare su una curva.">
<meta name="description" content="Libro di matematica in italiano con figure interattive, dimostrazioni ed esercizi con soluzioni.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${FONT}
<link rel="stylesheet" href="stile.css"><link rel="stylesheet" href="veste.css"><link rel="stylesheet" href="casa.css">${ICONA}</head><body>
${testa('')}
<main>
<section class="apre"><div class="dentro"><div class="due"><div><h1>Libro di matematica con figure interattive</h1>
<p>Spiegazioni, dimostrazioni ed esercizi con le soluzioni, in italiano. Trascina il punto rosso: è così che funzionano le figure.</p></div>
<div><div class="cerca"><label for="cerca">Cerca un argomento</label><input id="cerca" type="search" autocomplete="off" placeholder="pendenza, seno, sistemi"><ul id="trovati" hidden></ul></div>
<p id="riprendi" hidden></p></div></div></div>
<div class="curva"><svg id="quadro" data-curve="${pronti.map(v=>v.curva).filter(Boolean).join(' ')}"></svg></div></section>
<div class="sotto"><div class="dentro"><p id="dice"></p><div class="scelte" id="scelte" role="group" aria-label="Scegli la curva"></div></div></div>
<section class="pronti"><div class="dentro"><h2>Volumi da leggere</h2>${pronti.map(riga).join('')}</div></section>
<section class="arrivo"><div class="dentro"><h2>Volumi in preparazione</h2><div class="tre">${attesa.map(([g,V])=>`<div><h3>${g}</h3><ul>${V.map(v=>`<li>${v.titolo}</li>`).join('')}</ul></div>`).join('')}</div><p>${conf.resto}</p></div></section>
</main>
<footer><div class="dentro"><h2>Fonte e licenza</h2>${cura}
<p>Traduzione e adattamento di <a href="https://github.com/tamnd/math3-handbook">Math 3.0</a> di Duc-Tam Nguyen (<a href="https://math3.tamnd.com">math3.tamnd.com</a>). Distribuito, come l’originale, con licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">CC BY-NC-SA 4.0</a>: puoi copiarlo e modificarlo citando l’autore, senza scopo commerciale e con la stessa licenza.</p>
<p>Modifiche rispetto all’originale: il testo è tradotto in italiano con l’aiuto dell’IA, molte figure sono rese interattive, la veste grafica è diversa. L’autore dell’originale non ha partecipato a questa edizione.</p></div></footer>
<script src="indice.js"></script><script src="casa.js"></script></body></html>`);
fs.writeFileSync(OUT+'/indice.js','// titolo, posizione, collegamento\nconst INDICE='+JSON.stringify(indice).replace(/\],\[/g,'],\n[')+';\n');
fs.copyFileSync(QUI+'/../comune/stile.css',OUT+'/stile.css');for(const f of['veste.css','casa.css','casa.js','pagina.js'])fs.copyFileSync(path.join(QUI,f),path.join(OUT,f));
fs.writeFileSync(OUT+'/.nojekyll','');
console.log(pronti.map(v=>`${v.titolo}: ${v.capitoli.length} capitoli`).join('\n'),`\n${indice.length} voci nella ricerca`);
