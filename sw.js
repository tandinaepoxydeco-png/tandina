const C='tandina-v4';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','or-gris.jpg','blanc-or.jpg','noir-or.jpg','beige-gris.jpg','bleu-nuit.jpg']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
