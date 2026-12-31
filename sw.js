// Keeps the app's own shell on the device, so it opens fast and opens without internet. Holds nobody's information.
const V='vito-4',F=['./','index.html','app.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);if(u.origin!=location.origin&&!font)return;
 e.respondWith(caches.open(V).then(async c=>{const k=e.request.mode=='navigate'?'./':e.request,hit=await c.match(k),net=fetch(e.request.mode=='navigate'||font?e.request:new Request(e.request,{cache:'no-cache'})).then(r=>{if(r.ok||r.type=='opaque')c.put(k,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
