/* Lieux habités et idées du groupe. Une idée n'existe que si quelque chose la motive. */
const HAB={ecole:'concierge',lotissement:'pavillon',caserne:'pompiers',ferme:'paysans',clinique:'soignants',gare:'cheminots',village:'bourg'},MINP={pavillon:16,soignants:40};
const habite=(s,l)=>{const k=HAB[l];return k&&!s.faits[k]&&!fini(s,k)?k:0};
const QUI={concierge:'le gardien de l’école',pavillon:'les familles du lotissement',pompiers:'les pompiers',paysans:'les Lacoste',soignants:'l’équipe de la clinique',cheminots:'les gens de la gare',bourg:'le bourg',cinq:'les cinq de la supérette',tessier:'les gens du troisième',nadia:'les deux mécaniciens',goran:'le chauffeur du camion'};
/* ce qu'on remarque de loin : qui le dit, quoi */
const LOIN={ecole:[5,'Il y a eu de la lumière à l’école cette nuit, au rez-de-chaussée. Elle s’est déplacée d’une salle à l’autre, comme quelqu’un qui fait une ronde.'],lotissement:[6,'Du linge sèche dans deux jardins du lotissement. Il y a des vêtements d’enfants, des petits.'],caserne:[3,'Un projecteur s’allume tous les soirs à la caserne, à la même heure. Ça veut dire une batterie, et quelqu’un pour la charger.'],ferme:[1,'Un champ a été labouré à la ferme depuis la semaine dernière. Ils ont des semences, et ils savent s’en servir.'],clinique:[1,'On voit des bougies à l’étage de la clinique. S’il reste des soignants, je voudrais le savoir avant qu’on en ait besoin.'],gare:[4,'J’ai compté onze cheminées qui fument au-dessus de la gare. Des wagons chauffés, a priori, donc beaucoup de monde.'],village:[7,'Le bourg sonne encore sa cloche à midi. Des gens qui tiennent un horaire tiennent sans doute aussi des stocks.']};
/* fouilles : ce que chaque lieu a encore d'intéressant */
const MANGER={superette:'La supérette n’a été vidée qu’à moitié. Le rideau de la réserve est tordu, on peut passer dessous.',immeuble:'Dans l’immeuble, la moitié des portes sont encore fermées. Les gens sont partis vite, les placards doivent être pleins.',jardins:'Personne n’a ramassé les pommes de terre des jardins ouvriers. Encore une semaine de pluie et elles sont fichues.',pharmacie:'La pharmacie vendait du lait en poudre et des repas en sachet. C’est mauvais, mais ça tient au corps.',station:'La boutique de la station a trois distributeurs intacts. Il faut juste de quoi les ouvrir.',zone:'Il y a deux supermarchés dans la zone commerciale. C’est loin, mais tout le quartier s’est arrêté avant.',mairie:'La mairie préparait des colis pour les personnes âgées. Avec un peu de chance, ils n’ont jamais été distribués.'};
const RECUP={superette:'On peut démonter les rayonnages de la supérette, c’est de la bonne tôle.',immeuble:'L’immeuble a des portes pleines et de la tuyauterie en cuivre à chaque étage.',garage:'Au garage il reste du profilé, de la visserie et deux ponts à démonter.',pharmacie:'Le comptoir et les étagères de la pharmacie se démontent facilement.',jardins:'Les cabanes des jardins sont en bon bois.',station:'L’auvent de la station, c’est vingt mètres de tôle qui n’attendent que nous.',zone:'Le magasin de bricolage de la zone n’a pas été vidé.',mairie:'La mairie refaisait sa toiture. Les palettes sont encore dans la cour.'};
/* chantiers : qui y tient, pourquoi, quand ça devient utile */
const VEUT={
toit:[3,'J’ai mis des seaux sous les fuites, mais on perd un tiers du dortoir à chaque averse.',s=>s.loge-s.pop<4],
cour:[1,'La cour est en plein soleil et le toit plat supporte des bacs, j’ai vérifié avec '+NOM[3]+'. On mangerait des légumes dans six semaines, et des radis avant.',s=>s.faits.potager&&prodV(s)<conso(s)],
pelouses:[1,'Trente jardins mitoyens, tous en pelouse. C’est exactement ce qu’il nous faut, et la terre est meilleure qu’ici.',s=>s.pop>=20&&prodV(s)<conso(s)],
potager:[1,'On mange ce qu’on trouve, et on trouve de moins en moins près d’ici. La terre des jardins est bonne, je l’ai regardée.',s=>prodV(s)<conso(s)],
atelier:[2,'On travaille à genoux par terre avec trois tournevis. Donne-moi un établi et je fais le même boulot en deux fois moins de temps.',s=>s.pop>=10],
infirmerie:[1,'Pour l’instant je soigne les gens sur une table de cuisine. La prochaine coupure un peu profonde, je n’ai nulle part où la recoudre proprement.',s=>s.pop>=10||s.gens.some(p=>p.hs>s.h||p.en<35)],
etages:[5,'Il y a vingt-six couchages possibles dans l’immeuble. J’ai fait le tour des étages, le gros œuvre tient.',s=>s.loge-s.pop<8],
classe:[4,'On sait tous faire deux ou trois choses, et on ne se les apprend pas. L’école a des salles, des tableaux et du calme.',s=>s.pop>=14],
marche:[6,'Les gens s’échangent des trucs dans l’escalier. Autant le faire devant la supérette, ça ferait venir du monde du quartier.',s=>s.pop>=14],
pavillons:[5,'Le lotissement peut loger soixante-dix personnes si on refait les toitures. On va en avoir besoin.',s=>s.loge-s.pop<14],
grange:[1,'Cinquante places de culture d’un coup, avec un tracteur et un hangar au sec. Les jardins ne suffiront pas.',s=>prodV(s)<conso(s)*1.15],
poste:[4,'La garde dort ici et surveille là-bas. Installée à la caserne, elle verrait tout le quartier.',s=>secu(s)<60],
soins:[1,'L’infirmerie déborde. À la clinique il y a des vrais lits et un bloc.',s=>s.pop>=50],
halles:[3,'La zone, c’est quatre hectares couverts. On peut y loger et y stocker sans rien construire.',s=>s.loge-s.pop<30],
hotel:[4,'On dirige cent personnes depuis un coin d’entrepôt. À la mairie, chaque responsable aurait un bureau et les gens sauraient où aller.',s=>s.pop>=90],
rails:[3,'Une ligne remise en service nous relie à tout le sud. J’ai refait les calculs trois fois, ça tient.',s=>s.pop>=150]};
/* rencontres : un avis pour, une réserve */
const AVIS={
cinq:[2,'Ils sont cinq et ils ont l’air de bosser. Je préfère les avoir avec nous qu’en face dans chaque magasin.',7,'Cinq de plus, ça fait cinq assiettes. Demandons-leur d’abord ce qu’ils ont.'],
tessier:[6,'Il y a une vieille dame là-haut, on ne peut pas faire comme si on n’avait pas vu.',7,'Une seule des trois personnes peut travailler dur. On peut les aider sans forcément les installer ici.'],
nadia:[3,'Elle a remonté un moteur avec des restes. Quelqu’un comme ça, on en a besoin tout de suite.',5,'Lui, je l’ai observé, il a les mains qui tremblent. Pose-leur des questions avant de promettre.'],
goran:[3,'Un semi plein, ça vaut le coup d’aller se présenter.',4,'Il dort dans sa cabine avec la clé sur le contact. Ce n’est pas quelqu’un de tranquille.'],
concierge:[5,'Il y a des enfants là-dedans. Et le gardien connaît le quartier depuis vingt ans.',7,'Quatre des six sont des enfants. Ça ne m’empêche pas d’y aller, mais comptons les rations avant.'],
pavillon:[4,'Dix-neuf personnes, des métiers utiles et un puits. Ce serait la première fois qu’on change vraiment de taille.',7,'Dix-neuf d’un coup, avec beaucoup d’enfants. Regarde bien les vivres avant de signer.'],
pompiers:[5,'Six personnes qui savent monter une garde. On dormirait mieux.',2,'Aubry voudra commander, ça se sent. Il faudra poser les limites dès le début.'],
paysans:[1,'Ils savent quoi semer et quand. Moi je connais la théorie, je n’ai jamais tenu une ferme.',2,'Ils ne quitteront jamais leur ferme. Un échange, oui. Les faire venir, j’y crois moyen.'],
soignants:[1,'Des médecins. On ne retrouvera pas une occasion pareille.',7,'Douze de leurs patients ne pourront pas travailler. Il faut le savoir avant d’y aller.'],
cheminots:[3,'Ils ont un dépôt entier et des gens qui savent faire rouler une machine.',7,'Ils votent tout. On ne pourra pas les diriger comme les autres.'],
bourg:[4,'Cent quarante personnes déjà organisées. On discute d’égal à égal, et ça change notre place dans la région.',3,'Ils ont déjà un maire. On risque de se retrouver avec deux directions qui se marchent dessus.']};
/* ce que rapportent les équipes déjà dehors : on ne redemande pas ce qui est en route */
const enRoute=(s,k,h=1e9)=>s.mis.filter(m=>m.ty=='fouille'&&m.f-s.h<=h).reduce((a,m)=>a+(m.p[k]||0),0);
const nourrit=(s,C)=>/culture/.test(C.eff)&&s.pop>=14&&prodV(s)<conso(s)*.75?1:0;
const avisDe=(s,...L)=>L.find(i=>s.gens[i].co>=25&&!s.gens[i].mis)??L.find(i=>s.gens[i].co>=25)??L[0];
/* renvoie au plus deux cartes : {id, ti, ch:[{par,tx,M,U,p}], contre:[qui,texte]} */
function idees(s){const O=[],ref=id=>(s.rej||{})[id]>s.h,pr=(M,U)=>{const p=prevoir(s,M,U);return{M,U,p}},L=missions(s).map(M=>pr(M,conseil(s,M))).filter(o=>o.U.length&&o.p.r>=.95),e=etape(s);
const aj=x=>{if(x&&x.ch.length&&!ref(x.id)&&O.length<2&&!O.some(o=>o.ch.some(a=>x.ch.some(b=>a.M&&b.M&&a.M.k==b.M.k))))O.push(x)};
const j0=jours(s),rv=enRoute(s,'v',j0*24),j=j0+rv/conso(s),F=L.filter(o=>o.M.ty=='fouille'&&!o.M.vol&&o.p.v>=4).sort((a,b)=>b.p.v-a.p.v),dire=l=>MANGER[l]||`Depuis l’accord, on a accès aux réserves de ${ART[l].replace(/^le /,'__').replace(/^les /,'++')}.`.replace('de __','du ').replace('de ++','des ')+' Autant descendre ce qui reste avant que ça se perde.';
// 1. ce qui presse
const Q=L.filter(o=>o.M.sit&&(!o.M.cout||s.m>=o.M.cout)).sort((a,b)=>a.M.dif-b.M.dif)[0];if(Q)aj({id:'x:'+Q.M.k,ti:Q.M.ti,ch:[{...Q,par:SITU[Q.M.sit].par||4,tx:Q.M.des}]});
// 2. la nourriture, seulement si elle baisse vraiment
if(j<(e?6:5.6)){const A=F[0],ch=[];if(A)ch.push({...A,par:avisDe(s,7,4),tx:dire(A.M.l)});
const T=L.find(o=>o.M.ty=='rencontre'&&HAB[o.M.l]),B=F.filter(o=>o!=A&&A&&(o.p.h<=A.p.h*.8||o.U.length<A.U.length)).sort((a,b)=>b.p.v/b.p.h-a.p.v/a.p.h)[0],V=j<3&&!A&&L.filter(o=>o.M.vol&&o.p.v>=4).sort((a,b)=>b.p.v-a.p.v)[0];
if(V)ch.push({...V,par:avisDe(s,7,3),tx:`Il y a de quoi manger vers ${ART[V.M.l]}, et la réserve n’est pas gardée la nuit. Ce n’est pas très propre, mais on n’a plus grand-chose.`});
if(T&&j<4.5)ch.push({...T,par:avisDe(s,2,6),tx:`Allons voir ${QUI[T.M.k.slice(2)]} et proposons un échange. On a ${ent0(s.m)} matériaux et eux ont peut-être de quoi manger.`});else if(B)ch.push({...B,par:avisDe(s,5,4),tx:dire(B.M.l)+(B.p.h<A.p.h*.8?' On en ramènera moins, mais l’équipe rentre plus tôt.':' On en ramènera moins, mais on garde du monde ici.')});
aj({id:'faim',ti:j<1?'La réserve est presque vide':`Il reste ${rd(j).toString().replace('.',',')} jours de vivres${rv?', retours compris':''}`,ch:ch.slice(0,2)})}
// 3. quelqu'un à bout
{const i=s.gens.map((p,i)=>i).filter(i=>libre(s,i)&&s.gens[i].en<32).sort((a,b)=>s.gens[a].en-s.gens[b].en)[0];if(i!=null&&s.gens.filter((p,k)=>libre(s,k)).length>1){const f=fem(i),par=avisDe(s,...[6,1,5].filter(q=>q!=i));aj({id:'repos'+i,ti:i?`${GENS[i][0]} ne tient plus debout`:'Tu ne tiens plus debout',ch:[{par,repos:i,tx:i?`${f?'Elle':'Il'} dit que ça va, mais ${f?'elle s’est endormie':'il s’est endormi'} en mangeant. Laisse-${f?'la':'le'} dormir avant de ${f?'la':'le'} renvoyer dehors.`:'Tu as relu trois fois la même liste. Va dormir, on se débrouille jusqu’à ce soir.'}]})}}
// 4. un groupe à rencontrer
{const R=L.filter(o=>o.M.ty=='rencontre'&&s.loge-s.pop>=Math.min(6,o.M.arr*.4)&&(j>2.5||o.M.arr<4)).sort((a,b)=>a.M.arr-b.M.arr).find(o=>!ref('r:'+o.M.k));if(R){const k=R.M.k.slice(2),A=AVIS[k],G=GR[k];aj({id:'r:'+R.M.k,ti:(s.ren&&s.ren[k]&&s.ren[k].vu.length?'Retourner voir ':'Aller parler avec ')+(s.ren&&s.ren[k]&&s.ren[k].vu.length?QUI[k]:QUI[k]),ch:[{...R,par:A[0],tx:A[1]}],contre:A[2]!=null?[A[2],A[3]]:0})}}
// 5a. deux chantiers pour les mêmes matériaux
{const C=L.filter(o=>o.M.ty=='chantier'&&!o.M.sit&&o.M.cout<=s.m&&VEUT[o.M.k.slice(2)]&&VEUT[o.M.k.slice(2)][2](s)&&!ref('c:'+o.M.k)).sort((a,b)=>nourrit(s,b.M)-nourrit(s,a.M)||a.M.cout-b.M.cout),a=C[0],b=C.find(o=>o!=a&&a.M.cout+o.M.cout>s.m&&VEUT[o.M.k.slice(2)][0]!=VEUT[a.M.k.slice(2)][0]);if(b){const f=o=>({...o,par:VEUT[o.M.k.slice(2)][0],tx:VEUT[o.M.k.slice(2)][1]});aj({id:'deux',ti:`Des matériaux pour un seul chantier`,ch:[f(a),f(b)]})}}
// 5. un chantier utile, prêt ou bloqué ; rien à dire si les matériaux arrivent déjà
let mr=s.m+enRoute(s,'m');
for(const C of missions(s).filter(M=>M.ty=='chantier'&&!M.sit&&VEUT[M.k.slice(2)]&&VEUT[M.k.slice(2)][2](s)&&!ref('c:'+M.k)).sort((a,b)=>nourrit(s,b)-nourrit(s,a)||a.cout-b.cout)){const n=O.length,W=VEUT[C.k.slice(2)],par=W[0];if(s.m>=C.cout){const o=L.find(o=>o.M.k==C.k);if(o)aj({id:'c:'+C.k,ti:C.ti,ch:[{...o,par,tx:W[1]}]})}else if(mr>=C.cout){mr-=C.cout;continue}else if(s.mis.some(m=>m.ty=='fouille'&&m.p.m>=3&&m.p.m>=m.p.v))continue;else{const mq=C.cout-mr, o=L.filter(o=>o.M.ty=='fouille'&&!o.M.vol&&o.p.m>=3).sort((a,b)=>Math.min(b.p.m,mq)/b.p.h-Math.min(a.p.m,mq)/a.p.h)[0];if(o)aj({id:'c:'+C.k,ti:`Il manque ${Math.ceil(mq)} matériau${Math.ceil(mq)>1?'x':''} pour : ${C.ti.toLowerCase()}`,ch:[{...o,par,tx:W[1]+' '+(RECUP[o.M.l]||`Il y a de quoi en ramener vers ${ART[o.M.l]}.`)}]})}if(O.length>n)break}
{const T=L.find(o=>o.M.k=='g:terres'&&s.m>=o.M.cout),R=L.find(o=>o.M.k=='g:rues'&&s.m>=o.M.cout);if(T&&prodV(s)<conso(s)*1.05)aj({id:'terres',ti:'Produire plus',ch:[{...T,par:1,tx:'On mange plus que ce qu’on fait pousser. Il reste des parcelles en friche derrière la ferme, je préfère les ouvrir maintenant qu’en plein manque.'}]});if(R&&s.loge-s.pop<20)aj({id:'rues',ti:'Loger tout le monde',ch:[{...R,par:5,tx:'Il ne reste presque plus de logements vides. J’ai repéré une rue entière qui peut être remise en état.'}]})}
// 6. des gens repérés au loin
{const o=L.filter(o=>o.M.ty=='reperage').sort((a,b)=>a.M.h-b.M.h).find(o=>!ref('v:'+o.M.l));if(o)aj({id:'v:'+o.M.l,ti:'Il y a quelqu’un vers '+ART[o.M.l],ch:[{...o,par:LOIN[o.M.l][0],tx:LOIN[o.M.l][1]}]})}
if(!O.length&&!s.mis.length){const o=L.filter(o=>o.M.ty=='rencontre'&&!ref('r:'+o.M.k)).sort((a,b)=>a.M.arr-b.M.arr)[0];if(o){const A=AVIS[o.M.k.slice(2)],n=Math.max(0,s.loge-s.pop);aj({id:'r:'+o.M.k,ti:'Aller parler avec '+QUI[o.M.k.slice(2)],ch:[{...o,par:A[0],tx:A[1]}],contre:[A[0]==5?7:5,n?`On n’a que ${pl0(n,'place')}. On peut toujours échanger, ou n’en accueillir qu’une partie.`:'On n’a plus une seule place. Allons-y pour échanger, pas pour recruter.']})}else{const f=L.filter(o=>o.M.ty=='fouille'&&!o.M.vol&&RECUP[o.M.l]&&o.p.m>=6).sort((a,b)=>b.p.m/b.p.h-a.p.m/a.p.h)[0];if(f)aj({id:'mat',ti:'Préparer la suite',ch:[{...f,par:avisDe(s,3,2),tx:RECUP[f.M.l]+' On n’en a pas besoin aujourd’hui, mais personne n’a rien de mieux à faire.'}]})}}
return O}
const ent0=x=>Math.floor(x);
/* ne pas suivre quelqu'un ne coûte rien, sauf si on l'écarte trois fois de suite */
function suivre(s,x,c){for(const o of x.ch)if(o!=c&&o.par!=c.par){const p=s.gens[o.par];p.ign=(p.ign||0)+1;if(p.ign>=3){p.ign=0;note(s,o.par,'Trois avis de suite écartés',{co:-3})}}if(c.par){s.gens[c.par].ign=0;if(x.ch.length>1)note(s,c.par,'Tu as suivi son avis',{co:2})}}
const ecarter=(s,id)=>(s.rej=s.rej||{})[id]=s.h+(id=='faim'?10:30);
