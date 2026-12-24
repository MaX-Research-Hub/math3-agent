// Richiami degli altri capitoli
{const pop=document.getElementById('pop'),cor=pop.querySelector('div');let da;
const chiudi=()=>{pop.hidden=true;da&&da.focus({preventScroll:true});da=null};
document.addEventListener('click',e=>{const b=e.target.closest('.rc');if(b){da=b;cor.replaceChildren(document.getElementById('r-'+b.dataset.r).content.cloneNode(true));pop.hidden=false;pop.querySelector('button').focus({preventScroll:true})}else if(!pop.hidden&&(!e.target.closest('#pop')||e.target.closest('#pop button')))chiudi()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!pop.hidden)chiudi()})}
