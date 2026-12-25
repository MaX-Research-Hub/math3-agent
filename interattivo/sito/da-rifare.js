// Elenca i volumi pronti con il PDF o l'ePub mancante o vecchio, una riga ciascuno: CODICE PAGINA FIRMA
// uso: node sito/da-rifare.js HANDBOOK STATO.json
// STATO.json contiene le firme dell'ultima costruzione, {"pagina":"firma"}. La firma cambia quando cambiano il testo del volume,
// le sue figure, la sua cartella interattiva, la copertina o gli strumenti di stampa. Le due cartelle devono essere repository git.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),{createHash}=require('crypto');
const [,,HB,STATO]=process.argv,QUI=__dirname,QUA=path.resolve(QUI,'../..'),leggi=f=>fs.readFileSync(f,'utf8');
const copertina=require('./copertine.js');
const albero=(dir,p)=>{try{return execFileSync('git',['-C',dir,'rev-parse','--verify','-q',`HEAD:${p}`],{encoding:'utf8'}).trim()}catch{return''}};
const stato=JSON.parse(leggi(STATO));
const strumenti=['mhb','tex','web','filters','uv.lock','interattivo/stampa','interattivo/sito/testata'].map(p=>albero(QUA,p));
for(const v of JSON.parse(leggi(QUI+'/volumi.json')).gradi.flatMap(g=>g.volumi).filter(v=>v.pronto)){
  const raccolta=path.join(QUI,'..',v.v,'libro.json'),c=fs.existsSync(raccolta)?JSON.parse(leggi(raccolta)):{};
  const da=c.fonti?[...new Set(c.fonti.map(x=>x.da))]:[c.da||v.dir];
  const testi=da.map(d=>{const t=albero(HB,`i18n/it/${d}`),cod=d.split('-')[0];if(!t)throw Error(`${v.v}: manca i18n/it/${d}`);
    return[t,...[`content/${d}`,`i18n/it/figs/${cod}`,`figs/${cod}`].map(p=>albero(HB,p))]});
  const parti=[strumenti,testi,albero(HB,'i18n/it/strings.yaml'),[v.v,...(c.figure||[])].map(d=>albero(QUA,`interattivo/${d}`)),copertina(v.v),v.titolo,v.pagina];
  const firma=createHash('sha256').update(JSON.stringify(parti)).digest('hex').slice(0,16);
  if(stato[v.pagina]!==firma)console.log(v.v,v.pagina,firma)}
