// Ricorda l'ultima pagina letta, solo nel browser di chi legge.
try{const p=location.pathname.split('/').slice(-2).join('/');if(/^[\w-]+\/(cap\d\d|inizio|fine)\.html$/.test(p))localStorage.setItem('math3-it-pagina',JSON.stringify({href:p,titolo:document.title}))}catch(e){}
