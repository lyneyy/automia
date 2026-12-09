"""Dataset Automia v2: dataset v1 (150 templat) ditambah templat gaya pengguna nyata.

Templat baru ditulis setelah menganalisis jenis kesalahan model v1 pada kalimat responden survei
(undangan yang memuat tanggal dan desain, permintaan revisi yang umum, pengingat, kalimat tanpa kata kerja,
sapaan dan isian sementara). Kalimat responden TIDAK disalin; templat ditulis sendiri oleh tim.

Dataset v1 dibangkitkan ulang dengan seed yang sama sehingga isinya identik dengan ai/dataset.json.
Jalankan: python ai/build_dataset_v2.py   (menulis ai/dataset_v2.json dan ai/dataset_v2_meta.json)
"""
import json, re
from datetime import timedelta
import build_dataset as v1

rng = v1.rng
NAMES = ['Pak Budi', 'Bu Rina', 'Kak Sinta', 'dosen pembimbing', 'tim HR', 'Bapak Andi', 'Ibu Kepala Divisi', 'panitia acara',
         'seluruh anggota tim', 'klien kami', 'Mas Dimas', 'teman sekelas']
PLACEHOLDERS = ['[nama penerima]', '(alamat email)', 'XXXX', '[email tujuan]', 'nama@contoh', '(nama dosen)']
TONES = ['dengan bahasa formal', 'yang sopan', 'pakai bahasa santai', 'secara profesional', 'dengan nada ramah', 'singkat dan jelas']
OCCASIONS = ['ulang tahun', 'pernikahan', 'syukuran', 'wisuda', 'buka bersama', 'seminar nasional', 'malam keakraban',
             'reuni angkatan', 'peluncuran produk', 'pengajian', 'arisan keluarga', 'family gathering']
GREET = ['', '', '', 'Automia, ', 'halo Automia, ', 'hai, ', 'permisi, ', 'tolong ya, ', 'Automia tolong ', 'bisa bantu ', 'min, ']
THANKS = ['', '', '', ' ya', ' makasih', ' terima kasih', ' ya, thanks', ' sekarang ya', ' kalau bisa hari ini']

def slot_range():
    h = rng.choice([8, 9, 10, 13, 14, 15, 19]); d = rng.choice([1, 2, 3])
    k = rng.random()
    if k < .4: return f'pukul {h:02d}.00 - {h + d:02d}.00', f'{h:02d}:00'
    if k < .7: return f'jam {h}-{h + d}', f'{h:02d}:00'
    return f'dari jam {h} sampai jam {h + d}', f'{h:02d}:00'

v1.SLOTS.update({
    'NM': (lambda: (rng.choice(NAMES), None), None),
    'PH': (lambda: (rng.choice(PLACEHOLDERS), None), None),
    'TONE': (lambda: (rng.choice(TONES), None), None),
    'OCC': (lambda: (rng.choice(OCCASIONS), None), None),
    'TR': (slot_range, 'time'),
    'DX': (lambda: (rng.choice(['tanggal sekian', 'tanggal XX', 'hari H', '[tanggal]', 'minggu depan']), None), None),
})

NEW = {
 'email': [
  'buatkan draf email untuk {NM} {TONE} soal {TP}', 'tulis email ke {PH} tentang {TP}', 'siapkan draft email {TONE} {TO} untuk minta izin tidak hadir {EV}',
  'buat email ke {NM} yang isinya mengingatkan {TP}', 'draft email permohonan maaf ke {NM} karena {EV} dibatalkan',
  'kirimin email ke {PH} isinya {TP} sudah dikirim', 'bikinin email {TONE} buat {NM} soal {TP}', 'email {NM}, bilang aku telat setor {TP}',
  'buat email lamaran magang ke {PH} {TONE}', 'tulis email ke {NM} untuk minta tanda tangan dokumen', 'buatkan email balasan {TONE} untuk {NM}',
  'tolong buatkan email ke {TO} soal {TP} {TONE}', 'buat draf pesan email ke {PH} subjeknya {TP}', 'susun email konfirmasi kehadiran {EV} ke {NM}',
  'buat email penagihan {TONE} ke {PH}', 'kirim email ke {TO} berisi rangkuman {EV} hari ini', 'emailin {NM} soal perubahan {TP}',
  'tulis email follow up {TONE} ke {PH} tentang {TP}', 'buatkan email ucapan terima kasih ke {NM} setelah {EV}', 'draf email ke {NM}: minta jadwal konsultasi',
  'buat email pengajuan cuti ke {NM} {TONE}', 'siapkan email ke {TO}, isinya minta feedback {TP}', 'buat email singkat ke {PH} buat ngabarin {TP}',
  'aku perlu email {TONE} untuk {NM} tentang {TP}',
 ],
 'calendar': [
  'ingatkan saya {EV} {D} {T}', 'ingatkan aku ada {EV} {D} {T} {L}', '{D} ada {EV} {T} {L}', '{D} {T} ada {EV} sama {NM}',
  'jadwalkan {EV} {D} {TR} {L}', 'catat ya {EV} {D} {TR}', 'tolong ingetin {EV} {D} {T}', 'aku ada {EV} {D} {TR}, tolong dicatat',
  'buat pengingat {EV} {D} {T}, ingatkan 30 menit sebelumnya', 'pindahkan jadwal {EV} ke {D} {T}', 'reschedule {EV} jadi {D} {T}',
  'tandai di kalender {EV} {D} {TR}', 'masukin {EV} {D} {T} ke agenda ya', '{EV} {TQ} {D} {T} {L}, tolong jadwalkan',
  'set reminder {EV} {D} {T}', 'jangan lupa {EV} {D} {T}, catat di kalender', 'agendakan {EV} dengan {NM} {D} {TR}',
  'jadwalkan {EV} rutin setiap minggu mulai {D} {T}', 'buat agenda {EV} {D} {TR} {L} dan ingatkan sehari sebelumnya',
  'simpan acara {TQ} {D} {T} di google calendar', 'ada deadline {TP} {D} {T}, masukin ke kalender', 'jadwalin {EV} bareng {NM} {D} {T}',
  'tolong catat jadwal {EV} {D} {TR} di {LN}', 'ingetin aku {D} {T} buat {EV}',
 ],
 'html_invitation': [
  'buatkan undangan {OCC} {D} {T} {L}', 'buat undangan {OCC} dengan tema {THN} dan warna {CN}', 'bikin undangan {OCC} {TQ} {D} {T}',
  'buatkan undangan {OCC} untuk {NM} {D} {T} {L}', 'buat undangan acara {OCC} yang elegan {C}', 'tolong desain undangan {OCC} {TH} {D}',
  'buatkan undangan {EV} {D} {T} {L} dengan desain {THN}', 'buat undangan {OCC} warna {CN} {D} {T}', 'bikinin undangan {OCC} yang lucu {C}',
  'buat undangan {OCC} {TQ}, desainnya {THN}', 'buatkan undangan resmi {EV} {TQ} {D} {T} {L}', 'saya mau undangan {OCC} {D} {T} {L} nuansa {CN}',
  'buat undangan {OCC} dengan dresscode {CN} {D} {T}', 'buatkan undangan digital {OCC} {D} {TR} {L}', 'undangan {OCC} {TQ} {D} {T}, tolong buatin',
  'buat kartu ucapan undangan {OCC} {C} {TH}', 'buatkan undangan {OCC} ke rumah saya {D} {T}', 'desainkan undangan {EV} {TQ} {D} {TR}',
  'buat undangan {OCC} yang simpel {D} {T} {L}', 'bikin undangan {OCC} untuk teman-teman {D} {T}', 'buat undangan {OCC} bertema {THN} {L}',
  'buatkan undangan {OCC} {D} {T} {L}, warnanya {CN}', 'aku butuh undangan {OCC} {TQ} {C}', 'buat undangan {OCC} dengan info {D} {T} {L}',
 ],
 'edit_template': [
  'revisi isi undangannya biar lebih {THN}', 'perbaiki nama di undangan tadi', 'revisi bagian salam pembukanya', 'ubah kalimat emailnya jadi lebih formal',
  'tambahkan info dresscode di undangan', 'revisi undangan tadi, ganti warnanya ke {CN}', 'tolong revisi isinya sesuai tema', 'perbaiki typo di undangan',
  'revisi email tadi, jamnya ganti {TN}', 'ganti fontnya biar lebih elegan', 'undangannya terlalu ramai, buat lebih sederhana', 'revisi tanggal di undangan jadi {DN}',
  'ganti kalimat penutupnya', 'tolong perbarui lokasi di undangan jadi {LN}', 'ubah isi emailnya jadi lebih singkat', 'revisi judul acaranya jadi "{TTL}"',
  'perbaiki susunan acaranya', 'ganti background undangan jadi {CN}', 'revisi lagi, temanya jadi {THN}', 'tambahkan nomor kontak panitia di undangan',
  'koreksi nama penerima di draf tadi', 'buat ulang undangannya dengan warna {CN}', 'revisi draf tadi supaya lebih sopan', 'hapus bagian lokasi di undangan',
 ],
 'multiple_actions': [
  'buatkan undangan {OCC} {D} {T} lalu jadwalkan juga di kalender', 'jadwalkan {EV} {D} {TR} dan kabari {TO} lewat email',
  'buat undangan {OCC} {C} terus kirim emailnya ke {TO}', 'catat {EV} {D} {T} di kalender dan buatkan email pengingat ke {TO}',
  'ingatkan aku {EV} {D} {T} sekalian buat email ke {TO}', 'buat email undangan ke {TO} dan undangan digital {OCC} {D} {T}',
  'jadwalkan {EV} {D} {T}, lalu buatkan undangannya {TH}', 'buat undangan {OCC} dan masukkan acaranya ke kalender {D} {T}',
  'tolong agendakan {EV} {D} {T} dan email {TO} soal itu', 'buat jadwal {EV} {D} {TR} plus undangan digitalnya {C}',
  'kirim email ke {TO} tentang {EV} {D} {T}, jangan lupa masukin kalender', 'buatin undangan {OCC} {D} {T}, kirim email ke {TO}, dan catat di kalender',
  'aku mau undangan {OCC} sekalian jadwal di kalender {D} {T}', 'buat email ke {TO} dan jadwalkan {EV} {D} {T} {L}',
  'jadwalkan {EV} {D} {T} lalu kirim undangan email ke {TO}', 'buat agenda {EV} {D} {T} dan undangan html {TQ}',
  'undangan {OCC} {D} {T} tolong dibuat, terus masukin ke kalender juga', 'jadwalin {EV} {D} {T} dan bikinin email undangannya ke {TO}',
  'buat undangan dan email untuk {EV} {TQ} {D} {T} {TO}', 'tambah {EV} ke kalender {D} {T} sekalian undangan digitalnya {C}',
  'buatkan undangan {OCC} {D} {TR} {L} dan emailkan ke {TO}', 'jadwalkan {EV} {D} {T} dan siapkan undangan serta email ke {TO}',
  'catat {EV} {D} {T}, terus bikin undangan {TH}', 'buat email ke {TO} dan pengingat kalender untuk {EV} {D} {T}',
 ],
}

def render(template):
    text, ents = v1.render(template)
    # Sapaan dan penutup gaya pengguna nyata (menggantikan PRE/SUF v1 sebagian)
    if rng.random() < .45:
        text = rng.choice(GREET) + text[0].lower() + text[1:] + rng.choice(THANKS)
    return re.sub(r'\s+', ' ', text).strip(), ents

def build():
    rows = v1.build()
    for r in rows: r['version'] = 1
    seen = {re.sub(r'\s+', ' ', r['text'].lower()) for r in rows}
    for intent, temps in NEW.items():
        for ti, t in enumerate(temps):
            made = tries = 0
            while made < 6 and tries < 80:
                tries += 1
                text, ents = render(t)
                key = re.sub(r'\s+', ' ', text.lower())
                if key in seen: continue
                seen.add(key); made += 1
                rows.append({'text': text, 'intent': intent, 'group': f'{intent}-n{ti:02d}', 'entities': ents,
                             'source': 'template-generator-v2', 'version': 2})
    return rows

if __name__ == '__main__':
    rows = build()
    old = json.loads((v1.ROOT / 'dataset.json').read_text(encoding='utf-8'))
    assert [r['text'] for r in rows if r['version'] == 1] == [r['text'] for r in old], 'Dataset v1 tidak identik.'
    meta = {'reference_now': v1.REFERENCE_NOW, 'count': len(rows),
            'per_intent': {k: sum(r['intent'] == k for r in rows) for k in v1.TEMPLATES},
            'templates': {k: len(v1.TEMPLATES[k]) + len(NEW[k]) for k in v1.TEMPLATES},
            'new_templates': {k: len(v) for k, v in NEW.items()}, 'new_rows': sum(r['version'] == 2 for r in rows)}
    (v1.ROOT / 'dataset_v2.json').write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
    (v1.ROOT / 'dataset_v2_meta.json').write_text(json.dumps(meta, indent=1), encoding='utf-8')
    print(json.dumps(meta))
