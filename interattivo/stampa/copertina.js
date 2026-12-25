// La copertina di un volume in PDF (A4) e in PNG (per l'ePub), con il logo, il titolo e il disegno dello scaffale.
// uso: node stampa/copertina.js S14 OUT
// Fondo bianco e linee: si stampa bene anche in bianco e nero, senza consumare inchiostro.
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const [,,V,OUT]=process.argv,SITO=path.join(__dirname,'../sito'),leggi=f=>fs.readFileSync(f,'utf8');
const v=JSON.parse(leggi(SITO+'/volumi.json')).gradi.flatMap(g=>g.volumi).find(v=>v.v==V);
if(!v)throw Error('volume '+V+' assente in volumi.json');
const tes=JSON.parse(leggi(SITO+'/testata/testata.json')),ed=leggi(__dirname+'/edizione.yaml');
const campo=k=>ed.match(new RegExp(`^${k}: (.*)$`,'m'))[1];
const {ramo,disegno}=require('../sito/copertine.js')(V);
const COLORI={funzioni:'#17599c',algebra:'#8a5600',geometria:'#1d6b45',dati:'#5e3aa0'};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const logo='data:image/png;base64,'+fs.readFileSync(path.join(SITO,'testata',tes.immagine)).toString('base64');
const html=`<!DOCTYPE html><html lang="it"><meta charset="utf-8"><style>
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0}
body{width:210mm;height:297mm;padding:16mm 18mm 18mm;display:flex;flex-direction:column;background:#fff;color:#232122;font-family:Cabin,"Gill Sans",sans-serif;--c:${COLORI[ramo]||COLORI.algebra}}
.logo{width:174mm;display:block}
h1{font-size:${v.titolo.length>24?44:54}pt;line-height:1.05;font-weight:700;margin-top:20mm;text-wrap:balance}
.per{font-size:20pt;margin-top:5mm;color:#4a4748}
svg{flex:1;min-height:0;width:100%;margin:12mm 0;overflow:visible;fill:none;stroke:var(--c);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fi{stroke-width:.8;stroke:#8b8788}.pt{fill:#ac0013;stroke:none}.pi{fill:var(--c);fill-opacity:.18;stroke:none}
.serie{font-size:20pt;font-weight:600;line-height:1.25;border-top:1.2mm solid #ac0013;padding-top:6mm}
.or{font-kerning:none;font-size:15pt;margin-top:3mm}.cu{font-size:12.5pt;margin-top:3mm;color:#4a4748;line-height:1.35}
</style><body><img class="logo" src="${logo}"><h1>${esc(v.titolo)}</h1><p class="per">${esc(v.per)}</p>${disegno}
<p class="serie">${esc(campo('serie'))}</p><p class="or">${esc(campo('originale'))}</p><p class="cu">${esc(tes.curatore)}</p></body></html>`;
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const b=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
  const p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:2});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
  await p.pdf({path:`${OUT}/${V}.pdf`,preferCSSPageSize:true,printBackground:true,pageRanges:'1'});
  await p.screenshot({path:`${OUT}/${V}.png`,clip:{x:0,y:0,width:794,height:1123}});await b.close()})();
