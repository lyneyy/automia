import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// Policy tests run the real service-worker code against a small Cache API model.
// This does not replace installation/offline/IndexedDB tests in an actual browser.
const source=readFileSync(new URL('../public/sw.js',import.meta.url),'utf8');
const origin='https://automia.example';
const marker='<meta name="automia-runtime" content="browser">';
const browserShell=`<!doctype html><html><head>${marker}</head><body>Automia browser</body></html>`;
const key=value=>new URL(typeof value==='string'?value:value.url,origin).href;
function harness(mode='browser',shell=browserShell){
 const listeners=new Map(),stores=new Map(),writes=[],network=[];
 let offline=false,reply;
 const fetchMock=async(value)=>{const url=key(value);network.push(url);if(offline)throw Error('offline');if(reply)return reply();return new Response(new URL(url).pathname==='/'?shell:`asset:${new URL(url).pathname}`,{status:200});};
 const cacheApi=name=>({
  match:async value=>stores.get(name)?.get(key(value))?.clone(),
  put:async(value,response)=>{if(!stores.has(name))stores.set(name,new Map());stores.get(name).set(key(value),response.clone());writes.push({name,url:key(value)});},
  addAll:async values=>{for(const value of values){const response=await fetchMock(value);if(!response.ok)throw Error('asset unavailable');await cacheApi(name).put(value,response);}},
 });
 const caches={open:async name=>{if(!stores.has(name))stores.set(name,new Map());return cacheApi(name);},keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name),match:async(value,options={})=>{for(const [name,store] of stores){if(options.cacheName&&name!==options.cacheName)continue;const response=store.get(key(value));if(response)return response.clone();}}};
 let claimed=false,skipped=false;
 const self={location:new URL(`/sw.js?mode=${mode}`,origin),addEventListener:(name,listener)=>listeners.set(name,listener),clients:{claim:async()=>{claimed=true;}},skipWaiting:async()=>{skipped=true;}};
 class RelativeRequest extends Request{constructor(input,options){super(typeof input==='string'?new URL(input,origin):input,options);}}
 vm.runInNewContext(source,{self,caches,fetch:fetchMock,URL,Request:RelativeRequest,Response,Set,console},{filename:'public/sw.js'});
 async function dispatch(name,request){const waiting=[];let response;listeners.get(name)?.({request,waitUntil:p=>waiting.push(Promise.resolve(p)),respondWith:p=>{response=Promise.resolve(p);}});const handled=!!response;const result=response?await response:undefined;await Promise.all(waiting);return {handled,response:result};}
 return {dispatch,stores,writes,network,setOffline:value=>{offline=value;},setReply:value=>{reply=value;},state:()=>({claimed,skipped})};
}
const request=(path,{method='GET',mode='cors'}={})=>({url:new URL(path,origin).href,method,mode});
let count=0;
async function check(name,fn){await fn();count++;console.log('PASS',name);}

await check('Manifest and PNG dimensions support installable application metadata',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../public/manifest.webmanifest',import.meta.url),'utf8'));
 assert.ok(manifest.name&&manifest.short_name);assert.equal(manifest.start_url,'/');assert.equal(manifest.scope,'/');assert.equal(manifest.display,'standalone');
 for(const size of [192,512]){const icon=manifest.icons.find(i=>i.sizes===`${size}x${size}`);assert.ok(icon);const bytes=readFileSync(new URL(`../public${icon.src}`,import.meta.url));assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(bytes.readUInt32BE(16),size);assert.equal(bytes.readUInt32BE(20),size);}
 const apple=readFileSync(new URL('../public/icons/apple-touch-icon.png',import.meta.url));assert.equal(apple.readUInt32BE(16),180);assert.equal(apple.readUInt32BE(20),180);
});
await check('Browser install caches a verified shell and only public assets',async()=>{
 const h=harness();await h.dispatch('install');const paths=h.writes.map(w=>new URL(w.url).pathname);for(const p of ['/','/app.js','/app.css','/manifest.webmanifest','/offline.html'])assert.ok(paths.includes(p),p);assert.ok(paths.every(p=>!p.startsWith('/api/')));assert.equal(h.state().skipped,true);
});
await check('Non-browser worker does not install, activate, or intercept requests',async()=>{
 const h=harness('server');await h.dispatch('install');await h.dispatch('activate');assert.equal((await h.dispatch('fetch',request('/',{mode:'navigate'}))).handled,false);assert.equal(h.writes.length,0);assert.equal(h.network.length,0);assert.equal(h.state().claimed,false);
});
await check('Unauthenticated or wrong-runtime HTML cannot become cached app shell',async()=>{
 const h=harness('browser','<html>Please sign in</html>');await assert.rejects(h.dispatch('install'),/Not an Automia browser shell/);assert.equal(h.writes.length,0);
 const redirected=harness();redirected.setReply(()=>{const r=new Response(browserShell);Object.defineProperty(r,'redirected',{value:true});return r;});await assert.rejects(redirected.dispatch('install'),/Not an Automia browser shell/);assert.equal(redirected.writes.length,0);
});
await check('API, exports, writes, cross-origin and unlisted URLs bypass the cache',async()=>{
 const h=harness();await h.dispatch('install');const before=h.writes.length;
 for(const req of [request('/api/workflows'),request('/api/workflows/a/export?format=eml'),request('/api/analyze',{method:'POST'}),request('/app.js',{method:'POST'}),request('https://other.example/app.js'),request('/secret.txt'),request('/app.js?token=private')])assert.equal((await h.dispatch('fetch',req)).handled,false,req.url);
 assert.equal(h.writes.length,before);
});
await check('Offline navigation and static assets use the pre-cached browser edition',async()=>{
 const h=harness();await h.dispatch('install');h.setOffline(true);const page=await h.dispatch('fetch',request('/',{mode:'navigate'}));assert.equal(page.response.status,200);assert.ok((await page.response.text()).includes(marker));const asset=await h.dispatch('fetch',request('/app.js'));assert.equal(await asset.response.text(),'asset:/app.js');
});
await check('Offline fallback uses an explicit offline page when the shell is absent',async()=>{
 const h=harness();await h.dispatch('install');for(const store of h.stores.values())store.delete(key('/'));h.setOffline(true);const page=await h.dispatch('fetch',request('/',{mode:'navigate'}));assert.equal(await page.response.text(),'asset:/offline.html');
});
await check('Authentication pages and server failures cannot overwrite a valid cached shell',async()=>{
 const h=harness();await h.dispatch('install');const before=h.writes.length;h.setReply(()=>new Response('<html>Sign in</html>',{status:200}));await h.dispatch('fetch',request('/',{mode:'navigate'}));assert.equal(h.writes.length,before);h.setReply(()=>new Response('failed',{status:500}));await h.dispatch('fetch',request('/',{mode:'navigate'}));assert.equal(h.writes.length,before);h.setOffline(true);const page=await h.dispatch('fetch',request('/',{mode:'navigate'}));assert.ok((await page.response.text()).includes(marker));
});
await check('Activation deletes only previous Automia caches',async()=>{
 const h=harness();await h.dispatch('install');h.stores.set('automia-browser-old',new Map());h.stores.set('unrelated-app-cache',new Map());await h.dispatch('activate');assert.equal(h.stores.has('automia-browser-old'),false);assert.equal(h.stores.has('unrelated-app-cache'),true);assert.equal(h.state().claimed,true);assert.ok([...h.stores.keys()].some(n=>n.startsWith('automia-browser-')));
});
console.log(`${count} PWA policy checks passed. Actual browser installation, offline loading and IndexedDB remain unverified.`);
