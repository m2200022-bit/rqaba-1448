// الصفحة تُجلب من الشبكة أولاً (أحدث إصدار دائماً)، وعند انقطاع الإنترنت أو بطئه الشديد تُعرض آخر نسخة محفوظة
const C='rqaba-shell-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.mode!=='navigate')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);const key=u.origin+u.pathname;
  const net=fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok&&res.type==='basic')await c.put(key,res.clone());return res});
  const slow=new Promise(ok=>setTimeout(ok,6000,null));
  try{const res=await Promise.race([net,slow]);if(res)return res}catch(_){}
  const hit=await c.match(key);if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net})())});
