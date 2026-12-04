# Yuri Henrique — Portfolio personnel (Quadros Web)

[English](README.md) | [Português](README.pt.md) | [Deutsch](README.de.md) | **Français**

Portfolio personnel développé en HTML5, CSS3 et JavaScript natif, présentant mon parcours de l'analyse opérationnelle vers le développement back-end, des projets détaillant le problème et les décisions techniques, ainsi qu'une interface trilingue (PT, EN, DE).

**Accès en ligne :** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)

## Aperçu

![Page d'accueil et parcours du portfolio dans la mise en page Quadros Web](docs/images/portfolio-desktop.png)
*Fenêtre d'accueil et parcours professionnel dans la mise en page rétro Quadros Web.*

![Grille interactive des technologies et section formation](docs/images/portfolio-tech-flags.png)
*Grille cliquable de technologies liée aux projets, plus la formation et les cours.*

## Pourquoi j'ai créé ce projet

Plutôt que d'utiliser un modèle générique ou un framework lourd pour une page personnelle statique, j'ai voulu concevoir mon portfolio (`Quadros Web`) de zéro en m'inspirant de l'esthétique des pages personnelles classiques du web d'origine.

L'objectif était de rassembler l'essentiel au même endroit : mon parcours de l'analyse opérationnelle et logistique vers le back-end, des projets présentés par le problème réel résolu et les choix techniques retenus, des technologies cliquables renvoyant vers des réalisations concrètes, et une prise en charge complète en portugais, anglais et allemand.

## Choix techniques

- **HTML5, CSS3 et JavaScript natif :** Aucune dépendance externe et aucun bundler, servi directement sur GitHub Pages (avec `.nojekyll`) pour un chargement instantané.
- **Traduction centralisée dans `i18n.js` :** Un dictionnaire unique couvre le portugais, l'anglais et l'allemand sur l'ensemble des sections et des modales, sélectionnable depuis la barre supérieure, les drapeaux cliquables ou le paramètre `?lang=` (avec mémorisation dans `localStorage`).
- **Drapeaux sur `<canvas>` HiDPI et icônes à 60fps :** Trois drapeaux en tissu animés (`BR`, `UK`, `DE`) dessinés sur `<canvas>` HiDPI et 8 icônes technologiques (`java`, `sql`, `git`, `html`, `css`, `spring`, `docker`, `ia`) animées via `requestAnimationFrame`, avec bouton de pause et respect automatique de `prefers-reduced-motion`.
- **Modales natives accessibles (`<dialog>`) :** Les étapes du parcours et les cartes de technologies ouvrent des éléments `<dialog>` natifs avec restauration du focus clavier et repli sûr.
- **Identité visuelle 100 % vectorielle :** Le sceau calligraphique octogonal `YH` (`logo-yh.svg`, `logo-yh-escura.svg` et `favicon.svg`) est entièrement écrit en SVG vectoriel afin de rester net à toute résolution.

## Structure du projet

```text
brito-yuri/
├── index.html           # Structure sémantique, sections, icônes SVG et modales <dialog>
├── styles.css           # Système visuel Quadros Web, grille responsive et règles de mouvement
├── i18n.js              # Traductions PT / EN / DE centralisées et données des modales
├── app.js               # Changement de langue, modales, drapeaux canvas HiDPI et boucle 60fps
├── logo-yh.svg          # Sceau calligraphique YH (fond clair)
├── logo-yh-escura.svg   # Sceau calligraphique YH (barre de titre sombre)
├── favicon.svg          # Favicon vectoriel
├── favicon-32.png       # Repli PNG du favicon
├── apple-touch-icon.png # Icône d'écran d'accueil iOS
└── .nojekyll            # Désactive Jekyll sur GitHub Pages
```

## Accéder en ligne et exécuter en local

- **En ligne :** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)
- **En local :** Ouvrir `index.html` directement dans le navigateur ou démarrer un serveur HTTP local (recommandé pour la mise à jour propre du paramètre `?lang=` dans l'URL) :

```bash
git clone https://github.com/briito-yuri/brito-yuri.git
cd brito-yuri
python3 -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000` dans le navigateur.
