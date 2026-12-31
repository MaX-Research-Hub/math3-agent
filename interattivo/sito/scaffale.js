// Lo scaffale dei libri.
{
// scaffale: se il telefono ingrandisce il testo, i titoli devono restare dentro le copertine: prima si allargano i libri, poi si rimpicciolisce il titolo; l'altezza segue il libro più alto
const lib=document.querySelector('.libreria'),libri=[...lib.querySelectorAll('.libro-c')],alto=e=>e.getBoundingClientRect().height;
const coste=[...lib.querySelectorAll('.costa span')];
const fuori=()=>libri.some(b=>{const r=document.createRange();r.selectNodeContents(b.firstElementChild);return r.getBoundingClientRect().right>b.getBoundingClientRect().right-3});
function scaffale(){const S=lib.querySelectorAll('.scaffale');lib.classList.remove('larghi');lib.style.removeProperty('--s');for(const s of S)s.style.removeProperty('--a');
  if(fuori())lib.classList.add('larghi');for(let s=.95;s>.5&&fuori();s-=.05)lib.style.setProperty('--s',s);
  const serve=Math.ceil(Math.max(...coste.map(c=>{const r=document.createRange();r.selectNodeContents(c);return alto(r)+16>alto(c)?(alto(r)+24)/.82:0}),...libri.map(b=>{const c=getComputedStyle(b),d=b.querySelector('svg');return parseFloat(c.paddingTop)+parseFloat(c.paddingBottom)+[...b.children].reduce((t,e)=>t+(e==d?d.getBoundingClientRect().width*.66+10:alto(e)),0)})));
  const a=parseFloat(getComputedStyle(S[0]).getPropertyValue('--a'));if(serve>a)for(const s of S)s.style.setProperty('--a',serve+'px')}
let largo=0;const guarda=new ResizeObserver(()=>{if(lib.clientWidth!=largo){largo=lib.clientWidth;scaffale()}});guarda.observe(lib);document.fonts.ready.then(scaffale);
}
