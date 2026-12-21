/* Elysian Champions — service worker: l'app funziona anche senza rete e si aggiorna da sola */
const VER = 'ec-59ccafe525';
const FONTS = 'ec-fonts', BLOBS = 'ec-blobs';
const PRECACHE = ["./", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png", "img/aw_assist.webp", "img/aw_assist_s.webp", "img/aw_best.webp", "img/aw_best_s.webp", "img/aw_boot.webp", "img/aw_boot_s.webp", "img/aw_improved.webp", "img/aw_improved_s.webp", "img/aw_second.webp", "img/aw_second_s.webp", "img/aw_third.webp", "img/aw_third_s.webp", "img/aw_young.webp", "img/aw_young_s.webp", "img/ball.webp", "img/crests_v2.webp", "img/emblem.webp", "img/flags_hd.webp", "img/gt/achille.webp", "img/gt/cesare.webp", "img/gt/poseidone.webp", "img/gt/ramses.webp", "img/h0.webp", "img/h1.webp", "img/h10.webp", "img/h2.webp", "img/h2/ado.webp", "img/h2/celtic.webp", "img/h2/charlotte.webp", "img/h2/gwangju.webp", "img/h2/juarez.webp", "img/h2/miami.webp", "img/h2/neom.webp", "img/h2/olympiacos.webp", "img/h2/phoenix.webp", "img/h2/pumas.webp", "img/h2/punjab.webp", "img/h2/randers.webp", "img/h2/roma.webp", "img/h2/salzburg.webp", "img/h2/tianjin.webp", "img/h2/venezia.webp", "img/h3.webp", "img/h4.webp", "img/h5.webp", "img/h6.webp", "img/h7.webp", "img/h8.webp", "img/h9.webp", "img/index.json", "img/logo.webp", "img/m/ado.webp", "img/m/celtic.webp", "img/m/charlotte.webp", "img/m/juarez.webp", "img/m/miami.webp", "img/m/olympiacos.webp", "img/m/phoenix.webp", "img/m/pumas.webp", "img/m/randers.webp", "img/m/roma.webp", "img/m/tianjin.webp", "img/m/venezia.webp", "img/oly/bg_l.webp", "img/oly/bg_r.webp", "img/oly/ph/cella.webp", "img/oly/ph/cella_a.png", "img/oly/ph/colosso.webp", "img/oly/ph/colosso_a.png", "img/oly/ph/ingresso.webp", "img/oly/ph/ingresso_a.png", "img/oly/ph/pronao.webp", "img/oly/ph/pronao_a.png", "img/oly/ph/st_henry.webp", "img/oly/ph/st_henry_a.png", "img/oly/ph/st_openda.webp", "img/oly/ph/st_openda_a.png", "img/oly/st2_henry.webp", "img/oly/st2_henry_d.png", "img/oly/st2_openda.webp", "img/oly/st2_openda_d.png", "img/oly/st_henry.webp", "img/oly/st_openda.webp", "img/oly/w360/index.json", "img/oly/w360/w2/n0.webp", "img/oly/w360/w2/n0_d.png", "img/oly/w360/w2/n1.webp", "img/oly/w360/w2/n10.webp", "img/oly/w360/w2/n10_d.png", "img/oly/w360/w2/n11.webp", "img/oly/w360/w2/n11_d.png", "img/oly/w360/w2/n12.webp", "img/oly/w360/w2/n12_d.png", "img/oly/w360/w2/n13.webp", "img/oly/w360/w2/n13_d.png", "img/oly/w360/w2/n14.webp", "img/oly/w360/w2/n14_d.png", "img/oly/w360/w2/n1_d.png", "img/oly/w360/w2/n2.webp", "img/oly/w360/w2/n2_d.png", "img/oly/w360/w2/n3.webp", "img/oly/w360/w2/n3_d.png", "img/oly/w360/w2/n4.webp", "img/oly/w360/w2/n4_d.png", "img/oly/w360/w2/n5.webp", "img/oly/w360/w2/n5_d.png", "img/oly/w360/w2/n6.webp", "img/oly/w360/w2/n6_d.png", "img/oly/w360/w2/n7.webp", "img/oly/w360/w2/n7_d.png", "img/oly/w360/w2/n8.webp", "img/oly/w360/w2/n8_d.png", "img/oly/w360/w2/n9.webp", "img/oly/w360/w2/n9_d.png", "img/oly/w360/w2/world.json", "img/oly/walk/ban.png", "img/oly/walk/bg.webp", "img/oly/walk/bg_d.png", "img/oly/walk/obj.webp", "img/oly/walk/obj_d.png", "img/oly/walk/sky.webp", "img/oly/walk/walk.json", "img/trophy.webp", "img/trophy_s.webp", "manifest.webmanifest", "roster.json", "seed.json"];
const BIG = /^img\/h\d+\.webp$|^img\/oly\/w360\/.+\.(webp|png)$/;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VER);
    // i file principali prima, le immagini grandi subito dopo (una per volta, senza bloccare l'installazione se una manca)
    await c.addAll(PRECACHE.filter(f => !BIG.test(f)));
    for (const f of PRECACHE.filter(f => BIG.test(f))) { try { await c.add(f); } catch (err) {} }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VER && k !== FONTS && k !== BLOBS) await caches.delete(k);
    if (self.registration.navigationPreload) { try { await self.registration.navigationPreload.enable(); } catch (err) {} }
    await self.clients.claim();
  })());
});

const fromNet = async (req, cacheName) => {
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) { const c = await caches.open(cacheName); c.put(req, res.clone()); }
  return res;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);

  // foto caricate nello Studio: restano nel telefono
  if (u.origin === location.origin && u.pathname.includes('/_blob/')) {
    e.respondWith((async () => {
      const id = decodeURIComponent(u.pathname.split('/_blob/').pop());
      const c = await caches.open(BLOBS);
      const hit = await c.match(new URL('_blob/' + encodeURIComponent(id), self.registration.scope).href) || await c.match(u.origin + u.pathname);
      return hit || new Response('', { status: 404 });
    })());
    return;
  }

  // caratteri di Google Fonts: dalla cache, aggiornati in sottofondo
  if (u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(FONTS), hit = await c.match(req);
      const net = fromNet(req, FONTS).catch(() => null);
      return hit || (await net) || new Response('', { status: 504 });
    })());
    return;
  }

  if (u.origin !== location.origin) return;

  // pagina e dati: prima la rete (per gli aggiornamenti), poi la copia salvata
  if (req.mode === 'navigate' || /\.(json|webmanifest)$/.test(u.pathname)) {
    e.respondWith((async () => {
      try {
        const pre = req.mode === 'navigate' && e.preloadResponse ? await e.preloadResponse : null;
        if (pre) { (await caches.open(VER)).put(req.mode === 'navigate' ? './' : req, pre.clone()); return pre; }
        const res = await fetch(req);
        if (res.ok) (await caches.open(VER)).put(req.mode === 'navigate' ? './' : new Request(u.origin + u.pathname), res.clone());
        return res;
      } catch (err) {
        const c = await caches.open(VER);
        return (req.mode === 'navigate' ? await c.match('./') : null) || await c.match(req, { ignoreSearch: true }) || new Response('Sei offline.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  // immagini e file statici: dalla cache, altrimenti dalla rete
  e.respondWith((async () => {
    const c = await caches.open(VER);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fromNet(req, VER); } catch (err) { return new Response('', { status: 504 }); }
  })());
});
