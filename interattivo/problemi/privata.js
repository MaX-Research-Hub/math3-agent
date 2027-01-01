// Una pagina sola con i problemi di uno o più volumi, per una prova privata. uso: node problemi/privata.js S14,S18,S19 OUT.html
// Con più volumi i problemi sono divisi in gruppi e l'indirizzo comincia con il volume: #S18-curva-12.
const fs=require('fs'),path=require('path'),[,,V,OUT]=process.argv,D=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),VV=V.split(','),SITO='https://max-research-hub.github.io/matematica/';
const tutti=JSON.parse(D('../sito/volumi.json')).gradi.flatMap(g=>g.volumi),conf=VV.map(v=>tutti.find(x=>x.v==v)),N=VV.reduce((n,v)=>n+require('./'+v+'.js').problemi.length,0),titoli=conf.map(c=>c.titolo).join(', ');
const unisci=`{const C=${JSON.stringify(Object.fromEntries(conf.map(c=>[c.v,[c.titolo,SITO+c.pagina+'/']])))};window.PROBLEMI_I={v:'${VV.join('-')}',problemi:TUTTI.flatMap(V=>V.problemi.map(p=>({...p,id:V.v+'-'+p.id,tasti:p.tasti||V.tasti,gruppo:C[V.v][0],libro:C[V.v][1]})))}}`;
// base.js misura quanto il telefono ingrandisce il testo (--z): qui basta quel pezzo
const zoom=`{const f=()=>{const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg'),t=document.createElementNS(NS,'text');s.style.cssText='position:absolute;visibility:hidden';t.style.font='16px Arial';t.textContent='mmmm';s.append(t);document.body.append(s);const c=document.createElement('canvas').getContext('2d');c.font='16px Arial';const z=t.getComputedTextLength()/c.measureText('mmmm').width;s.remove();if(z>1.02)document.documentElement.style.setProperty('--z',z.toFixed(3))};f()}`;
fs.writeFileSync(OUT,`<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>Problemi interattivi</title>
<meta name="claude:search" content="${N} problemi interattivi di matematica per il liceo: ${titoli}. Lo studente scrive la risposta, riceve una correzione che spiega l’errore, apre aiuti graduali o lavora un passo alla volta; i dati cambiano a ogni prova.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Cabin:wght@400;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">
<style>
${D('../comune/stile.css')}
${D('../sito/veste.css')}
${D('problemi.css')}
.intro{background:var(--verde);color:#fff;padding:clamp(22px,4vw,40px) max(16px,5vw)}.intro>*{max-width:760px;margin-inline:auto}.intro h1{font-size:clamp(32px,5.4vw,48px);margin-bottom:6px}.intro p{font-size:18px;line-height:1.5;margin-block:0}
main{padding:20px max(16px,5vw) 48px}main>*{max-width:none}
</style></head><body>
<header class="intro"><h1>Problemi interattivi</h1><p>${titoli}</p></header>
<main><div id="problemi" data-titolo="Problemi interattivi" data-libro="${SITO+conf[0].pagina}/"></div></main>
<footer><p>Problemi scritti a partire ${VV.length>1?'dai libri':'dal libro'} ${conf.map(c=>`<a href="${SITO+c.pagina}/index.html">${c.titolo}</a>`).join(', ')}, edizione italiana di <a href="https://math3.tamnd.com">Math 3.0</a> di Duc-Tam Nguyen. Licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">CC BY-NC-SA 4.0</a>.</p></footer>
<script>${zoom}</script>
<script>
${D('motore.js')}</script>
<script>
const TUTTI=[];</script>
${VV.map(v=>`<script>
${D(v+'.js')}TUTTI.push(PROBLEMI_I);</script>`).join('\n')}
<script>
${VV.length>1?unisci:''}</script>
<script>
${D('pagina.js')}</script></body></html>`);
