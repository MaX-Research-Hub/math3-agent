// Fotografa le figure delle sezioni «Applicazioni» e «Problemi interattivi»: disegno SVG senza scritte e titolo, in anteprime.json.
// uso: node sito/anteprime.js SITO_COSTRUITO (poi si ricostruisce il sito). Si rilancia quando cambia sezioni.json o una di queste figure.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const S=path.resolve(process.argv[2]),b=await chromium.launch(),R={},err=[];
  const L=['applicazioni','problemi-interattivi'].flatMap(d=>fs.readdirSync(path.join(S,d)).map(f=>d+'/'+f));
  await Promise.all([0,1,2,3].map(async k=>{const p=await b.newPage({viewport:{width:372,height:800}});await p.route(/^https?:/,r=>r.abort());p.on('pageerror',e=>err.push(p.url()+' '+e.message));
    for(let i=k;i<L.length;i+=4){await p.goto('file://'+S+'/'+L[i]);
      const r=await p.evaluate(()=>{const w=document.querySelector('.w'),s=w.querySelector('.tela svg');if(!s)return null;const c=s.cloneNode(true);c.querySelectorAll('text,title,desc,[data-tap],.zona').forEach(e=>e.remove());
        for(const a of['width','height','role','aria-label','style'])c.removeAttribute(a);c.setAttribute('aria-hidden','true');c.removeAttribute('tabindex');c.querySelectorAll('[tabindex],[role],[aria-label]').forEach(e=>['tabindex','role','aria-label'].forEach(a=>e.removeAttribute(a)));
        const pre=w.dataset.k.replace(/\W/g,'-');c.querySelectorAll('[id]').forEach(e=>e.id=pre+e.id);
        return[w.dataset.k,{testo:w.querySelector('.wt').textContent,svg:c.outerHTML.replace(/url\(#/g,'url(#'+pre).replace(/href="#/g,'href="#'+pre).replace(/(\d+\.\d)\d+/g,'$1')}]});
      if(r)R[r[0]]=r[1];else err.push(L[i]+' vuota')}}));
  await b.close();fs.writeFileSync(__dirname+'/anteprime.json','{\n'+Object.keys(R).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify(R[k])).join(',\n')+'\n}\n');
  console.log(Object.keys(R).length,'anteprime',err.join('\n'))})();
