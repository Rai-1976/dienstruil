/* Dienstruil: altijd eerst de nieuwste versie van internet. Alleen als dat niet lukt, de versie die op de telefoon staat. */
const NAAM='dienstruil-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAAM).then(c=>c.add(new Request('./',{cache:'no-cache'}))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const sleutel=q.mode==='navigate'?self.registration.scope:q;
  e.respondWith((async()=>{
    const oud=()=>caches.match(sleutel);
    try{
      const r=await fetch(q);
      if(r.ok){const k=r.clone();e.waitUntil(caches.open(NAAM).then(c=>c.put(sleutel,k)).catch(()=>{}));return r}
      return r.status>=500&&await oud()||r;
    }catch(f){const o=await oud();if(o)return o;throw f}
  })());
});
