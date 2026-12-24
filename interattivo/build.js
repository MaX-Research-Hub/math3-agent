const fs=require('fs'),path=require('path');
const {mathjax}=require('mathjax-full/js/mathjax.js'),{TeX}=require('mathjax-full/js/input/tex.js'),{SVG}=require('mathjax-full/js/output/svg.js'),{liteAdaptor}=require('mathjax-full/js/adaptors/liteAdaptor.js'),{RegisterHTMLHandler}=require('mathjax-full/js/handlers/html.js'),{AllPackages}=require('mathjax-full/js/input/tex/AllPackages.js');
// uso: node build.js SRC DATI NUMERI OUT
const [,,SRC,DATI,NUM,OUT]=process.argv;
const ad=liteAdaptor();RegisterHTMLHandler(ad);
const svgOut=new SVG({fontCache:'global'}),doc=mathjax.document('',{InputJax:new TeX({packages:AllPackages}),OutputJax:svgOut});
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let nmath=0,errs=[];
const cache={};
function tex(t,display){
  t=t.trim();
  // convenzioni italiane solo in stampa: virgola decimale, punto e virgola tra coordinate decimali
  if(/\d\.\d/.test(t)&&/^\([^()]*, [^()]*\)$/.test(t))t=t.replace(', ',';\\ ');
  t=t.replace(/(\d)\.(\d)/g,'$1{,}$2').replace('\\text{and}','\\text{e}');
  const k=display+t;nmath++;
  if(!cache[k]){let h=ad.innerHTML(doc.convert(t,{display}));if(/data-mml-node="merror"|data-mjx-error/.test(h))errs.push(t);
    cache[k]=h.replace(/^<svg /,`<svg role="img" aria-label="${esc(t)}" `).replace(/ xmlns(:xlink)?="[^"]*"/g,'').replace(/xlink:href/g,'href').replace(/ focusable="false"/,'').replace(/ data-mml-node="[^"]*"/g,'').replace(/ data-c="[^"]*"/g,'').replace(/ role="img" focusable="false"/,'');}
  return cache[k];
}
// numeri ufficiali calcolati da mhb
const num={};for(const v of['S19','S17'])for(const l of fs.readFileSync(`${NUM}/num-${v}.txt`,'utf8').split('\n')){const a=l.split('\t');if(a.length>3)num[a[1]]={v:a[0],k:a[2],n:a[3],own:/07-waves/.test(a[4])}}
const W={definition:'Definizione',theorem:'Teorema',proposition:'Proposizione',lemma:'Lemma',corollary:'Corollario',example:'Esempio',exercise:'Esercizio',figure:'Figura',pitfall:'Attenzione',check:'Verifica se hai capito',proof:'Dimostrazione',solution:'Soluzione',hint:'Suggerimento'};
const rich=JSON.parse(fs.readFileSync(DATI+'/richiami.json')),used=new Set();
const id=l=>l.replace(':','-');
function ref(l){const r=num[l];if(!r)throw Error('ref '+l);const txt=`${W[r.k]} ${r.n}${r.v!='S19'?' di '+r.v:''}`;
  if(r.own)return`<a href="#${id(l)}">${txt}</a>`;if(!rich[l])throw Error('richiamo '+l);used.add(l);return`<button type="button" class="rc" data-r="${id(l)}">${txt}</button>`}
const cites={oconnor2008ro:["O'Connor e Robertson 2008"],dennis2010:['Dennis e Addington 2010'],oconnor1997fo:["O'Connor e Robertson 1997"],fourier1822:['Fourier 1822'],gelfand2001:['Gelfand e Saul 2001'],axler2012:['Axler 2012'],lang1971:['Lang 1971'],maor1998:['Maor 1998']};
// una formula lunga può andare a capo prima di un « = » di primo livello
function spezza(t){if(t.length<48)return[t];const r=[];let d=0,k=0;for(let i=0;i<t.length;i++){if(t.startsWith('\\left',i)&&!t.startsWith('\\left',i-1))d++;if(t.startsWith('\\right',i))d--;if(t[i]=='{'||t[i]=='('&&!/\\left$|\\big$/.test(t.slice(0,i)))d++;if(t[i]=='}'||t[i]==')'&&!/\\right$|\\big$/.test(t.slice(0,i)))d--;if(d==0&&t.startsWith(' = ',i)&&i-k>14){r.push(t.slice(k,i));k=i+1}}r.push(t.slice(k));return r.map((x,i)=>i?'{}'+x:x)}
function inline(s){const m=[];const keep=h=>{m.push(h);return`\u0001${m.length-1}\u0002`};
  s=s.replace(/\$([^$]+)\$/g,(_,t)=>spezza(t).map(x=>keep(`<span class="m">${tex(x,false)}</span>`)).join(' '));
  s=s.replace(/(\d)\.(\d)/g,'$1,$2');
  s=esc(s);
  s=s.replace(/@((?:def|thm|prop|cor|lem|ex|fig|exr|chk):[\w-]*\w)/g,(_,l)=>keep(ref(l)));
  s=s.replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g,'$2').replace(/\[@(\w+)\]/g,(_,c)=>{if(!cites[c])throw Error(c);return`(<a href="#cit-${c}">${cites[c][0].replace("'",'’')}</a>)`});
  s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/'/g,'’');
  // la punteggiatura resta attaccata alla formula
  s=s.replace(/((?:[(«]|&quot;)?\u0001\d+\u0002[)\].,;:?»]+|[(«]\u0001\d+\u0002)/g,'<span class="nb">$1</span>');
  return s.replace(/\u0001(\d+)\u0002/g,(_,i)=>m[+i]);
}
const plain=s=>s.replace(/\$([^$]+)\$/g,'$1');
let ans={},widgets=[];
function blocks(lines){let h='',i=0;
  while(i<lines.length){let l=lines[i];
    if(!l.trim()){i++;continue}
    if(l.startsWith(':::')){const o=l.match(/^::: (\w+) ?([\w:-]*)\s*(?:\((.*)\))?\s*(\{.*\})?$/);if(!o)throw Error(l);let j=i+1;while(lines[j]!==':::')j++;
      h+=box(o[1],o[2],o[3],o[4]||'',lines.slice(i+1,j));i=j+1;continue}
    if(l.startsWith('## ')){h+=`<h3>${inline(l.slice(3))}</h3>`;i++;continue}
    if(l.startsWith('$$')){const t=l.match(/^\$\$(.*)\$\$$/);if(!t)throw Error(l);h+=`<div class="dm">${tex(t[1],true)}</div>`;i++;continue}
    if(l.startsWith('|')){let r=[];while(i<lines.length&&lines[i].startsWith('|'))r.push(lines[i++]);
      // le barre dentro $...$ non separano le celle: qui non ce ne sono
      r=r.map(x=>x.slice(1,-1).split(' | ').map(c=>inline(c.trim())));
      h+=`<div class="scroll"><table><thead><tr>${r[0].map((c,n)=>`<th${n?'':' class="name"'}>${c}</th>`).join('')}</tr></thead><tbody>${r.slice(2).map(x=>`<tr>${x.map((c,n)=>n?`<td>${c}</td>`:`<th class="name">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
    if(/^\d+\. /.test(l)){let r=[];while(i<lines.length&&/^\d+\. /.test(lines[i]))r.push(lines[i++].replace(/^\d+\. /,''));h+=`<ol>${r.map(x=>`<li>${inline(x)}</li>`).join('')}</ol>`;continue}
    if(/^\(a\).* \(b\) /.test(l)&&inExr){h+=`<ul class="parti">${l.split(/ (?=\([b-f]\) )/).map(x=>`<li>${inline(x)}</li>`).join('')}</ul>`;i++;continue}
    h+=`<p>${inline(l)}</p>`;i++}
  return h}
let inExr=false;
const FIG={'fig:wav-opening':'ruota','fig:wav-unwrap':'srotola','fig:wav-sine':'periodo','fig:wav-cosine':'coseno','fig:wav-stretch':'dilata','fig:wav-shift':'sinusoide','fig:wav-tangent':'tangente','fig:wav-tide':'marea'};
const EXTRA={'ex:wav-tone':'suono','ex:wav-wheel':'soglia'};
const wid=w=>{widgets.push(w);return`<div class="w" id="w-${w}" data-w="${w}"></div>`};
function box(k,l,title,attr,body){
  if(k=='figure')return`<figure id="${id(l)}">${wid(FIG[l])}<figcaption><b>Figura ${num[l].n}.</b> ${inline(body.join(' '))}</figcaption></figure>`;
  if(k=='note')return`<details class="doc"><summary>Per i docenti</summary>${blocks(body)}</details>`;
  if(k=='proof')return`<div class="proof"><p class="ph">Dimostrazione</p>${blocks(body)}</div>`;
  const t=title?` <span class="tt">${inline(title)}</span>`:'';
  if(k=='answer'||k=='solution'||k=='hint'){ans[l]=[k,blocks(body)];return''}
  if(k=='exercise'){inExr=true;const b=blocks(body);inExr=false;const a=ans[l];if(!a)throw Error('sol '+l);const lv=+attr.match(/level=(\d)/)[1];
    return`<section class="exr" id="${id(l)}"><h4>Esercizio ${num[l].n} <span class="st" role="img" aria-label="Livello ${lv} su 4">${'★'.repeat(lv)}</span></h4>${b}<details><summary>${W[a[0]]}</summary>${a[1]}</details></section>`}
  if(k=='check'){const a=ans[l];return`<section class="chk" id="${id(l)}"><h4>Verifica se hai capito</h4>${blocks(body)}<details><summary>Risposte</summary>${a[1]}</details></section>`}
  if(k=='pitfall')return`<section class="pit" id="${id(l)}"><h4>Attenzione.${t}</h4>${blocks(body)}</section>`;
  if(!W[k]||!num[l])throw Error(k+' '+l);
  return`<section class="st-${k}" id="${id(l)}"><h4>${W[k]} ${num[l].n}.${t}</h4>${blocks(body)}</section>`+(EXTRA[l]?`<figure class="agg">${wid(EXTRA[l])}<figcaption>Figura aggiunta all’edizione italiana.</figcaption></figure>`:'')}
function file(f){const s=fs.readFileSync(path.join(SRC,f),'utf8'),m=s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);return{t:m[1].match(/title: "?(.*?)"?$/m)[1],l:m[2].split('\n')}}
blocks(file('solutions.md').l);nmath=0;
let html='';const S=[['inizio','index.md'],['grafici','01-wav-graphs.md'],['ampiezza','02-wav-stretch.md'],['sfasamento','03-wav-shift.md'],['tangente','04-wav-tangent.md'],['modelli','05-wav-models.md'],['note','notes.md'],['riepilogo','summary.md'],['esercizi','exercises.md']];
const parts={},nav=[];
S.forEach(([a,f],n)=>{const x=file(f);let b=blocks(x.l);
  if(f=='04-wav-tangent.md'){const mark='A sinistra di ';const p=b.indexOf('<p>'+mark);if(p<0)throw Error('asintoto');b=b.slice(0,p)+`<figure class="agg">${wid('asintoto')}<figcaption>Figura aggiunta all’edizione italiana. Segue la dimostrazione: scegli una soglia ${`<span class="m">${tex('M',false)}</span>`} e guarda quanto deve essere stretta la striscia attorno all’asintoto.</figcaption></figure>`+b.slice(p)}
  if(f=='notes.md'){}
  parts[a]=b;const lab=n>0&&n<6?`${n}. ${x.t}`:x.t;if(n)nav.push(`<a href="#${a}">${n<6?x.t:x.t}</a>`);
  if(n)html+=`<section class="cap" id="${a}"><h2>${n<6?`<span class="n">7.${n}</span> `:''}${inline(x.t)}</h2>${b}</section>`;});
// l'apertura: la figura 7.1 va nella testata
let intro=parts.inizio;const fm=intro.match(/<figure id="fig-wav-opening">[\s\S]*?<\/figure>/)[0];intro=intro.replace(fm,'');
const chiuse=[...used].map(l=>`<template id="r-${id(l)}"><b>${W[num[l].k]} ${num[l].n}${num[l].v!='S19'?' di S17 (Funzioni e grafici)':' (Capitolo '+num[l].n.split('.')[0]+')'}.</b> ${inline(rich[l])}</template>`).join('');
let defs=ad.outerHTML(svgOut.fontCache.getCache()).replace(/ data-c="[^"]*"/g,'');
if(errs.length)throw Error('TeX: '+errs.join(' | '));
let t=fs.readFileSync(DATI+'/template.html','utf8');
const put=(k,v)=>{if(!t.includes(k))throw Error(k);t=t.replace(k,()=>v)};
put('<!--NAV-->',nav.join(''));put('<!--FIG1-->',fm);put('<!--INTRO-->',intro);put('<!--BODY-->',html);put('<!--RICH-->',chiuse);put('<!--DEFS-->',`<svg style="position:absolute;width:0;height:0" aria-hidden="true">${defs}</svg>`);put('/*JS*/',fs.readFileSync(DATI+'/figure.js','utf8'));
fs.writeFileSync(OUT,t);console.log('formule',nmath,'KB',Math.round(t.length/1024),'widget',widgets.join(' '));
