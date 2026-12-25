const C='duty-roster-8d9a4a40',F=["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/favicon-48.png"];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('duty-roster-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(u.origin!==location.origin&&!font)return;
 const net=()=>fetch(r).then(res=>{if(res.ok){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res});
 e.respondWith(font?caches.match(r).then(m=>m||net()):net().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
