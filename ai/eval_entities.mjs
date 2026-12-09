// Evaluasi ekstraksi entitas berbasis aturan (lib/nlp.ts melalui bundel local/core.mjs)
// dan evaluasi sistem lengkap (model + aturan) pada data uji dan challenge set.
// Jalankan dari folder proyek: node ai/eval_entities.mjs
import {readFileSync, writeFileSync} from 'node:fs';
const {analyze, blank} = await import(process.env.AUTOMIA_CORE || '../local/core.mjs');

const ai = new URL('./', import.meta.url);
const read = f => JSON.parse(readFileSync(new URL(f, ai), 'utf8'));
const rows = read('dataset.json'), splits = read('splits.json'), challenge = read('challenge.json'), holdout = read('holdout.json'), holdout2 = read('holdout2.json');
const NOW = new Date('2026-11-21T03:00:00Z'); // 21 November 2026 pukul 10.00 WIB, sama dengan generator
const FIELDS = ['recipient', 'title', 'date', 'time', 'location', 'color', 'theme'];
const DEFAULTS = {color: blank.color, theme: blank.theme};
const byText = new Map(rows.map(r => [r.text, r]));
const norm = v => String(v ?? '').trim().toLowerCase().replace(/\s+/g, ' ');

function run(items) {
  const stat = Object.fromEntries(FIELDS.map(f => [f, {labeled: 0, correct: 0, predicted: 0, predicted_correct: 0}]));
  const errors = []; let sysCorrect = 0; let exact = 0; const statusCount = {};
  for (const item of items) {
    const ctx = item.intent === 'edit_template' ? {entities: {...blank}, actions: ['html_invitation']} : undefined;
    const r = analyze(item.text, ctx, NOW);
    statusCount[r.status] = (statusCount[r.status] || 0) + 1;
    if (r.intent === item.intent) sysCorrect++;
    let allOk = true;
    for (const f of FIELDS) {
      const gold = item.entities[f]; const pred = r.entities[f];
      const predictedSomething = f in DEFAULTS ? norm(pred) !== norm(DEFAULTS[f]) || gold !== undefined && norm(pred) === norm(gold) : !!norm(pred);
      const ok = gold !== undefined && norm(pred) === norm(gold);
      if (gold !== undefined) { stat[f].labeled++; if (ok) stat[f].correct++; else { allOk = false; errors.push({text: item.text, field: f, gold, pred}); } }
      else if (predictedSomething) { allOk = false; errors.push({text: item.text, field: f, gold: '(tidak ada)', pred}); }
      if (predictedSomething) { stat[f].predicted++; if (ok) stat[f].predicted_correct++; }
    }
    if (allOk) exact++;
  }
  const tot = Object.values(stat).reduce((a, s) => ({labeled: a.labeled + s.labeled, correct: a.correct + s.correct, predicted: a.predicted + s.predicted, predicted_correct: a.predicted_correct + s.predicted_correct}), {labeled: 0, correct: 0, predicted: 0, predicted_correct: 0});
  const fmt = s => ({...s, accuracy: s.labeled ? s.correct / s.labeled : null, precision: s.predicted ? s.predicted_correct / s.predicted : null});
  return {count: items.length, per_field: Object.fromEntries(FIELDS.map(f => [f, fmt(stat[f])])), overall: fmt(tot),
          sentence_exact_match: exact / items.length, system_intent_accuracy: sysCorrect / items.length, status: statusCount, errors};
}

const test = splits.test.map(t => byText.get(t));
const result = {reference_now: NOW.toISOString(), note: 'accuracy = entitas benar / entitas terlabel; precision = entitas benar / entitas yang diisi sistem',
                test: run(test), challenge: run(challenge), holdout: run(holdout), holdout2: run(holdout2)};
writeFileSync(new URL(process.env.AUTOMIA_OUT || 'entity_evaluation_v11.json', ai), JSON.stringify(result, null, 1));
for (const k of ['test', 'challenge', 'holdout', 'holdout2']) {
  const r = result[k];
  console.log(`\n${k}: n=${r.count} entitas akurasi=${r.overall.accuracy.toFixed(4)} presisi=${r.overall.precision.toFixed(4)} exact=${r.sentence_exact_match.toFixed(4)} intent_sistem=${r.system_intent_accuracy.toFixed(4)}`);
  for (const [f, s] of Object.entries(r.per_field)) console.log(f.padEnd(10), `${s.correct}/${s.labeled}`, s.accuracy?.toFixed(3), 'prec', s.precision?.toFixed(3), `(${s.predicted_correct}/${s.predicted})`);
  console.log('status', r.status);
}
