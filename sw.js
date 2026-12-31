/* Elysian Champions — service worker: l'app funziona anche senza rete e si aggiorna da sola */
const VER = 'ec-3272ed518a';
const FONTS = 'ec-fonts', BLOBS = 'ec-blobs', WORLDS = 'ec-mondi';
const WDIRS = ["a1", "cit1", "col2", "com1", "dei1", "s1", "sala1", "t1", "te2", "tea1", "w2", "w5", "w5m"];
const PRECACHE = ["./", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png", "img/aw_assist.webp", "img/aw_assist_s.webp", "img/aw_best.webp", "img/aw_best_s.webp", "img/aw_boot.webp", "img/aw_boot_s.webp", "img/aw_improved.webp", "img/aw_improved_s.webp", "img/aw_second.webp", "img/aw_second_s.webp", "img/aw_third.webp", "img/aw_third_s.webp", "img/aw_young.webp", "img/aw_young_s.webp", "img/ball.webp", "img/crests_v2.webp", "img/emblem.webp", "img/ev/agora_e.webp", "img/ev/agora_h_0.webp", "img/ev/agora_h_1.webp", "img/ev/agora_h_2.webp", "img/ev/agora_h_z.webp", "img/ev/agora_v_0.webp", "img/ev/agora_v_1.webp", "img/ev/agora_v_2.webp", "img/ev/agora_v_z.webp", "img/ev/arena_e.webp", "img/ev/arena_h_0.webp", "img/ev/arena_h_1.webp", "img/ev/arena_h_2.webp", "img/ev/arena_h_z.webp", "img/ev/arena_v_0.webp", "img/ev/arena_v_1.webp", "img/ev/arena_v_2.webp", "img/ev/arena_v_z.webp", "img/ev/fucina_e.webp", "img/ev/fucina_h_0.webp", "img/ev/fucina_h_1.webp", "img/ev/fucina_h_2.webp", "img/ev/fucina_h_z.webp", "img/ev/fucina_v_0.webp", "img/ev/fucina_v_1.webp", "img/ev/fucina_v_2.webp", "img/ev/fucina_v_z.webp", "img/ev/fumo.webp", "img/ev/fuoco.webp", "img/ev/index.json", "img/ev/ogg.bin", "img/ev/oracolo.webp", "img/ev/scala_e.webp", "img/ev/scala_h_0.webp", "img/ev/scala_h_1.webp", "img/ev/scala_h_2.webp", "img/ev/scala_h_z.webp", "img/ev/scala_v_0.webp", "img/ev/scala_v_1.webp", "img/ev/scala_v_2.webp", "img/ev/scala_v_z.webp", "img/ev/th_agora.webp", "img/ev/th_arena.webp", "img/ev/th_fucina.webp", "img/ev/th_notte.webp", "img/ev/th_scala.webp", "img/ev/th_tholos.webp", "img/ev/tholos_e.webp", "img/ev/tholos_h_0.webp", "img/ev/tholos_h_1.webp", "img/ev/tholos_h_2.webp", "img/ev/tholos_h_z.webp", "img/ev/tholos_v_0.webp", "img/ev/tholos_v_1.webp", "img/ev/tholos_v_2.webp", "img/ev/tholos_v_z.webp", "img/ev/ui_carta.webp", "img/ev/ui_riga.webp", "img/ev/ui_rigao.webp", "img/flags_hd.webp", "img/gt/achille.webp", "img/gt/cesare.webp", "img/gt/poseidone.webp", "img/gt/ramses.webp", "img/h0.webp", "img/h1.webp", "img/h10.webp", "img/h2.webp", "img/h2/ado.webp", "img/h2/celtic.webp", "img/h2/charlotte.webp", "img/h2/gwangju.webp", "img/h2/juarez.webp", "img/h2/miami.webp", "img/h2/neom.webp", "img/h2/olympiacos.webp", "img/h2/phoenix.webp", "img/h2/pumas.webp", "img/h2/punjab.webp", "img/h2/randers.webp", "img/h2/roma.webp", "img/h2/salzburg.webp", "img/h2/tianjin.webp", "img/h2/venezia.webp", "img/h3.webp", "img/h4.webp", "img/h5.webp", "img/h6.webp", "img/h7.webp", "img/h8.webp", "img/h9.webp", "img/index.json", "img/logo.webp", "img/m/ado.webp", "img/m/celtic.webp", "img/m/charlotte.webp", "img/m/gwangju.webp", "img/m/juarez.webp", "img/m/miami.webp", "img/m/neom.webp", "img/m/olympiacos.webp", "img/m/phoenix.webp", "img/m/pumas.webp", "img/m/punjab.webp", "img/m/randers.webp", "img/m/roma.webp", "img/m/salzburg.webp", "img/m/tianjin.webp", "img/m/venezia.webp", "img/oly/a1/index.json", "img/oly/bg_l.webp", "img/oly/bg_r.webp", "img/oly/c1/corteo.bin", "img/oly/cel1/forma.bin", "img/oly/cel1/luce.bin", "img/oly/cel2/forma.bin", "img/oly/cel2/luce_v.bin", "img/oly/l1/basoli.webp", "img/oly/l1/breccia.webp", "img/oly/l1/cotto.webp", "img/oly/l1/fregi.webp", "img/oly/l1/g037.webp", "img/oly/l1/giardini1_a.webp", "img/oly/l1/giardini1_s.webp", "img/oly/l1/giardini2.bin", "img/oly/l1/granito.webp", "img/oly/l1/lastroni.webp", "img/oly/l1/nucleo.webp", "img/oly/l1/rilievi2.bin", "img/oly/l1/roccia.webp", "img/oly/l1/rovine2.bin", "img/oly/l1/rovine2_a.webp", "img/oly/l1/rovine2_s.webp", "img/oly/l1/smalto_blu.webp", "img/oly/l1/sparse.webp", "img/oly/l1/trail.webp", "img/oly/l1/tufo.webp", "img/oly/l1/verde1_c.webp", "img/oly/l1/verde1_m.webp", "img/oly/m/ado.webp", "img/oly/m/celtic.webp", "img/oly/m/charlotte.webp", "img/oly/m/juarez.webp", "img/oly/m/miami.webp", "img/oly/m/olympiacos.webp", "img/oly/m/phoenix.webp", "img/oly/m/pumas.webp", "img/oly/m/randers.webp", "img/oly/m/roma.webp", "img/oly/m/tianjin.webp", "img/oly/m/venezia.webp", "img/oly/ph/cella.webp", "img/oly/ph/cella_a.png", "img/oly/ph/colosso.webp", "img/oly/ph/colosso_a.png", "img/oly/ph/ingresso.webp", "img/oly/ph/ingresso_a.png", "img/oly/ph/pronao.webp", "img/oly/ph/pronao_a.png", "img/oly/ph/st_henry.webp", "img/oly/ph/st_henry_a.png", "img/oly/ph/st_openda.webp", "img/oly/ph/st_openda_a.png", "img/oly/s1/index.json", "img/oly/sala1/index.json", "img/oly/st2_henry.webp", "img/oly/st2_henry_d.png", "img/oly/st2_openda.webp", "img/oly/st2_openda_d.png", "img/oly/st3_henry_d.png", "img/oly/st3_openda_d.png", "img/oly/st_henry.webp", "img/oly/st_openda.webp", "img/oly/w360/index.json", "img/oly/w360/w2/world.json", "img/oly/w360/w5/skin.json", "img/oly/w360/w5m/skin.json", "img/oly/walk/ban.png", "img/oly/walk/bg.webp", "img/oly/walk/bg_d.png", "img/oly/walk/obj.webp", "img/oly/walk/obj_d.png", "img/oly/walk/sky.webp", "img/oly/walk/walk.json", "img/st/colonnina.webp", "img/st/colosseo.webp", "img/st/colosseo_n.webp", "img/st/nicchia.webp", "img/st/papiro.webp", "img/ste/lapide.webp", "img/ste/pinax.webp", "img/ste/rosetta.webp", "img/ste/tavoletta.webp", "img/trophy.webp", "img/trophy_s.webp", "manifest.webmanifest", "roster.json", "seed.json"];
const IMPRONTE = {"icons/apple-touch-icon.png":"048a019f","icons/favicon-64.png":"67d6eee8","icons/icon-192.png":"c04f4be6","icons/icon-512.png":"fd7953ed","icons/maskable-192.png":"90ec50de","icons/maskable-512.png":"768515b4","img/aw_assist.webp":"fa810a8e","img/aw_assist_s.webp":"6e5ff7c8","img/aw_best.webp":"d75d79de","img/aw_best_s.webp":"17ffca80","img/aw_boot.webp":"8b7baa52","img/aw_boot_s.webp":"2e83ca4e","img/aw_improved.webp":"4072e63b","img/aw_improved_s.webp":"f4558971","img/aw_second.webp":"91ee33b9","img/aw_second_s.webp":"1b3aebde","img/aw_third.webp":"1c671de0","img/aw_third_s.webp":"69e408bf","img/aw_young.webp":"85fc9fb8","img/aw_young_s.webp":"ccce562b","img/ball.webp":"d54f6ef7","img/crests_v2.webp":"79d89e16","img/emblem.webp":"6c50f802","img/ev/agora_e.webp":"116b8a1d","img/ev/agora_h_0.webp":"24cdc7c6","img/ev/agora_h_1.webp":"69b47d3f","img/ev/agora_h_2.webp":"29a970ed","img/ev/agora_h_z.webp":"7d9540f1","img/ev/agora_v_0.webp":"8f3dc343","img/ev/agora_v_1.webp":"61bb6e8c","img/ev/agora_v_2.webp":"3175e92c","img/ev/agora_v_z.webp":"9b592218","img/ev/arena_e.webp":"30cbaa5e","img/ev/arena_h_0.webp":"dc4da6f8","img/ev/arena_h_1.webp":"0ceb3b4a","img/ev/arena_h_2.webp":"c3fa672c","img/ev/arena_h_z.webp":"ee645a41","img/ev/arena_v_0.webp":"719f3cbb","img/ev/arena_v_1.webp":"025f5701","img/ev/arena_v_2.webp":"9645d0bb","img/ev/arena_v_z.webp":"e65bcf2a","img/ev/fucina_e.webp":"3f712713","img/ev/fucina_h_0.webp":"e21abf46","img/ev/fucina_h_1.webp":"3a2c6450","img/ev/fucina_h_2.webp":"689d1459","img/ev/fucina_h_z.webp":"e6e211d2","img/ev/fucina_v_0.webp":"fe4882df","img/ev/fucina_v_1.webp":"c74594c5","img/ev/fucina_v_2.webp":"20c7129e","img/ev/fucina_v_z.webp":"695d8245","img/ev/fumo.webp":"3d958fb1","img/ev/fuoco.webp":"28641acc","img/ev/index.json":"d225745b","img/ev/ogg.bin":"d8ba9f3f","img/ev/oracolo.webp":"164a8add","img/ev/scala_e.webp":"060959a5","img/ev/scala_h_0.webp":"b4a73d92","img/ev/scala_h_1.webp":"fb3962a4","img/ev/scala_h_2.webp":"3869385b","img/ev/scala_h_z.webp":"54d03121","img/ev/scala_v_0.webp":"0e41f22f","img/ev/scala_v_1.webp":"5d48c9bc","img/ev/scala_v_2.webp":"8e999aa9","img/ev/scala_v_z.webp":"08ce7c3c","img/ev/th_agora.webp":"7102df1f","img/ev/th_arena.webp":"c321ded5","img/ev/th_fucina.webp":"89b870e2","img/ev/th_notte.webp":"cb3397b1","img/ev/th_scala.webp":"3d68d5b5","img/ev/th_tholos.webp":"4b7ee332","img/ev/tholos_e.webp":"7e70ada2","img/ev/tholos_h_0.webp":"c0cd644c","img/ev/tholos_h_1.webp":"b86fa566","img/ev/tholos_h_2.webp":"c61f9bca","img/ev/tholos_h_z.webp":"6e2ea961","img/ev/tholos_v_0.webp":"ded203e6","img/ev/tholos_v_1.webp":"ae4e3f05","img/ev/tholos_v_2.webp":"4b3bf9f6","img/ev/tholos_v_z.webp":"9ac7530d","img/ev/ui_carta.webp":"3e498fb9","img/ev/ui_riga.webp":"8f414353","img/ev/ui_rigao.webp":"37465456","img/flags_hd.webp":"d7a1b6df","img/gt/achille.webp":"4d0f1e31","img/gt/cesare.webp":"46172a7b","img/gt/poseidone.webp":"aeb2a1a7","img/gt/ramses.webp":"c4e9499e","img/h0.webp":"df9aaba7","img/h1.webp":"2e26541c","img/h10.webp":"ccd7f2ab","img/h2.webp":"6c731c6e","img/h2/ado.webp":"2076d081","img/h2/celtic.webp":"f635647c","img/h2/charlotte.webp":"b1201dea","img/h2/gwangju.webp":"aecf2789","img/h2/juarez.webp":"fea88d55","img/h2/miami.webp":"0d64aa99","img/h2/neom.webp":"4d956405","img/h2/olympiacos.webp":"a8083fa7","img/h2/phoenix.webp":"c17a0e01","img/h2/pumas.webp":"2106c79c","img/h2/punjab.webp":"633f22f9","img/h2/randers.webp":"d7f3344c","img/h2/roma.webp":"aeb6c6a0","img/h2/salzburg.webp":"a4d5231c","img/h2/tianjin.webp":"1af0827d","img/h2/venezia.webp":"8cfef423","img/h3.webp":"6c685d6e","img/h4.webp":"61f37842","img/h5.webp":"1b8a606a","img/h6.webp":"8dccdf73","img/h7.webp":"899e14d1","img/h8.webp":"516438e7","img/h9.webp":"61163a76","img/index.json":"4b33ec51","img/logo.webp":"dedbf292","img/m/ado.webp":"07a34185","img/m/celtic.webp":"c1ae5fc2","img/m/charlotte.webp":"6dc972b5","img/m/gwangju.webp":"1b3dd572","img/m/juarez.webp":"118fdf32","img/m/miami.webp":"ec95cfef","img/m/neom.webp":"328c0bb6","img/m/olympiacos.webp":"e17928e9","img/m/phoenix.webp":"40fcfebf","img/m/pumas.webp":"ab5de6ec","img/m/punjab.webp":"0dac871d","img/m/randers.webp":"4b6510dd","img/m/roma.webp":"304cbc2a","img/m/salzburg.webp":"7228c950","img/m/tianjin.webp":"5d096a2f","img/m/venezia.webp":"4e3af854","img/oly/a1/index.json":"e76c55c7","img/oly/bg_l.webp":"fedf8167","img/oly/bg_r.webp":"7cf96fb4","img/oly/c1/corteo.bin":"8ba3c84d","img/oly/cel1/forma.bin":"2e9df399","img/oly/cel1/luce.bin":"8cbbd72b","img/oly/cel2/forma.bin":"d45fa49b","img/oly/cel2/luce_v.bin":"76ea1e87","img/oly/l1/basoli.webp":"bf9027c4","img/oly/l1/breccia.webp":"9f0afe4b","img/oly/l1/cotto.webp":"a74fba30","img/oly/l1/fregi.webp":"37a41edd","img/oly/l1/g037.webp":"61ee25ae","img/oly/l1/giardini1_a.webp":"da5dd930","img/oly/l1/giardini1_s.webp":"082c9f1b","img/oly/l1/giardini2.bin":"5a3f4aae","img/oly/l1/granito.webp":"7f8dd5b5","img/oly/l1/lastroni.webp":"d3beae52","img/oly/l1/nucleo.webp":"6b35d90f","img/oly/l1/rilievi2.bin":"8fdde50c","img/oly/l1/roccia.webp":"9f946f21","img/oly/l1/rovine2.bin":"36a80f25","img/oly/l1/rovine2_a.webp":"8544b934","img/oly/l1/rovine2_s.webp":"c7c598fa","img/oly/l1/smalto_blu.webp":"af01ae24","img/oly/l1/sparse.webp":"7361b8e6","img/oly/l1/trail.webp":"103c75ed","img/oly/l1/tufo.webp":"69cd22c0","img/oly/l1/verde1_c.webp":"f5cd591b","img/oly/l1/verde1_m.webp":"2ed0f2c3","img/oly/m/ado.webp":"31984a59","img/oly/m/celtic.webp":"dfe989c8","img/oly/m/charlotte.webp":"80dc8477","img/oly/m/juarez.webp":"73e9227c","img/oly/m/miami.webp":"65781f46","img/oly/m/olympiacos.webp":"30897e7b","img/oly/m/phoenix.webp":"19d27206","img/oly/m/pumas.webp":"75fdc5a5","img/oly/m/randers.webp":"33af7b1c","img/oly/m/roma.webp":"bffef1a6","img/oly/m/tianjin.webp":"4985691c","img/oly/m/venezia.webp":"634ab1b0","img/oly/ph/cella.webp":"e9c57a48","img/oly/ph/cella_a.png":"d92f4c5e","img/oly/ph/colosso.webp":"c1d8b454","img/oly/ph/colosso_a.png":"2a682f93","img/oly/ph/ingresso.webp":"6657c889","img/oly/ph/ingresso_a.png":"1d3b9bb1","img/oly/ph/pronao.webp":"8c4cc326","img/oly/ph/pronao_a.png":"4d3861c2","img/oly/ph/st_henry.webp":"31442bac","img/oly/ph/st_henry_a.png":"8fad6759","img/oly/ph/st_openda.webp":"47b994eb","img/oly/ph/st_openda_a.png":"345cbf55","img/oly/s1/index.json":"6cc4a76f","img/oly/sala1/index.json":"708fc12b","img/oly/st2_henry.webp":"fa9fc7f7","img/oly/st2_henry_d.png":"3e0518db","img/oly/st2_openda.webp":"678312af","img/oly/st2_openda_d.png":"46537fe3","img/oly/st3_henry_d.png":"43bd2448","img/oly/st3_openda_d.png":"5912ce4c","img/oly/st_henry.webp":"f30748a7","img/oly/st_openda.webp":"aa30196a","img/oly/w360/index.json":"344f1b70","img/oly/w360/w2/world.json":"f308e9fa","img/oly/w360/w5/skin.json":"6befb34e","img/oly/w360/w5m/skin.json":"b7659dea","img/oly/walk/ban.png":"afff720a","img/oly/walk/bg.webp":"970b49b2","img/oly/walk/bg_d.png":"06713dc2","img/oly/walk/obj.webp":"3b82679f","img/oly/walk/obj_d.png":"07194434","img/oly/walk/sky.webp":"7556555c","img/oly/walk/walk.json":"2df6d62e","img/st/colonnina.webp":"1b33d263","img/st/colosseo.webp":"74ac7b06","img/st/colosseo_n.webp":"59e4e873","img/st/nicchia.webp":"4c2436de","img/st/papiro.webp":"2331f329","img/ste/lapide.webp":"8daaa5f8","img/ste/pinax.webp":"d2924ebd","img/ste/rosetta.webp":"6971551b","img/ste/tavoletta.webp":"7d87bcbd","img/trophy.webp":"987cb75d","img/trophy_s.webp":"2dce3cc3","manifest.webmanifest":"ad905663","roster.json":"1f4f34aa","seed.json":"6a4c34c6","./":"351c45ca"}; // un'impronta per file: da una versione all'altra si scarica solo cio' che e' cambiato
const BIG = /^img\/h\d+\.webp$|^img\/oly\/w360\/.+\.(webp|png|bin)$/;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VER);
    // la versione gia' sul dispositivo: i file rimasti uguali si copiano da li'
    let old = null, om = {};
    try { for (const k of await caches.keys()) { if (!k.startsWith('ec-') || [VER, FONTS, BLOBS, WORLDS].includes(k)) continue; const q = await caches.open(k), r = await q.match('ec-impronte'); if (r) { old = q; om = await r.json(); } } } catch (err) { old = null; }
    const prendi = async f => {
      const h = IMPRONTE[f];
      if (old && h && om[f] === h) { const r = await old.match(f); if (r) { await c.put(f, r); return; } }
      // con l'impronta nell'indirizzo arriva di sicuro la copia nuova: la rete di GitHub tiene in memoria quelle vecchie per dieci minuti
      const r = await fetch(new Request(h ? f + '?v=' + h : f, { cache: 'no-cache' })); if (!r.ok) throw new Error(f + ' ' + r.status);
      if (f === './') { const H = new Headers(r.headers); H.delete('content-encoding'); H.delete('content-length'); await c.put(f, new Response(await r.blob(), { status: 200, headers: H })); } else await c.put(f, r);
    };
    // i file principali prima (otto alla volta), le immagini grandi subito dopo (una per volta, senza bloccare l'installazione se una manca)
    const L = PRECACHE.filter(f => !BIG.test(f)); let i = 0;
    await Promise.all(Array.from({ length: 8 }, async () => { while (i < L.length) await prendi(L[i++]); }));
    for (const f of PRECACHE.filter(f => BIG.test(f))) { try { await prendi(f); } catch (err) {} }
    await c.put('ec-impronte', new Response(JSON.stringify(IMPRONTE), { headers: { 'Content-Type': 'application/json' } }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VER && k !== FONTS && k !== BLOBS && k !== WORLDS) await caches.delete(k);
    // le foto dell'Olimpo restano da una versione all'altra: si tolgono solo quelle di mondi non più usati
    const w = await caches.open(WORLDS);
    for (const r of await w.keys()) { const m = /\/img\/oly\/(?:w360\/)?([^/]+)\/[^/]+$/.exec(new URL(r.url).pathname); if (!m || !WDIRS.includes(m[1])) await w.delete(r); }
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

  // pagina e dati: prima la rete (per gli aggiornamenti), poi la copia salvata; se la rete da' una copia piu' vecchia della mia, vale la mia
  if (req.mode === 'navigate' || /\.(json|webmanifest)$/.test(u.pathname)) {
    e.respondWith((async () => {
      const data = r => Date.parse(r && r.headers.get('last-modified') || '') || 0;
      const mia = async r => { const m = await (await caches.open(VER)).match(req.mode === 'navigate' ? './' : u.origin + u.pathname); return m && data(m) > data(r) && data(r) ? m : null; };
      try {
        const pre = req.mode === 'navigate' && e.preloadResponse ? await e.preloadResponse : null;
        if (pre && pre.ok) { const m = await mia(pre); if (m) return m; (await caches.open(VER)).put(req.mode === 'navigate' ? './' : req, pre.clone()); return pre; }
        const res = await fetch(req);
        if (res.ok) { const m = await mia(res); if (m) return m; }
        if (res.ok) (await caches.open(VER)).put(req.mode === 'navigate' ? './' : new Request(u.origin + u.pathname), res.clone());
        return res;
      } catch (err) {
        const c = await caches.open(VER);
        return (req.mode === 'navigate' ? await c.match('./') : null) || await c.match(req, { ignoreSearch: true }) || new Response('Sei offline.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  // foto, sculture, alberi e pietre dell'Olimpo: scaricati una volta sola, poi sempre dal dispositivo
  if (/\/img\/oly\/(w360\/[^/]+|[sat]\d+|sala\d+|te\d+|tea\d+|col\d+|dei\d+|cit\d+|com\d+)\/[^/]+$/.test(u.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(WORLDS), hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try { return await fromNet(req, WORLDS); } catch (err) { return new Response('', { status: 504 }); }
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
