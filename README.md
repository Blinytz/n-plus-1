# N+1

Jeu de gestion dans une ville en 3D. HTML, CSS et JavaScript sans étape de compilation. S'installe sur le téléphone et fonctionne hors connexion.

- `moteur.js` : règles, missions, temps
- `nego.js` : rencontres et discussions
- `idees.js` : avis du groupe, lieux habités
- `decisions.js`, `situations.js` : dilemmes et crises
- `carte.js`, `batis.js`, `actifs.js` : ville 3D
- `ecrans.js` : interface
- `noms.js` : prénoms du groupe
- `pwa.js`, `sw.js` : installation et mises à jour

Avant chaque envoi : `outils/version.sh`, sinon les téléphones ne voient pas la nouvelle version.
Simulation d'équilibrage : `node outils/simulation.js`.

## Éléments tiers

Bâtiments Kenney et KayKit (CC0), three.js (MIT), icônes Phosphor (MIT), police Manrope (OFL).
