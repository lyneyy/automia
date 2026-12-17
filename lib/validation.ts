import {z} from 'zod';
import {validDate} from './nlp';
import type {Action,Entities} from './nlp';
export const entitiesSchema=z.object({title:z.string().max(180),recipient:z.string().max(500),date:z.string().refine(v=>!v||validDate(v)),time:z.string().regex(/^$|^(?:[01]\d|2[0-3]):[0-5]\d$/),location:z.string().max(300),color:z.string().regex(/^#[a-fA-F0-9]{6}$/),theme:z.enum(['minimalis','formal','sederhana']),body:z.string().max(6000),purpose:z.string().max(40).default(''),tone:z.enum(['','formal','santai']).default('')});
export const actionsSchema=z.array(z.enum(['email','calendar','html_invitation'])).min(1).max(3).refine(a=>new Set(a).size===a.length);
/** Shared by the UI, local API and browser store before approval/export. */
export function approvalIssues(entities:Entities,actions:Action[]):string[]{
 const issues:string[]=[];
 if(!actionsSchema.safeParse(actions).success)issues.push('Pilih minimal satu jenis hasil yang tersedia.');
 if(!entitiesSchema.safeParse(entities).success)issues.push('Periksa format tanggal, jam, warna, dan panjang isian.');
 if(!entities.title.trim())issues.push('Judul atau subjek perlu diisi.');
 if(actions.includes('email')&&(!entities.recipient.trim()||entities.recipient.split(',').some(r=>!z.string().email().safeParse(r.trim()).success)))issues.push('Isi alamat email penerima yang valid, dipisahkan dengan koma jika lebih dari satu.');
 else if(!actions.includes('email')&&actions.includes('html_invitation')&&entities.recipient.trim()&&entities.recipient.split(',').some(r=>!z.string().email().safeParse(r.trim()).success))issues.push('Alamat email penerima undangan belum valid. Kosongkan atau perbaiki.');
 if(actions.some(a=>a==='calendar'||a==='html_invitation')){
  if(!validDate(entities.date))issues.push('Isi tanggal kegiatan yang valid.');
  if(!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(entities.time))issues.push('Isi jam mulai kegiatan dalam WIB.');
 }
 return issues;
}
