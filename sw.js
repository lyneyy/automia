/* Only the standalone browser edition may cache its public app shell. */
const BROWSER_MODE=new URL(self.location.href).searchParams.get('mode')==='browser';
const CACHE='automia-browser-609b60ef76b9773b';
const ASSETS=['/automia/app.js','/automia/app.css','/automia/favicon.svg','/automia/manifest.webmanifest','/automia/icons/icon-192.png','/automia/icons/icon-512.png','/automia/icons/apple-touch-icon.png','/automia/offline.html','/automia/fonts/montserrat.woff'];
const ALLOWED=new Set(ASSETS);
const SHELL_MARKER='<meta name="automia-runtime" content="browser">';
self.addEventListener('install',event=>{
 if(!BROWSER_MODE)return;
 event.waitUntil((async()=>{
  const shell=await fetch('/automia/',{cache:'reload',credentials:'same-origin'});
  if(!shell.ok||shell.redirected||!(await shell.clone().text()).includes(SHELL_MARKER))throw Error('Not an Automia browser shell');
  const cache=await caches.open(CACHE);
  await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
  await cache.put('/automia/',shell);
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 if(!BROWSER_MODE)return;
 event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('automia-browser-')&&name!==CACHE)await caches.delete(name);await self.clients.claim();})());
});
self.addEventListener('fetch',event=>{
 if(!BROWSER_MODE||event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin||url.pathname.startsWith('/automia/api/'))return;
 if(event.request.mode==='navigate'){
  event.respondWith((async()=>{
   try{const response=await fetch(event.request);if(response.ok&&!response.redirected&&(await response.clone().text()).includes(SHELL_MARKER)){const cache=await caches.open(CACHE);await cache.put('/automia/',response.clone());}return response;}
   catch{return await caches.match('/automia/',{cacheName:CACHE})||await caches.match('/automia/offline.html',{cacheName:CACHE})||Response.error();}
  })());
 }else if(ALLOWED.has(url.pathname)&&!url.search){
  event.respondWith((async()=>await caches.match(url.pathname,{cacheName:CACHE})||fetch(event.request))());
 }
});
