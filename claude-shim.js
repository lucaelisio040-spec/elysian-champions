/* Elysian Champions — app installata.
   Fuori da Claude non c'è il database dell'artefatto: questo file offre all'app la stessa interfaccia
   (window.claude.use('db' | 'assets' | 'downloads')) ma salva tutto sul telefono:
   documenti in IndexedDB, foto caricate nella Cache del browser (servite dal service worker su ./_blob/<id>). */
(() => {
  if (window.claude) return;
  window.__ecPWA = true;
  const DBN = 'elysian-app', ST = 'docs', BLOBS = 'ec-blobs';
  const BASE = new URL('./', location.href);
  const mem = new Map(), subs = [];
  let idb = null;

  const open = () => new Promise((res, rej) => {
    const r = indexedDB.open(DBN, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  const ready = (async () => {
    try {
      idb = await open();
      await new Promise((res, rej) => {
        const rq = idb.transaction(ST, 'readonly').objectStore(ST).openCursor();
        rq.onsuccess = () => { const c = rq.result; if (c) { mem.set(String(c.key), c.value); c.continue(); } else res(); };
        rq.onerror = () => rej(rq.error);
      });
    } catch (e) { console.error('Archivio locale non disponibile', e); idb = null; }
  })();
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

  const err = (code, msg) => { const e = new Error(msg); e.code = code; return e; };
  const write = (ops) => idb ? new Promise((res, rej) => {
    const tx = idb.transaction(ST, 'readwrite'), os = tx.objectStore(ST);
    for (const [p, v] of ops) v === undefined ? os.delete(p) : os.put(v, p);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
    tx.onabort = () => rej(tx.error || err('aborted', 'Scrittura annullata'));
  }).catch(e => { throw err(e && e.name === 'QuotaExceededError' ? 'quota_exceeded' : 'unavailable', String(e && e.message || e)); })
    : Promise.reject(err('unavailable', 'Archivio del telefono non disponibile'));

  const parent = p => p.split('/').slice(0, -1).join('/'), idOf = p => p.split('/').pop();
  const clone = o => o == null ? o : JSON.parse(JSON.stringify(o));
  const snap = c => {
    const docs = [...mem.keys()].filter(p => parent(p) === c).sort()
      .map(p => ({ id: idOf(p), ref: { path: p }, exists: true, data: () => clone(mem.get(p)) }));
    return { docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false, hasPendingWrites: false } };
  };
  const fire = c => { for (const s of subs) if (s.c === c) setTimeout(() => { if (s.on) try { s.cb(snap(c)); } catch (e) { console.error(e); } }, 0); };

  const doc = p => ({
    id: idOf(p), path: p,
    set: async d => { await ready; const v = clone(d); await write([[p, v]]); mem.set(p, v); fire(parent(p)); },
    update: async d => { await ready; const v = Object.assign({}, mem.get(p) || {}, clone(d)); await write([[p, v]]); mem.set(p, v); fire(parent(p)); },
    delete: async () => { await ready; await write([[p, undefined]]); mem.delete(p); fire(parent(p)); },
    get: async () => { await ready; const v = mem.get(p); return { id: idOf(p), exists: v !== undefined, data: () => clone(v) }; },
  });
  const db = {
    doc,
    collection: c => ({
      path: c,
      doc: id => doc(c + '/' + id),
      get: async () => { await ready; return snap(c); },
      onSnapshot: (cb, ecb) => {
        const s = { c, cb, on: true }; subs.push(s);
        ready.then(() => { if (s.on) cb(snap(c)); }, e => ecb && ecb(e));
        return () => { s.on = false; const i = subs.indexOf(s); if (i >= 0) subs.splice(i, 1); };
      },
    }),
  };

  const blobUrl = id => new URL('_blob/' + encodeURIComponent(id), BASE).pathname;
  const putBlob = async (id, blob) => {
    const c = await caches.open(BLOBS);
    await c.put(new Request(new URL(blobUrl(id), location.origin).href), new Response(blob, { headers: { 'Content-Type': blob.type || 'application/octet-stream' } }));
    return blobUrl(id);
  };
  const assets = {
    upload: async b => {
      const id = 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const url = await putBlob(id, b);
      return { id, url, sizeBytes: b.size, contentType: b.type };
    },
    delete: async id => { try { const c = await caches.open(BLOBS); await c.delete(new URL(blobUrl(id), location.origin).href); } catch (e) {} },
    list: async () => ({ assets: [], usage: {} }),
  };

  const downloads = {
    save: async o => {
      const b = o && o.data instanceof Blob ? o.data : new Blob([o && o.data != null ? o.data : ''], { type: (o && o.mimeType) || 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = (o && o.filename) || 'file'; a.rel = 'noopener';
      document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 6000);
      return { ok: true };
    },
  };

  window.claude = {
    use: async n => {
      if (n === 'db') { await ready; if (!idb) throw err('unavailable', 'Archivio del telefono non disponibile'); return db; }
      if (n === 'assets') return assets;
      if (n === 'downloads') return downloads;
      throw err('unsupported', "Funzione non disponibile nell'app installata");
    },
  };

  /* usato dall'importazione completa: sostituisce tutti i documenti e salva le foto */
  window.__ecLocal = {
    ready, putBlob, blobUrl,
    count: () => mem.size,
    replaceAll: async docs => {
      await ready;
      const ops = [...mem.keys()].map(p => [p, undefined]).concat(Object.entries(docs).map(([p, v]) => [p, clone(v)]));
      await write(ops);
      mem.clear(); for (const [p, v] of Object.entries(docs)) mem.set(p, clone(v));
    },
  };
})();
