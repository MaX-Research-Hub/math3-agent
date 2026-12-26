// Costruisce il sito con tutti i volumi pronti: una cartella per volume e una pagina iniziale.
// uso: node sito/sito.js HANDBOOK NUMERI OUT [TESTATA.json]
// TESTATA.json (facoltativo): immagine (percorso rispetto al file), alt, curatore, diritti
// LIBRI (variabile d'ambiente, facoltativa): file JSON con i PDF e gli ePub da scaricare, [{"name","size","url"}]
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const [,,HB,NUM,OUT,TES]=process.argv,QUI=__dirname,leggi=f=>fs.readFileSync(f,'utf8');
const copertina=require('./copertine.js');
const CASA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5L12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-6h4v6"/></svg>';
const conf=JSON.parse(leggi(QUI+'/volumi.json')),tes=TES?JSON.parse(leggi(TES)):null;
if(tes)tes.immagine=path.resolve(path.dirname(TES),tes.immagine);
const libri=new Map((process.env.LIBRI?JSON.parse(leggi(process.env.LIBRI)):[]).map(f=>[f.name,f]));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// i pulsanti per scaricare il volume: solo i formati che ci sono
const scarica=v=>{const b=[['pdf','PDF','da stampare'],['epub','ePub','per telefono']].flatMap(([e,n,per])=>{const f=libri.get(`${v.pagina}.${e}`);
  return f?[`<li><a href="${esc(f.url)}" download><strong>${n}</strong> <small>${per}, ${Math.max(.1,f.size/1e6).toLocaleString('it-IT',{maximumFractionDigits:f.size<1e7?1:0})}\u00a0MB</small></a></li>`]:[]});
  return b.length?`<ul class="scarica" aria-label="Scarica ${esc(v.titolo)}">${b.join('')}</ul>`:''};
const FONT='<link href="https://fonts.googleapis.com/css2?family=Cabin:wght@400;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">';
const ICONA=`<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23ac0013'/%3E%3C/svg%3E">`;
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const img=tes&&'testata'+path.extname(tes.immagine);if(tes)fs.copyFileSync(tes.immagine,path.join(OUT,img));
const testa=su=>tes?`<div class="testa"><img src="${su}${img}" width="1200" height="135" alt="${esc(tes.alt)}"></div>`:'';
const cura=tes?[tes.curatore,tes.diritti].filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join(''):'';
// testo semplice di un titolo; le formule diventano la loro scrittura letta
const SEGNI={pi:'π',theta:'θ',alpha:'α',beta:'β',gamma:'γ',delta:'δ',varepsilon:'ε',epsilon:'ε',zeta:'ζ',eta:'η',iota:'ι',kappa:'κ',lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',rho:'ρ',sigma:'σ',tau:'τ',varphi:'φ',phi:'φ',chi:'χ',psi:'ψ',omega:'ω',Gamma:'Γ',Delta:'Δ',Theta:'Θ',Lambda:'Λ',Xi:'Ξ',Pi:'Π',Sigma:'Σ',Phi:'Φ',Psi:'Ψ',Omega:'Ω',aleph:'ℵ',cdot:'·',times:'×',otimes:'⊗',oplus:'⊕',rtimes:'⋊',circ:'∘',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',equiv:'≡',cong:'≅',simeq:'≃',approx:'≈',sim:'∼',in:'∈',subset:'⊂',subseteq:'⊆',cup:'∪',cap:'∩',to:'→',rightarrow:'→',mapsto:'↦',infty:'∞',pm:'±',int:'∫',sum:'∑',prod:'∏',partial:'∂',nabla:'∇',forall:'∀',exists:'∃',neg:'¬',land:'∧',lor:'∨',wedge:'∧',vee:'∨',emptyset:'∅',varnothing:'∅',dots:'…',ldots:'…',cdots:'…',ell:'ℓ',mid:'|',vdash:'⊢',models:'⊨',top:'⊤',bot:'⊥',perp:'⊥',triangle:'△',colon:':',ast:'∗',langle:'⟨',rangle:'⟩'};
const su=t=>[...t].every(c=>'0123456789+-−ni'.includes(c))?[...t].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻ⁿⁱ'['0123456789+-−ni'.indexOf(c)]).join(''):/^.$/u.test(t)?'^'+t:/^[∘]$/.test(t)?'°':`^(${t})`;
const giu=t=>[...t].every(c=>'0123456789+-−aeioxnkmp'.includes(c))?[...t].map(c=>'₀₁₂₃₄₅₆₇₈₉₊₋₋ₐₑᵢₒₓₙₖₘₚ'['0123456789+-−aeioxnkmp'.indexOf(c)]).join(''):'_'+t;
const doppia=c=>({C:'ℂ',H:'ℍ',N:'ℕ',P:'ℙ',Q:'ℚ',R:'ℝ',Z:'ℤ'}[c]||(/[A-Z]/.test(c)?String.fromCodePoint(0x1D538+c.charCodeAt()-65):c));
const formula=t=>{let a;t=t.replace(/\\[,;:! ]|~/g,' ').replace(/\\(?:left|right|big|Big|bigl|bigr|displaystyle)(?![a-zA-Z])/g,'').replace(/\\([a-zA-Z]+)/g,(m,n)=>SEGNI[n]?SEGNI[n]:m).replace(/\^∘|\^\{∘\}/g,'°').replace(/([^\s\\{])\s*\\([{}])/g,'$1$2').replace(/\\\{/g,'⦃').replace(/\\\}/g,'⦄');
  t=t.replace(/\\[dt]?frac\s*(\d)\s*(\d)/g,'$1/$2');
  do{a=t;t=t.replace(/\\mathbb\s*(?:\{([A-Z])\}|([A-Z]))/g,(_,x,y)=>doppia(x||y))
    .replace(/\\(?:mathfrak|mathrm|mathcal|mathbf|mathsf|mathscr|mathit|text|textbf|textrm|operatorname\*?)\s*(?:\{([^{}]*)\}|(\w))/g,(m,x,y,k,z)=>(x??y)+(/^\\(?:operatorname|mathrm)/.test(m)&&/^[A-Za-z\\ℤ-ℿ]/.test(z.slice(k+m.length))?' ':''))
    .replace(/\\(?:overline|bar|hat|widehat|tilde|widetilde|vec)\s*(?:\{([^{}]*)\}|(\w))/g,(_,x,y)=>x??y)
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,'$1/$2').replace(/\\sqrt\[3\]\s*(?:\{([^{}]*)\}|(\w))/g,(_,x,y)=>'∛'+(x??y)).replace(/\\sqrt\s*(?:\{([^{}]*)\}|(\w))/g,(_,x,y)=>'√'+(x??y))
    .replace(/\^\s*(?:\{([^{}\\]*)\}|([^\s{}\\]))/g,(_,x,y)=>su(x??y)).replace(/_\s*(?:\{([^{}\\]*)\}|([^\s{}\\]))/g,(_,x,y)=>giu(x??y))}while(t!=a);
  return t.replace(/\\([a-z]+)/gi,'$1').replace(/[{}\\]/g,'').replace(/⦃/g,'{').replace(/⦄/g,'}')};
const testo=h=>h.replace(/<svg[^>]*aria-label="([^"]*)"[\s\S]*?<\/svg>/g,(_,t)=>formula(t)).replace(/\$([^$]+)\$/g,(_,t)=>formula(t)).replace(/<[^>]*>/g,'').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/'/g,'’').replace(/\s+/g,' ').trim();
const tutti=conf.gradi.flatMap(g=>g.volumi),pronti=tutti.filter(v=>v.pronto),indice=[];
// i volumi non dipendono l'uno dall'altro: se ne costruiscono più insieme, uno per processore
execFileSync('xargs',['-0','-n2',`-P${os.availableParallelism()}`,'sh','-c','exec node "$0" "$1" "$3" "$2" "$4"',QUI+'/../volume.js',HB,NUM],
  {input:pronti.map(v=>v.dir+'\0'+path.join(OUT,v.pagina)+'\0').join(''),stdio:['pipe','ignore','inherit'],env:{...process.env,VOLUMI_PRONTI:pronti.map(v=>v.v).join(' ')}});
for(const v of pronti){const D=path.join(OUT,v.pagina);
  v.capitoli=[];
  for(const f of fs.readdirSync(D).filter(f=>/\.html$/.test(f)).sort()){let h=leggi(path.join(D,f));const tit=testo(h.match(/<title>(.*?)<\/title>/)[1]);
    const cambia=(a,b)=>{if(!h.includes(a))throw Error(`${v.pagina}/${f}: manca ${a}`);h=h.replace(a,()=>b)};
    h=h.replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]*>/,()=>FONT);
    cambia('<link rel="stylesheet" href="stile.css">',`<link rel="stylesheet" href="stile.css"><link rel="stylesheet" href="../veste.css">${ICONA}`);
    cambia('</head><body>',`</head><body class="pagina">${testa('../')}<div class="sopra"><div><a class="home" href="../index.html">${CASA}Home</a>${f=='index.html'?'':`<a href="index.html">Indice di ${esc(v.titolo)}</a>`}</div></div>`);
    if(h.includes('<nav aria-label="Sezioni">'))cambia('<nav aria-label="Sezioni">',`<nav aria-label="Sezioni"><a class="home" href="../index.html" aria-label="Home" title="Home">${CASA}</a>`);
    cambia('</footer>',cura+'</footer>');cambia('</body>','<script src="../pagina.js"></script></body>');
    if(f=='index.html')cambia('</header>',scarica(v)+'</header>');
    if(f!='index.html')h=h.replace(/<title>(.*?)<\/title>/,()=>`<title>${esc(tit)}, ${esc(v.titolo)}</title>`);
    fs.writeFileSync(path.join(D,f),h);
    if(f=='index.html')continue;
    const cap=f.match(/^cap(\d\d)/),dove=`${v.titolo}${cap?', capitolo '+ +cap[1]:''}`,href=v.pagina+'/'+f;
    if(cap){v.capitoli.push([+cap[1],h.match(/<h1>([\s\S]*?)<\/h1>/)[1],href]);indice.push([tit.replace(/^\d+\. /,''),dove,href]);
      const visti=new Set();
      for(const m of h.matchAll(/<section class="cap" id="([^"]*)"><h2><span class="n">([\d.]+)<\/span> ([\s\S]*?)<\/h2>/g))indice.push([testo(m[3]),`${dove}, sezione ${m[2]}`,`${href}#${m[1]}`]);
      for(const m of h.matchAll(/<section class="st-(?:definition|theorem|proposition|lemma|corollary|example)" id="([^"]*)"><h4>([^<]*) <span class="tt">([\s\S]*?)<\/span><\/h4>/g)){const t=testo(m[3]);if(!visti.has(t)){visti.add(t);indice.push([t,`${dove}, ${m[2].replace(/\.$/,'')}`,`${href}#${m[1]}`])}}}}
}
// scaffale: i volumi pronti si vedono di copertina, quelli in preparazione di costa
const libro=v=>{if(!v.pronto)return`<li class="costa"><span>${v.titolo}</span></li>`;const c=copertina(v.v);
  return`<li><a class="libro-c ${c.ramo}" href="${v.pagina}/index.html" title="${esc(v.testo||'')}"><strong>${v.titolo}</strong><small>${v.per}</small>${c.disegno}</a></li>`};
const ancora=g=>g.nome.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ /g,'-');
const ripiano=g=>`<section class="ripiano" id="${ancora(g)}"><h2>${g.nome}</h2><ul class="scaffale">${g.volumi.map(libro).join('')}</ul></section>`;
fs.writeFileSync(OUT+'/index.html',`<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>Libro di matematica con figure interattive</title>
<meta name="claude:search" content="Libro di matematica con figure interattive, in italiano, edizione italiana di Math 3.0: ${pronti.map(v=>v.titolo.toLowerCase()).join(', ')}. Si sceglie un volume dallo scaffale, si cercano gli argomenti, si trascinano punti e cursori nelle figure, si aprono le soluzioni degli esercizi. Libri colorati su scaffali rosso scuro, con un punto rosso da trascinare su una curva.">
<meta name="description" content="Libro di matematica in italiano con figure interattive, dimostrazioni ed esercizi con soluzioni.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${FONT}
<link rel="stylesheet" href="stile.css"><link rel="stylesheet" href="veste.css"><link rel="stylesheet" href="casa.css">${ICONA}</head><body>
${testa('')}
<main>
<section class="apre"><div class="dentro"><div class="due"><div><h1>Libro di matematica con figure interattive</h1>
<p>Spiegazioni, dimostrazioni ed esercizi con le soluzioni, in italiano. Scegli un libro dallo scaffale.</p></div>
<div><div class="cerca"><label for="cerca">Cerca un argomento</label><input id="cerca" type="search" autocomplete="off" placeholder="pendenza, seno, sistemi"><ul id="trovati" hidden></ul></div>
<p id="riprendi" hidden></p></div></div></div></section>
<div class="libreria"><div class="dentro"><div class="gradi">${conf.gradi.map(g=>`<a href="#${ancora(g)}">${g.nome}</a>`).join('')}</div>${conf.gradi.map(ripiano).join('')}<p>I libri grigi sono in preparazione.</p></div></div>
<section class="prova"><div class="dentro"><h2>Prova una figura</h2><p>Trascina il punto rosso: è così che funzionano le figure nei libri.</p></div>
<div class="curva"><svg id="quadro" data-curve="${pronti.map(v=>v.curva).filter(Boolean).join(' ')}"></svg></div></section>
<div class="sotto"><div class="dentro"><p id="dice"></p><div class="scelte" id="scelte" role="group" aria-label="Scegli la curva"></div></div></div>
</main>
<footer><div class="dentro"><h2>Fonte e licenza</h2>${cura}
<p>Traduzione e adattamento di <a href="https://github.com/tamnd/math3-handbook">Math 3.0</a> di Duc-Tam Nguyen (<a href="https://math3.tamnd.com">math3.tamnd.com</a>). Distribuito, come l’originale, con licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">CC BY-NC-SA 4.0</a>: puoi copiarlo e modificarlo citando l’autore, senza scopo commerciale e con la stessa licenza.</p>
<p>Modifiche rispetto all’originale: il testo è tradotto in italiano con l’aiuto dell’IA, molte figure sono rese interattive, la veste grafica è diversa. L’autore dell’originale non ha partecipato a questa edizione.</p></div></footer>
<script src="indice.js"></script><script src="casa.js"></script></body></html>`);
fs.writeFileSync(OUT+'/indice.js','// titolo, posizione, collegamento\nconst INDICE='+JSON.stringify(indice).replace(/\],\[/g,'],\n[')+';\n');
fs.copyFileSync(QUI+'/../comune/stile.css',OUT+'/stile.css');for(const f of['veste.css','casa.css','casa.js','pagina.js'])fs.copyFileSync(path.join(QUI,f),path.join(OUT,f));
fs.writeFileSync(OUT+'/.nojekyll','');
console.log(pronti.map(v=>`${v.titolo}: ${v.capitoli.length} capitoli`).join('\n'),`\n${indice.length} voci nella ricerca`);
