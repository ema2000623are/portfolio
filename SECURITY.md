# Politique de sécurité

## Périmètre

Ce dépôt contient un site **statique** (HTML, CSS, JavaScript) publié par GitHub Pages :
<https://ema2000623are.github.io/portfolio/>.

Sont concernés : le code du site, les fichiers de `css/`, `js/`, `assets/` et la configuration
de publication.

Ne sont **pas** concernés : les comptes GitHub et LinkedIn, l'infrastructure de GitHub Pages,
la messagerie électronique et les services tiers.

## Signaler une vulnérabilité

- E-mail : **emadembele56@gmail.com**
- Objet conseillé : `[SECURITY] portfolio — description courte`
- Réponse attendue sous **72 heures**.
- Merci de **ne pas ouvrir d'issue publique** avant correction : une divulgation responsable
  laisse le temps de corriger.

## Mesures en place

- **Content-Security-Policy** stricte posée en balise `meta` : seuls les fichiers du site sont
  autorisés (`script-src 'self'` + hash du script inline), aucun script, style, image ou police
  distante, aucune connexion vers un domaine tiers, aucun formulaire.
- **Aucune dépendance externe** : pas de CDN, pas de bibliothèque tierce, pas de police distante,
  pas de cookie, pas d'analyse d'audience.
- **Rendu par `textContent`** : les textes bilingues ne passent jamais par `innerHTML`, ce qui
  supprime le risque d'injection HTML/JavaScript.
- **Liens externes** en `rel="noopener noreferrer"` (pas de tabnabbing ni de fuite de référent).
- **HTTPS et HSTS** fournis par GitHub Pages.

## Limites connues

GitHub Pages ne permet pas de définir des en-têtes HTTP personnalisés. Les protections qui
exigent un en-tête (`X-Frame-Options`, `X-Content-Type-Options: nosniff`,
`frame-ancestors`) ne peuvent donc pas être ajoutées ici ; `frame-ancestors` est ignoré dans une
balise `meta`. Le risque résiduel de clickjacking reste faible pour un site vitrine sans action
sensible.
