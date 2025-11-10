// Render year
const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

// Load news from /data/news.json and render cards
async function loadNews(){
  try{
    const res = await fetch('/data/news.json', {cache:'no-store'});
    if(!res.ok) throw new Error('news.json introuvable');
    const data = await res.json();
    const items = Array.isArray(data) ? data : (data.items || []);
    const list = document.getElementById('news-list');
    const tpl = document.getElementById('news-card-tpl');
    list.innerHTML = '';
    items.sort((a,b)=> new Date(b.date) - new Date(a.date));
    for(const it of items){
      const node = tpl.content.cloneNode(true);
      node.querySelector('.title').textContent = it.title;
      node.querySelector('.meta').textContent = new Date(it.date).toLocaleDateString('fr-FR');
      node.querySelector('.body').textContent = it.body;
      list.appendChild(node);
    }
  }catch(e){
    console.warn(e);
    const list = document.getElementById('news-list');
    if(list) list.innerHTML = '<p class="muted">Aucune actu pour le moment.</p>';
  }
}
loadNews();

// CONTACT form: submit to Netlify Forms AND to Google Sheets webhook (Apps Script)
const FORM = document.getElementById('contact-form');
const STATUS = document.getElementById('contact-status');

// 1) Set your Apps Script Web App URL here:
const GOOGLE_SHEETS_WEBAPP_URL = 'PASTE_YOUR_APPS_SCRIPT_WEBAPP_URL_HERE';

async function submitToNetlify(form){
  const data = new FormData(form);
  // Netlify requires urlencoded body
  const params = new URLSearchParams();
  for (const [k,v] of data.entries()) params.append(k, v.toString());
  params.append('form-name', 'contact');
  return fetch('/?no-cache=1', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: params.toString() });
}

async function submitToGoogleSheets(form){
  if (!GOOGLE_SHEETS_WEBAPP_URL.startsWith('https://')) return; // not configured yet
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.timestamp = new Date().toISOString();
  return fetch(GOOGLE_SHEETS_WEBAPP_URL, { method:'POST', mode:'no-cors', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)});
}

FORM?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  STATUS.textContent = 'Envoi en cours…';
  try{
    await Promise.allSettled([
      submitToNetlify(FORM),
      submitToGoogleSheets(FORM)
    ]);
    FORM.reset();
    STATUS.textContent = 'Merci ! Votre message a bien été envoyé.';
  }catch(err){
    console.error(err);
    STATUS.textContent = 'Oups, une erreur s\'est produite.';
  }
});
