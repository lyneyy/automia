"""Eksperimen dan training model intent Automia (TF-IDF + Logistic Regression, tanpa API dan tanpa bobot pre-trained).

Langkah:
  1. Baca ai/dataset.json (hasil ai/build_dataset.py) dan ai/challenge_set.py.
  2. Split 70/15/15 terstratifikasi per kelas dan per kelompok templat (anti kebocoran pola kalimat).
  3. Pilih hyperparameter C dengan macro-F1 data validasi.
  4. Evaluasi data uji: accuracy, precision, recall, F1, confusion matrix.
  5. Eksperimen pendukung: pengulangan 10 split acak (rerata dan simpangan baku), pembanding (baseline),
     kurva belajar, kalibrasi ambang kepercayaan, dan uji generalisasi pada challenge set.
  6. Ekspor lib/model.json (dipakai aplikasi), ai/parity.json, ai/evaluation.json, dan grafik ai/figures/*.png.

Jalankan dari folder proyek: python ai/train.py
"""
import json, re, sys, statistics
from pathlib import Path
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.svm import LinearSVC
from sklearn.dummy import DummyClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_recall_fscore_support, classification_report, confusion_matrix

AI = Path(__file__).resolve().parent
ROOT = AI.parent
sys.path.insert(0, str(AI))
from challenge_set import CHALLENGE  # noqa: E402
from holdout_set import HOLDOUT  # noqa: E402

CLASSES = ['calendar', 'edit_template', 'email', 'html_invitation', 'multiple_actions']
C_GRID = [0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000]
rows = json.loads((AI / 'dataset.json').read_text(encoding='utf-8'))
challenge = [{'text': t, 'intent': i, 'entities': e} for i, t, e in CHALLENGE]
holdout = [{'text': t, 'intent': i, 'entities': e} for i, t, e in HOLDOUT]

# Pemeriksaan kualitas data
keys = [re.sub(r'\s+', ' ', r['text'].strip().lower()) for r in rows]
assert len(set(keys)) == len(keys), 'Masih ada kalimat duplikat.'
assert set(r['intent'] for r in rows) == set(CLASSES)
assert not set(keys) & {re.sub(r'\s+', ' ', c['text'].lower()) for c in challenge + holdout}, 'Challenge/holdout bocor ke dataset.'

def normalize(text):
    """Harus identik dengan classify() di lib/nlp.ts."""
    text = re.sub(r'\b[^\s@]+@[^\s@]+\b', ' ', text.lower())
    text = re.sub(r'["“][^"”]+["”]', ' ', text)
    text = re.sub(r'\b(?:januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\b', ' ', text)
    return re.sub(r'\b\d+\b', ' ', text)

def vectorizer(ngram=(1, 2)):
    return TfidfVectorizer(token_pattern=r'(?u)\b[a-z0-9]+\b', ngram_range=ngram, sublinear_tf=True)

def group_split(seed):
    """Per kelas: 30 kelompok templat dibagi 21 latih, 4 atau 5 validasi, 5 atau 4 uji."""
    r = np.random.RandomState(seed)
    tr, va, te = [], [], []
    for ci, c in enumerate(CLASSES):
        groups = sorted({x['group'] for x in rows if x['intent'] == c})
        r.shuffle(groups)
        n_val = 5 if (ci + seed) % 2 == 0 else 4
        g_tr, g_va, g_te = set(groups[:21]), set(groups[21:21 + n_val]), set(groups[21 + n_val:])
        for i, x in enumerate(rows):
            if x['intent'] != c: continue
            (tr if x['group'] in g_tr else va if x['group'] in g_va else te).append(i)
    return np.array(tr), np.array(va), np.array(te)

def texts(idx): return [normalize(rows[i]['text']) for i in idx]
def labels(idx): return [rows[i]['intent'] for i in idx]

def metrics(y, pred):
    p, r, f, _ = precision_recall_fscore_support(y, pred, labels=CLASSES, average='macro', zero_division=0)
    return {'accuracy': accuracy_score(y, pred), 'macro_precision': p, 'macro_recall': r, 'macro_f1': f}

def fit_lr(X_text, y, C, ngram=(1, 2)):
    v = vectorizer(ngram); X = v.fit_transform(X_text)
    m = LogisticRegression(C=C, max_iter=5000, random_state=42).fit(X, y)
    return v, m

def full_report(v, m, X_text, y):
    pred = m.predict(v.transform(X_text))
    return {**metrics(y, pred), 'count': len(y),
            'classification_report': classification_report(y, pred, labels=CLASSES, output_dict=True, zero_division=0),
            'confusion_matrix': confusion_matrix(y, pred, labels=CLASSES).tolist(), 'predictions': pred.tolist()}

# 1. Split utama dan pemilihan C
SEED = 42
tr, va, te = group_split(SEED)
tuning = []
for C in C_GRID:
    v, m = fit_lr(texts(tr), labels(tr), C)
    tuning.append({'C': C, **metrics(labels(va), m.predict(v.transform(texts(va))))})
best = max(tuning, key=lambda t: (round(t['macro_f1'], 6), -abs(np.log10(t['C']))))
C_BEST = best['C']

# 2. Model utama (dilatih hanya pada data latih)
v_main, m_main = fit_lr(texts(tr), labels(tr), C_BEST)
val_report = full_report(v_main, m_main, texts(va), labels(va))
test_report = full_report(v_main, m_main, texts(te), labels(te))
test_errors = [{'text': rows[i]['text'], 'gold': rows[i]['intent'], 'pred': p}
               for i, p in zip(te, test_report['predictions']) if rows[i]['intent'] != p]
ch_text = [normalize(c['text']) for c in challenge]; ch_y = [c['intent'] for c in challenge]
challenge_report = full_report(v_main, m_main, ch_text, ch_y)
challenge_errors = [{'text': c['text'], 'gold': c['intent'], 'pred': p}
                    for c, p in zip(challenge, challenge_report['predictions']) if c['intent'] != p]
ho_text = [normalize(c['text']) for c in holdout]; ho_y = [c['intent'] for c in holdout]
holdout_report = full_report(v_main, m_main, ho_text, ho_y)
holdout_errors = [{'text': c['text'], 'gold': c['intent'], 'pred': p}
                  for c, p in zip(holdout, holdout_report['predictions']) if c['intent'] != p]

# 3. Pengulangan 10 split acak (C tetap)
repeats = []
for s in range(10):
    a, b, c = group_split(1000 + s)
    v, m = fit_lr(texts(a), labels(a), C_BEST)
    repeats.append({'seed': 1000 + s, 'test': metrics(labels(c), m.predict(v.transform(texts(c)))),
                    'challenge': metrics(ch_y, m.predict(v.transform(ch_text)))})
def summary(key, part):
    vals = [r[part][key] for r in repeats]
    return {'mean': statistics.mean(vals), 'std': statistics.stdev(vals), 'min': min(vals), 'max': max(vals)}
repeat_summary = {part: {k: summary(k, part) for k in ['accuracy', 'macro_precision', 'macro_recall', 'macro_f1']}
                  for part in ['test', 'challenge']}

# 4. Pembanding pada split yang sama
def run_baseline(name, make):
    vec = vectorizer(); Xtr = vec.fit_transform(texts(tr)); clf = make().fit(Xtr, labels(tr))
    return {'model': name, 'test': metrics(labels(te), clf.predict(vec.transform(texts(te)))),
            'challenge': metrics(ch_y, clf.predict(vec.transform(ch_text)))}
baselines = [
    run_baseline('Kelas mayoritas (dummy)', lambda: DummyClassifier(strategy='most_frequent')),
    run_baseline('TF-IDF + Multinomial Naive Bayes', lambda: MultinomialNB(alpha=0.1)),
    run_baseline('TF-IDF + Linear SVM', lambda: LinearSVC(C=1.0, random_state=42)),
]
v_uni, m_uni = fit_lr(texts(tr), labels(tr), C_BEST, ngram=(1, 1))
baselines.append({'model': 'TF-IDF unigram saja + Logistic Regression',
                  'test': metrics(labels(te), m_uni.predict(v_uni.transform(texts(te)))),
                  'challenge': metrics(ch_y, m_uni.predict(v_uni.transform(ch_text)))})
baselines.append({'model': f'TF-IDF unigram+bigram + Logistic Regression (C={C_BEST}, model usulan)',
                  'test': metrics(labels(te), test_report['predictions']), 'challenge': metrics(ch_y, challenge_report['predictions'])})
# Split acak biasa (tanpa memisahkan templat) untuk menunjukkan efek kebocoran
idx = np.arange(len(rows))
r_tr, r_rest = train_test_split(idx, test_size=.3, stratify=[r['intent'] for r in rows], random_state=SEED)
r_va, r_te = train_test_split(r_rest, test_size=.5, stratify=[rows[i]['intent'] for i in r_rest], random_state=SEED)
v_r, m_r = fit_lr(texts(r_tr), labels(r_tr), C_BEST)
leakage = {'random_split_test': metrics(labels(r_te), m_r.predict(v_r.transform(texts(r_te)))),
           'group_split_test': metrics(labels(te), test_report['predictions'])}

# 5. Kurva belajar (rerata 5 pengulangan)
curve = []
train_groups = sorted({rows[i]['group'] for i in tr})
for frac in [0.1, 0.2, 0.3, 0.5, 0.7, 1.0]:
    accs, f1s = [], []
    for s in range(5):
        r = np.random.RandomState(s)
        chosen = set()
        for c in CLASSES:
            gs = [g for g in train_groups if g.startswith(c + '-')]
            r.shuffle(gs); chosen |= set(gs[:max(1, round(len(gs) * frac))])
        sub = [i for i in tr if rows[i]['group'] in chosen]
        v, m = fit_lr(texts(sub), labels(sub), C_BEST)
        mt = metrics(labels(te), m.predict(v.transform(texts(te)))); accs.append(mt['accuracy']); f1s.append(mt['macro_f1'])
    curve.append({'fraction': frac, 'train_size': len(sub), 'accuracy_mean': statistics.mean(accs),
                  'accuracy_std': statistics.stdev(accs), 'macro_f1_mean': statistics.mean(f1s)})

# 6. Model yang dipasang di aplikasi = model utama yang dievaluasi (dilatih pada data latih saja)
dep_idx = tr
v_dep, m_dep = v_main, m_main
deploy_test = metrics(labels(te), test_report['predictions'])
deploy_challenge = metrics(ch_y, challenge_report['predictions'])

# 7. Ambang kepercayaan: dipilih dari data validasi (model utama), dilaporkan pada data uji dan challenge
def coverage_table(v, m, X_text, y):
    proba = m.predict_proba(v.transform(X_text)); conf = proba.max(1); pred = m.classes_[proba.argmax(1)]
    out = []
    for t in [0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.7]:
        keep = conf >= t
        out.append({'threshold': t, 'coverage': float(keep.mean()),
                    'accuracy_kept': float((pred[keep] == np.array(y)[keep]).mean()) if keep.any() else None,
                    'errors_flagged': int(((pred != np.array(y)) & ~keep).sum()), 'errors_total': int((pred != np.array(y)).sum())})
    return out
val_cov = coverage_table(v_main, m_main, texts(va), labels(va))
ok = [r for r in val_cov if r['coverage'] >= 0.9]
THRESHOLD = max(r['threshold'] for r in ok)
threshold_info = {'chosen': THRESHOLD, 'rule': 'ambang tertinggi yang masih menjawab langsung minimal 90% instruksi validasi',
                  'validation': val_cov, 'test': coverage_table(v_main, m_main, texts(te), labels(te)),
                  'challenge': coverage_table(v_main, m_main, ch_text, ch_y)}

# Ekspor
split_rows = {'train': [rows[i]['text'] for i in tr], 'validation': [rows[i]['text'] for i in va], 'test': [rows[i]['text'] for i in te]}
artifact = {'version': 'automia-1.0', 'algorithm': 'TF-IDF (unigram+bigram, sublinear tf) + Logistic Regression multinomial (scikit-learn)',
            'synthetic': True, 'data_source': 'template-generator + manual challenge set',
            'training_count': int(len(dep_idx)), 'dataset_count': len(rows), 'threshold': THRESHOLD, 'C': C_BEST,
            'classes': m_dep.classes_.tolist(), 'vocabulary': {k: int(i) for k, i in v_dep.vocabulary_.items()},
            'idf': v_dep.idf_.tolist(), 'weights': m_dep.coef_.tolist(), 'bias': m_dep.intercept_.tolist()}
(ROOT / 'lib' / 'model.json').write_text(json.dumps(artifact, ensure_ascii=False), encoding='utf-8')
parity_texts = [r['text'] for r in rows] + [c['text'] for c in challenge + holdout]
proba = m_dep.predict_proba(v_dep.transform([normalize(t) for t in parity_texts]))
(AI / 'parity.json').write_text(json.dumps({'classes': m_dep.classes_.tolist(),
    'cases': [{'text': t, 'probabilities': p.tolist()} for t, p in zip(parity_texts, proba)]}, ensure_ascii=False), encoding='utf-8')
(AI / 'challenge.json').write_text(json.dumps(challenge, ensure_ascii=False, indent=1), encoding='utf-8')
(AI / 'holdout.json').write_text(json.dumps(holdout, ensure_ascii=False, indent=1), encoding='utf-8')
(AI / 'splits.json').write_text(json.dumps(split_rows, ensure_ascii=False, indent=1), encoding='utf-8')

def strip(rep): return {k: v for k, v in rep.items() if k != 'predictions'}
evaluation = {
    'notice': 'Dataset dibangkitkan dari templat (bukan data responden). Challenge set ditulis manual dan tidak dipakai untuk training/tuning.',
    'classes': CLASSES, 'split_seed': SEED,
    'split_counts': {'train': len(tr), 'validation': len(va), 'test': len(te), 'challenge': len(challenge), 'holdout': len(holdout)},
    'groups': {'train': len({rows[i]['group'] for i in tr}), 'validation': len({rows[i]['group'] for i in va}), 'test': len({rows[i]['group'] for i in te})},
    'tuning': tuning, 'C_best': C_BEST,
    'validation': strip(val_report), 'test': strip(test_report), 'test_errors': test_errors,
    'challenge': strip(challenge_report), 'challenge_errors': challenge_errors,
    'holdout': strip(holdout_report), 'holdout_errors': holdout_errors,
    'repeated_splits': {'runs': repeats, 'summary': repeat_summary},
    'baselines': baselines, 'leakage_check': leakage, 'learning_curve': curve,
    'deployed_model': {'trained_on': 'train', 'count': int(len(dep_idx)), 'test': deploy_test, 'challenge': deploy_challenge},
    'threshold': threshold_info,
}
(AI / 'evaluation.json').write_text(json.dumps(evaluation, indent=1, ensure_ascii=False), encoding='utf-8')
print(json.dumps({'C': C_BEST, 'val_f1': val_report['macro_f1'], 'test': metrics(labels(te), test_report['predictions']),
                  'challenge': metrics(ch_y, challenge_report['predictions']), 'holdout': metrics(ho_y, holdout_report['predictions']), 'repeat': repeat_summary, 'threshold': THRESHOLD,
                  'leakage': leakage, 'deploy': deploy_test, 'deploy_ch': deploy_challenge}, indent=1))
