// Newest version first; the saved copy when there is no internet.
const C="cookbook-1",CORE=["./","recipes.js","manifest.webmanifest","img/cover.webp","img/pie.webp","img/corner.webp","img/small.webp","img/rose.webp","img/peach.webp","img/garland.webp"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request,e.request.url.startsWith(location.origin)?{cache:"no-cache"}:{}).then(r=>{if(r.ok||r.type==="opaque"){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("./"):Response.error()))))});
