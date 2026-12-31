// Filtri delle sezioni: scuola, argomento e, nei problemi, livello. La scelta resta finché si tiene aperta la scheda.
{
const F={},chiave='filtri '+location.pathname,schede=[...document.querySelectorAll('.schede>li')],libri=[...document.querySelectorAll('.lib')];
try{Object.assign(F,JSON.parse(sessionStorage.getItem(chiave)))}catch(e){}
const passa=e=>(!F.g||e.dataset.g==F.g)&&(!F.r||e.dataset.r==F.r),stelle=n=>'★'.repeat(n);
const tenuti=E=>F.l?E.filter(e=>e[2]==F.l):E;
function riempi(d){const p=d.dataset.p,box=d.lastElementChild;box.replaceChildren();if(!d.open)return;
  for(const[n,t,f,E]of PROBLEMI[p]){const T=tenuti(E);if(!T.length)continue;const s=document.createElement('section'),h=document.createElement('h3'),ul=document.createElement('ul');h.textContent=n?`${n}. ${t}`:t;
    for(const[num,id,l]of T){const li=document.createElement('li'),a=document.createElement('a'),st=document.createElement('small');a.href=`${p}/${f}#${id}`;a.textContent=num+' ';st.textContent=stelle(l);a.setAttribute('aria-label',`Esercizio ${num}, livello ${l} su 4`);a.append(st);li.append(a);ul.append(li)}
    s.append(h,ul);box.append(s)}}
function agg(){let n=0;
  for(const b of document.querySelectorAll('.filtro button'))b.setAttribute('aria-pressed',(F[b.parentElement.dataset.f]||'')==b.dataset.v);
  for(const s of schede){s.hidden=!passa(s);n+=!s.hidden}
  for(const d of libri){const c=PROBLEMI[d.dataset.p].reduce((t,k)=>t+tenuti(k[3]).length,0);d.hidden=!passa(d)||!c;n+=!d.hidden;d.querySelector('summary small').textContent=c+(c==1?' esercizio':' esercizi');riempi(d)}
  for(const g of document.querySelectorAll('.gruppo'))g.hidden=!g.querySelector('.lib:not([hidden])');
  document.querySelector('.vuoto').hidden=n>0}
for(const b of document.querySelectorAll('.filtro button'))b.addEventListener('click',()=>{F[b.parentElement.dataset.f]=b.dataset.v;try{sessionStorage.setItem(chiave,JSON.stringify(F))}catch(e){}agg()});
for(const d of libri)d.addEventListener('toggle',()=>riempi(d));
agg();
}
