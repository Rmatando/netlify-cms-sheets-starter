/**
 * Apps Script pour recevoir des POST JSON et écrire dans Google Sheets.
 * 1) Créez un nouveau Google Sheet. Notez l'ID (dans l'URL).
 * 2) Allez sur script.google.com > Nouveau projet > Collez ce code.
 * 3) Remplacez SHEET_ID et SHEET_NAME ci-dessous.
 * 4) Publier > Déployer en tant qu'application web > Accessible à "Toute personne disposant du lien".
 * 5) Copiez l'URL du déploiement et collez-la dans GOOGLE_SHEETS_WEBAPP_URL dans app.js.
 */

const SHEET_ID = 'VOTRE_SHEET_ID_ICI';
const SHEET_NAME = 'Responses'; // créez cet onglet

function doPost(e){
  try{
    const body = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    if(!sheet) throw new Error('Feuille introuvable');
    const headers = ['timestamp','name','email','message'];
    if (sheet.getLastRow() === 0) sheet.appendRow(headers);
    const row = [body.timestamp || new Date().toISOString(), body.name || '', body.email || '', body.message || ''];
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  }catch(err){
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
