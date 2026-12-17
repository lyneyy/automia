// Uji alur Google (OAuth PKCE, Gmail, Calendar, refresh token, idempotensi, putuskan) dengan server Google tiruan.
// Tidak memakai akun Google sungguhan. Jalankan: node tests/google.mjs
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';

const MOCK=4199,PORT=4186,BASE=`http://127.0.0.1:${PORT}`;
const calls={token:[],gmail:[],calendar:[],revoke:0};let challenge='',expiresIn=3600,accessCount=0;
const b64url=b=>b.toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const mock=createServer(async(req,res)=>{
 let raw='';for await(const c of req)raw+=c;
 const json=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(data));};
 if(req.url==='/token'){const f=Object.fromEntries(new URLSearchParams(raw));calls.token.push(f);
  if(f.grant_type==='authorization_code'){if(f.code!=='kode-ok'||b64url(createHash('sha256').update(f.code_verifier).digest())!==challenge)return json(400,{error:'invalid_grant'});
   return json(200,{access_token:'akses-'+(++accessCount),refresh_token:'refresh-1',expires_in:expiresIn,scope:'openid email https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/calendar.events'});}
  if(f.grant_type==='refresh_token')return f.refresh_token==='refresh-1'?json(200,{access_token:'akses-'+(++accessCount),expires_in:3600}):json(400,{error:'invalid_grant'});
  return json(400,{error:'unsupported'});}
 if(req.url==='/userinfo')return json(200,{email:'kelompok9@example.com'});
 if(req.url==='/gmail'){calls.gmail.push({auth:req.headers.authorization,body:JSON.parse(raw)});return json(200,{id:'pesan-'+calls.gmail.length});}
 if(req.url==='/calendar'){calls.calendar.push({auth:req.headers.authorization,body:JSON.parse(raw)});return json(200,{id:'acara-1',htmlLink:'https://calendar.google.com/event?eid=acara-1'});}
 if(req.url==='/revoke'){calls.revoke++;return json(200,{});}
 json(404,{});
});
await new Promise(r=>mock.listen(MOCK,'127.0.0.1',r));
const dataDir=mkdtempSync(path.join(tmpdir(),'automia-google-'));
const m=`http://127.0.0.1:${MOCK}`;
const server=spawn(process.execPath,['local/server.mjs'],{env:{...process.env,PORT:String(PORT),AUTOMIA_DATA_DIR:dataDir,GOOGLE_CLIENT_ID:'klien-uji',GOOGLE_CLIENT_SECRET:'rahasia-uji',GOOGLE_AUTH_URL:m+'/auth',GOOGLE_TOKEN_URL:m+'/token',GOOGLE_USERINFO_URL:m+'/userinfo',GOOGLE_GMAIL_URL:m+'/gmail',GOOGLE_CALENDAR_URL:m+'/calendar',GOOGLE_REVOKE_URL:m+'/revoke'},stdio:'pipe'});
await new Promise((resolve,reject)=>{server.stdout.on('data',d=>{if(String(d).includes('Automia siap'))resolve();});server.on('exit',c=>reject(Error('server berhenti '+c)));setTimeout(()=>reject(Error('server tidak siap')),8000);});
let count=0;const check=async(name,fn)=>{await fn();count++;console.log('PASS',name);};
let cookie='';
const api=async(p,body,method)=>{const r=await fetch(BASE+p,{method:method||(body?'POST':'GET'),headers:{Cookie:cookie,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,redirect:'manual'});return {status:r.status,data:await r.json().catch(()=>null),headers:r.headers};};
try{
 await check('Sesi lokal dan status awal: terkonfigurasi, belum terhubung',async()=>{const r=await fetch(BASE+'/');cookie=r.headers.get('set-cookie').split(';')[0];const s=await api('/api/google/status');assert.equal(s.status,200);assert.equal(s.data.configured,true);assert.equal(s.data.connected,false);assert.equal(s.data.redirectUri,`${BASE}/auth/google/callback`);});
 await check('Mulai login tanpa sesi lokal dialihkan ke beranda',async()=>{const r=await fetch(BASE+'/auth/google/start',{redirect:'manual'});assert.equal(r.status,302);assert.equal(r.headers.get('location'),'/');});
 let state='';
 await check('Mulai login: PKCE S256, offline access, scope Gmail dan Calendar',async()=>{const r=await fetch(BASE+'/auth/google/start',{headers:{Cookie:cookie},redirect:'manual'});assert.equal(r.status,302);const u=new URL(r.headers.get('location'));assert.equal(u.origin+u.pathname,m+'/auth');assert.equal(u.searchParams.get('client_id'),'klien-uji');assert.equal(u.searchParams.get('code_challenge_method'),'S256');assert.equal(u.searchParams.get('access_type'),'offline');assert.ok(u.searchParams.get('scope').includes('gmail.send'));assert.ok(u.searchParams.get('scope').includes('calendar.events'));state=u.searchParams.get('state');challenge=u.searchParams.get('code_challenge');assert.ok(state.length>20);});
 await check('Callback dengan state palsu ditolak',async()=>{const r=await fetch(BASE+'/auth/google/callback?code=kode-ok&state=palsu',{redirect:'manual'});assert.equal(r.status,302);assert.match(r.headers.get('location'),/google=gagal/);});
 await check('Callback sah menyimpan akun tanpa membocorkan token ke browser',async()=>{const r=await fetch(BASE+`/auth/google/callback?code=kode-ok&state=${state}`,{redirect:'manual'});assert.equal(r.headers.get('location'),'/?google=terhubung');const s=await api('/api/google/status');assert.equal(s.data.connected,true);assert.equal(s.data.email,'kelompok9@example.com');assert.equal(s.data.gmail,true);assert.equal(s.data.calendar,true);assert.ok(!JSON.stringify(s.data).includes('refresh-1'));assert.ok(!JSON.stringify(s.data).includes('akses-'));});
 await check('State hanya bisa dipakai sekali',async()=>{const r=await fetch(BASE+`/auth/google/callback?code=kode-ok&state=${state}`,{redirect:'manual'});assert.match(r.headers.get('location'),/google=gagal/);});
 const entities={title:'Rapat Evaluasi',recipient:'tim@example.com',date:'2026-12-01',time:'10:00',location:'Ruang A',color:'#2563eb',theme:'minimalis',body:''};
 const draft=await api('/api/workflows',{instruction:'uji google',entities,actions:['email','calendar'],status:'draft'});
 await check('Draf yang belum disetujui tidak bisa dikirim',async()=>{const r=await api(`/api/workflows/${draft.data.id}/google`,{action:'gmail',revision:draft.data.revision});assert.equal(r.status,409);assert.equal(calls.gmail.length,0);});
 const ok=await api('/api/workflows',{id:draft.data.id,revision:draft.data.revision,instruction:'uji google',entities,actions:['email','calendar'],status:'approved'});
 await check('Revisi lama ditolak',async()=>{const r=await api(`/api/workflows/${draft.data.id}/google`,{action:'gmail',revision:draft.data.revision});assert.equal(r.status,409);});
 await check('Kirim lewat Gmail: MIME berisi penerima dan subjek',async()=>{const r=await api(`/api/workflows/${ok.data.id}/google`,{action:'gmail',revision:ok.data.revision});assert.equal(r.status,200);assert.equal(r.data.replayed,false);assert.equal(calls.gmail.length,1);const mime=Buffer.from(calls.gmail[0].body.raw.replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('utf8');assert.ok(mime.includes('To: tim@example.com'));assert.ok(mime.includes('Subject: =?UTF-8?B?'));assert.ok(!mime.includes('X-Unsent'));assert.equal(calls.gmail[0].auth,'Bearer akses-1');});
 await check('Mengirim ulang revisi yang sama tidak mengirim dua kali',async()=>{const r=await api(`/api/workflows/${ok.data.id}/google`,{action:'gmail',revision:ok.data.revision});assert.equal(r.data.replayed,true);assert.equal(calls.gmail.length,1);});
 await check('Simpan ke Google Calendar: waktu WIB dan durasi 60 menit',async()=>{const r=await api(`/api/workflows/${ok.data.id}/google`,{action:'calendar',revision:ok.data.revision});assert.equal(r.status,200);assert.equal(r.data.link,'https://calendar.google.com/event?eid=acara-1');const b=calls.calendar[0].body;assert.equal(b.summary,'Rapat Evaluasi');assert.equal(b.location,'Ruang A');assert.deepEqual(b.start,{dateTime:'2026-12-01T10:00:00',timeZone:'Asia/Jakarta'});assert.deepEqual(b.end,{dateTime:'2026-12-01T11:00:00',timeZone:'Asia/Jakarta'});});
 await check('Riwayat tindakan Google tersimpan per revisi',async()=>{const r=await api(`/api/workflows/${ok.data.id}/google`);assert.deepEqual(r.data.done.map(d=>d.action).sort(),['calendar','gmail']);});
 await check('Kirim undangan lewat Gmail: email HTML multipart dengan cadangan teks',async()=>{const inv=await api('/api/workflows',{instruction:'uji undangan',entities:{...entities,title:'Syukuran Kelompok 9',color:'#db2777'},actions:['html_invitation'],status:'approved'});const r=await api(`/api/workflows/${inv.data.id}/google`,{action:'gmail_invite',revision:inv.data.revision});assert.equal(r.status,200);const last=calls.gmail[calls.gmail.length-1];const mime=Buffer.from(last.body.raw.replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('utf8');assert.ok(mime.includes('To: tim@example.com'));assert.ok(mime.includes('multipart/alternative'));assert.ok(mime.includes('Content-Type: text/plain'));assert.ok(mime.includes('Content-Type: text/html'));const parts=mime.split(/\r\n\r\n/);const html=Buffer.from(parts[parts.length-1].split('\r\n--')[0].replace(/\r\n/g,''),'base64').toString('utf8');assert.ok(html.includes('Syukuran Kelompok 9')&&html.includes('Anda diundang'));const again=await api(`/api/workflows/${inv.data.id}/google`,{action:'gmail_invite',revision:inv.data.revision});assert.equal(again.data.replayed,true);});
 await check('Undangan tanpa penerima tidak bisa dikirim lewat Gmail',async()=>{const inv=await api('/api/workflows',{instruction:'uji undangan kosong',entities:{...entities,recipient:''},actions:['html_invitation'],status:'approved'});const r=await api(`/api/workflows/${inv.data.id}/google`,{action:'gmail_invite',revision:inv.data.revision});assert.equal(r.status,400);});
 await check('Tindakan yang tidak ada di draf ditolak',async()=>{const only=await api('/api/workflows',{instruction:'x',entities,actions:['email'],status:'approved'});const r=await api(`/api/workflows/${only.data.id}/google`,{action:'calendar',revision:only.data.revision});assert.equal(r.status,400);});
 await check('Putuskan sambungan mencabut token dan menghapus akun',async()=>{const r=await api('/api/google/disconnect',{});assert.equal(r.data.connected,false);assert.equal(calls.revoke,1);const s=await api(`/api/workflows/${ok.data.id}/google`);assert.equal(s.status,200);});
 await check('Token kedaluwarsa diperbarui otomatis memakai refresh token',async()=>{expiresIn=0;const r=await fetch(BASE+'/auth/google/start',{headers:{Cookie:cookie},redirect:'manual'});const u=new URL(r.headers.get('location'));challenge=u.searchParams.get('code_challenge');await fetch(BASE+`/auth/google/callback?code=kode-ok&state=${u.searchParams.get('state')}`,{redirect:'manual'});const fresh=await api('/api/workflows',{instruction:'y',entities,actions:['email'],status:'approved'});const before=calls.token.filter(t=>t.grant_type==='refresh_token').length;const s=await api(`/api/workflows/${fresh.data.id}/google`,{action:'gmail',revision:fresh.data.revision});assert.equal(s.status,200);assert.equal(calls.token.filter(t=>t.grant_type==='refresh_token').length,before+1);});
 await check('Endpoint Google memerlukan sesi lokal',async()=>{const r=await fetch(BASE+'/api/google/status');assert.equal(r.status,401);});
 console.log(`${count} Google checks passed (server Google tiruan, bukan akun sungguhan).`);
}finally{server.kill();mock.close();rmSync(dataDir,{recursive:true,force:true});}
