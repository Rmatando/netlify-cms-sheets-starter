# Starter Netlify (HTML/CSS/JS) + Netlify CMS + Netlify Forms + Google Sheets

## Déploiement
1. Poussez ce dossier dans un repo GitHub/GitLab.
2. Sur Netlify : **New site from Git** > connectez votre repo > branche `main`.
3. Dans **Identity** : activer Identity et **Enable Git Gateway**. Invitez votre email comme Admin.
4. Accédez à `/admin/` pour vous connecter au CMS.

## Actualités
- Dans le CMS : **Actualités** > **Liste des actus** > ajoutez des articles et publiez.
- Le fichier `data/news.json` est mis à jour (format `{"items":[...]}`) et le front l’affiche automatiquement.

## Formulaire Contact
- Déjà configuré pour **Netlify Forms** (anti-spam possible, notifications).
- Pour **Google Sheets** :
  - Créez un Google Sheet, un Apps Script (voir `apps-script/Code.gs`), remplacez `SHEET_ID` et `SHEET_NAME`.
  - Déployez l’**Application web** (accès: toute personne disposant du lien).
  - Copiez l’URL de déploiement dans `app.js` à la constante `GOOGLE_SHEETS_WEBAPP_URL`.

## Local
- Optionnel : `npm i -g netlify-cli` puis `netlify dev`.
