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
Dossier à publier : `dist/urbanz-festival/browser`

## Contenu à modifier
Tout le contenu (textes, programme, artistes, tarifs, images) est dans :
`src/app/data/content.ts`

## Images
Les images sont dans `public/images/`. Remplacez un fichier par une autre photo en gardant le même nom (ou mettez à jour le chemin dans `content.ts`).

## Déploiement Netlify (URL stable)
- Build command: `npm run build`
- Publish directory: `dist/urbanz-festival/browser`
- Nom du site: `urbanz-festival`
- URL finale: https://urbanz-festival.netlify.app

## QR code (après mise en ligne)
```powershell
npm run qr -- https://urbanz-festival.netlify.app
```
Génère `qr-urbanz.png` et `qr-urbanz.svg`.

## Notes
- Site one-page, navigation par ancres.
- `meta robots noindex` (accès par QR uniquement).
- Projet académique, événement fictif.
