const C='tandina-v7';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','or-gris.jpg','blanc-or.jpg','noir-or.jpg','beige-gris.jpg','bleu-nuit.jpg','motif2.jpg','vert-or.jpg','marron-cuivre.jpg','bleu-argent.jpg','blanc-gris.jpg','vagues.jpg','meuble.jpg']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
