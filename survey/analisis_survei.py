"""Analisis survei Data Gathering Automia (Kelompok 9, 20 pertanyaan).

Cara pakai, dari folder proyek:
  python survey/analisis_survei.py survey/jawaban.xlsx

Keluaran:
  survey/ringkasan_survei.json   angka agregat untuk laporan (tanpa data pribadi, aman dibagikan)
  docs/gambar/survei_*.png       grafik untuk final report

Jawaban mentah tidak ikut Git. Survei tidak menanyakan nama, NIM, email, atau nomor telepon.
Persentase pertanyaan 4 sampai 8 dihitung dari responden yang mengerjakan tugas administratif digital.
Pada pertanyaan 9, jawaban "Tidak relevan" dikeluarkan sebelum menghitung rerata skala 1 sampai 5.
Jawaban terbuka pertanyaan 15 dan 20 dikodekan manual menjadi tema (kode di bawah, per nomor baris).
"""
import json, sys
from pathlib import Path
import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

INK, INK2, GRID = '#0b0b0b', '#52514e', '#e4e3df'
BLUE, BLUE_L, GRAY = '#2a78d6', '#9ec5f4', '#c9c8c3'
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 9, 'axes.edgecolor': GRID, 'xtick.color': INK2,
                     'ytick.color': INK2, 'axes.spines.top': False, 'axes.spines.right': False, 'axes.spines.bottom': False})
FIG = Path('docs/gambar')

OPSI = {
    4: ['Menulis atau membalas email', 'Mengatur jadwal atau agenda', 'Membuat undangan digital', 'Merevisi dokumen atau template'],
    7: ['Menyusun isi atau kalimat', 'Memastikan penerima yang benar', 'Menentukan tanggal dan waktu',
        'Memasukkan informasi yang sama berulang kali', 'Mendesain undangan', 'Tidak ada kesulitan'],
    8: ['Gmail', 'Google Calendar', 'Microsoft Outlook', 'Microsoft Word', 'Canva'],
    12: ['Penerima', 'Isi dan judul pesan atau kegiatan', 'Tanggal dan waktu', 'Lokasi', 'Desain undangan atau template'],
}
URUT = {
    3: ['Tidak pernah', '1-2 hari', '3-4 hari', '5-7 hari'],
    5: ['Kurang dari 15 menit', '15-30 menit', 'Lebih dari 30 sampai 60 menit', 'Lebih dari 60 menit', 'Tidak dapat memperkirakan'],
}
AKTIVITAS = ['Mahasiswa', 'Staf administrasi', 'Karyawan selain staf administrasi', 'Pengajar', 'Wirausaha']

# Kode tema jawaban terbuka (nomor baris 0 = responden pertama). Baris lain berisi "-", "Tidak ada", atau sejenisnya.
TEMA15 = {
    'Hasil atau pemahaman instruksi tidak akurat': [2, 3, 15, 16, 18, 25, 28, 31, 34, 37, 38],
    'Keamanan dan kebocoran data': [9, 12, 17, 48],
    'Kesalahan sistem yang tidak terdeteksi': [30, 47],
    'Otomatisasi tanpa verifikasi pengguna': [46],
    'Ketergantungan dan berkurangnya ketelitian': [49],
}
TEMA20 = {
    'Pengingat dan notifikasi otomatis': [11, 28, 37, 41],
    'Perbaikan gaya bahasa dan penyesuaian gaya pribadi': [36, 48],
    'Pemahaman bahasa yang benar-benar alami dan integrasi nyata': [0],
    'Pertanyaan klarifikasi yang efektif': [31],
    'Template dokumen lain (proposal, paper)': [38],
    'Tanggapan positif tanpa saran baru': [1, 12, 16, 22],
}


def col(df, n):
    return next(c for c in df.columns if str(c).startswith(f'{n}.'))


def freq(s, order=None, base=None):
    s = s.dropna().astype(str).str.strip()
    vc = s.value_counts()
    keys = [k for k in (order or []) if k in vc] + [k for k in vc.index if k not in (order or [])]
    base = base or len(s)
    return {k: {'n': int(vc[k]), 'persen': round(100 * vc[k] / base, 1)} for k in keys}


def multi(s, opsi):
    s = s.dropna().astype(str)
    base = len(s); cnt = {o: 0 for o in opsi}; cnt['Lainnya'] = 0; lain = []
    for v in s:
        rest = v
        for o in opsi:
            if o in rest: cnt[o] += 1; rest = rest.replace(o, '')
        rest = rest.strip(' ,')
        if rest: cnt['Lainnya'] += 1; lain.append(rest)
    if not cnt['Lainnya']: cnt.pop('Lainnya')
    return {k: {'n': v, 'persen': round(100 * v / base, 1)} for k, v in cnt.items()}, base, lain


def hbar(ax, labels, values, title, fmt='{:.0f}%', color=BLUE, xmax=None):
    y = list(range(len(labels)))[::-1]
    ax.barh(y, values, color=color, height=0.6)
    xmax = xmax or max(values) * 1.22
    for yi, v in zip(y, values): ax.text(v + xmax * 0.01, yi, ' ' + fmt.format(v), va='center', fontsize=8, color=INK2)
    ax.set_yticks(y); ax.set_yticklabels(labels, fontsize=8.2, color=INK)
    ax.set_xlim(0, xmax); ax.set_xticks([]); ax.tick_params(axis='y', length=0)
    ax.set_title(title, loc='left', fontsize=9.5, fontweight='bold', color=INK, pad=8)


def save(fig, name):
    fig.savefig(FIG / name, dpi=200, bbox_inches='tight', facecolor='white'); plt.close(fig)


def main(path):
    df = pd.read_excel(path) if str(path).endswith('xlsx') else pd.read_csv(path)
    df = df[df[col(df, 1)].astype(str).str.startswith('Ya')].reset_index(drop=True)
    n = len(df)
    R = {'responden': n}
    if 'Timestamp' in df.columns:
        t = pd.to_datetime(df['Timestamp']); R['periode'] = [t.min().strftime('%Y-%m-%d'), t.max().strftime('%Y-%m-%d')]

    act = df[col(df, 2)].astype(str).str.strip()
    R['q2'] = freq(act.where(act.isin(AKTIVITAS), 'Lainnya'), AKTIVITAS + ['Lainnya'])
    R['q2_lainnya'] = act[~act.isin(AKTIVITAS)].value_counts().to_dict()
    R['q3'] = freq(df[col(df, 3)], URUT[3])
    aktif = df[df[col(df, 3)] != 'Tidak pernah']; R['aktif'] = len(aktif)
    R['q5'] = freq(aktif[col(df, 5)], URUT[5])
    R['q6'] = freq(aktif[col(df, 6)])
    for q in (4, 7, 8):
        R[f'q{q}'], _, R[f'q{q}_lainnya'] = multi(aktif[col(df, q)], OPSI[q])
    R['q12'], _, R['q12_lainnya'] = multi(df[col(df, 12)], OPSI[12])

    fitur = [c for c in df.columns if str(c).startswith('9.')]
    R['q9'] = {}
    for c in fitur:
        name = str(c).split('[')[-1].rstrip(']')
        raw = df[c].astype(str).str.strip()
        num = pd.to_numeric(raw, errors='coerce').dropna()
        R['q9'][name] = {'dinilai': int(len(num)), 'tidak_relevan': int((raw == 'Tidak relevan').sum()),
                         'rerata': round(float(num.mean()), 2), 'simpangan_baku': round(float(num.std()), 2),
                         'persen_4_5': round(100 * float((num >= 4).mean()), 1),
                         'distribusi': {str(k): int((num == k).sum()) for k in range(1, 6)}}
    for q in (10, 11, 13, 14):
        R[f'q{q}'] = freq(df[col(df, q)])
    R['q16'] = {str(c).split('[')[-1].rstrip(']'): freq(df[c], ['Bersedia', 'Belum yakin', 'Tidak bersedia', 'Tidak menggunakan layanan tersebut'])
                for c in df.columns if str(c).startswith('16.')}
    for q, tema in ((15, TEMA15), (20, TEMA20)):
        s = df[col(df, q)]
        isi = sum(1 for i in range(n) if any(i in v for v in tema.values()))
        R[f'q{q}'] = {'dijawab': int(s.notna().sum()), 'bermakna': isi,
                      'tema': {k: len(v) for k, v in sorted(tema.items(), key=lambda kv: -len(kv[1]))}}
    for q in (17, 18, 19):
        R[f'q{q}_dijawab'] = int(df[col(df, q)].notna().sum())

    Path('survey/ringkasan_survei.json').write_text(json.dumps(R, ensure_ascii=False, indent=1), encoding='utf-8')
    FIG.mkdir(parents=True, exist_ok=True)

    # Gambar: beban kerja
    fig, ax = plt.subplots(1, 2, figsize=(9.2, 2.4), gridspec_kw={'wspace': 0.9})
    hbar(ax[0], list(R['q3']), [v['persen'] for v in R['q3'].values()], f'Hari per minggu mengerjakan tugas admin (n = {n})')
    lab5 = {'Lebih dari 30 sampai 60 menit': '30 sampai 60 menit', 'Tidak dapat memperkirakan': 'Tidak tahu'}
    hbar(ax[1], [lab5.get(k, k) for k in R['q5']], [v['persen'] for v in R['q5'].values()], f'Waktu per hari kerja admin (n = {R["aktif"]})')
    save(fig, 'survei_beban.png')

    # Gambar: tugas dan kesulitan
    fig, ax = plt.subplots(1, 2, figsize=(9.2, 2.8), gridspec_kw={'wspace': 1.25})
    q4 = dict(sorted(R['q4'].items(), key=lambda kv: -kv[1]['n']))
    hbar(ax[0], list(q4), [v['persen'] for v in q4.values()], f'Tugas yang dikerjakan (n = {R["aktif"]})')
    q7 = dict(sorted(R['q7'].items(), key=lambda kv: -kv[1]['n']))
    lab7 = {'Memasukkan informasi yang sama berulang kali': 'Mengisi info yang sama berulang'}
    hbar(ax[1], [lab7.get(k, k) for k in q7], [v['persen'] for v in q7.values()], f'Kesulitan yang dialami (n = {R["aktif"]})')
    save(fig, 'survei_tugas.png')

    # Gambar: manfaat fitur dan prioritas
    fig, ax = plt.subplots(1, 2, figsize=(9.2, 2.6), gridspec_kw={'wspace': 1.3})
    lab9 = {'Menyiapkan beberapa tindakan dalam satu instruksi': 'Beberapa tindakan sekaligus',
            'Merevisi isi atau tampilan template': 'Merevisi template'}
    q9 = dict(sorted(R['q9'].items(), key=lambda kv: -kv[1]['rerata']))
    hbar(ax[0], [lab9.get(k, k) for k in q9], [v['rerata'] for v in q9.values()], 'Rerata manfaat fitur (skala 1 sampai 5)',
         fmt='{:.2f}', xmax=5.6)
    hbar(ax[1], list(R['q10']), [v['persen'] for v in R['q10'].values()], f'Fitur yang diprioritaskan (n = {n})')
    save(fig, 'survei_fitur.png')

    # Gambar: preferensi interaksi dan kontrol
    fig, ax = plt.subplots(1, 3, figsize=(10.5, 2.3), gridspec_kw={'wspace': 1.35})
    short = {'Mengetik dengan bahasa sehari-hari': 'Mengetik bahasa sehari-hari', 'Mengisi formulir terstruktur': 'Formulir terstruktur',
             'Menawarkan beberapa pilihan maksud': 'Tawarkan pilihan maksud', 'Meminta penjelasan tambahan': 'Minta penjelasan',
             'Membuka formulir untuk diisi manual': 'Buka formulir manual', 'Menggunakan kedua cara tersebut': 'Keduanya',
             'Mengetik instruksi lanjutan': 'Instruksi lanjutan', 'Mengedit isian pada formulir': 'Edit formulir'}
    for a, q, t in ((ax[0], 11, 'Cara memberi instruksi'), (ax[1], 13, 'Jika instruksi tidak dipahami'), (ax[2], 14, 'Cara memperbaiki hasil')):
        items = {k: v for k, v in R[f'q{q}'].items() if v['n'] > 1}
        hbar(a, [short.get(k, k) for k in items], [v['persen'] for v in items.values()], t)
    save(fig, 'survei_preferensi.png')

    # Gambar: kesediaan menghubungkan akun (100% bertumpuk, satu skala, label teks)
    fig, ax = plt.subplots(figsize=(7.2, 1.6))
    cats = [('Bersedia', BLUE), ('Belum yakin', BLUE_L), ('Tidak bersedia', '#6b6a66'), ('Tidak menggunakan layanan tersebut', GRAY)]
    svc = list(R['q16'])
    for i, s in enumerate(svc[::-1]):
        left = 0
        for c, colr in cats:
            v = R['q16'][s].get(c, {'persen': 0})['persen']
            if v:
                ax.barh(i, v, left=left, color=colr, height=0.55, edgecolor='white', linewidth=1.5)
                if v >= 6: ax.text(left + v / 2, i, f'{v:.0f}%', ha='center', va='center', fontsize=8, color='white' if colr == BLUE else INK)
                left += v
    ax.set_yticks(range(len(svc))); ax.set_yticklabels(svc[::-1], fontsize=8.5, color=INK); ax.set_xticks([]); ax.set_xlim(0, 100)
    ax.tick_params(axis='y', length=0)
    ax.legend(handles=[plt.Rectangle((0, 0), 1, 1, color=c) for _, c in cats], labels=[k if k != 'Tidak menggunakan layanan tersebut' else 'Tidak memakai layanan' for k, _ in cats],
              frameon=False, ncol=4, fontsize=7.8, loc='upper center', bbox_to_anchor=(0.45, -0.05))
    ax.set_title(f'Kesediaan menghubungkan akun ke Automia (n = {n})', loc='left', fontsize=9.5, fontweight='bold', color=INK, pad=8)
    save(fig, 'survei_akun.png')

    # Gambar: uji model pada kalimat responden (jika sudah dijalankan)
    uj = Path('survey/ringkasan_uji_model.json')
    if uj.exists():
        U = json.loads(uj.read_text(encoding='utf-8'))
        names = {'email': 'Email', 'calendar': 'Calendar', 'html_invitation': 'HTML Invitation', 'edit_template': 'Edit Template'}
        ks = [k for k in names if U['per_kelas'][k]['n']]
        fig, ax = plt.subplots(figsize=(7.2, 2.6))
        x = range(len(ks)); w = 0.36
        m = [100 * U['per_kelas'][k]['model_benar'] / U['per_kelas'][k]['n'] for k in ks]
        s = [100 * U['per_kelas'][k]['sistem_benar'] / U['per_kelas'][k]['n'] for k in ks]
        ax.bar([i - w / 2 - 0.02 for i in x], m, w, color=BLUE_L, label='Model AI saja')
        ax.bar([i + w / 2 + 0.02 for i in x], s, w, color=BLUE, label='Sistem lengkap (model + aturan)')
        for i, (a, b) in enumerate(zip(m, s)):
            ax.text(i - w / 2 - 0.02, a + 1.5, f'{a:.0f}%', ha='center', fontsize=7.8, color=INK2)
            ax.text(i + w / 2 + 0.02, b + 1.5, f'{b:.0f}%', ha='center', fontsize=7.8, color=INK2)
        ax.set_xticks(list(x)); ax.set_xticklabels([f'{names[k]}\n(n = {U["per_kelas"][k]["n"]})' for k in ks], fontsize=8.2, color=INK)
        ax.set_ylim(0, 112); ax.set_yticks([]); ax.tick_params(axis='x', length=0); ax.spines['bottom'].set_visible(True)
        ax.legend(frameon=False, fontsize=8, ncol=2, loc='upper center', bbox_to_anchor=(0.5, -0.22))
        ax.set_title('Ketepatan jenis tugas pada contoh instruksi responden', loc='left', fontsize=9.5, fontweight='bold', color=INK, pad=8)
        save(fig, 'survei_uji_model.png')
    print(json.dumps({k: R[k] for k in ('responden', 'aktif')}, ensure_ascii=False))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'survey/jawaban.xlsx')
