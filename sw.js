// Receives a PDF shared to the installed tool on Android and hands it to the page. Nothing else is touched.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='POST'||!u.pathname.endsWith('/share'))return;
  e.respondWith((async()=>{
    const c=await caches.open('shared');
    for(const k of await c.keys())await c.delete(k);
    let i=0;
    for(const f of(await e.request.formData()).getAll('files'))if(f instanceof File)await c.put('./shared-'+(i++),new Response(f,{headers:{'content-type':'application/pdf','x-name':encodeURIComponent(f.name)}}));
    return Response.redirect('./?shared=1',303);
  })());
});
