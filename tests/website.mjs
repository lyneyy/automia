import assert from 'node:assert/strict';
const base=process.env.AUTOMIA_WEB_URL||'http://127.0.0.1:4174';
const assets={'/':'text/html','/app.js':'application/javascript','/app.css':'text/css','/sw.js':'application/javascript','/manifest.webmanifest':'application/manifest+json','/favicon.svg':'image/svg+xml','/offline.html':'text/html','/icons/icon-192.png':'image/png','/icons/icon-512.png':'image/png','/icons/apple-touch-icon.png':'image/png'};
for(const [path,mime] of Object.entries(assets)){const res=await fetch(base+path);assert.equal(res.status,200,path);assert.ok(res.headers.get('content-type').startsWith(mime),path);assert.ok((await res.arrayBuffer()).byteLength>0,path);}
const shell=await(await fetch(base)).text();assert.ok(shell.includes('<meta name="automia-runtime" content="browser">'));
const sw=await(await fetch(base+'/sw.js')).text();assert.match(sw,/const CACHE='automia-browser-[a-f0-9]{16}';/);
assert.equal((await fetch(base+'/api/workflows')).status,404);
assert.equal((await fetch(base+'/README.md')).status,404);
assert.equal((await fetch(base+'/%2e%2e%5cREADME.md')).status,404);
assert.equal((await fetch(base,{method:'POST'})).status,405);
console.log('PASS website HTTP smoke:10 assets + runtime marker, content-hashed SW, no API/source exposure, path and method guards. Browser layout/install unverified.');
