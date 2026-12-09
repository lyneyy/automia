"""Grafik evaluasi model v2 (ai/evaluation_v2.json). Jalankan: python ai/make_figures_v2.py"""
import json
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

AI = Path(__file__).resolve().parent
E = json.loads((AI / 'evaluation_v2.json').read_text(encoding='utf-8'))
INK, INK2, BLUE, BLUE_L = '#0b0b0b', '#52514e', '#2a78d6', '#9ec5f4'
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 9, 'axes.spines.top': False, 'axes.spines.right': False,
                     'axes.spines.left': False, 'axes.edgecolor': '#e4e3df'})

fig, ax = plt.subplots(1, 2, figsize=(9, 3.1), gridspec_kw={'width_ratios': [3, 2.6], 'wspace': 0.25})
sets = [('holdout', 'Holdout\nv1.0'), ('holdout2', 'Holdout\nv1.1'), ('responden', 'Kalimat\nresponden')]
w = 0.36
for i, (k, lab) in enumerate(sets):
    a = 100 * E['stage_a'][k]['model_v1_terpasang']['accuracy']; b = 100 * E['stage_a'][k]['model_v2']['accuracy']
    ax[0].bar(i - w / 2 - .02, a, w, color=BLUE_L, label='Model v1' if i == 0 else None)
    ax[0].bar(i + w / 2 + .02, b, w, color=BLUE, label='Model v2' if i == 0 else None)
    ax[0].text(i - w / 2 - .02, a + 1.2, f'{a:.1f}', ha='center', fontsize=8, color=INK2)
    ax[0].text(i + w / 2 + .02, b + 1.2, f'{b:.1f}', ha='center', fontsize=8, color=INK2)
ax[0].set_xticks(range(len(sets))); ax[0].set_xticklabels([l for _, l in sets], fontsize=8.3, color=INK)
ax[0].set_ylim(0, 112); ax[0].set_yticks([]); ax[0].tick_params(axis='x', length=0)
ax[0].legend(frameon=False, ncol=2, fontsize=8, loc='upper center', bbox_to_anchor=(.5, -.2))
ax[0].set_title('Tahap A: tanpa data responden (%)', loc='left', fontsize=9.5, fontweight='bold', color=INK)

B = E['stage_b']
vals = [('Model v1', 100 * E['stage_a']['responden']['model_v1_terpasang']['accuracy'], BLUE_L),
        ('v2 tanpa\nresponden', 100 * B['tanpa_data_responden']['accuracy'], BLUE_L),
        ('v2 dengan\nresponden', 100 * B['dengan_data_responden']['accuracy'], BLUE)]
for i, (l, v, c) in enumerate(vals):
    ax[1].bar(i, v, .6, color=c); ax[1].text(i, v + 1.2, f'{v:.1f}', ha='center', fontsize=8, color=INK2)
ax[1].set_xticks(range(3)); ax[1].set_xticklabels([l for l, _, _ in vals], fontsize=8.3, color=INK)
ax[1].set_ylim(0, 112); ax[1].set_yticks([]); ax[1].tick_params(axis='x', length=0)
ax[1].set_title(f'Tahap B: kalimat responden, CV {B["folds"]}-fold (%)', loc='left', fontsize=9.5, fontweight='bold', color=INK)
fig.savefig(AI / 'figures' / 'v2_perbandingan.png', dpi=200, bbox_inches='tight', facecolor='white')
print('ok')
