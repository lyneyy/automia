// Uji model AI Automia pada contoh instruksi yang ditulis responden survei (pertanyaan 17-19).
// Masukan: survey/hasil/kalimat_responden.json (dibuat oleh survey/label_kalimat.py).
// Keluaran: survey/hasil/uji_model.json (berisi kalimat, tidak ikut Git) dan
//           survey/ringkasan_uji_model.json (hanya angka, aman dibagikan).
// Angka di laporan adalah uji model v1.2 sebelum kalimat responden dipakai untuk training. Model v2.0 sudah
// dilatih dengan kalimat ini, jadi untuk v2.0 keluaran ditulis ke berkas *_v2 dan angka jujurnya adalah
// cross-validation di ai/evaluation_v2.json.
import {readFileSync, writeFileSync} from 'node:fs';
const {analyze, blank} = await import(process.env.AUTOMIA_CORE || '../local/core.mjs');
const items = JSON.parse(readFileSync('survey/hasil/kalimat_responden.json', 'utf8'));
const NOW = new Date('2026-11-25T03:00:00Z');
const SUFFIX = process.env.AUTOMIA_UJI_SUFFIX ?? '_v2';
const CLASSES = ['email', 'calendar', 'html_invitation', 'edit_template', 'multiple_actions'];
const rows = [];
for (const it of items) {
  if (!CLASSES.includes(it.label) && it.label !== 'luar_cakupan') continue;
  const ctx = it.label === 'edit_template' ? {entities: {...blank}, actions: ['html_invitation']} : undefined;
  const r = analyze(it.text, ctx, NOW);
  rows.push({...it, model: r.modelIntent, system: r.intent, confidence: r.confidence, status: r.status});
}
const valid = rows.filter(r => CLASSES.includes(r.label));
const acc = (rs, k) => rs.filter(r => r[k] === r.label).length;
const per = Object.fromEntries(CLASSES.map(c => {
  const rs = valid.filter(r => r.label === c);
  const pred = valid.filter(r => r.model === c);
  const tp = rs.filter(r => r.model === c).length;
  const p = pred.length ? tp / pred.length : null, rc = rs.length ? tp / rs.length : null;
  return [c, {n: rs.length, model_benar: tp, sistem_benar: acc(rs, 'system'), precision: p, recall: rc, f1: p && rc ? 2 * p * rc / (p + rc) : 0}];
}));
const confusion = Object.fromEntries(CLASSES.map(g => [g, Object.fromEntries(CLASSES.map(p => [p, valid.filter(r => r.label === g && r.model === p).length]))]));
const count = (rs, k) => rs.reduce((a, r) => (a[r[k]] = (a[r[k]] || 0) + 1, a), {});
const out = rows.filter(r => r.label === 'luar_cakupan');
const summary = {
  total_jawaban: items.length,
  label: count(items, 'label'),
  dinilai: valid.length,
  model_accuracy: acc(valid, 'model') / valid.length,
  sistem_accuracy: acc(valid, 'system') / valid.length,
  macro_f1: CLASSES.filter(c => per[c].n).reduce((a, c) => a + per[c].f1, 0) / CLASSES.filter(c => per[c].n).length,
  per_kelas: per, confusion,
  status_valid: count(valid, 'status'),
  luar_cakupan: {n: out.length, status: count(out, 'status')},
};
writeFileSync(`survey/hasil/uji_model${SUFFIX}.json`, JSON.stringify({summary, rows}, null, 1));
writeFileSync(`survey/ringkasan_uji_model${SUFFIX}.json`, JSON.stringify(summary, null, 1));
console.log(JSON.stringify({...summary, confusion: undefined}, null, 1));
for (const r of valid.filter(r => r.model !== r.label || r.system !== r.label)) console.log(r.label, '->', r.model, '/', r.system, (r.confidence ?? 0).toFixed(2), '|', r.text.slice(0, 90));
console.log('--- luar cakupan'); for (const r of out) console.log(r.system, r.status, '|', r.text.slice(0, 80));
