const C='tandina-v8';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','or-gris.jpg','blanc-or.jpg','noir-or.jpg','beige-gris.jpg','bleu-nuit.jpg','m2-gris.jpg','m2-noir-blanc.jpg','m2-noir-or.jpg','m2-noir-cuivre.jpg','m2-orange-noir.jpg','m2-violet-or.jpg','m2-bleu-sable.jpg','m2-bleu-gris.jpg','vert-or.jpg','marron-cuivre.jpg','bleu-argent.jpg','blanc-gris.jpg','vagues.jpg','meuble.jpg']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
