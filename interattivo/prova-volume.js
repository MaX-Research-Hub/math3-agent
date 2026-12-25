// uso: node prova-volume.js CARTELLA_SITO [CARTELLA_IMMAGINI]
// Apre ogni pagina, muove ogni cursore e ogni punto, e segnala errori, "NaN" e pagine più larghe dello schermo.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const S=path.resolve(process.argv[2]),I=process.argv[3];
(async()=>{const b=await chromium.launch(),err=[];
  // una pagina con tutte le figure, anche quelle dei capitoli non ancora tradotti
  const ids=[...fs.readFileSync(S+'/figure.js','utf8').matchAll(/^(?:\{.*?)?(?:const .*?;)?(?:figura|piano|foglio|geo|dividi|forma|macchina|ragna|molt|graf|largo|doppia|perc|tabella|cento|due|reg|semi|pari|tempo|strati|dadi|pia|cpia|tab2|quad|dis|onda|spazio|proie|[IFR])\('([\w-]+)'/gm)].map(m=>m[1]).concat([...fs.readFileSync(S+'/figure.js','utf8').matchAll(/;(?:figura|piano|foglio|geo|dividi|forma|macchina|ragna|molt|graf|largo|doppia|perc|tabella|cento|due|reg|semi|pari|tempo|strati|dadi|pia|spazio|proie|[IFR])\('([\w-]+)'/g)].map(m=>m[1])).filter((x,i,a)=>a.indexOf(x)==i);
  fs.writeFileSync(S+'/_prova.html',`<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="stile.css"><main>${ids.map(i=>`<div class="cap"><figure><div class="w" id="w-${i}"></div></figure></div>`).join('')}</main><script src="base.js"></script><script src="figure.js"></script>`);
  for(const w of[1280,375]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>err.push(w+' '+e.message));
    await p.route(/^https?:/,r=>r.abort());
    for(const f of fs.readdirSync(S).filter(f=>/\.html$/.test(f))){await p.goto('file://'+S+'/'+f);await p.waitForTimeout(150);
      const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)err.push(`${w} ${f} largo +${o}`);
      const rotti=await p.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(i=>i&&!document.getElementById(i)));if(rotti.length)err.push(f+' ancore '+[...new Set(rotti)].join(' '));
      const e=await p.evaluate(()=>{const R=[],chk=(w,x)=>{const h=w.querySelector('.tela').innerHTML+w.querySelector('.let').textContent;if(/NaN|undefined|Infinity/.test(h))R.push(w.id+' '+x)};
        for(const w of document.querySelectorAll('.w')){if(!w.querySelector('.let')){R.push(w.id+' vuota');continue}chk(w,'inizio');
          for(const i of w.querySelectorAll('input')){const v=i.value;for(let k=0;k<=12;k++){i.value=+i.min+(i.max-i.min)*k/12;i.dispatchEvent(new Event('input',{bubbles:true}));chk(w,i.id+'='+i.value)}i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))}
          const t=w.querySelector('.tela');if(t.tabIndex==0)for(const k of['ArrowLeft','ArrowUp','n','ArrowRight','ArrowDown','ArrowDown','n','ArrowUp','ArrowUp'])for(let z=0;z<3;z++){t.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));chk(w,k)}}for(const w of document.querySelectorAll('.w'))for(const b of w.querySelectorAll('.bt button'))for(let k=0;k<2;k++){b.click();chk(w,b.textContent)}return R});
      err.push(...e.map(x=>`${w} ${f} ${x}`))}
    if(I){fs.mkdirSync(I,{recursive:true});await p.goto('file://'+S+'/_prova.html');await p.waitForTimeout(200);for(const i of ids){await p.locator('#w-'+i).screenshot({path:`${I}/${w}-${i}.png`})}}
    await p.close()}
  fs.unlinkSync(S+'/_prova.html');console.log(ids.length,'figure;',err.length?[...new Set(err)].slice(0,40).join('\n'):'nessun errore');await b.close()})();
