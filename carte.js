/* La ville en 3D. Décors : Kenney, CC0. */
const Carte=(()=>{
const N=48,C=24,b64=(s,T)=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new T(a.buffer)};
let R,S,K,el,inst={},tuiles=[],lum,zoom=9,cible=9,cx=C,cy=C,tx=C,ty=C,anim=0,cb=()=>{},eau;
const h=(x,y)=>{let n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
const route=(x,y)=>{const a=(x%6)==4,b=(y%6)==4;return a||b?[a,b]:0};
/* teintes des façades : mur, second mur, toit */
const PAL=[['#c8704a','#ecd9b4','#7a7772'],['#e9d6b2','#c8704a','#a9512f'],['#d9a55c','#8f4f3a','#86837d'],['#8ea3a8','#e2cfae','#5b6068'],['#eee3cf','#7f97a0','#b35c3a'],['#b98a6a','#d9c39a','#6b6a69'],['#93a083','#eadfc8','#8a5a44']],
TYPES={'23,23':'centre','17,29':'pav','17,23':'barres','5,35':'pav','35,23':'zone','35,35':'zone','11,23':'champs','23,29':'zone','17,17':'pav','29,29':'centre','23,35':'centre','11,11':'barres','29,17':'pav','29,23':'centre','23,17':'centre'};
const NV={kA:7,kB:7,kC:7,kD:7,kE:5,kF:7,kG:5,kH:7,'building-small-a':7,'building-small-b':7,'building-small-c':5,'building-small-d':7,'building-garage':3};
const dims=m=>{const b=BATIS[m];return b?[b.w,b.h,b.V||1]:[1,1,NV[m]||1]};
let G;
function poser(x,y,m,v=0,a=0,force){let[w,H]=dims(m);if(a&1)[w,H]=[H,w];const c=[];for(let j=0;j<H;j++)for(let i=0;i<w;i++){const k=(y+j)*N+x+i;if(x+i<0||y+j<0||x+i>=N||y+j>=N||(!force&&G[k]))return 0;c.push(k)}
for(const k of c){const o=G[k];if(o&&o.c)o.c.forEach(q=>{G[q]=0;if(!c.includes(q))G[q]={x:q%N,y:q/N|0,m:'pavement',a:0,v:0,c:[q]}})}
if(/^k[A-H]$/.test(m))G.sol.push([x,y]);const e={x:x+(w-1)/2,y:y+(H-1)/2,m,v:v%dims(m)[2],a,c};c.forEach(k=>G[k]=e);return 1}
function plan(poi){G=Array(N*N).fill(0);G.sol=[];const plus=[];
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const r=route(x,y),g=h(x,y);if(r){const[v,u]=r;poser(x,y,v&&u?'road-intersection':g>.86?'road-straight-lightposts':'road-straight',0,v?0:1);if(!(v&&u)&&h(x*5,y*3)>.88){const s=g>.43?.17:-.17;plus.push({x:x+(v?s:0),y:y+(v?0:s),m:'voiture',v:(g*97|0)%4,a:v?0:1,dec:1})}}}
for(let j=-1;j<8;j++)for(let i=-1;i<8;i++){const X=6*i+5,Y=6*j+5,d=Math.hypot(X+2-C,Y+2-C),q=h(X+3,Y*2+1);let t=TYPES[X+','+Y]||(d>23?(q<.35?'champs':q<.6?'parc':'pav'):d<13?(q<.3?'centre':q<.6?'pav':q<.8?'barres':q<.9?'zone':'parc'):(q<.4?'pav':q<.58?'barres':q<.75?'zone':q<.88?'parc':'champs'));
const p=(u,v,m,a=0)=>poser(X+u,Y+v,m,h(X+u*3+1,Y+v*7)*89|0,a),R=(u,v,k=0)=>h(X*2+u+k*13,Y*3+v-k*7),choix=(L,r)=>L[Math.floor(r*L.length)%L.length],bord=(u,v)=>v==4?0:u==4?1:v==0?2:u==0?3:-1;
if(t=='barres'){if(q*10%1<.5){p(0,0,'barre',0);p(4,0,'tour');p(1,2,'barre');p(0,4,'residence');p(3,4,'residence')}else{p(0,0,'barre',1);p(2,0,'barre',1);p(4,1,'barre',1);p(0,4,'tour');p(2,4,'residence')}}
if(t=='zone'){p(0,0,'hangar',2);p(2,0,'atelier',2);p(4,0,'cuves');p(0,2,'hangar');p(3,2,'atelier');p(0,4,'hangar');p(2,4,'bureaux');p(3,4,'hangar')}
if(t=='parc'){p(1,1,'stade');p(3,3,'pavement-fountain')}
if(t=='champs'&&q>.1){p(4,4,'pav3')}
for(let v=0;v<5;v++)for(let u=0;u<5;u++){const g=R(u,v),b=bord(u,v),l=R(u,v,1);let m;
if(t=='centre'){if(b>=0){if(l<.13&&(b==0||b==2)&&u<4&&p(u,v,'residence',b))continue;m=g<.07?'ruine':g<.13?'parking':g<.2?'grass-trees':choix(['kA','kF','kC','building-small-a','kE','kB','building-small-b','kG','kD','building-small-d','kH','kA','building-small-c','kB','bureaux'],R(u,v,2))}else m=choix(['grass-trees','pavement','building-garage','parking','grass-trees-tall','potager'],g)}
else if(t=='pav'){if(b>=0)m=g<.1?'grass-trees':g<.15?'ruine':choix(['pav1','pav2','pav3'],R(u,v,2));else m=choix(['grass-trees','potager','grass','grass-trees-tall','grass'],g)}
else if(t=='barres')m=choix(['parking','grass-trees','grass','grass-trees-tall','grass'],g);else if(t=='zone')m=choix(['parking','pavement','grass','parking','cuves'],g);
else if(t=='champs')m=(v+(q*10|0))%5==4?'grass-trees':'champ';else m=choix(['grass','grass-trees','grass-trees-tall','grass'],g);
if(t=='champs'&&m=='champ'){poser(X+u,Y+v,m,(q*30|0)+(v>1?1:0),0);continue}p(u,v,m,Math.max(0,b))}}
poi.forEach(o=>(o.m||[]).forEach(([dx,dy,m,v,a])=>poser(o.x+dx,o.y+dy,m,v||0,a||0,1)));
return[...new Set(G)].filter(Boolean).concat(plus,G.sol.filter(([x,y])=>/^k[A-H]$/.test(G[y*N+x].m)).map(([x,y])=>({x,y,m:'pavement',v:0,a:0,dec:1})))}
/* moteur 3D : taille fixe, et remise en route plus légère si le téléphone coupe la carte */
let niv=0,mort=0,soleil=null;
function creer(){const c=document.createElement('canvas');c.style.cssText='width:100%;height:100%;display:block';R=new THREE.WebGLRenderer({canvas:c,antialias:niv<1,powerPreference:'low-power'});R.setPixelRatio(Math.min([1.5,1.25,1][Math.min(2,niv)],devicePixelRatio||1));R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=niv<2;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;el.prepend(c);mort=0;c.addEventListener('webglcontextlost',e=>{e.preventDefault();if(mort)return;mort=1;setTimeout(relancer,350)})}
function relancer(){if(document.hidden)return;const vieux=R;niv++;try{if(soleil&&soleil.shadow.map){soleil.shadow.map.dispose();soleil.shadow.map=null}creer();vieux.domElement.remove();document.getElementById('plat')?.remove();try{vieux.dispose()}catch(e){}S.traverse(o=>{if(o.material)o.material.needsUpdate=true});taille()}catch(e){R=vieux;mort=1;if(niv<6)setTimeout(relancer,1500*niv)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&R)mort?relancer():rendre()});
// sans 3D, le jeu continue avec les seules étiquettes
function sans3d(){const c=document.createElement('canvas');R={domElement:c,getPixelRatio:()=>1,setSize(){},render(){},dispose(){},forceContextLoss(){},info:{render:{}}};mort=1;const m=document.createElement('p');m.id='plat';m.textContent='La carte 3D ne démarre pas dans ce navigateur. Le reste du jeu fonctionne.';el.prepend(m)}
function init(node,poi){el=node;try{creer()}catch(e){sans3d()}
S=new THREE.Scene();S.background=new THREE.Color('#1a2130');S.fog=new THREE.Fog('#1a2130',30,95);K=new THREE.PerspectiveCamera(28,1,1,400);
S.add(new THREE.HemisphereLight('#9fb4d8','#5a4a42',2));const L=new THREE.DirectionalLight('#ffd2a1',3.1);L.position.set(C-22,26,C+10);L.target.position.set(C,0,C);soleil=L;L.castShadow=true;L.shadow.mapSize.set(1536,1536);Object.assign(L.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:90});L.shadow.bias=-.0012;L.shadow.normalBias=.03;S.add(L,L.target);
const sol=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshLambertMaterial({color:'#2c3530'}));sol.rotation.x=-Math.PI/2;sol.position.set(C,-.02,C);sol.receiveShadow=true;S.add(sol);
tuiles=plan(poi);
const M=new THREE.MeshLambertMaterial({vertexColors:true}),par={};tuiles.forEach((t,i)=>(par[t.m+'#'+t.v]=par[t.m+'#'+t.v]||[]).push(i));
const cache={},li=c=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]};
for(const cle in par){const[m,vv]=cle.split('#'),g=new THREE.BufferGeometry();
if(BATIS[m]){const o=BATIS[BATIS[m].o?m:cle].o;g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.setIndex(o.ix)}
else{const o=MODELES[m];if(!cache[m]){const p=b64(o.p,Int16Array),f=new Float32Array(p.length);for(let i=0;i<p.length;i++)f[i]=p[i]/10000;cache[m]={p:new THREE.BufferAttribute(f,3),n:new THREE.BufferAttribute(b64(o.n,Int8Array),3,true),i:new THREE.BufferAttribute(b64(o.i,Uint16Array),1),c:b64(o.c,Uint8Array),m:o.m&&b64(o.m,Uint8Array)}}
const e=cache[m];let c=e.c;if(e.m){c=c.slice();const K3=PAL[+vv].map(li);for(let i=0;i<e.m.length;i++)if(e.m[i]){const w=K3[e.m[i]-1],l=e.c[i*3]*2;for(let j=0;j<3;j++)c[i*3+j]=Math.min(255,w[j]*l)}}
g.setAttribute('position',e.p);g.setAttribute('normal',e.n);g.setIndex(e.i);g.setAttribute('color',new THREE.BufferAttribute(c,3,true))}
const I=new THREE.InstancedMesh(g,M,par[cle].length),q=new THREE.Object3D();par[cle].forEach((id,k)=>{const t=tuiles[id];t.k=k;t.I=I;q.position.set(t.x,0,t.y);q.rotation.y=t.a*Math.PI/2;q.scale.set(1,/^(k[A-H]|building|tour|barre|bureaux)/.test(m)?.86+h(t.x*3,t.y)*.4:1,1);q.updateMatrix();I.setMatrixAt(k,q.matrix);I.setColorAt(k,new THREE.Color(1,1,1))});I.frustumCulled=false;I.castShadow=!m.startsWith('road')&&!/^(grass|pavement|parking|champ|stade)$/.test(m);I.receiveShadow=true;S.add(I);inst[cle]=I}
const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d'),gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,214,140,1)');gr.addColorStop(.25,'rgba(255,180,90,.55)');gr.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=gr;c.fillRect(0,0,64,64);
lum=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({map:new THREE.CanvasTexture(cv),size:1.7,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.8}));lum.frustumCulled=false;S.add(lum);
taille();new ResizeObserver(taille).observe(el);gestes()}
function taille(){W=el.clientWidth||1;HH=el.clientHeight||1;const L=R.domElement,p=R.getPixelRatio();if(L.width!=Math.floor(W*p)||L.height!=Math.floor(HH*p))R.setSize(W,HH,false);K.aspect=W/HH;K.updateProjectionMatrix();rendre()}
/* territoire : liste de [x,y,rayon] ; ce qui est tenu est éclairé, le reste s'éteint avec la distance */
function territoire(Z){const P=[],col=new THREE.Color();tuiles.forEach(t=>{let d=99;for(const[x,y,r]of Z)d=Math.min(d,Math.max(0,Math.hypot(t.x-x,t.y-y)-r));const e=d<=0?1.5:Math.max(.36,.8-d*.05),k=d<=0?0:Math.min(1,.35+d*.08);col.setRGB(e*(1.12-k*.42),e*(1.02-k*.28),e*(.92+k*.1));t.I.setColorAt(t.k,col);if(d<=0&&!t.dec&&(/^(building|k[A-H]$|pav\d|barre|tour|residence|bureaux)/.test(t.m)||t.m=='road-straight-lightposts')&&h(t.x*7,t.y*5)>.35)P.push(t.x+(h(t.x,9)-.5)*.5,t.m=='building-garage'?.5:.45+h(t.y,t.x)*.5,t.y+.45)});for(const m in inst)inst[m].instanceColor.needsUpdate=true;lum.geometry.dispose();lum.geometry=new THREE.BufferGeometry();lum.geometry.setAttribute('position',new THREE.Float32BufferAttribute(P,3));rendre()}
const ZMIN=4,ZMAX=34,bz=z=>Math.max(ZMIN,Math.min(ZMAX,z)),bp=p=>Math.max(3,Math.min(N-4,p));let W=1,HH=1,anc=null,vit=null,P=new Map(),prise=null,t0=0;
function camera(){const a=.86;K.position.set(cx+Math.sin(.72)*Math.cos(a)*zoom*2.6,Math.sin(a)*zoom*2.6,cy+Math.cos(.72)*Math.cos(a)*zoom*2.6);K.lookAt(cx,0,cy);K.updateMatrixWorld()}
function rendre(){if(!R)return 0;camera();if(mort)return cb();S.fog.near=zoom*2.9;S.fog.far=zoom*4.1+22;R.render(S,K);return cb()}
// point du sol sous un point de l'écran
const w3=typeof THREE!='undefined'?new THREE.Vector3():0;function sol(px,py){w3.set(px/W*2-1,1-py/HH*2,.5).unproject(K).sub(K.position);const k=-K.position.y/w3.y;return[K.position.x+w3.x*k,K.position.z+w3.z*k]}
function caler(px,py,g){camera();const q=sol(px,py),nx=cx+g[0]-q[0],ny=cy+g[1]-q[1];cx=tx=bp(nx);cy=ty=bp(ny);return cx!=nx||cy!=ny}
const doigts=()=>{const L=[...P.values()];if(L.length<2)return{x:L[0][0],y:L[0][1],d:0};const[a,b]=L;return{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1]))}};
function saisir(){if(!P.size){prise=null;return}const f=doigts();camera();prise={g:sol(f.x,f.y),d:f.d,z:zoom}}
function boucle(t){anim=0;const dt=Math.min(50,t0?t-t0:16);t0=t;let encore=0;
if(prise&&P.size){const f=doigts(),x0=cx,y0=cy;if(f.d&&prise.d)zoom=cible=bz(prise.z*prise.d/f.d);if(caler(f.x,f.y,prise.g)){camera();prise.g=sol(f.x,f.y);prise.z=zoom;prise.d=f.d}const k=Math.min(1,dt/45);vit=vit||[0,0];vit[0]+=((cx-x0)/dt-vit[0])*k;vit[1]+=((cy-y0)/dt-vit[1])*k;encore=1}
else{if(vit){cx=tx=bp(cx+vit[0]*dt);cy=ty=bp(cy+vit[1]*dt);const k=Math.exp(-dt/230);vit[0]*=k;vit[1]*=k;if(Math.hypot(...vit)<zoom*.00004)vit=null;else encore=1}
const f=1-Math.exp(-dt/95);if(Math.abs(cible-zoom)>.004*zoom){zoom+=(cible-zoom)*f;encore=1}else zoom=cible;if(anc)caler(anc.x,anc.y,anc.g);else if(Math.abs(tx-cx)+Math.abs(ty-cy)>.004){cx+=(tx-cx)*f;cy+=(ty-cy)*f;encore=1}if(zoom==cible)anc=null}
if(rendre())encore=1;if(encore)go();else t0=0}
const go=()=>{if(!anim)anim=requestAnimationFrame(boucle)};
function vise(x,y,z,sec){vit=anc=null;tx=bp(x);ty=bp(y);if(z)cible=bz(z);if(sec){zoom=cible;cx=tx;cy=ty;rendre()}else go()}
function zoomer(k,px=W/2,py=HH/2){vit=null;camera();anc={x:px,y:py,g:sol(px,py)};tx=cx;ty=cy;cible=bz(cible*k);go()}
const v=typeof THREE!='undefined'?new THREE.Vector3():0;function ecran(x,y,H=.9){v.set(x,H,y).project(K);return[(v.x+1)/2*W,(1-v.y)/2*HH,v.z]}
/* gestes : un doigt déplace, deux doigts zooment et déplacent, deux appuis rapprochent. Ils marchent aussi en partant d'une étiquette. */
function gestes(){let dep=0,o=null,tap=0,tp=null;const pos=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
el.addEventListener('pointerdown',e=>{if(e.target.closest('[data-z]')||e.button>0)return;const p=pos(e);if(!P.size){dep=0;o=p}else dep=1;vit=anc=null;tx=cx;ty=cy;cible=zoom;P.set(e.pointerId,p);if(P.size>2)P.delete(P.keys().next().value);saisir();if(dep)for(const i of P.keys())try{el.setPointerCapture(i)}catch(x){}});
el.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=pos(e);P.set(e.pointerId,p);if(!dep){if(Math.hypot(p[0]-o[0],p[1]-o[1])<7)return;dep=1;try{el.setPointerCapture(e.pointerId)}catch(x){}saisir()}go()});
const fin=e=>{if(!P.delete(e.pointerId))return;if(P.size){saisir();return}prise=null;if(!dep){vit=null;const p=pos(e),n=performance.now();if(!e.target.closest('button')&&e.type=='pointerup'){if(n-tap<320&&Math.hypot(p[0]-tp[0],p[1]-tp[1])<34){zoomer(.55,...p);tap=0}else{tap=n;tp=p}}}else{if(performance.now()-t0>70)vit=null;go()}};
el.addEventListener('pointerup',fin);el.addEventListener('pointercancel',fin);
el.addEventListener('click',e=>{if(dep&&!e.target.closest('[data-z]')){e.stopPropagation();e.preventDefault()}},true);
el.addEventListener('wheel',e=>{e.preventDefault();zoomer(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*(e.ctrlKey?.01:.004)),...pos(e))},{passive:false})}
return{zoomer,perdre:()=>R.forceContextLoss(),poids:()=>Object.fromEntries(Object.entries(inst).map(([k,I])=>[k,[I.count,Math.round(I.geometry.index.count/3*I.count)]])),info:()=>({...R.info.render,zoom,cible,cx,cy}),init,territoire,vise,ecran,rendre,surRendu:f=>cb=f}})();
