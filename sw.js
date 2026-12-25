// Service worker: o app abre sem internet; busca a versão nova sempre que houver rede.
const CACHE="blfit-v1.13.12";
const SHELL=["./","index.html","app.css","app.js","plans.js","lucca.js","planilha.js","vendor/three.module.min.js","vendor/supabase.js","manifest.webmanifest","icons/bl-192.png","icons/bl-512.png","icons/bl-apple-180.png","img/capa.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; // Supabase e fontes: direto na rede
  // rede primeiro (pega atualizações), cache se estiver sem internet
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
