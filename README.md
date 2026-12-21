# Portfolio — Alexandre Barniaudy

Site statique HTML / CSS / JS, responsive (menu burger sous 860 px, navigation dans le header au-dessus).
Ouvre `index.html` dans ton navigateur pour le voir.

## Arborescence

```
index.html                      Accueil
a-propos.html                   Qui suis-je ? + CV vidéo + parcours
realisations.html               Choix Académiques / Professionnelles
realisations-academiques.html   Grille des 6 projets BUT MMI
realisations-pro.html           Grille des 9 contenus ITECOM
contact.html                    Coordonnées (mail, téléphone, CV)
projets/*.html                  Une page par projet
css/style.css                   Tout le style (variables couleurs/polices en haut)
js/main.js                      Burger, bouton retour, animations
images/                         Tes visuels (voir liste ci-dessous)
cv/BARNIAUDY_Alexandre_CV.pdf   Ton CV (bouton « Accéder à mon CV »)
```

## Images

Toutes les images de la maquette Figma sont déjà dans `images/` (accueil, CV vidéo, logos,
vignettes des projets, collage de Rémanence). Pour en changer une, remplace le fichier en gardant
**le même nom**. Si une image manque, un cadre jaune rayé s'affiche à sa place.

Optionnel : pour avoir un collage de 4 images en haut d'une page projet (comme Rémanence),
ajoute `images/projets/<projet>-1.jpg` à `-4.jpg` (`<projet>` = `publicite`, `fascicule`,
`trailer`, `video-educative`). Sans ces fichiers, la vignette du projet s'affiche.

## Liens à compléter

- **Vidéos des projets** (`projets/*.html`) : remplacer le bloc commenté `<!-- VIDÉO … -->` par
  `<div class="video-wrap" id="video"><iframe src="https://www.youtube.com/embed/ID" allowfullscreen></iframe></div>`
  (ajouter `video-wrap--vertical` pour un format 9:16).
- **Textes** : les pages avec un encadré pointillé « ✏️ Description à compléter » attendent ton texte.

## Charte

Jaune `#FFF59C` · Noir `#231F20` · Crème `#FFFCE9` — Titres **Anton**, texte **Century Gothic**
(repli Google Fonts : Questrial).
