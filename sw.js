// Offline cache for the Clovelly round tracker. A new build gets a new cache name.
const V="clovelly-1797600167";
const CORE=["./","index.html","course.jpg","logo.png","supabase.js","manifest.json","icon-180.png","icon-192.png"];
const HOLES=Array.from({length:18},(_,i)=>"holes/h"+(i+1)+".jpg");
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("message",e=>{if(e.data==="holes")caches.open(V).then(c=>Promise.all(HOLES.map(h=>c.match(h).then(m=>m||c.add(h).catch(()=>{})))))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(req,res)=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(req,c))}return res};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin===self.location.origin){
    if(u.pathname.includes("/holes-hq/")){e.respondWith(fetch(r).catch(()=>caches.match(u.pathname.replace("/holes-hq/","/holes/").replace(/^.*\/holes\//,"holes/")).then(m=>m||Response.error())));return}
    if(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html")){e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));return}
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>put(r,res))));return}
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))));
});
