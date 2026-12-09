import model from './model.json';
import {z} from 'zod';
export type Intent = 'email'|'calendar'|'html_invitation'|'edit_template'|'multiple_actions';
export type Action = 'email'|'calendar'|'html_invitation';
export type Entities = {title:string; recipient:string; date:string; time:string; location:string; color:string; theme:string; body:string; purpose?:string; tone?:string};
export type Clarification = {field:keyof Entities|'actions'|'scope';question:string};
export type Analysis = {intent:Intent;confidence:number; uncertain:boolean;isRevision:boolean;entities:Entities;actions:Action[];warnings:string[];scores:{intent:string;score:number}[];modelIntent?:Intent;status?:'ready'|'needs_details'|'needs_clarification'|'unsupported';summary?:string;clarifications?:Clarification[];plan?:{action:Action;label:string;ready:boolean;missing:(keyof Entities)[]}[];supported?:boolean};
export const blank:Entities={title:'',recipient:'',date:'',time:'',location:'',color:'#6654d9',theme:'minimalis',body:'',purpose:'',tone:''};
// Tujuan dan nada email dibaca dari instruksi, lalu dipakai lib/artifacts.ts untuk menyusun isi email yang lengkap.
const purposes:[string,RegExp][]=[['lamaran',/\b(?:lamaran|melamar|apply|cv|magang)\b/],['izin',/\b(?:izin|ijin|cuti|berhalangan|tidak (?:bisa |dapat )?hadir|absen)\b/],['maaf',/\b(?:maaf|telat|terlambat|keterlambatan)\b/],['ucapan',/\b(?:selamat atas|ucapan selamat|congrats)\b/],['terima_kasih',/\b(?:terima kasih|makasih|apresiasi)\b/],['follow_up',/\b(?:follow ?up|tindak lanjut|menindaklanjuti)\b/],['pembatalan',/\b(?:dibatalkan|batal|pembatalan)\b/],['perubahan',/\b(?:diundur|dimajukan|perubahan jadwal|reschedule|jadwal ulang|dipindah\w*)\b/],['tagihan',/\b(?:tagihan|penagihan|pembayaran|invoice)\b/],['pengingat',/\b(?:pengingat|reminder|ingat\w*|deadline|tenggat|paling lambat)\b/],['penawaran',/\b(?:penawaran|kerja ?sama|kolaborasi|partnership|sponsor\w*)\b/],['undangan',/\b(?:undang\w*|invit\w*)\b/],['permintaan',/\b(?:minta|permintaan|permohonan|request|tanda tangan|feedback|masukan|mohon kirim\w*)\b/],['konfirmasi',/\bkonfirmasi\b/],['laporan',/\b(?:laporan|rangkuman|ringkasan|hasil rapat|progres\w*)\b/],['pengumuman',/\b(?:pengumuman|pemberitahuan|informasi\w*|kabar\w*|ngabarin|beri ?tahu)\b/]];
export function detectPurpose(text:string){const t=text.toLowerCase();return purposes.find(([,re])=>re.test(t))?.[0]||'';}
export function detectTone(text:string){const t=text.toLowerCase();return /\b(?:santai|casual|akrab|ringan|gaul)\b/.test(t)?'santai':/\b(?:formal|resmi|sopan|profesional|bapak|ibu|yth|dosen|klien|direktur|kepala)\b/.test(t)?'formal':'';}
// Fitur model v2: TF-IDF n-gram karakter dalam batas kata (char_wb) dan/atau n-gram kata, identik dengan scikit-learn.
type Block={type:'word'|'char_wb';ngram:[number,number];vocabulary:Record<string,number>;idf:number[]};
const blocks=(model as unknown as {blocks:Block[]}).blocks;
const knownWords=new Set((model as unknown as {known_words:string[]}).known_words);
function charWb(text:string,min:number,max:number){const out:string[]=[];for(const word of text.split(' ')){if(!word)continue;const w=` ${word} `;for(let n=min;n<=max;n++){let off=0;out.push(w.slice(off,off+n));while(off+n<w.length){off++;out.push(w.slice(off,off+n));}if(off===0)break;}}return out;}
function wordNgrams(words:string[],min:number,max:number){const out:string[]=[];for(let n=min;n<=max;n++)for(let i=0;i+n<=words.length;i++)out.push(words.slice(i,i+n).join(' '));return out;}
export function classify(text:string){
 const normalized=text.toLowerCase().replace(/\b[^\s@]+@[^\s@]+\b/g,' ').replace(/["“][^"”]+["”]/g,' ').replace(/\b(?:januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\b/g,' ').replace(/\b\d+\b/g,' ');
 const words=normalized.match(/[a-z0-9]+/g)||[];
 const logits=[...model.bias];let offset=0;
 for(const b of blocks){
  const grams=b.type==='char_wb'?charWb(words.join(' '),b.ngram[0],b.ngram[1]):wordNgrams(words,b.ngram[0],b.ngram[1]);
  const counts=new Map<number,number>();
  for(const g of grams){const i=b.vocabulary[g];if(i!==undefined)counts.set(i,(counts.get(i)||0)+1);}
  const features=[...counts].map(([i,n])=>[i,(1+Math.log(n))*b.idf[i]]);
  const norm=Math.sqrt(features.reduce((s,[,v])=>s+v*v,0))||1;
  for(let k=0;k<logits.length;k++)logits[k]+=features.reduce((s,[i,v])=>s+model.weights[k][offset+i]*v/norm,0);
  offset+=b.idf.length;
 }
 const max=Math.max(...logits), exp=logits.map(v=>Math.exp(v-max)), sum=exp.reduce((a,b)=>a+b,0);
 const scores=model.classes.map((intent,i)=>({intent,score:exp[i]/sum})).sort((a,b)=>b.score-a.score);
 return {intent:scores[0].intent as Intent, confidence:scores[0].score, scores, knownTokens:new Set(words.filter(w=>knownWords.has(w))).size};
}
const months=['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];
const colors:Record<string,string>={ungu:'#6654d9',biru:'#2563eb',hijau:'#15803d',merah:'#be123c',hitam:'#18181b',oranye:'#c2410c',putih:'#ffffff',pink:'#db2777',kuning:'#ca8a04',abu:'#6b7280'};
export function validDate(value:string){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;}
export const actionLabels:Record<Action,string>={email:'Draf email',calendar:'Acara kalender',html_invitation:'Undangan digital'};
export function validRecipients(value:string){return !!value.trim()&&value.split(',').every(v=>z.string().email().safeParse(v.trim()).success);}
export function requiredFields(action:Action):(keyof Entities)[]{return action==='email'?['title','recipient']:['title','date','time'];}
const quotePattern=/["“]([^"”]*)["”]/g;
const fieldEnd='(?=\\s+(?:(?:ya|dong|deh|aja)\\b|sekarang|segera|secepatnya|sebelum|terus|trus|sekalian|plus|serta|besok|lusa|hari ini|tanggal|pukul|jam(?:nya)?|kepada|penerima|di |lalu|kemudian|dan (?:buat|jadwalkan|kirim|undangan|email)|(?:dengan )?(?:warna|tema)|isi(?: pesan| email)?\\s*:)|[,;\\n]|$)';
const dateHints=/\b(senin|selasa|rabu|kamis|jumat|sabtu|minggu|tanggal|pekan|bulan depan|akhir bulan)\b/;
const emailPattern=/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+/g;
function outsideQuotes(text:string,index:number){let quoted=false;for(let i=0;i<index;i++){if(text[i]==='“')quoted=true;else if(text[i]==='”')quoted=false;else if(text[i]==='"')quoted=!quoted;}return !quoted;}

/** v1.1: singkatan chat yang umum dinormalisasi sebelum dianalisis. Teks dalam tanda kutip dan alamat email tidak diubah. */
const slang:[RegExp,string][]=[[/bsk|besuk/,'besok'],[/lsa/,'lusa'],[/jm/,'jam'],[/pkl/,'pukul'],[/tgl/,'tanggal'],[/tlg/,'tolong'],[/kpd/,'kepada'],[/utk/,'untuk'],[/dgn/,'dengan'],[/ttg/,'tentang'],[/sblm/,'sebelum'],[/skrg/,'sekarang'],[/krm/,'kirim'],[/jdwlin|jdwlkn/,'jadwalkan'],[/jdwl/,'jadwal'],[/rpt/,'rapat'],[/pgi/,'pagi'],[/mlm/,'malam'],[/krmkn|krmin/,'kirimkan'],[/udgn|undgn/,'undangan'],[/dpn/,'depan'],[/mtg/,'meeting'],[/hr ini/,'hari ini']];
export function expandSlang(text:string){
 return text.split(/(["“][^"”]*["”])/).map((part,i)=>i%2?part:slang.reduce((t,[re,word])=>t.replace(new RegExp('(?<![@.\\w])(?:'+re.source+')(?![@.\\w])','gi'),word),part)).join('');
}

/** Model scores are retained for evaluation; explicit task rules decide what is safe to prepare. */
export function analyze(text:string, context?:{entities:Entities;actions:Action[]}, now=new Date()):Analysis{
 const input=expandSlang(text.trim()),predicted=classify(input),warnings:string[]=[],clarifications:Clarification[]=[];
 const ask=(field:Clarification['field'],question:string)=>{if(!clarifications.some(q=>q.field===field))clarifications.push({field,question});};
 // Body is user data, never a new command or a source of recipients/dates.
 const bodyMatch=[...input.matchAll(/(?:\b(?:isi(?: pesan| email)?(?:nya)?|pesan(?:nya)?))\s*(?::|(?:adalah|menjadi|jadi)\s+|(?=["“]))\s*/gi)].find(m=>outsideQuotes(input,m.index!));
 const bodyText=bodyMatch?input.slice(bodyMatch.index!+bodyMatch[0].length).trim():undefined;
 const metadata=bodyMatch?input.slice(0,bodyMatch.index):input;
 const lower=metadata.toLowerCase();
 const unquoted=lower.replace(quotePattern,' ');
 const editing=/^(?:(?:tolong|bantu|silakan|mohon)\s+)*(?:ubah|ganti|revisi|edit|sunting|perbarui|koreksi|perbaiki|tambahkan (?:judul|subjek|lokasi|isi|penerima|warna|tema)|hapus (?:judul|subjek|lokasi|isi|warna))\b/.test(unquoted);
 const fieldReply=/^(?:(?:tolong|dan|untuk)\s+)?(?:judul(?:nya)?|subjek(?:nya)?|penerima(?:nya)?|kepada|tanggal(?:nya)?|pukul|jam(?:nya)?|waktu(?:nya)?|lokasi(?:nya)?|tempat(?:nya)?|warna(?:nya)?|tema(?:nya)?|isi(?:nya)?|pesan(?:nya)?|besok|lusa|hari ini)\b/.test(input.toLowerCase())||/^[^\s@]+@[^\s@]+\.[^\s@]+[.,;]?$/.test(metadata.trim())||/^20\d{2}-\d{2}-\d{2}\b/.test(metadata.trim())||/^\d{1,2}[.:]\d{2}(?:\s*wib)?$/i.test(metadata.trim())||new RegExp('^\\d{1,2}\\s+(?:'+months.join('|')+')\\s+20\\d{2}\\b','i').test(metadata.trim());
 const continuing=!!context&&(editing||fieldReply||predicted.intent==="edit_template"&&predicted.confidence>=model.threshold);
 const e:Entities={...(continuing?context!.entities:blank)};
 // Strip named subject before interpreting action words so "email tentang jadwal" stays one action.
 const command=unquoted.replace(new RegExp('(?:judul(?:nya)?|subjek(?:nya)?|berjudul|tentang)\\s*(?:menjadi|jadi|:)?\\s+.+?'+fieldEnd,'gi'),' ');
 const forbidden=/\b(?:hapus semua|hapus email|hapus kalender|hapus acara|delete|transfer|bayar|beli|cari email|baca email|buka email|kirim uang)\b/.test(command);
 const explicitCreate=/\b(?:buat(?:kan|in)?|bikin(?:kan|in)?|tulis(?:kan)?|susun(?:kan)?|siap(?:kan|in)|jadwal(?:kan|in)?|rancang(?:kan|in)?|kirim(?:kan|in)?|desain(?:kan|in)?|atur(?:kan)?|catat(?:kan)?|tambah(?:kan)?|masuk(?:kan|in)|pasang|agenda(?:kan|in)|kalender(?:kan|in)|ingatkan|balas|bales|rangkum|generate|set|schedule|add|make|draft|compose|write)\b/.test(command)||/^(?:tolong\s+)?(?:email|surel|kalender|agenda|undangan)\b/.test(command);
 let actions:Action[]=continuing?[...context!.actions]:[];
 if(!continuing&&!editing&&!forbidden&&explicitCreate){
  const actionText=command.replace(/\b(?:jangan|tanpa|tidak perlu)\s+(?:(?:buat|kirim|siapkan)\s+)?(?:email|surel|kalender|agenda|undangan(?:\s+(?:html|digital))?)\b/g,' ');
  const hasEmail=/\b(?:e-?mail(?:in|nya)?|surel(?:nya)?|surat elektronik)\b/.test(actionText);
  if(hasEmail)actions.push('email');
  if(/\b(?:jadwal(?:kan|in|nya)?|kalender(?:kan|in|nya)?|agenda(?:kan|in|nya)?|schedule|calendar)\b/.test(actionText))actions.push('calendar');
  if(/\b(?:html|undangan(?:nya)? (?:digital|web|online)(?:nya)?|kartu undangan(?:nya)?|halaman undangan(?:nya)?|invitation|invite)\b/.test(actionText)||(/\bundangan(?:nya)?\b/.test(actionText)&&!hasEmail))actions.push('html_invitation');
 }
 /*AUTOMIA_RULES_V1*/if(!continuing&&!editing&&!forbidden&&!actions.length&&predicted.knownTokens>=2&&predicted.confidence>=model.threshold&&["email","calendar","html_invitation"].includes(predicted.intent)&&/\b(?:e-?mail\w*|surel\w*|mail|kalender\w*|calendar|agenda\w*|jadwal\w*|schedule|meeting|rapat|acara|event|reminder|pengingat|undangan\w*|invit\w*|diskusi|seminar|workshop|pertemuan|kickoff|interview|konsultasi)\b|@/i.test(metadata)&&/\b(?:tolong|tlg|mohon|bisa|bantu|please|pls|ya|dong|deh|aja|perlu|butuh|mau|pengen|ingin|catet|ingetin|kabari\w*|urus|siapin|taruh|simpan|kunci|booking|plot|tandai|reminder)\b/i.test(metadata))actions.push(predicted.intent as Action);
 /*AUTOMIA_RULES_V2*/if(!continuing&&!editing&&!forbidden&&!actions.length&&predicted.confidence>=model.threshold){
  // Kalimat pengguna nyata (survei): kata kerja seperti "ingatkan", "kirimlah", "buatlah", atau pernyataan acara bertanggal tanpa kata kerja.
  const asks=/\b(?:ingat(?:kan|in)|ingetin|catat\w*|kirim\w*|buat\w*|bikin\w*|siap\w*|draf\w*|draft|tolong|tlg|bantu|mohon|minta)\b/.test(unquoted);
  const domain:Record<string,RegExp>={email:/\b(?:e-?mail\w*|surel\w*|g?mail|pesan|draf\w*|draft|kepada)\b|@/,calendar:/\b(?:ingat\w*|ingetin|catat\w*|jadwal\w*|kalender\w*|agenda\w*|acara|kegiatan|even|event|rapat|meeting|pertandingan|kuliah|tugas|deadline|kelas|ujian)\b/,html_invitation:/\bundangan\w*\b/};
  const dated=/\b(?:besok|lusa|hari ini|tanggal|tgl|senin|selasa|rabu|kamis|jumat|sabtu|minggu)\b|\b\d{1,2}\s+(?:januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\b/.test(unquoted)&&/\b(?:jam|pukul|pkl)\s*\d|\b\d{1,2}[.:]\d{2}\b/.test(unquoted);
  const intent=predicted.intent as string;
  if(domain[intent]&&domain[intent].test(unquoted)&&(asks||intent==='calendar'&&dated))actions.push(intent as Action);
 }
 const recipients=metadata.match(emailPattern);if(recipients)e.recipient=[...new Set(recipients.map(r=>r.replace(/[.]+$/,'')))].join(', ');
 if(actions.includes('email')&&/\b(?:jangan|bukan|kecuali|tanpa)\b[^,;\n]*@/i.test(metadata)){e.recipient='';ask('recipient','Ada pengecualian penerima. Tuliskan hanya alamat email yang benar-benar ingin dituju pada isian penerima.');}
 if(/\b(?:penerima(?:nya)?|kepada)\b/.test(unquoted)&&!recipients&&continuing){e.recipient='';ask('recipient','Tuliskan alamat email penerima lengkap, misalnya tim@example.com.');}
 const title=metadata.match(/(?:judul(?:nya)?|subjek(?:nya)?|berjudul|tentang)\s*(?:(?:email|undangan|acara|template|rapat)\s+)?(?:(?:menjadi|jadi|adalah|diganti|diubah)\s*(?:menjadi|jadi)?|:)?\s*["“]([^"”]+)["”]/i)||metadata.match(new RegExp('(?:judul(?:nya)?|subjek(?:nya)?|berjudul|tentang)\\s*(?:(?:menjadi|jadi|adalah)\\s*|:\\s*)?(.+?)'+fieldEnd,'i'));
 if(title)e.title=title[1].trim();if(!e.title&&!continuing){const __q=metadata.match(/["“]([^"”]+)["”]/);if(__q)(e.title=__q[1].trim());}
 const isoDates=[...unquoted.matchAll(/\b(20\d{2}-\d{2}-\d{2})\b/g)].map(m=>m[1]);
 const namedDates=[...unquoted.matchAll(new RegExp('\\b(\\d{1,2})\\s+('+months.join('|')+')\\s+(20\\d{2})\\b','g'))].map(m=>`${m[3]}-${String(months.indexOf(m[2])+1).padStart(2,'0')}-${m[1].padStart(2,'0')}`);
 const relativeDates=[...unquoted.matchAll(/\b(besok|lusa|hari ini)\b/g)].map(m=>{const local=new Date(now.getTime()+7*3600000);local.setUTCDate(local.getUTCDate()+(m[1]==='lusa'?2:m[1]==='besok'?1:0));return local.toISOString().slice(0,10);});
 const dates=[...new Set([...isoDates,...namedDates,...relativeDates])];
 if(dates.length>1){e.date='';ask('scope','Ada beberapa tanggal. Buat satu draf untuk satu kegiatan, atau pilih satu tanggal pada isian.');}
 else if(dates.length===1){e.date=dates[0];if(!validDate(e.date)){e.date='';ask('date','Tanggal tidak valid. Masukkan tanggal yang benar.');}}
 else if(dateHints.test(unquoted)){e.date='';ask('date','Tanggal pastinya kapan? Gunakan tanggal lengkap seperti 30 Oktober 2026.');}
 const timeSource=/^\d{1,2}[.:]\d{2}(?:\s*wib)?$/.test(unquoted)?`pukul ${unquoted}`:unquoted;
 // v1.1: jam tanpa kata pukul/jam, misalnya "jadi 13.00" atau "harusnya 16.00".
 const bareTime=unquoted.match(/\b(?:jadi|menjadi|ke|harusnya|seharusnya|dimajuin|dimundurin|diundur|dimajukan|dimundurkan)\s+(\d{1,2})[.:](\d{2})\b(?!\s*[-\d])/);
 const timeMatches=[...timeSource.matchAll(/(?:pukul|jam(?:nya)?|waktu(?:nya)?)\s*(?:(?:menjadi|jadi|adalah)\s*|:\s*)?(\d{1,2})(?:[.:](\d{2}))?\s*(pagi|siang|sore|malam)?\b/g)];
 const times=timeMatches.map(m=>{let h=Number(m[1]);const min=Number(m[2]||0),period=m[3];if(h>23||min>59||(period&&h>12)||(period==='sore'&&h===12))return '';if(period==='malam'&&h===12)h=0;else if(period&&/siang|sore|malam/.test(period)&&h<12&&!(period==="siang"&&h>=10/*AUTOMIA_SIANG_FIX*/))h+=12;else if(period==='pagi'&&h===12)return '';return `${String(h).padStart(2,'0')}:${String(min).padStart(2,'0')}`;});
 if(new Set(times).size>1){e.time='';ask('scope','Ada beberapa jam. Pisahkan kegiatan menjadi draf berbeda, atau pilih satu jam mulai.');}
 else if(times.length){e.time=times[0];if(!e.time)ask('time','Jam tidak valid atau ambigu. Gunakan jam 24 jam, misalnya 15.00 WIB.');}
 else if(bareTime&&Number(bareTime[1])<24&&Number(bareTime[2])<60)e.time=`${bareTime[1].padStart(2,'0')}:${bareTime[2]}`;
 else if(/\b(?:pukul|jam(?:nya)?|waktu(?:nya)?)\b/.test(unquoted)){e.time='';ask('time','Jam mulainya berapa? Gunakan angka, misalnya pukul 09.00 WIB.');}
 if(/\b(?:wita|wit|utc|gmt)\b/.test(unquoted)){e.time='';ask('time','Automia menggunakan WIB. Tuliskan jam kegiatan yang sudah dikonversi ke WIB.');}
 if(/\b(?:pukul|jam)\s+\d{1,2}(?:[.:]\d{2})?\s*(?:-|–|sampai|hingga)\s*(?:(?:pukul|jam)\s+)?\d/.test(unquoted)){e.time='';ask('scope','Rentang jam belum didukung. Pilih satu jam mulai; acara kalender saat ini berdurasi 60 menit.');}
 const location=metadata.match(new RegExp('(?:lokasi(?:nya)?|tempat(?:nya)?)(?:\\s+(?:pindah|ganti|diganti|diubah|dipindah))?(?:\\s+(?:menjadi|jadi|ke|adalah))?\\s*:?\\s+(.+?)'+fieldEnd,'i'))||metadata.match(new RegExp('\\b(?:di|via)\\s+((?:ruang|aula|gedung|zoom|google meet|kampus|kantor|https?://)[^,;]*?)'+fieldEnd,'i'));
 if(location)e.location=location[1].trim();
 const hex=unquoted.match(/#[0-9a-f]{6}\b/);if(hex)e.color=hex[0];else for(const [name,color] of Object.entries(colors))if(new RegExp('\\b(?:warna(?:nya)?(?:\\s+(?:menjadi|jadi))?\\s+)?'+name+'\\b').test(unquoted))e.color=color;
 const theme=unquoted.match(/\b(minimalis|formal|sederhana)\b/);if(theme&&(actions.includes('html_invitation')||continuing||editing||/\b(?:tema|bertema|gaya|theme)(?:nya)?\s+(?:(?:jadi|menjadi|to)\s+)?(?:minimalis|formal|sederhana)\b/.test(unquoted)))e.theme=theme[1];
 if(bodyText!==undefined)e.body=bodyText.replace(/^["“]([\s\S]*)["”]$/,'$1');
 if(continuing&&/\bhapus (?:isi|pesan)\b/.test(command))e.body='';
 if(continuing&&/\bhapus lokasi\b/.test(command))e.location='';
 if(editing&&!context)ask('scope','Buka draf yang ingin diubah terlebih dahulu, lalu tuliskan revisinya.');
 if(forbidden)actions=[];
 if(!continuing){e.purpose=detectPurpose(unquoted);e.tone=detectTone(unquoted);}else{const tone=/\blebih\s+(?:formal|resmi|sopan|profesional)\b/.test(unquoted)?'formal':/\blebih\s+(?:santai|akrab|ringan)\b/.test(unquoted)?'santai':'';if(tone)e.tone=tone;}
 const supported=actions.length>0&&!forbidden;
 if(!supported&&!editing){actions=[];ask('actions','Automia bisa menyiapkan draf email, acara kalender, dan undangan digital. Hasil mana yang ingin dibuat?');}
 if(supported){
  if(!e.title.trim())ask('title','Apa judul acara atau subjek emailnya?');
  if(actions.includes('email')&&!validRecipients(e.recipient))ask('recipient','Tuliskan alamat email penerima lengkap, misalnya tim@example.com.');
  if(actions.some(a=>a!=='email')){if(!e.date)ask('date','Tanggal kegiatan kapan? Gunakan tanggal lengkap atau kata besok/lusa.');if(!e.time)ask('time','Jam mulai kegiatan berapa dalam WIB?');}
 }
 if(/\bkirim(?:kan)?\b/.test(command)&&supported)warnings.push('Automia menyiapkan draf yang dapat diunduh. Email tidak dikirim dan kalender tidak disinkronkan otomatis.');
 if(relativeDates.length===1&&dates.length===1&&e.date)warnings.push(`Tanggal relatif dibaca sebagai ${e.date} berdasarkan waktu WIB.`);
 if(supported&&e.date&&e.time&&new Date(`${e.date}T${e.time}:00+07:00`).getTime()<now.getTime())warnings.push('Tanggal dan jam berada di masa lalu. Periksa kembali jika ini bukan arsip kegiatan.');
 if(supported&&predicted.confidence<model.threshold)warnings.push('Skor model masih rendah. Jenis hasil dipilih dari kata tindakan yang jelas; periksa kembali pratinjau.');
 warnings.push(...clarifications.map(c=>c.question));
 const blocked=clarifications.some(c=>c.field==='scope'||c.field==='actions');
 const status:NonNullable<Analysis['status']>=!supported?(editing?'needs_clarification':'unsupported'):blocked?'needs_clarification':clarifications.length?'needs_details':'ready';
 const plan=actions.map(action=>{const missing=requiredFields(action).filter(f=>!e[f].trim()||(f==='recipient'&&!validRecipients(e.recipient)));return {action,label:actionLabels[action],ready:missing.length===0&&!blocked,missing};});
 const intent:Intent=continuing||editing?'edit_template':actions.length>1?'multiple_actions':actions[0]||predicted.intent;
 const summary=!supported?(editing?'Pilih draf untuk melanjutkan revisi.':'Instruksi belum cocok dengan tugas Automia.'):status==='ready'?`${continuing?'Perubahan':'Rencana'} siap diperiksa: ${actions.map(a=>actionLabels[a].toLowerCase()).join(', ')}.`:`Lengkapi ${clarifications.length} hal sebelum menyetujui hasil.`;
 return {intent,modelIntent:predicted.intent,confidence:predicted.confidence,scores:predicted.scores,uncertain:!supported||blocked||predicted.confidence<model.threshold,isRevision:continuing,entities:e,actions,warnings:[...new Set(warnings)],status,summary,clarifications,plan,supported};
}
export const modelInfo={version:model.version,algorithm:model.algorithm,synthetic:model.synthetic,trainingCount:model.training_count,datasetCount:model.dataset_count};
