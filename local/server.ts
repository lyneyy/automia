import {createServer, type IncomingMessage} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {createHash,randomBytes,randomUUID,timingSafeEqual} from 'node:crypto';
import {mkdirSync,readFileSync,existsSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {z} from 'zod';
import {analyze,modelInfo,validRecipients} from '../lib/nlp';
import {entitiesSchema,actionsSchema,approvalIssues} from '../lib/validation';
import {invitation,calendar,emailFile} from '../lib/artifacts';
import {createGoogle,GoogleError} from './google';
const base=fileURLToPath(new URL('./',import.meta.url));
const dataDir=process.env.AUTOMIA_DATA_DIR||path.join(base,'data');
mkdirSync(dataDir,{recursive:true});
const db=new DatabaseSync(path.join(dataDir,'automia.sqlite'));
db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS workflows(id TEXT PRIMARY KEY,title TEXT NOT NULL,instruction TEXT NOT NULL,payload TEXT NOT NULL,status TEXT NOT NULL,createdAt TEXT NOT NULL,updatedAt TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 1); CREATE TABLE IF NOT EXISTS save_requests(requestId TEXT PRIMARY KEY,fingerprint TEXT NOT NULL,result TEXT NOT NULL);');
const secretPath=path.join(dataDir,'session.key');
const secret=existsSync(secretPath)?readFileSync(secretPath,'utf8'):randomBytes(32).toString('hex');
if(!/^[a-f0-9]{64}$/.test(secret))throw Error('Kunci sesi lokal tidak valid. Pulihkan session.key dari cadangan atau hapus hanya file kunci untuk membuat sesi baru.');
if(!existsSync(secretPath))writeFileSync(secretPath,secret,{mode:0o600});
const port=Number(process.env.PORT||4173);
if(!Number.isInteger(port)||port<1||port>65535)throw Error('PORT harus berupa angka 1 sampai 65535.');
const host='127.0.0.1:'+port;
class HttpError extends Error{constructor(public status:number,message:string){super(message);}}
const google=createGoogle(db,secret,base,host);
const googleActionSchema=z.object({action:z.enum(['gmail','calendar','gmail_invite']),revision:z.number().int().positive()});
const MAX_BODY=65536;
async function body(req:IncomingMessage):Promise<unknown>{
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||''))throw new HttpError(415,'Kirim data dalam format JSON. Muat ulang aplikasi lalu coba lagi.');
 if(Number(req.headers['content-length'])>MAX_BODY){req.resume();throw new HttpError(413,'Data terlalu panjang. Ringkas instruksi atau isi pesan.');}
 return new Promise((resolve,reject)=>{
  let length=0;const chunks:Buffer[]=[];
  const cleanup=()=>{req.off('data',onData);req.off('end',onEnd);req.off('error',onError);req.off('aborted',onAborted);};
  const fail=(error:HttpError)=>{cleanup();req.once('error',()=>{});req.resume();reject(error);};
  const onData=(chunk:Buffer)=>{length+=chunk.length;if(length>MAX_BODY){fail(new HttpError(413,'Data terlalu panjang. Ringkas instruksi atau isi pesan.'));return;}chunks.push(chunk);};
  const onEnd=()=>{cleanup();try{resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));}catch{reject(new HttpError(400,'Format data tidak valid. Muat ulang aplikasi lalu coba lagi.'));}};
  const onError=()=>fail(new HttpError(400,'Data tidak selesai diterima. Coba lagi.'));
  const onAborted=()=>fail(new HttpError(400,'Permintaan terputus. Coba lagi.'));
  req.on('data',onData);req.once('end',onEnd);req.once('error',onError);req.once('aborted',onAborted);
 });
}
function authorized(cookie:string|undefined){
 const value=cookie?.split(';').map(c=>c.trim()).find(c=>c.startsWith('automia_session='))?.slice(16)||'';
 return /^[a-f0-9]{64}$/.test(value)&&timingSafeEqual(Buffer.from(value),Buffer.from(secret));
}
const saveSchema=z.object({requestId:z.string().uuid().optional(),id:z.string().uuid().optional(),revision:z.number().int().positive().optional(),instruction:z.string().trim().min(1).max(2000),entities:entitiesSchema,actions:actionsSchema,status:z.enum(['draft','approved'])});
const analyzeSchema=z.object({text:z.string().trim().min(3).max(2000),context:z.object({entities:entitiesSchema,actions:actionsSchema}).optional()});
function validationMessage(error:z.ZodError){
 const field=error.issues[0]?.path.join('.')||'';
 if(field==='text'||field==='instruction')return 'Tulis instruksi dengan panjang 3 sampai 2.000 karakter untuk dianalisis, atau 1 sampai 2.000 karakter untuk disimpan.';
 if(field==='actions')return 'Pilih satu sampai tiga jenis hasil yang berbeda.';
 if(field==='entities.date')return 'Tanggal tidak valid. Gunakan tanggal yang benar pada pemilih tanggal.';
 if(field==='entities.time')return 'Jam tidak valid. Gunakan format 00.00 sampai 23.59 WIB.';
 if(field==='entities.recipient')return 'Alamat penerima terlalu panjang. Batasi sampai 500 karakter.';
 if(field==='entities.title')return 'Batasi judul sampai 180 karakter.';
 if(field==='entities.body')return 'Batasi isi pesan sampai 6.000 karakter.';
 if(field==='revision'||field==='id'||field==='requestId')return 'Identitas atau versi draf tidak valid. Buka ulang draf dari riwayat.';
 return 'Periksa kelengkapan dan format isian sebelum menyimpan.';
}
const assets:Record<string,string>={
 '/app.js':'application/javascript; charset=utf-8','/app.css':'text/css; charset=utf-8','/favicon.svg':'image/svg+xml',
 '/manifest.webmanifest':'application/manifest+json; charset=utf-8','/sw.js':'application/javascript; charset=utf-8',
 '/offline.html':'text/html; charset=utf-8','/icons/icon-192.png':'image/png','/icons/icon-512.png':'image/png','/icons/apple-touch-icon.png':'image/png','/fonts/montserrat.woff':'font/woff',
};
const app=createServer(async(req,res)=>{
 const send=(status:number,data:unknown)=>{if(res.destroyed)return;res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));};
 const method=(allowed:string[])=>{if(!allowed.includes(req.method||'')){res.setHeader('Allow',allowed.join(', '));throw new HttpError(405,'Metode permintaan tidak didukung.');}};
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');
 try{
  if(req.headers.host!==host)throw new HttpError(403,'Gunakan alamat lokal yang ditampilkan saat aplikasi dijalankan.');
  const origin=req.headers.origin;if(origin&&origin!=='http://'+host)throw new HttpError(403,'Permintaan dari situs lain ditolak.');
  const url=new URL(req.url||'/','http://'+host);
  if(url.pathname==='/api/health'){method(['GET']);send(200,{status:'ok',mode:'local-single-user'});return;}
  const redirect=(location:string)=>{res.writeHead(302,{Location:location});res.end();};
  if(url.pathname==='/auth/google/start'){
   method(['GET']);if(!authorized(req.headers.cookie)){redirect('/');return;}
   try{redirect(google.start());}catch(e){redirect('/?google=gagal&pesan='+encodeURIComponent(e instanceof GoogleError?e.message:'Login Google belum bisa dimulai.'));}
   return;
  }
  if(url.pathname==='/auth/google/callback'){
   method(['GET']);
   try{await google.callback(url.searchParams);redirect('/?google=terhubung');}catch(e){redirect('/?google=gagal&pesan='+encodeURIComponent(e instanceof GoogleError?e.message:'Login Google gagal diselesaikan.'));}
   return;
  }
  if(url.pathname.startsWith('/api/')){
   if(!authorized(req.headers.cookie))throw new HttpError(401,'Buka halaman Automia untuk memulai sesi lokal.');
   if(url.pathname==='/api/analyze'){
    method(['POST']);const input=analyzeSchema.parse(await body(req));
    send(200,{analysis:analyze(input.text,input.context),model:modelInfo});return;
   }
   if(url.pathname==='/api/workflows'){
    method(['GET','POST']);
    if(req.method==='GET'){
     const rows=db.prepare('SELECT * FROM workflows ORDER BY updatedAt DESC,id DESC LIMIT 100').all();send(200,{items:rows.map(r=>({...r,payload:JSON.parse(r.payload as string)}))});return;
    }
    const data=saveSchema.parse(await body(req));if(!data.entities.title.trim())throw new HttpError(400,'Judul perlu diisi.');
    if(data.status==='approved'){const issues=approvalIssues(data.entities,data.actions);if(issues.length)throw new HttpError(400,issues.join(' '));}
    const {requestId,...operation}=data;
    const fingerprint=createHash('sha256').update(JSON.stringify(operation)).digest('hex');
    if(requestId){
     const prior=db.prepare('SELECT fingerprint,result FROM save_requests WHERE requestId=?').get(requestId);
     if(prior){if(prior.fingerprint!==fingerprint)throw new HttpError(409,'Permintaan penyimpanan sudah dipakai untuk perubahan lain. Coba simpan kembali.');send(200,{...JSON.parse(prior.result as string),replayed:true});return;}
    }
    const now=new Date().toISOString(),payload=JSON.stringify({entities:data.entities,actions:data.actions});
    db.exec('BEGIN IMMEDIATE');
    try{
     let saved:{id:string;revision:number;status:string};
     if(data.id){
      if(!data.revision)throw new HttpError(400,'Versi draf tidak ditemukan.');
      const result=db.prepare('UPDATE workflows SET title=?,instruction=?,payload=?,status=?,updatedAt=?,revision=revision+1 WHERE id=? AND revision=?').run(data.entities.title.trim(),data.instruction,payload,data.status,now,data.id,data.revision);
      if(!result.changes)throw new HttpError(409,'Draf berubah atau tidak tersedia. Buka ulang dari riwayat.');
      saved={id:data.id,revision:data.revision+1,status:data.status};
     }else{
      const id=randomUUID();db.prepare('INSERT INTO workflows(id,title,instruction,payload,status,createdAt,updatedAt,revision) VALUES(?,?,?,?,?,?,?,?)').run(id,data.entities.title.trim(),data.instruction,payload,data.status,now,now,1);
      saved={id,revision:1,status:data.status};
     }
     if(requestId)db.prepare('INSERT INTO save_requests VALUES(?,?,?)').run(requestId,fingerprint,JSON.stringify(saved));
     db.exec('COMMIT');send(data.id?200:201,saved);return;
    }catch(error){db.exec('ROLLBACK');throw error;}
   }
   if(url.pathname==='/api/google/status'){method(['GET']);send(200,google.status());return;}
   if(url.pathname==='/api/google/disconnect'){method(['POST']);await body(req);send(200,await google.disconnect());return;}
   const googleMatch=url.pathname.match(/^\/api\/workflows\/([a-f0-9-]{36})\/google$/);
   if(googleMatch){
    method(['GET','POST']);
    const row=db.prepare('SELECT * FROM workflows WHERE id=?').get(googleMatch[1]);if(!row)throw new HttpError(404,'Draf tidak ditemukan.');
    if(req.method==='GET'){send(200,{revision:row.revision,done:google.history(googleMatch[1],Number(row.revision))});return;}
    const input=googleActionSchema.parse(await body(req));
    if(row.revision!==input.revision)throw new HttpError(409,'Draf sudah berubah. Buka versi terbaru dari riwayat sebelum mengirim.');
    if(row.status!=='approved')throw new HttpError(409,'Setujui hasil terlebih dahulu sebelum mengirim ke Google.');
    const p=JSON.parse(row.payload as string);
    const need=input.action==='gmail'?'email':input.action==='calendar'?'calendar':'html_invitation';
    if(!p.actions.includes(need))throw new HttpError(400,'Draf ini tidak memuat '+(need==='email'?'email':need==='calendar'?'acara kalender':'undangan')+'.');
    const issues=approvalIssues(p.entities,[need]);if(issues.length)throw new HttpError(400,issues.join(' '));
    if(need==='html_invitation'&&!validRecipients(p.entities.recipient))throw new HttpError(400,'Isi alamat email penerima undangan yang valid, dipisahkan dengan koma jika lebih dari satu.');
    send(200,await google.perform(googleMatch[1],input.revision,input.action,p.entities));return;
   }
   const match=url.pathname.match(/^\/api\/workflows\/([a-f0-9-]{36})\/export$/);
   if(match){
    method(['GET']);
    const revision=url.searchParams.get('revision');if(!revision||!/^\d+$/.test(revision)||!Number.isSafeInteger(Number(revision))||Number(revision)<1)throw new HttpError(400,'Versi hasil belum dipilih. Buka draf dari riwayat, periksa, lalu unduh kembali.');
    const row=db.prepare('SELECT * FROM workflows WHERE id=?').get(match[1]);if(!row)throw new HttpError(404,'Draf tidak ditemukan.');
    if(row.revision!==Number(revision))throw new HttpError(409,'Draf sudah berubah. Buka versi terbaru dari riwayat sebelum mengunduh.');
    if(row.status!=='approved')throw new HttpError(409,'Setujui pratinjau sebelum mengunduh.');
    const p=JSON.parse(row.payload as string),format=url.searchParams.get('format');let content='',type='';
    if(format==='html'&&p.actions.includes('html_invitation')){content=invitation(p.entities);type='text/html';}
    else if(format==='eml'&&p.actions.includes('email')){content=emailFile(p.entities);type='message/rfc822';}
    else if(format==='ics'&&p.actions.includes('calendar')){content=calendar(p.entities,match[1]);type='text/calendar';}
    else throw new HttpError(400,'Jenis file tidak sesuai draf.');
    res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Content-Disposition':'attachment; filename="automia-'+match[1]+'.'+format+'"'});res.end(content);return;
   }
   throw new HttpError(404,'Halaman tidak ditemukan.');
  }
  method(['GET','HEAD']);
  if(url.pathname==='/'){
   res.setHeader('Set-Cookie','automia_session='+secret+'; HttpOnly; SameSite=Strict; Path=/');
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; frame-src 'self' about:; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});
   res.end(req.method==='HEAD'?'':'<!doctype html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffffff"><title>Automia: Ruang kerja lebih ringan</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/app.css"></head><body><div id="root"></div><script src="/app.js" defer></script></body></html>');return;
  }
  if(assets[url.pathname]){
   const assetPath=path.join(base,'public',url.pathname.slice(1));if(!existsSync(assetPath))throw new HttpError(404,'Berkas aplikasi belum tersedia. Bangun ulang aplikasi.');
   res.writeHead(200,{'Content-Type':assets[url.pathname]});res.end(req.method==='HEAD'?undefined:readFileSync(assetPath));return;
  }
  throw new HttpError(404,'Halaman tidak ditemukan.');
 }catch(e){if(e instanceof HttpError||e instanceof GoogleError)send(e.status,{error:e.message});else if(e instanceof z.ZodError)send(400,{error:validationMessage(e)});else{console.error('Request failed',e instanceof Error?e.name:'unknown');send(500,{error:'Layanan mengalami kendala. Coba kembali.'});}}
});
app.requestTimeout=30000;app.headersTimeout=15000;
app.listen(port,'127.0.0.1',()=>console.log('Automia siap: http://'+host+'\nMode lokal satu pengguna. Tutup jendela ini untuk menghentikan server.'));
app.on('error',err=>{console.error('Server gagal dimulai:',err.message);process.exitCode=1;});
for(const signal of ['SIGINT','SIGTERM'] as const)process.on(signal,()=>app.close(()=>{db.close();process.exit(0);}));

