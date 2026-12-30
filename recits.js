/* Rapports de mission. Chaque phrase part de ce qui s'est réellement passé : lieu, butin, reste, blessure, gens croisés.
   # = prénom du blessé, (e) = accord au féminin, ~ = Il ou Elle */
/* & = « L'équipe », ou le prénom quand une personne est partie seule ; (e) s'accorde avec */
/* première visite, visites suivantes, ce qui a été pris à manger, ce qui a été pris comme matériaux */
const FOUI={
superette:['Le rideau de la réserve était tordu, il a fallu passer dessous à plat ventre.','Les rayons sont vides, il ne reste que la réserve du fond.','Il y avait encore des conserves et du riz sur les palettes du fond.','Quelques étagères ont été démontées pour la tôle.'],
immeuble:['& a fait les étages un par un en frappant à chaque porte avant de l’ouvrir. Presque tout le monde est parti.','& a repris les étages du haut, là où les appartements étaient fermés à clé.','Les placards étaient restés pleins dans plusieurs cuisines.','Des portes et de la tuyauterie en cuivre ont été descendues par l’escalier.'],
garage:['Le portail était cadenassé, & est entré(e) par le bureau. Deux voitures sont encore sur les ponts.','& est retourné(e) dans l’atelier du fond.','Il y avait des barquettes dans le frigo du bureau.','Ce qui tenait encore aux murs a été démonté : profilés, étagères, visserie.'],
pharmacie:['La vitrine était cassée et les médicaments déjà pillés. Personne n’avait pensé au stock du sous-sol.','& est redescendu(e) au sous-sol.','Il restait du lait en poudre et des repas en sachet.','Le comptoir et une partie des étagères ont été démontés.'],
jardins:['Les jardins sont à l’abandon et personne n’a récolté.','& a refait le tour des parcelles.','Des pommes de terre et des poireaux tenaient encore en terre.','Une cabane a été démontée pour ses planches.'],
station:['Les cuves sont vides, & a vérifié. La boutique était restée fermée.','& est revenu(e) avec de meilleurs outils.','Les distributeurs étaient encore pleins de gâteaux et de boîtes.','Une partie de l’auvent a été démontée pour la tôle.'],
zone:['Il a fallu une bonne heure pour faire le tour des bâtiments, presque tous ouverts.','& a pris un autre bâtiment que la dernière fois.','Un supermarché avait encore des palettes entières sur son quai de livraison.','Le magasin de bricolage n’avait pas été vidé.'],
mairie:['Les bureaux ont été fouillés avant vous, pas la salle des fêtes.','& est retourné(e) à la salle des fêtes et dans la cour.','Des colis prévus pour les personnes âgées y étaient empilés.','Les palettes du chantier de toiture étaient encore dans la cour.'],
ecole:['& est passé(e) par la cantine et le gymnase.','& a repris là où la dernière fouille s’était arrêtée.','La cantine avait encore des boîtes de cinq kilos.','Au gymnase, les gradins se démontent bien.'],
lotissement:['& a fouillé les maisons vides, garages compris.','& a terminé les maisons du bout de la rue.','Les congélateurs sont perdus, mais pas les bocaux.','Les garages étaient pleins de planches et d’outils.'],
caserne:['& a fait le tour des remises.','& est retourné(e) dans les remises.','Il restait des rations dans les armoires.','Le matériel le plus lourd a été chargé sur un chariot.'],
ferme:['& a ouvert le grand hangar.','& est retourné(e) au hangar.','Il y avait du grain et des conserves maison.','Des tôles et du grillage étaient stockés au fond.'],
clinique:['& a fait les réserves de la clinique, en laissant ce qui sert aux soins.','& a repris les réserves du rez-de-chaussée.','La cuisine avait encore des plateaux sous vide.','Des lits hors d’usage ont été démontés.'],
gare:['& a ouvert trois wagons de marchandises sur la voie du fond.','& a continué wagon par wagon.','L’un d’eux transportait des conserves.','Les autres étaient chargés de bois et de métal.'],
village:['& a fait le tour des granges à la sortie du bourg.','& a repris la route des granges.','Il y avait du grain en sacs.','Une grange écroulée a fourni des poutres.']};
const VOLE='& a attendu la nuit pour se servir dans la réserve. Au moment de repartir, une lumière s’est allumée à une fenêtre.';
/* repérages : comment ils ont su qu'il y avait du monde */
const REPE={
ecole:'& a longé la cour à la tombée du jour. Une lampe passait d’une fenêtre à l’autre, puis un homme est sorti demander ce qui se passait.',
lotissement:'& est arrivé(e) par le chemin de derrière. Des enfants jouaient dans la rue, une femme les a fait rentrer puis elle est venue voir.',
caserne:'Le projecteur s’est allumé à cent mètres du portail. Quelqu’un a crié de s’arrêter et de donner un nom.',
ferme:'& a suivi le champ labouré jusqu’à la cour. Un homme attendait devant le hangar, avec un chien.',
clinique:'La porte des urgences n’était pas fermée. & est monté(e) vers les bougies et a trouvé un couloir plein de lits.',
gare:'La fumée se voit de loin. & a remonté les voies jusqu’aux wagons, et une dizaine de personnes sont sorties voir qui arrivait.',
village:'& a pris la route du bourg. À l’entrée, deux hommes à vélo ont demandé, assez poliment, de ne pas aller plus loin.'};
/* gens croisés pendant une fouille */
const CROI={
cinq:'Cinq personnes dorment dans la réserve, sur des matelas derrière les palettes. Elles ont regardé la fouille sans rien dire. Elles se servent dans les mêmes magasins que vous, il vaut mieux aller leur parler.',
tessier:'Au troisième étage, un rideau a bougé et l’escalier sentait la soupe. Il y a trois noms sur la sonnette. Personne n’a osé frapper avec les bras chargés.',
nadia:'Une femme et un homme dorment dans une fourgonnette derrière le garage. Elle remontait un moteur posé sur une bâche et n’a pas levé la tête.',
goran:'Un camion immatriculé en Serbie est garé en travers des pompes. Le chauffeur est resté dans sa cabine tout le temps de la fouille, à regarder ce qui partait.'};
/* blessures : ce qui peut arriver à cet endroit */
const ACCI={
superette:['# a voulu redresser le rideau de la réserve et la tôle lui a ouvert la main.','Une étagère mal vidée est tombée sur l’épaule de #.'],
immeuble:['# a raté une marche au cinquième, dans le noir, avec un carton dans les bras.','# s’est ouvert la main en forçant une porte.'],
garage:['Un des ponts est descendu d’un coup et # a eu le pied coincé dessous.','# s’est coupé(e) en tirant une tôle.'],
pharmacie:['# est passé(e) par la vitrine et s’est ouvert l’avant-bras sur le verre.','# a glissé dans l’escalier du sous-sol, qui était inondé.'],
jardins:['# s’est tordu la cheville dans une tranchée cachée par les herbes.','Le toit d’une cabane a cédé et # l’a pris sur l’épaule.'],
station:['La porte blindée a lâché plus vite que prévu et # a pris la barre dans les côtes.','# s’est coupé(e) en ouvrant un distributeur.'],
zone:['# est tombé(e) du quai de livraison en portant une caisse.','Une pile de palettes a basculé et # n’a pas eu le temps de s’écarter.'],
mairie:['Un morceau du plafond est tombé dans la salle des fêtes, sur l’épaule de #.','# a traversé une marche pourrie en montant aux combles.'],
'':['# s’est tordu la cheville sur le chemin du retour.','# a fait une chute en portant une caisse trop lourde.'],
rep:['# s’est tordu la cheville en coupant à travers champs.','# s’est ouvert la jambe en passant un grillage.']};
/* chantiers : comment ça s'est passé */
const BATI={
toit:'L’équipe a remplacé les tôles percées et refait les joints. Il a plu juste après, les seaux sont restés vides.',
cour:'Il a fallu monter la terre sur le toit seau par seau. Les bacs sont en place et semés.',
pelouses:'L’équipe a retourné les pelouses une par une et abattu les clôtures entre les jardins.',
potager:'Les ronces ont pris la moitié du temps. Les rangs sont tracés, semés, et l’arrivée d’eau de pluie fonctionne.',
atelier:'L’établi est monté, les outils sont accrochés au mur et chacun a sa place dessinée au marqueur.',
infirmerie:'La pièce est nettoyée, il y a deux lits, une table haute et une armoire qui ferme à clé.',
etages:'L’équipe a remis des portes, bouché les fenêtres cassées et descendu les gravats. Les chambres sont habitables.',
classe:'Deux salles sont chauffées et rangées. Il reste même des craies.',
pavillons:'L’équipe a repris les toitures du lotissement maison par maison.',
grange:'Le tracteur a redémarré au troisième essai. Le hangar est vidé et la première parcelle est labourée.',
soins:'Le bloc est propre et les lits du premier étage sont prêts.',
halles:'L’équipe a monté des cloisons sous les halles et séparé le stockage des logements.'};
const accord=(t,f)=>t.replaceAll('(e)',f?'e':''),qte=(x,a,b)=>x>=.5?Math.round(x)+' '+(x>=1.5?b:a):'',qtes=(v,k)=>[qte(v,'vivre','vivres'),qte(k,'matériau','matériaux')].filter(Boolean).join(' et ');
const qui=(t,U)=>accord(t.replace(/&/g,(_,p)=>U.length>1?p?'l’équipe':'L’équipe':GENS[U[0]][0]),U.length>1||fem(U[0])).replace(/([.!?] )l’équipe/g,'$1L’équipe');
/* le lieu, le butin, et pourquoi il n'est pas plus gros */
function recitFouille(s,m,pr,v,k){const F=FOUI[m.l],S=s.stock[m.l],reste=qtes(...S),q=qtes(v,k),L=[qui(m.vol?VOLE:F[pr?0:1]+(v>=.5?' '+F[2]:'')+(k>=.5?' '+F[3]:''),m.U)];if(!q)return L.concat('Retour les mains vides, il n’y avait plus rien d’utile.');
const seul=m.U.length<2;return L.concat((m.p.r<1?`${seul?'C’était trop pour une personne seule':'L’équipe n’était pas assez solide pour cet endroit'}, il a fallu abandonner une partie du chargement. `:'')+`Rapporté : ${q}.`+(reste?` Il reste environ ${reste} là-bas.`:' Il n’y a plus rien à prendre là-bas.'))}
/* la blessure : la cause, le contexte, le retour, la durée */
function recitBlesse(s,m,i,z,long){const f=fem(i),T=m.ty=='reperage'?ACCI.rep:ACCI[m.l]||ACCI[''],A=m.U.find(x=>x!=i),il=f?'Elle':'Il';
return accord(T[Math.floor(z*T.length)%T.length].replace(/#/g,GENS[i][0]),f)+(s.gens[i].en<35?` ${il} était déjà à bout de forces en partant.`:'')+(A!=null?` ${GENS[A][0]} l’a ramené${f?'e':''} à l’entrepôt.`:` ${il} est rentré${f?'e':''} sans aide, en marchant lentement.`)+` ${il} ne pourra pas repartir avant ${long?'deux jours':'un jour'}.`}
/* d'où viennent les gens à rencontrer */
const deArt=l=>('de '+ART[l]).replace(/^de les /,'des ').replace(/^de le /,'du ');
function origine(s,k){const d=(s.deco||{})[k],l=RENC[k][0],n=RENC[k][6]>1?'Repérés':'Repéré',par=d&&d.U?' par '+d.U.map(i=>i?GENS[i][0]:'toi').sort((a,b)=>(a=='toi')-(b=='toi')).join(', ').replace(/, ([^,]*)$/,' et $1'):'';return`${n}${d&&d.h?' le jour '+(Math.floor(d.h/24)+1)+par+',':''} pendant ${HAB[l]?'le repérage':'la fouille'} ${deArt(l)}.`}
const decouvrir=(s,k,U)=>{(s.deco=s.deco||{})[k]={h:s.h,U}};
/* un groupe déjà vu qui accepte enfin de discuter */
const PRET={pavillon:['Les familles du lotissement veulent bien discuter','Une femme du lotissement est passée devant l’entrepôt ce matin. Ils avaient refusé de parler quand vous n’étiez qu’une poignée. Maintenant que vous êtes plus nombreux, ils veulent bien vous recevoir.'],soignants:['La clinique veut bien discuter','Un infirmier est venu voir comment on était installés. Il a compté les lits et les gens, puis il a dit que le docteur Nguyen acceptait de nous recevoir.']};
function prets(s){for(const k in PRET)if(s.visites[RENC[k][0]]&&RENC[k][1](s)&&!fini(s,k)&&!(s.deco||{})[k]){(s.deco=s.deco||{})[k]={};s.file.push({t:'mot',par:AVIS[k][0],ti:PRET[k][0],tx:PRET[k][1],ef:'Nouvelle mission : '+RENC[k][2],n:1});return 1}return 0}
