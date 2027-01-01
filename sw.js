const VERSION='rusbek-v9';
const ASSETS=['./','./index.html','./style.css','./data.js','./course_v3.js','./course_v4.js','./course_v5.js','./course_v6.js','./a2-builder.js','./a2-01.js','./a2-02.js','./a2-03.js','./a2-04.js','./a2-05.js','./a2-06.js','./a2-07.js','./rewards.js','./marra.js','./app.js','./auth.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rusbek-')&&k!==VERSION).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return; e.respondWith(caches.open(VERSION).then(async c=>{if(e.request.mode==='navigate')return (await c.match('./index.html'))||fetch(e.request);return (await c.match(e.request))||fetch(e.request)}))});
