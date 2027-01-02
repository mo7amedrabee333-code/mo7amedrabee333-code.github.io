// الصفحة من الشبكة الأول عشان الجديد يظهر، والصور والخط من المحفوظ عشان السرعة
const C='alwaad-8';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','img/logo.webp'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('alwaad-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
const kept=()=>caches.match(e.request,{ignoreSearch:true});
e.respondWith(/\/img\/|\/lens1\/(vision|model)/.test(u.pathname)?kept().then(r=>r||net()):net().catch(()=>kept().then(r=>r||Response.error())))});
