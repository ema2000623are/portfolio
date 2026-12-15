# Portfolio — Emanuel Tienka Dembélé

Page personnelle unique, **bilingue français / anglais**. Thème sombre néon, entièrement en CSS :
aucune image, aucune police distante, aucun CDN.

**Site en ligne :** <https://ema2000623are.github.io/portfolio/>

![Aperçu du portfolio](assets/og.jpg)

---

## Sommaire

- [Profil](#profil)
- [Stack](#stack)
- [Structure](#structure)
- [Fonctionnalités](#fonctionnalités)
- [Accessibilité & performance](#accessibilité--performance)
- [Contact](#contact)

---

## Profil

Étudiant en Licence 3 Génie informatique à l'Université Bazo (Bamako, Mali).
Centres d'intérêt : cybersécurité, développement web sur mesure, réseaux.

Projet de fin d'études : **MaliPhish**, un système de protection contre le phishing adapté au
contexte malien (arnaques Mobile Money, signalement communautaire, sensibilisation bilingue
français / bambara).

## Stack

| Couche | Choix |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS3 (variables, grid, animations), thème personnalisé |
| Interactions | JavaScript vanilla (aucune bibliothèque) |
| Hébergement | GitHub Pages |
| Partage | Open Graph + Twitter Card, image 1200 × 630 |

## Structure

```
portfolio/
├── index.html           → page unique, contenu FR + EN dans les mêmes balises
├── css/
│   └── style.css        → design complet (tokens, grille, responsive, impression)
├── js/
│   └── main.js          → bascule FR/EN, animations, menu mobile
├── assets/
│   └── og.jpg           → image d'aperçu pour les réseaux sociaux (1200 × 630)
├── .well-known/
│   └── security.txt     → canal de signalement standardisé
├── SECURITY.md          → politique de sécurité et de divulgation
├── robots.txt           → indexation ouverte aux moteurs de recherche
├── .nojekyll            → désactive le traitement Jekyll de GitHub Pages
└── README.md
```

## Fonctionnalités

- **Bilingue FR / EN** : chaque texte porte `data-fr` et `data-en`, la langue choisie est mémorisée
  dans le navigateur. Aucun rechargement, aucune dépendance.
- **Responsive** : d'un téléphone de 320 px à un écran large, avec menu mobile.
- **Bilingue sans JavaScript** : le contenu reste intégralement lisible en français sans JS.
- **Version imprimable** : `Ctrl+P` produit une feuille sobre (fond blanc, sans navigation),
  utilisable comme portfolio papier.
- **Aperçu de partage** : balises Open Graph complètes, image 1200 × 630 optimisée.

## Accessibilité & performance

- Navigation clavier complète, lien d'évitement, `aria-current` sur la section active.
- Contrastes vérifiés, `:focus-visible` visible sur tous les éléments interactifs.
- Animations désactivées si le système demande `prefers-reduced-motion`.
- Poids total ≈ 70 Ko de code ; aucune requête réseau tierce.

## Sécurité

- Content-Security-Policy stricte en `meta` : aucun script, style, image ou police distante.
- Aucune dépendance externe, aucun cookie, aucune analyse d'audience.
- Traductions rendues avec `textContent` (pas d'injection HTML), liens externes en
  `rel="noopener noreferrer"`.
- Signaler une vulnérabilité : voir [SECURITY.md](SECURITY.md) ou écrire à
  <emadembele56@gmail.com>.

## Contact

- E-mail : [emadembele56@gmail.com](mailto:emadembele56@gmail.com)
- GitHub : [@ema2000623are](https://github.com/ema2000623are)
- LinkedIn : [Emanuel Tienka Dembélé](https://www.linkedin.com/in/emanuel-tienka-dembele-744836385/)

---

## Note d'utilisation

Le code est publié à titre de référence. Les textes, le nom et l'identité visuelle sont personnels :
merci de ne pas les réutiliser tels quels.
