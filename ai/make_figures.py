"""Membuat grafik hasil eksperimen (ai/figures/*.png) dari evaluation.json dan entity_evaluation*.json.
Jalankan dari folder proyek: python ai/make_figures.py
"""
import json
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

AI = Path(__file__).resolve().parent
OUT = AI / 'figures'; OUT.mkdir(exist_ok=True)
ev = json.loads((AI / 'evaluation.json').read_text(encoding='utf-8'))
ent_new = json.loads((AI / 'entity_evaluation_v10.json').read_text(encoding='utf-8'))
ent_old = json.loads((AI / 'entity_evaluation_v02.json').read_text(encoding='utf-8'))

S1, S2, S3 = '#2a78d6', '#eb6834', '#1baf7a'   # slot kategori 1 sampai 3 (lolos validasi CVD)
INK, INK2, GRID, SURF = '#0b0b0b', '#52514e', '#e4e3df', '#ffffff'
LABEL = {'calendar': 'Calendar', 'edit_template': 'Edit Template', 'email': 'Email',
         'html_invitation': 'HTML Invitation', 'multiple_actions': 'Multiple Actions'}
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 10, 'axes.edgecolor': GRID, 'axes.labelcolor': INK2,
                     'xtick.color': INK2, 'ytick.color': INK2, 'axes.spines.top': False, 'axes.spines.right': False,
                     'figure.facecolor': SURF, 'axes.facecolor': SURF, 'savefig.dpi': 200})

def finish(ax, title):
    ax.set_title(title, loc='left', color=INK, fontsize=11.5, fontweight='bold', pad=12)
    ax.grid(axis='y', color=GRID, linewidth=0.8); ax.set_axisbelow(True)

def bars(ax, groups, series, colors, names, ylim=(0, 1.05), fmt='{:.2f}'):
    n = len(series); w = 0.8 / n; x = np.arange(len(groups))
    for k, (vals, c, nm) in enumerate(zip(series, colors, names)):
        pos = x - 0.4 + w / 2 + k * w
        b = ax.bar(pos, vals, w - 0.03, color=c, label=nm, edgecolor=SURF, linewidth=1)
        for p, v in zip(pos, vals): ax.text(p, v + 0.012, fmt.format(v), ha='center', va='bottom', fontsize=7.5, color=INK2)
    ax.set_xticks(x); ax.set_xticklabels(groups); ax.set_ylim(*ylim)
    ax.legend(frameon=False, loc='upper center', bbox_to_anchor=(0.5, -0.2), ncol=n, fontsize=8.5)

# 1. Confusion matrix data uji
cm = np.array(ev['test']['confusion_matrix']); classes = [LABEL[c] for c in ev['classes']]
fig, ax = plt.subplots(figsize=(6.2, 5))
ax.imshow(cm, cmap=matplotlib.colors.LinearSegmentedColormap.from_list('b', ['#f4f8fd', '#2a78d6', '#0d3f7a']))
for i in range(len(cm)):
    for j in range(len(cm)):
        ax.text(j, i, cm[i, j], ha='center', va='center', fontsize=11, color='white' if cm[i, j] > cm.max() * .55 else INK)
ax.set_xticks(range(5)); ax.set_xticklabels(classes, rotation=30, ha='right'); ax.set_yticks(range(5)); ax.set_yticklabels(classes)
ax.set_xlabel('Prediksi model'); ax.set_ylabel('Label sebenarnya')
for s in ax.spines.values(): s.set_visible(False)
ax.set_title(f'Confusion matrix data uji (n = {cm.sum()})', loc='left', color=INK, fontsize=11.5, fontweight='bold', pad=12)
fig.tight_layout(); fig.savefig(OUT / 'confusion_matrix_test.png'); plt.close(fig)

# 2. F1 per kelas: data uji, challenge, holdout
fig, ax = plt.subplots(figsize=(7.4, 3.8))
series = [[ev[part]['classification_report'][c]['f1-score'] for c in ev['classes']] for part in ['test', 'challenge', 'holdout']]
bars(ax, classes, series, [S1, S2, S3], [f'Data uji (n={ev["test"]["count"]})', f'Challenge set (n={ev["challenge"]["count"]})', f'Holdout (n={ev["holdout"]["count"]})'], ylim=(0, 1.12))
ax.set_ylabel('F1-score'); finish(ax, 'F1-score per kategori intent')
fig.tight_layout(); fig.savefig(OUT / 'f1_per_kelas.png'); plt.close(fig)

# 3. Kurva belajar
lc = ev['learning_curve']
fig, ax = plt.subplots(figsize=(6.6, 3.6))
xs = [r['train_size'] for r in lc]; ys = [r['accuracy_mean'] for r in lc]; sd = [r['accuracy_std'] for r in lc]
ax.fill_between(xs, np.array(ys) - sd, np.array(ys) + sd, color=S1, alpha=0.15, linewidth=0)
ax.plot(xs, ys, color=S1, linewidth=2, marker='o', markersize=6, markeredgecolor=SURF, markeredgewidth=2)
for x_, y_ in zip(xs, ys): ax.text(x_, y_ + 0.02, f'{y_:.2f}', ha='center', fontsize=8, color=INK2)
ax.axhline(0.9, color=INK2, linewidth=1, linestyle=(0, (4, 3))); ax.text(xs[-1], 0.885, 'target 0,90', ha='right', fontsize=8, color=INK2, va='top')
ax.set_xlabel('Jumlah kalimat latih'); ax.set_ylabel('Akurasi data uji'); ax.set_ylim(0.5, 1.0)
finish(ax, 'Kurva belajar (rerata 5 pengulangan, pita = simpangan baku)')
fig.tight_layout(); fig.savefig(OUT / 'kurva_belajar.png'); plt.close(fig)

# 4. Perbandingan model
bl = [b for b in ev['baselines'] if 'dummy' not in b['model']]
short = {'TF-IDF + Multinomial Naive Bayes': 'Naive Bayes', 'TF-IDF + Linear SVM': 'Linear SVM',
         'TF-IDF unigram saja + Logistic Regression': 'LR unigram'}
names = [short.get(b['model'], 'LR uni+bigram\n(usulan)') for b in bl]
fig, ax = plt.subplots(figsize=(6.8, 3.6))
bars(ax, names, [[b['test']['macro_f1'] for b in bl], [b['challenge']['macro_f1'] for b in bl]], [S1, S2], ['Data uji', 'Challenge set'], ylim=(0, 1.12))
ax.set_ylabel('Macro F1-score'); finish(ax, 'Perbandingan metode klasifikasi (fitur TF-IDF yang sama)')
fig.tight_layout(); fig.savefig(OUT / 'perbandingan_model.png'); plt.close(fig)

# 5. Sistem v0.2 dan v1.0 pada holdout
h_old, h_new = ent_old['holdout'], ent_new['holdout']
groups = ['Akurasi entitas', 'Presisi entitas', 'Kalimat tanpa\nkesalahan entitas', 'Akurasi intent\nsistem']
vals = lambda h: [h['overall']['accuracy'], h['overall']['precision'], h['sentence_exact_match'], h['system_intent_accuracy']]
fig, ax = plt.subplots(figsize=(6.8, 3.6))
bars(ax, groups, [vals(h_old), vals(h_new)], [S2, S1], ['Automia v0.2', 'Automia v1.0'], ylim=(0, 1.12))
finish(ax, f'Sistem lengkap pada set holdout (n = {h_new["count"]})')
fig.tight_layout(); fig.savefig(OUT / 'sistem_v02_vs_v10.png'); plt.close(fig)
print('Grafik tersimpan di', OUT)
