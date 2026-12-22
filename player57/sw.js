// Service worker minimo: serve solo a rendere la pagina installabile. Nessuna cache (i dati sono sempre live).
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){});
