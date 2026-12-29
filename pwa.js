/* Installation hors connexion et mises à jour. La partie en cours n'est jamais touchée par une mise à jour. */
if('serviceWorker'in navigator&&location.protocol!='file:'){let recharge=0;const avait=!!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(avait&&!recharge){recharge=1;location.reload()}});
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{
const proposer=w=>{if(!w||!navigator.serviceWorker.controller||document.getElementById('maj'))return;const b=document.createElement('button');b.id='maj';b.innerHTML='<span>Nouvelle version prête</span><span>Mettre à jour</span>';b.onclick=()=>{r.waiting?r.waiting.postMessage('activer'):location.reload()};document.body.append(b)};
proposer(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>w.state=='installed'&&proposer(w))});
const voir=()=>r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>document.hidden||voir());setInterval(voir,60000)}).catch(()=>{});
navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}
