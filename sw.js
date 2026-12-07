// Service worker: installeerbaar + offline, maar ALTIJD de nieuwste versie tonen als er internet is.
const CACHE = 'bazar-bizarre-v9.52';
// De foto's van Ronde 1 (Super Deals) meteen mee opslaan, zodat ze ook offline werken
// zonder dat je ze eerst online moet hebben geopend.
const DEALS = Array.from({length:30},(_,i)=>`./deals/deal-${String(i+1).padStart(2,'0')}.png`);
// Sinds v4.0 is elke kaart een eigen pagina; sinds v4.6 staan die samen in paginas/.
// Ze staan hier allemaal in zodat de app volledig offline blijft werken.
const ASSETS = ['./','./index.html','./entertainment.html','./bazar-bizarre-spel.html','./manifest.json','./manuals.json',
  './extern','./paginas/inventaris.html','./paginas/bestellingen.html','./paginas/checklists.html',
  './paginas/contacten.html','./paginas/logboek.html','./paginas/manuals.html',
  './paginas/werkuren.html',
  './paginas/instellingen.html','./paginas/activiteit.html','./paginas/systeem.html',
  './paginas/halloween.html','./js/halloween.js','./js/halloween-data.js','./js/halloween-bron.js','./js/halloween-kind.js','./js/halloween-kind-bron.js','./js/halloween-of.js','./js/halloween-markt.js','./js/halloween-overzicht.js',
  './paginas/projecten.html','./paginas/techniek.html','./paginas/ratings.html','./paginas/ratings-vergelijk.html','./paginas/ratings-persoonlijk.html',
  './css/app.css','./js/kern.js','./js/topbar.js','./js/terug.js','./js/uur24.js','./js/zoek.js',
  './js/inventaris-data.js','./js/inventaris.js','./js/projecten.js','./js/techniek.js','./js/techniek-melden.js','./js/qrcode.js','./js/ratings.js','./js/ratings-vergelijk.js','./js/ratings-persoonlijk.js','./js/rooster.js','./js/supabase.min.js',
  './assets/icon-192.png','./assets/icon-512.png','./assets/Logo_kleine_tekst.jpg']
  .concat(DEALS);

// Bij installatie: alles vers ophalen (geen browser-cache) en bewaren.
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>
    Promise.all(ASSETS.map(u=>
      fetch(new Request(u,{cache:'no-store'})).then(r=>{ if(r.ok) return c.put(u,r); }).catch(()=>{})
    ))
  ));
  self.skipWaiting();
});

// Bij activatie: alle OUDE caches wissen en meteen de controle overnemen.
self.addEventListener('activate', e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

// Twee snelheden, want niet alles is even gevoelig voor "oud":
//
//  • PAGINA'S (html) — netwerk eerst, zodat je nooit met verouderde code werkt. Maar mét
//    een tijdslimiet van 1,5 s: op een trage wifi kreeg je vroeger een wit scherm tot het
//    verzoek klaar was. Nu tonen we na die limiet de bewaarde versie, en de app haalt
//    zichzelf even later stil bij (zie checkForUpdate in js/kern.js).
//    (Stond op 2,5 s — dat was net die paar tellen wachten die je op de wifi ter plaatse voelde.)
//  • DE REST (js, afbeeldingen, manifest) — bewaarde versie eerst, dus meteen op het
//    scherm, en ondertussen op de achtergrond verversen. Dit scheelt het meest:
//    supabase.min.js alleen al is ruim 200 kB, en die verandert bijna nooit.
const PAGINA_LIMIET = 1500;

function isPagina(req){
  if(req.mode==='navigate') return true;
  const u=new URL(req.url);
  return /\.html?$/.test(u.pathname) || u.pathname==='/' || u.pathname.endsWith('/');
}
// Ophalen én bewaren. Geeft null terug als het niet lukt.
function haalEnBewaar(req){
  return fetch(req,{cache:'no-store'}).then(r=>{
    if(r && r.ok){ const kopie=r.clone(); caches.open(CACHE).then(c=>c.put(req,kopie)).catch(()=>{}); }
    return r;
  }).catch(()=>null);
}

self.addEventListener('fetch', e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  // De versiecontrole van de app gebruikt ?_v=… — die moet altijd vers zijn en hoort
  // niet in de cache thuis (anders groeit die aan met één kopie per controle).
  const u=new URL(req.url);
  if(u.searchParams.has('_v')) return;
  // De DATABASE (Supabase) nooit uit de bewaarde kopie — enkel de bestanden in de opslag
  // (manuals) wel, die moeten ook offline open gaan. Tot v9.47 viel alles hieronder in "de
  // rest": wie een lijst ophaalde, kreeg de stand van de vorige keer, en pas bij de keer
  // daarna de echte. Een wijziging van een ander toestel (of je eigen, na het bewaren) kwam
  // zo niet op het scherm tot je de pagina herlaadde. Zonder internet heeft de app haar eigen
  // offline kopie; die heeft deze cache niet nodig.
  if(u.hostname.endsWith('.supabase.co') && !u.pathname.startsWith('/storage/v1/object/public/')) return;

  if(isPagina(req)){
    e.respondWith((async()=>{
      const vers=haalEnBewaar(req);
      const opTijd=await Promise.race([vers, new Promise(r=>setTimeout(()=>r(null),PAGINA_LIMIET))]);
      if(opTijd) return opTijd;
      e.waitUntil(vers);                       // laat het ophalen gerust doorlopen
      return (await caches.match(req)) || vers.then(r=>r||Response.error());
    })());
    return;
  }

  // Bewaarde versie eerst, ondertussen verversen voor de volgende keer.
  e.respondWith((async()=>{
    const bewaard=await caches.match(req);
    if(bewaard){ e.waitUntil(haalEnBewaar(req)); return bewaard; }
    return (await haalEnBewaar(req)) || Response.error();
  })());
});
