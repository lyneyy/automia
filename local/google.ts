// Sambungan opsional ke akun Google (OAuth 2.0 + PKCE) untuk mengirim email lewat Gmail API
// dan membuat acara lewat Google Calendar API dari backend lokal.
// Kredensial OAuth (tipe "Desktop app") dibaca dari variabel lingkungan GOOGLE_CLIENT_ID dan
// GOOGLE_CLIENT_SECRET, atau dari file local/google-client.json yang diunduh dari Google Cloud Console.
// Refresh token disimpan terenkripsi (AES-256-GCM) di database lokal dan tidak pernah dikirim ke browser.
import {createCipheriv,createDecipheriv,createHash,randomBytes} from 'node:crypto';
import {existsSync,readFileSync} from 'node:fs';
import path from 'node:path';
import type {DatabaseSync} from 'node:sqlite';
import type {Entities} from '../lib/nlp';
import {emailFile,invitationEmailFile} from '../lib/artifacts';

const env=process.env;
const URLS={
 auth:env.GOOGLE_AUTH_URL||'https://accounts.google.com/o/oauth2/v2/auth',
 token:env.GOOGLE_TOKEN_URL||'https://oauth2.googleapis.com/token',
 revoke:env.GOOGLE_REVOKE_URL||'https://oauth2.googleapis.com/revoke',
 userinfo:env.GOOGLE_USERINFO_URL||'https://openidconnect.googleapis.com/v1/userinfo',
 gmail:env.GOOGLE_GMAIL_URL||'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
 calendar:env.GOOGLE_CALENDAR_URL||'https://www.googleapis.com/calendar/v3/calendars/primary/events',
};
export const SCOPE_GMAIL='https://www.googleapis.com/auth/gmail.send';
export const SCOPE_CALENDAR='https://www.googleapis.com/auth/calendar.events';
const SCOPES=['openid','email',SCOPE_GMAIL,SCOPE_CALENDAR];

export class GoogleError extends Error{constructor(public status:number,message:string){super(message);}}
type Client={clientId:string;clientSecret:string};
type Row={email:string;refresh:string;access:string;expiresAt:number;scope:string;connectedAt:string};

const b64url=(buf:Buffer)=>buf.toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');

export function createGoogle(db:DatabaseSync,secret:string,base:string,host:string){
 db.exec('CREATE TABLE IF NOT EXISTS google_account(id INTEGER PRIMARY KEY CHECK(id=1),email TEXT NOT NULL,refresh TEXT NOT NULL,access TEXT NOT NULL,expiresAt INTEGER NOT NULL,scope TEXT NOT NULL,connectedAt TEXT NOT NULL); CREATE TABLE IF NOT EXISTS google_actions(workflowId TEXT NOT NULL,revision INTEGER NOT NULL,action TEXT NOT NULL,status TEXT NOT NULL,externalId TEXT,link TEXT,createdAt TEXT NOT NULL,PRIMARY KEY(workflowId,revision,action));');
 db.exec("DELETE FROM google_actions WHERE status='pending'");
 const key=createHash('sha256').update(secret+':google-token').digest();
 const encrypt=(text:string)=>{const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv);const out=Buffer.concat([c.update(text,'utf8'),c.final()]);return [iv,c.getAuthTag(),out].map(b64url).join('.');};
 const decrypt=(value:string)=>{const [iv,tag,data]=value.split('.').map(v=>Buffer.from(v.replace(/-/g,'+').replace(/_/g,'/'),'base64'));const d=createDecipheriv('aes-256-gcm',key,iv);d.setAuthTag(tag);return Buffer.concat([d.update(data),d.final()]).toString('utf8');};
 const redirectUri='http://'+host+'/auth/google/callback';
 const pending=new Map<string,{verifier:string;created:number}>();

 function client():Client|null{
  if(env.GOOGLE_CLIENT_ID&&env.GOOGLE_CLIENT_SECRET)return {clientId:env.GOOGLE_CLIENT_ID,clientSecret:env.GOOGLE_CLIENT_SECRET};
  const file=env.GOOGLE_CLIENT_FILE||path.join(base,'google-client.json');
  if(!existsSync(file))return null;
  try{const raw=JSON.parse(readFileSync(file,'utf8'));const c=raw.installed||raw.web||raw;if(typeof c.client_id==='string'&&typeof c.client_secret==='string')return {clientId:c.client_id,clientSecret:c.client_secret};}catch{/* format salah */}
  throw new GoogleError(500,'File google-client.json tidak bisa dibaca. Unduh ulang JSON klien OAuth dari Google Cloud Console.');
 }
 const account=()=>db.prepare('SELECT * FROM google_account WHERE id=1').get() as Row|undefined;

 async function post(url:string,form:Record<string,string>){
  let res:Response;
  try{res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(form)});}
  catch{throw new GoogleError(502,'Google tidak bisa dihubungi. Periksa koneksi internet lalu coba lagi.');}
  const data=await res.json().catch(()=>({})) as Record<string,unknown>;
  return {ok:res.ok,status:res.status,data};
 }

 function status(){
  let configured=false,configError='';
  try{configured=!!client();}catch(e){configError=(e as Error).message;}
  const row=account();
  return {configured,configError,connected:!!row,email:row?.email||'',gmail:!!row?.scope.includes(SCOPE_GMAIL),calendar:!!row?.scope.includes(SCOPE_CALENDAR),redirectUri};
 }

 function start(){
  const c=client();if(!c)throw new GoogleError(400,'Google belum dikonfigurasi. Simpan google-client.json di folder local, lalu jalankan ulang Automia.');
  for(const [k,v] of pending)if(Date.now()-v.created>600000)pending.delete(k);
  const state=b64url(randomBytes(24)),verifier=b64url(randomBytes(48));
  pending.set(state,{verifier,created:Date.now()});
  const q=new URLSearchParams({client_id:c.clientId,redirect_uri:redirectUri,response_type:'code',scope:SCOPES.join(' '),state,code_challenge:b64url(createHash('sha256').update(verifier).digest()),code_challenge_method:'S256',access_type:'offline',prompt:'consent',include_granted_scopes:'true'});
  return URLS.auth+'?'+q.toString();
 }

 async function callback(params:URLSearchParams){
  const state=params.get('state')||'',entry=pending.get(state);
  if(!entry||Date.now()-entry.created>600000)throw new GoogleError(400,'Sesi login Google sudah tidak berlaku. Ulangi dari tombol Hubungkan akun Google.');
  pending.delete(state);
  if(params.get('error'))throw new GoogleError(400,params.get('error')==='access_denied'?'Izin Google dibatalkan.':'Google menolak permintaan login.');
  const code=params.get('code');if(!code)throw new GoogleError(400,'Kode login Google tidak ditemukan.');
  const c=client();if(!c)throw new GoogleError(400,'Google belum dikonfigurasi.');
  const t=await post(URLS.token,{code,client_id:c.clientId,client_secret:c.clientSecret,redirect_uri:redirectUri,grant_type:'authorization_code',code_verifier:entry.verifier});
  if(!t.ok||typeof t.data.access_token!=='string')throw new GoogleError(400,'Login Google gagal diselesaikan. Coba hubungkan ulang.');
  const access=t.data.access_token,refresh=typeof t.data.refresh_token==='string'?t.data.refresh_token:'';
  if(!refresh)throw new GoogleError(400,'Google tidak memberikan izin akses jangka panjang. Putuskan Automia di myaccount.google.com/permissions lalu hubungkan ulang.');
  const scope=typeof t.data.scope==='string'?t.data.scope:'';
  let email='';
  try{const u=await fetch(URLS.userinfo,{headers:{Authorization:'Bearer '+access}});const d=await u.json() as {email?:string};email=d.email||'';}catch{/* email opsional */}
  db.prepare('INSERT OR REPLACE INTO google_account(id,email,refresh,access,expiresAt,scope,connectedAt) VALUES(1,?,?,?,?,?,?)').run(email||'akun Google',encrypt(refresh),encrypt(access),Date.now()+Number(t.data.expires_in??3600)*1000,scope,new Date().toISOString());
  return status();
 }

 async function accessToken(){
  const row=account();if(!row)throw new GoogleError(401,'Akun Google belum terhubung.');
  if(row.expiresAt-60000>Date.now())return {token:decrypt(row.access),row};
  const c=client();if(!c)throw new GoogleError(400,'Google belum dikonfigurasi.');
  const t=await post(URLS.token,{client_id:c.clientId,client_secret:c.clientSecret,refresh_token:decrypt(row.refresh),grant_type:'refresh_token'});
  if(!t.ok||typeof t.data.access_token!=='string'){
   if(t.data.error==='invalid_grant'){db.exec('DELETE FROM google_account');throw new GoogleError(401,'Sambungan Google sudah kedaluwarsa. Hubungkan ulang akun Google.');}
   throw new GoogleError(502,'Token Google tidak bisa diperbarui. Coba lagi.');
  }
  db.prepare('UPDATE google_account SET access=?,expiresAt=? WHERE id=1').run(encrypt(t.data.access_token),Date.now()+Number(t.data.expires_in??3600)*1000);
  return {token:t.data.access_token,row};
 }

 async function disconnect(){
  const row=account();if(!row)return status();
  try{await post(URLS.revoke,{token:decrypt(row.refresh)});}catch{/* tetap hapus lokal */}
  db.exec('DELETE FROM google_account');return status();
 }

 async function callApi(url:string,token:string,body:unknown){
  let res:Response;
  try{res=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});}
  catch{throw new GoogleError(502,'Google tidak bisa dihubungi. Periksa koneksi internet lalu coba lagi.');}
  const data=await res.json().catch(()=>({})) as Record<string,unknown>;
  if(res.status===401)throw new GoogleError(401,'Sambungan Google ditolak. Hubungkan ulang akun Google.');
  if(res.status===403)throw new GoogleError(403,'Izin Google untuk tindakan ini belum diberikan. Hubungkan ulang dan centang semua izin.');
  if(!res.ok)throw new GoogleError(502,'Google menolak permintaan ('+res.status+'). Periksa isian lalu coba lagi.');
  return data;
 }

 function endTime(date:string,time:string){
  const end=new Date(new Date(`${date}T${time}:00+07:00`).getTime()+3600000+7*3600000).toISOString();
  return end.slice(0,19);
 }

 /** Menjalankan satu tindakan untuk satu revisi draf yang sudah disetujui. Dipanggil ulang tidak mengirim dua kali. */
 async function perform(workflowId:string,revision:number,action:'gmail'|'calendar'|'gmail_invite',entities:Entities){
  const done=db.prepare("SELECT * FROM google_actions WHERE workflowId=? AND revision=? AND action=? AND status='done'").get(workflowId,revision,action) as {externalId:string;link:string}|undefined;
  if(done)return {action,externalId:done.externalId,link:done.link,replayed:true};
  const row=account();if(!row)throw new GoogleError(401,'Akun Google belum terhubung.');
  if(!row.scope.includes(action==='calendar'?SCOPE_CALENDAR:SCOPE_GMAIL))throw new GoogleError(403,action!=='calendar'?'Izin mengirim email belum diberikan. Hubungkan ulang dan centang izin Gmail.':'Izin Google Calendar belum diberikan. Hubungkan ulang dan centang izin Calendar.');
  try{db.prepare("INSERT INTO google_actions(workflowId,revision,action,status,createdAt) VALUES(?,?,?,'pending',?)").run(workflowId,revision,action,new Date().toISOString());}
  catch{throw new GoogleError(409,'Tindakan ini sedang diproses. Tunggu sebentar.');}
  try{
   const {token}=await accessToken();let externalId='',link='';
   if(action==='gmail'||action==='gmail_invite'){
    const raw=action==='gmail_invite'?invitationEmailFile(entities):emailFile(entities).split('\r\n').filter(line=>line!=='X-Unsent: 1').join('\r\n');
    const data=await callApi(URLS.gmail,token,{raw:b64url(Buffer.from(raw,'utf8'))});
    externalId=String(data.id||'');link=externalId?'https://mail.google.com/mail/u/0/#sent/'+externalId:'https://mail.google.com/mail/u/0/#sent';
   }else{
    const data=await callApi(URLS.calendar,token,{summary:entities.title,location:entities.location||undefined,description:entities.body||'Dibuat dengan Automia.',start:{dateTime:`${entities.date}T${entities.time}:00`,timeZone:'Asia/Jakarta'},end:{dateTime:endTime(entities.date,entities.time),timeZone:'Asia/Jakarta'}});
    externalId=String(data.id||'');link=typeof data.htmlLink==='string'?data.htmlLink:'https://calendar.google.com/';
   }
   db.prepare("UPDATE google_actions SET status='done',externalId=?,link=? WHERE workflowId=? AND revision=? AND action=?").run(externalId,link,workflowId,revision,action);
   return {action,externalId,link,replayed:false};
  }catch(error){
   db.prepare("DELETE FROM google_actions WHERE workflowId=? AND revision=? AND action=? AND status='pending'").run(workflowId,revision,action);
   throw error;
  }
 }

 const history=(workflowId:string,revision:number)=>db.prepare("SELECT action,link FROM google_actions WHERE workflowId=? AND revision=? AND status='done'").all(workflowId,revision) as {action:string;link:string}[];
 return {status,start,callback,disconnect,perform,history};
}
