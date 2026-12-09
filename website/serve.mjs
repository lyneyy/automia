import {createServer} from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./dist/',import.meta.url));
const port=Number(process.env.PORT||4174);
if(!existsSync(path.join(root,'index.html')))throw Error('Bundel website belum ada. Jalankan node website/build.mjs.');
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.woff':'font/woff'};
const server=createServer((req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','no-cache');res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; frame-src 'self' about:; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
 if(req.headers.host!==`127.0.0.1:${port}`){res.writeHead(403);res.end('Gunakan alamat yang ditampilkan di terminal.');return;}
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return;}
 let file;try{const url=new URL(req.url||'/',`http://127.0.0.1:${port}`);const rel=decodeURIComponent(url.pathname);if(rel.includes('\\')||rel.includes('\0'))throw Error();file=path.resolve(root,'.'+(rel==='/'?'/index.html':rel));if(!file.startsWith(root)||!mime[path.extname(file)])throw Error();const body=readFileSync(file);res.writeHead(200,{'Content-Type':`${mime[path.extname(file)]}${['.png','.woff'].includes(path.extname(file))?'':'; charset=utf-8'}`});res.end(req.method==='HEAD'?undefined:body);}catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Halaman tidak ditemukan.');}
});
server.listen(port,'127.0.0.1',()=>console.log(`Automia website / PWA: http://127.0.0.1:${port}\nDraf tersimpan di browser ini. Untuk HP, gunakan hosting HTTPS; alamat ini hanya untuk komputer ini.`));
server.on('error',e=>{console.error(e.message);process.exitCode=1;});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
