/* Prénoms du groupe */
const NOM=['Jérémy','Gautier','Maxime','Thomas','Mathieu','Alix','Coralie','Clément'];
const deN=i=>(/^[aeiouyhâàéèêëîïôöûü]/i.test(NOM[i])?'d’':'de ')+NOM[i];
/* deux lettres différentes pour chacun, quels que soient les prénoms */
const INI=(()=>{const pris=[];return NOM.map(n=>{const L=[...n.replace(/[^\p{L}]/gu,'')];let r=n.slice(0,2);for(let k=1;k<L.length;k++){const t=L[0].toUpperCase()+L[k].toLowerCase();if(!pris.includes(t)){r=t;break}}pris.push(r);return r})})();
