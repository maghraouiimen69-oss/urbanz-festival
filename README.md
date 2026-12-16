# URBAN''Z — Site web (Angular)

Projet dans : `C:\Users\gu4ng\Desktop\application`

## Lancer en local
```powershell
cd "$env:USERPROFILE\Desktop\application"
npm install
npm start
```
Ouvrir http://localhost:4200 (test local uniquement, pas pour le QR).

## Build (déploiement)
```powershell
npm run build
```
Dossier de build : `dist/urbanz-festival/browser`

## Contenu à modifier
Tout le contenu (textes, programme, artistes, tarifs, images) est dans :
`src/app/data/content.ts`

## Images
Les images sont dans `public/images/`. Remplacez un fichier par une autre photo en gardant le même nom (ou mettez à jour le chemin dans `content.ts`).

## Déploiement GitHub Pages
- Repo : `urbanz-festival`
- Workflow : `.github/workflows/deploy.yml` (déjà créé)
- Dans GitHub : **Settings > Pages > Source = GitHub Actions**
- Le workflow règle automatiquement `--base-href=/<nom-du-repo>/`

URL finale (stable, à utiliser dans le QR) :
`https://VOTRE-UTILISATEUR.github.io/urbanz-festival/`

## QR code (après mise en ligne)
```powershell
npm install
npm run qr -- https://VOTRE-UTILISATEUR.github.io/urbanz-festival/
```
Génère `qr-urbanz.png` et `qr-urbanz.svg`.

## Notes
- Site one-page, navigation par ancres.
- `meta robots noindex` (accès par QR uniquement).
- Projet académique, événement fictif.
