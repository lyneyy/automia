"""Eksperimen pemilihan fitur dan model untuk Automia v2.

Membandingkan beberapa representasi fitur dan algoritma pada dataset v2 dengan protokol yang sama:
  - pemilihan (fitur, algoritma, C) hanya memakai data pengembangan: 5-fold GroupKFold pada train+validation
    dataset v2 dan challenge set (80 kalimat gaya bebas);
  - data uji templat, holdout v1.0, holdout v1.1, dan kalimat responden survei TIDAK dipakai untuk memilih.
Hasil ditulis ke ai/experiment_v2.json dan dipakai ai/train_v2.py.
Jalankan: python ai/experiment_v2.py
"""
import json, re, time, warnings
from pathlib import Path
import numpy as np
from scipy.sparse import hstack
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.naive_bayes import ComplementNB
from sklearn.model_selection import GroupKFold
from sklearn.metrics import accuracy_score, f1_score

warnings.filterwarnings('ignore')
AI = Path(__file__).resolve().parent
SEED = 42
CLASSES = ['calendar', 'edit_template', 'email', 'html_invitation', 'multiple_actions']
rows = json.loads((AI / 'dataset_v2.json').read_text(encoding='utf-8'))
challenge = json.loads((AI / 'challenge.json').read_text(encoding='utf-8'))

def normalize(text):
    """Harus identik dengan classify() di lib/nlp.ts."""
    text = re.sub(r'\b[^\s@]+@[^\s@]+\b', ' ', text.lower())
    text = re.sub(r'["“][^"”]+["”]', ' ', text)
    text = re.sub(r'\b(?:januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\b', ' ', text)
    return re.sub(r'\b\d+\b', ' ', text)

def words(text): return ' '.join(re.findall(r'[a-z0-9]+', normalize(text)))

class Features:
    """Gabungan TF-IDF kata dan/atau karakter; tiap blok dinormalisasi L2 lalu disambung."""
    def __init__(self, word=(1, 2), char=None, char_min_df=1):
        self.word, self.char, self.char_min_df = word, char, char_min_df
    def fit(self, texts):
        t = [words(x) for x in texts]
        self.vw = TfidfVectorizer(token_pattern=r'(?u)\b[a-z0-9]+\b', ngram_range=self.word, sublinear_tf=True).fit(t) if self.word else None
        self.vc = TfidfVectorizer(analyzer='char_wb', ngram_range=self.char, sublinear_tf=True, min_df=self.char_min_df).fit(t) if self.char else None
        return self
    def transform(self, texts):
        t = [words(x) for x in texts]
        parts = [v.transform(t) for v in (self.vw, self.vc) if v is not None]
        return parts[0] if len(parts) == 1 else hstack(parts).tocsr()

CONFIGS = {
    'kata 1-2 gram (v1)': dict(word=(1, 2)),
    'kata 1-3 gram': dict(word=(1, 3)),
    'karakter 2-5 gram': dict(word=None, char=(2, 5), char_min_df=2),
    'kata 1-2 + karakter 2-5 gram': dict(word=(1, 2), char=(2, 5), char_min_df=2),
    'kata 1-2 + karakter 3-5 gram': dict(word=(1, 2), char=(3, 5), char_min_df=2),
}
ALGOS = {
    'Logistic Regression': (lambda C: LogisticRegression(C=C, max_iter=5000, random_state=SEED), [1, 3, 10, 30, 100]),
    'Linear SVM': (lambda C: LinearSVC(C=C, random_state=SEED), [0.1, 0.3, 1, 3]),
    'Complement Naive Bayes': (lambda a: ComplementNB(alpha=a), [0.1, 0.3, 1]),
}

def group_split(seed):
    groups = sorted({r['group'] for r in rows})
    rng = np.random.RandomState(seed); order = rng.permutation(len(groups))
    by_intent = {}
    for gi in order: by_intent.setdefault(groups[gi].split('-')[0], []).append(groups[gi])
    tr, va, te = set(), set(), set()
    for gs in by_intent.values():
        n = len(gs); a, b = round(n * .7), round(n * .85)
        tr |= set(gs[:a]); va |= set(gs[a:b]); te |= set(gs[b:])
    idx = lambda S: [i for i, r in enumerate(rows) if r['group'] in S]
    return idx(tr), idx(va), idx(te)

def mf1(y, p): return f1_score(y, p, average='macro', labels=CLASSES, zero_division=0)

if __name__ == '__main__':
    tr, va, te = group_split(SEED)
    dev = tr + va
    X = [rows[i]['text'] for i in dev]; y = np.array([rows[i]['intent'] for i in dev]); g = [rows[i]['group'] for i in dev]
    chX = [c['text'] for c in challenge]; chy = [c['intent'] for c in challenge]
    results = []
    t0 = time.time()
    for cname, cfg in CONFIGS.items():
        folds = []
        for a, b in GroupKFold(5).split(X, y, g):
            f = Features(**cfg).fit([X[i] for i in a])
            folds.append((f, f.transform([X[i] for i in a]), y[a], f.transform([X[i] for i in b]), y[b]))
        full = Features(**cfg).fit(X); Xf = full.transform(X); Xch = full.transform(chX)
        for aname, (make, grid) in ALGOS.items():
            if aname == 'Complement Naive Bayes' and cname != 'kata 1-2 gram (v1)': continue
            for C in grid:
                cv = [mf1(yb, make(C).fit(Xa, ya).predict(Xb)) for _, Xa, ya, Xb, yb in folds]
                ch = make(C).fit(Xf, y).predict(Xch)
                res = {'fitur': cname, 'algoritma': aname, 'C': C, 'cv_macro_f1': float(np.mean(cv)), 'cv_sd': float(np.std(cv)),
                       'challenge_acc': accuracy_score(chy, ch), 'challenge_macro_f1': mf1(chy, ch)}
                res['skor_pemilihan'] = (res['cv_macro_f1'] + res['challenge_macro_f1']) / 2
                results.append(res)
                print(f"{cname:32s} {aname:24s} C={C:<5} cv={res['cv_macro_f1']:.3f}±{res['cv_sd']:.3f} ch={res['challenge_macro_f1']:.3f} skor={res['skor_pemilihan']:.3f}", flush=True)
    best_per = {}
    for r in results:
        k = (r['fitur'], r['algoritma'])
        if k not in best_per or r['skor_pemilihan'] > best_per[k]['skor_pemilihan']: best_per[k] = r
    # Model yang dipasang perlu probabilitas (ambang keyakinan), jadi pilihan akhir dari Logistic Regression.
    lr = [r for r in results if r['algoritma'] == 'Logistic Regression']
    chosen = max(lr, key=lambda r: (round(r['skor_pemilihan'], 4), -abs(np.log10(r['C']))))
    out = {'protokol': __doc__.strip(), 'hasil': results, 'terbaik_per_kombinasi': list(best_per.values()), 'dipilih': chosen,
           'detik': round(time.time() - t0, 1)}
    (AI / 'experiment_v2.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    print('DIPILIH', chosen)
