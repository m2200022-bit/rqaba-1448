// تسريع فتح النظام: يُعرض آخر نسخة محفوظة فوراً، ويُجلب الجديد في الخلفية ثم يُنبَّه المستخدم لإعادة التحميل
const C='rqaba-shell-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.mode!=='navigate')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);const key=u.origin+u.pathname;const hit=await c.match(key);
  const net=fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok&&res.type==='basic'){const tag=x=>x&&(x.headers.get('etag')||x.headers.get('last-modified'));const changed=hit&&tag(hit)!==tag(res);await c.put(key,res.clone());if(changed){(await self.clients.matchAll({type:'window'})).forEach(cl=>cl.postMessage({t:'rq-upd'}))}}return res}).catch(()=>hit||Response.error());
  if(hit){e.waitUntil(net.then(()=>{},()=>{}));return hit}return net})())});
