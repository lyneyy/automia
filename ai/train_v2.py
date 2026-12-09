"""Training dan evaluasi model intent Automia v2 (model yang dipasang di aplikasi).

Tahap A, uji jujur tanpa data responden:
  model terpilih (ai/experiment_v2.json) dilatih pada train+validation dataset v2, lalu diuji pada data uji templat,
  holdout v1.0, holdout v1.1, dan 120 kalimat responden survei. Dibandingkan dengan model v1 yang dipasang
  sebelumnya dan dengan fitur v1 yang dilatih ulang pada dataset v2.
Tahap B, manfaat data responden:
  5-fold cross-validation pada kalimat responden. Tiap fold: latih pada dataset v2 + challenge set + 4 fold
  kalimat responden (bobot 3, ditetapkan sebelum melihat hasil), uji pada 1 fold sisanya.
Ambang keyakinan: ambang tertinggi yang masih menjawab langsung minimal 90% instruksi, dihitung dari prediksi
  di luar data latih (validasi templat dan out-of-fold responden).
Model yang dipasang: dilatih pada seluruh dataset v2 + challenge set + seluruh kalimat responden yang valid.
  Holdout v1.0 dan v1.1 tetap tidak dipakai untuk training agar evaluasi sistem lengkap tetap bermakna.
Jalankan: python ai/train_v2.py
"""
import json, re
from pathlib import Path
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold
from sklearn.metrics import accuracy_score, f1_score, confusion_matrix, precision_recall_fscore_support
from experiment_v2 import Features, CONFIGS, CLASSES, SEED, group_split, rows, challenge, normalize, words, mf1

AI = Path(__file__).resolve().parent; ROOT = AI.parent
exp = json.loads((AI / 'experiment_v2.json').read_text(encoding='utf-8'))
CH = exp['dipilih']; CFG = CONFIGS[CH['fitur']]; C = CH['C']
holdout = json.loads((AI / 'holdout.json').read_text(encoding='utf-8'))
holdout2 = json.loads((AI / 'holdout2.json').read_text(encoding='utf-8'))
resp_all = json.loads((AI / 'responden.json').read_text(encoding='utf-8'))
resp = [r for r in resp_all if r['intent'] in CLASSES]
W_RESP = 3

def fit(texts, y, cfg=CFG, c=C, weights=None):
    f = Features(**cfg).fit(texts)
    m = LogisticRegression(C=c, max_iter=5000, random_state=SEED).fit(f.transform(texts), y, sample_weight=weights)
    return f, m

def report(y, pred):
    p, r, f, n = precision_recall_fscore_support(y, pred, labels=CLASSES, zero_division=0)
    return {'n': len(y), 'accuracy': accuracy_score(y, pred), 'macro_f1': mf1(y, pred),
            'per_class': {c: {'precision': float(p[i]), 'recall': float(r[i]), 'f1': float(f[i]), 'support': int(n[i])} for i, c in enumerate(CLASSES)},
            'confusion': confusion_matrix(y, pred, labels=CLASSES).tolist()}

class V1Model:
    """Model v1 yang dipasang sebelumnya (salinan ai/model_v1.json), dihitung persis seperti lib/nlp.ts v1."""
    def __init__(self, path):
        m = json.loads(path.read_text(encoding='utf-8'))
        self.vocab, self.idf, self.W, self.b, self.classes = m['vocabulary'], np.array(m['idf']), np.array(m['weights']), np.array(m['bias']), m['classes']
    def predict(self, texts):
        out = []
        for t in texts:
            w = re.findall(r'[a-z0-9]+', normalize(t)); toks = w + [f'{a} {b}' for a, b in zip(w, w[1:])]
            cnt = {}
            for tk in toks:
                if tk in self.vocab: cnt[self.vocab[tk]] = cnt.get(self.vocab[tk], 0) + 1
            x = np.zeros(len(self.idf))
            for i, n in cnt.items(): x[i] = (1 + np.log(n)) * self.idf[i]
            x /= (np.linalg.norm(x) or 1)
            out.append(self.classes[int(np.argmax(self.W @ x + self.b))])
        return out

tr, va, te = group_split(SEED)
T = lambda idx: [rows[i]['text'] for i in idx]; Y = lambda idx: [rows[i]['intent'] for i in idx]
sets = {'test': (T(te), Y(te)), 'holdout': ([h['text'] for h in holdout], [h['intent'] for h in holdout]),
        'holdout2': ([h['text'] for h in holdout2], [h['intent'] for h in holdout2]),
        'responden': ([r['text'] for r in resp], [r['intent'] for r in resp])}

# Tahap A
f_a, m_a = fit(T(tr + va), Y(tr + va))
f_w, m_w = fit(T(tr + va), Y(tr + va), CONFIGS['kata 1-2 gram (v1)'], 100)
v1_path = AI / 'model_v1.json'
if not v1_path.exists(): v1_path.write_text((ROOT / 'lib' / 'model.json').read_text(encoding='utf-8'), encoding='utf-8')
v1 = V1Model(v1_path)
stage_a = {}
for name, (X, y) in sets.items():
    stage_a[name] = {'model_v1_terpasang': report(y, v1.predict(X)),
                     'fitur_v1_dataset_v2': report(y, m_w.predict(f_w.transform(X))),
                     'model_v2': report(y, m_a.predict(f_a.transform(X)))}
    print(name, {k: round(v['accuracy'], 3) for k, v in stage_a[name].items()})

# Tahap B
base_X = [r['text'] for r in rows] + [c['text'] for c in challenge]
base_y = [r['intent'] for r in rows] + [c['intent'] for c in challenge]
f_b0, m_b0 = fit(base_X, base_y)
RX = np.array([r['text'] for r in resp], dtype=object); Ry = np.array([r['intent'] for r in resp])
oof_with, oof_without, oof_proba = np.empty(len(resp), dtype=object), m_b0.predict(f_b0.transform(list(RX))), np.zeros(len(resp))
skf = StratifiedKFold(5, shuffle=True, random_state=SEED)
for a, b in skf.split(RX, Ry):
    Xtr = base_X + list(RX[a]); ytr = base_y + list(Ry[a]); w = [1] * len(base_X) + [W_RESP] * len(a)
    f, m = fit(Xtr, ytr, weights=w)
    P = m.predict_proba(f.transform(list(RX[b])))
    oof_with[b] = m.classes_[P.argmax(1)]; oof_proba[b] = P.max(1)
stage_b = {'folds': 5, 'bobot_responden': W_RESP,
           'tanpa_data_responden': report(list(Ry), list(oof_without)), 'dengan_data_responden': report(list(Ry), list(oof_with))}
print('B', round(stage_b['tanpa_data_responden']['accuracy'], 3), '->', round(stage_b['dengan_data_responden']['accuracy'], 3))

# Ambang keyakinan
val_proba = m_a.predict_proba(f_a.transform(T(va))).max(1)
pool = np.concatenate([val_proba, oof_proba])
pool_ok = np.concatenate([m_a.predict(f_a.transform(T(va))) == np.array(Y(va)), oof_with == Ry])
grid = [round(t, 2) for t in np.arange(0.30, 0.91, 0.05)]
cov = [{'threshold': t, 'coverage': float((pool >= t).mean()), 'accuracy_answered': float(pool_ok[pool >= t].mean()) if (pool >= t).any() else None} for t in grid]
THRESHOLD = max(c['threshold'] for c in cov if c['coverage'] >= .9)
print('threshold', THRESHOLD)

# Model terpasang
dep_X = base_X + list(RX); dep_y = base_y + list(Ry); dep_w = [1] * len(base_X) + [W_RESP] * len(RX)
f_d, m_d = fit(dep_X, dep_y, weights=dep_w)
blocks = []
if f_d.vw is not None: blocks.append({'type': 'word', 'ngram': list(f_d.word), 'vocabulary': {k: int(i) for k, i in f_d.vw.vocabulary_.items()}, 'idf': [round(x, 6) for x in f_d.vw.idf_.tolist()]})
if f_d.vc is not None: blocks.append({'type': 'char_wb', 'ngram': list(f_d.char), 'vocabulary': {k: int(i) for k, i in f_d.vc.vocabulary_.items()}, 'idf': [round(x, 6) for x in f_d.vc.idf_.tolist()]})
# Bobot dibulatkan 6 angka desimal agar file kecil; model Python dipakai dengan bobot yang sama persis.
Wr = np.round(m_d.coef_, 6); br = np.round(m_d.intercept_, 6)
m_d.coef_, m_d.intercept_ = Wr, br
for blk, v in zip(blocks, [x for x in (f_d.vw, f_d.vc) if x is not None]): v.idf_ = np.array(blk['idf'])
artifact = {'version': 'automia-2.0', 'algorithm': f"TF-IDF {CH['fitur']} (sublinear tf) + Logistic Regression multinomial (scikit-learn), C={C}",
            'synthetic': False, 'data_source': 'template-generator v2 + challenge set + kalimat responden survei',
            'training_count': len(dep_X), 'dataset_count': len(rows), 'threshold': THRESHOLD, 'C': C,
            'classes': m_d.classes_.tolist(), 'blocks': blocks,
            # Kata yang muncul minimal 2 kali di data latih; dipakai aturan sistem untuk menghitung kata yang dikenal.
            'known_words': sorted(w for w, n in __import__('collections').Counter(w for t in dep_X for w in set(words(t).split())).items() if n >= 2), 'weights': Wr.tolist(), 'bias': br.tolist()}
(ROOT / 'lib' / 'model.json').write_text(json.dumps(artifact, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
parity_texts = [r['text'] for r in rows[::4]] + [c['text'] for c in challenge + holdout + holdout2] + [r['text'] for r in resp_all] + [
    'Tlg jdwlin rpt bsk jm 9 pgi', 'Automia, buatkan undangan ulang tahun warna pink!', '', '???', 'email']
proba = m_d.predict_proba(f_d.transform(parity_texts))
(AI / 'parity.json').write_text(json.dumps({'classes': m_d.classes_.tolist(), 'cases': [{'text': t, 'probabilities': p.tolist()} for t, p in zip(parity_texts, proba)]}, ensure_ascii=False), encoding='utf-8')

evaluation = {
    'notice': 'Model v2. Pemilihan fitur dan C hanya memakai CV templat dan challenge set (ai/experiment_v2.json). Templat baru v2 disusun setelah melihat jenis kesalahan pada kalimat responden, sehingga uji responden Tahap A tidak sepenuhnya independen; angka paling jujur untuk data responden adalah cross-validation Tahap B.',
    'chosen': CH, 'split_counts': {'train': len(tr), 'validation': len(va), 'test': len(te), 'holdout': len(holdout), 'holdout2': len(holdout2), 'responden': len(resp)},
    'stage_a': stage_a, 'stage_b': stage_b, 'threshold': {'chosen': THRESHOLD, 'rule': 'ambang tertinggi dengan cakupan minimal 90% (validasi templat + out-of-fold responden)', 'table': cov},
    'deployed': {'training_count': len(dep_X), 'blocks': [{'type': b['type'], 'features': len(b['idf'])} for b in blocks]},
}
(AI / 'evaluation_v2.json').write_text(json.dumps(evaluation, ensure_ascii=False, indent=1), encoding='utf-8')
print('model.json', round((ROOT / 'lib' / 'model.json').stat().st_size / 1e6, 2), 'MB', evaluation['deployed'])
