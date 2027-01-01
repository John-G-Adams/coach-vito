// Keeps the app's own shell on the device, so it opens fast and opens without internet. Holds nobody's information.
const V='vito-10',F=['./','index.html','app.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);if(u.origin!=location.origin&&!font)return;
 // The app itself: newest copy first, the saved copy if there's no answer in 3 seconds. Pictures and fonts: saved copy first.
 const nav=e.request.mode=='navigate',k=nav?'./':e.request,live=nav||u.pathname.endsWith('app.js');
 const get=c=>fetch(live&&!nav?new Request(e.request,{cache:'no-cache'}):nav?new Request('./',{cache:'no-cache'}):e.request).then(r=>{if(r.ok||r.type=='opaque')c.put(k,r.clone());return r});
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(k),net=get(c);if(!hit)return net;e.waitUntil(net.catch(()=>{}));if(!live)return hit;return Promise.race([net.then(r=>r.ok?r:hit).catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),3000))])}))});
