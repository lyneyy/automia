import {z} from 'zod';
import {analyze, modelInfo, type Analysis, type Entities, type Action} from './nlp';
import {entitiesSchema, actionsSchema, approvalIssues} from './validation';
import {invitation, calendar, emailFile} from './artifacts';

export type WorkflowItem={id:string;revision:number;title:string;instruction:string;status:'draft'|'approved';createdAt:string;updatedAt:string;payload:{entities:Entities;actions:Action[]}};
type SaveResult={id:string;revision:number;status:'draft'|'approved'};
type ApiResult={items:WorkflowItem[];analysis:Analysis;id:string;revision:number;status:string;model:typeof modelInfo};
let clientMode:'server'|'browser'='server';
export function configureClientMode(mode:'server'|'browser'){clientMode=mode;}
const saveSchema=z.object({id:z.string().uuid().optional(),revision:z.number().int().positive().optional(),requestId:z.string().uuid().optional(),instruction:z.string().trim().min(1).max(2000),entities:entitiesSchema,actions:actionsSchema,status:z.enum(['draft','approved'])});
const analyzeSchema=z.object({text:z.string().trim().min(3).max(2000),context:z.object({entities:entitiesSchema,actions:actionsSchema}).optional()});
export class ClientError extends Error{constructor(message:string,public status=400){super(message);this.name='ClientError';}}
let database:Promise<IDBDatabase>|undefined;
function openDatabase(){
 if(!database) database=new Promise<IDBDatabase>((resolve,reject)=>{
  if(typeof indexedDB==='undefined'){reject(new ClientError('Penyimpanan browser tidak tersedia. Gunakan browser biasa dengan penyimpanan diaktifkan.',503));return;}
  let settled=false;
  const timeout=setTimeout(()=>{settled=true;reject(new ClientError('Penyimpanan browser belum merespons. Tutup tab Automia lain lalu coba lagi.',504));},6000);
  const fail=(message:string,status:number)=>{if(settled)return;settled=true;clearTimeout(timeout);reject(new ClientError(message,status));};
  let req:IDBOpenDBRequest;try{req=indexedDB.open('automia-workspace-v2',1);}catch{fail('Browser memblokir penyimpanan. Aktifkan data situs dan gunakan jendela browser biasa.',503);return;}
  req.onupgradeneeded=()=>{const db=req.result;db.createObjectStore('workflows',{keyPath:'id'});db.createObjectStore('requests',{keyPath:'id'});};
  req.onerror=()=>fail('Penyimpanan perangkat tidak dapat dibuka. Periksa izin dan ruang penyimpanan browser.',503);
  req.onblocked=()=>fail('Tutup tab Automia lain lalu coba lagi untuk memperbarui penyimpanan.',409);
  req.onsuccess=()=>{const db=req.result;if(settled){db.close();return;}settled=true;clearTimeout(timeout);db.onversionchange=()=>{db.close();database=undefined;};resolve(db);};
 }).catch(error=>{database=undefined;throw error;});
 return database;
}
function throwIfAborted(signal?:AbortSignal){if(signal?.aborted)throw new DOMException('Permintaan dibatalkan.','AbortError');}
async function readItems(signal?:AbortSignal){
 const db=await openDatabase();throwIfAborted(signal);
 return new Promise<WorkflowItem[]>((resolve,reject)=>{const tx=db.transaction('workflows','readonly');const req=tx.objectStore('workflows').getAll();let rows:WorkflowItem[]=[];
  const stop=(error:Error)=>{cleanup();try{tx.abort();}catch{}reject(error);};
  const abort=()=>stop(new DOMException('Permintaan dibatalkan.','AbortError'));
  const timeout=setTimeout(()=>stop(new ClientError('Pembacaan draf terlalu lama. Coba lagi.',504)),8000);
  const cleanup=()=>{clearTimeout(timeout);signal?.removeEventListener('abort',abort);};signal?.addEventListener('abort',abort,{once:true});
  req.onsuccess=()=>{rows=req.result as WorkflowItem[];};tx.oncomplete=()=>{cleanup();resolve(rows.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).slice(0,100));};tx.onabort=tx.onerror=()=>{cleanup();reject(new ClientError('Draf tidak dapat dibaca. Coba lagi.',503));};
 });
}
async function readItem(id:string,signal?:AbortSignal){
 const db=await openDatabase();throwIfAborted(signal);
 return new Promise<WorkflowItem|undefined>((resolve,reject)=>{const tx=db.transaction('workflows','readonly');const req=tx.objectStore('workflows').get(id);let row:WorkflowItem|undefined;
  const stop=(error:Error)=>{cleanup();try{tx.abort();}catch{}reject(error);};const abort=()=>stop(new DOMException('Permintaan dibatalkan.','AbortError'));
  const timeout=setTimeout(()=>stop(new ClientError('Pembacaan draf terlalu lama. Coba lagi.',504)),8000);
  const cleanup=()=>{clearTimeout(timeout);signal?.removeEventListener('abort',abort);};signal?.addEventListener('abort',abort,{once:true});
  req.onsuccess=()=>{row=req.result as WorkflowItem|undefined;};tx.oncomplete=()=>{cleanup();resolve(row);};tx.onabort=tx.onerror=()=>{cleanup();reject(new ClientError('Draf tidak dapat dibuka.',503));};
 });
}
async function saveItem(input:unknown,signal?:AbortSignal):Promise<SaveResult>{
 const parsed=saveSchema.safeParse(input);
 if(!parsed.success)throw new ClientError('Periksa format dan panjang isian. Instruksi maksimal 2.000 karakter.');
 const {requestId,...data}=parsed.data;
 if(!data.entities.title.trim())throw new ClientError('Judul perlu diisi.');
 if(data.status==='approved'){const issues=approvalIssues(data.entities,data.actions);if(issues.length)throw new ClientError(issues.join(' '));}
 if(data.id&&!data.revision)throw new ClientError('Versi draf tidak ditemukan. Buka ulang dari riwayat.');
 const fingerprint=JSON.stringify(data),db=await openDatabase();throwIfAborted(signal);
 return new Promise<SaveResult>((resolve,reject)=>{
  const tx=db.transaction(['workflows','requests'],'readwrite');
  const records=tx.objectStore('workflows'),requests=tx.objectStore('requests');
  let result:SaveResult|undefined,failure:Error|undefined;
  const abort=()=>fail(new DOMException('Permintaan dibatalkan.','AbortError'));
  const timeout=setTimeout(()=>fail(new ClientError('Penyimpanan terlalu lama. Coba lagi dengan permintaan yang sama.',504)),10000);
  const cleanup=()=>{clearTimeout(timeout);signal?.removeEventListener('abort',abort);};
  signal?.addEventListener('abort',abort,{once:true});
  function fail(error:Error){failure=error;cleanup();try{tx.abort();}catch{}reject(error);}
  function persist(previous?:WorkflowItem){
   if(data.id&&(!previous||previous.revision!==data.revision)){fail(new ClientError('Draf berubah atau tidak tersedia. Buka ulang dari riwayat.',409));return;}
   const now=new Date().toISOString(),id=previous?.id||crypto.randomUUID();
   const row:WorkflowItem={id,revision:(previous?.revision||0)+1,title:data.entities.title.trim(),instruction:data.instruction,payload:{entities:data.entities,actions:data.actions},status:data.status,createdAt:previous?.createdAt||now,updatedAt:now};
   records.put(row);result={id,revision:row.revision,status:row.status};
   if(requestId)requests.put({id:requestId,fingerprint,result});
  }
  function proceed(){if(data.id){const get=records.get(data.id);get.onsuccess=()=>persist(get.result as WorkflowItem|undefined);}else persist();}
  if(requestId){const get=requests.get(requestId);get.onsuccess=()=>{const old=get.result as {fingerprint:string;result:SaveResult}|undefined;if(old){if(old.fingerprint!==fingerprint)fail(new ClientError('Permintaan ini sudah digunakan untuk isian berbeda. Coba simpan kembali.',409));else result=old.result;}else proceed();};}else proceed();
  tx.oncomplete=()=>{cleanup();if(result)resolve(result);else reject(new ClientError('Draf belum tersimpan. Coba lagi.',503));};
  tx.onabort=tx.onerror=()=>{cleanup();reject(failure||new ClientError('Draf belum tersimpan. Periksa ruang penyimpanan browser lalu coba lagi.',503));};
 });
}
async function localRequest(url:string,body:unknown,signal?:AbortSignal){
 throwIfAborted(signal);
 if(url==='/api/analyze'&&body!==undefined){const data=analyzeSchema.safeParse(body);if(!data.success)throw new ClientError('Tulis instruksi antara 3 dan 2.000 karakter.');return {analysis:analyze(data.data.text,data.data.context),model:modelInfo};}
 if(url==='/api/workflows')return body===undefined?{items:await readItems(signal)}:await saveItem(body,signal);
 if(url==='/api/health')return {status:'ok',mode:'browser-device'};
 throw new ClientError('Halaman tidak ditemukan.',404);
}
async function network(url:string,body?:unknown,signal?:AbortSignal){
 const controller=new AbortController();let timedOut=false;
 const abort=()=>controller.abort();signal?.addEventListener('abort',abort,{once:true});
 if(signal?.aborted)controller.abort();
 const timeout=setTimeout(()=>{timedOut=true;controller.abort();},20000);
 try{const response=await fetch(url,{method:body===undefined?'GET':'POST',headers:body===undefined?undefined:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal,credentials:'same-origin'});
  const payload=await response.arrayBuffer();
  return new Response([204,205,304].includes(response.status)?null:payload,{status:response.status,statusText:response.statusText,headers:response.headers});}
 catch(error){if(timedOut)throw new ClientError('Layanan terlalu lama merespons. Coba lagi; permintaan simpan yang sama tidak akan menggandakan draf.',504);if(signal?.aborted)throw error;throw new ClientError('Tidak dapat terhubung ke Automia. Pastikan aplikasinya masih berjalan lalu coba lagi.',503);}
 finally{clearTimeout(timeout);signal?.removeEventListener('abort',abort);}
}
export async function request<T=ApiResult>(url:string,body?:unknown,options?:{signal?:AbortSignal}):Promise<T>{
 if(clientMode==='browser')return await localRequest(url,body,options?.signal) as T;
 const response=await network(url,body,options?.signal);let data;
 try{data=await response.json();}catch{throw new ClientError('Layanan belum merespons dengan benar. Coba lagi.',502);}
 if(!response.ok){const error=data&&typeof data==='object'&&'error' in data&&typeof data.error==='string'?data.error:'Permintaan tidak berhasil.';throw new ClientError(error,response.status);}
 return data as T;
}
export async function downloadArtifact(url:string,options?:{signal?:AbortSignal}):Promise<Response>{
 if(clientMode!=='browser')return network(url,undefined,options?.signal);
 throwIfAborted(options?.signal);
 const parsed=new URL(url,'https://automia.invalid');const match=parsed.pathname.match(/^\/api\/workflows\/([a-f0-9-]{36})\/export$/);
 if(!match)throw new ClientError('Draf tidak ditemukan.',404);
 const row=await readItem(match[1],options?.signal);if(!row)throw new ClientError('Draf tidak ditemukan.',404);
 if(row.status!=='approved')throw new ClientError('Setujui pratinjau sebelum mengunduh.',409);
 if(parsed.searchParams.get('revision')!==String(row.revision))throw new ClientError('Draf sudah berubah. Buka ulang dari riwayat dan periksa versi terbaru.',409);
 const {entities,actions}=row.payload;const issues=approvalIssues(entities,actions);if(issues.length)throw new ClientError(issues.join(' '));
 const format=parsed.searchParams.get('format');let content='',type='';
 if(format==='html'&&actions.includes('html_invitation')){content=invitation(entities);type='text/html';}
 else if(format==='eml'&&actions.includes('email')){content=emailFile(entities);type='message/rfc822';}
 else if(format==='ics'&&actions.includes('calendar')){content=calendar(entities,row.id);type='text/calendar';}
 else throw new ClientError('Jenis file tidak sesuai draf.');
 return new Response(content,{headers:{'Content-Type':`${type}; charset=utf-8`,'Content-Disposition':`attachment; filename="automia.${format}"`}});
}
