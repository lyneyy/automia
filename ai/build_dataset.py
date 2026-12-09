"""Generator dataset instruksi Automia (bahasa Indonesia).

Setiap kalimat dibangkitkan dari templat + isian slot, lalu diberi label:
  - intent  : satu dari lima kelas
  - entities: nilai emas (gold) untuk recipient, title, date, time, location, color, theme
  - group   : id templat. Kalimat dari templat yang sama selalu berada di split yang sama,
              sehingga data uji berisi pola kalimat yang tidak pernah dilihat model.

Aturan pelabelan entitas:
  - title hanya dilabel bila disebut eksplisit (judul/subjek/berjudul/tentang).
  - date dilabel dalam format YYYY-MM-DD relatif terhadap REFERENCE_NOW (WIB).
    Nama hari saja ("hari Jumat") dilabel kosong karena sistem wajib meminta tanggal lengkap.
  - time dilabel HH:MM (24 jam, WIB).
  - color dilabel dalam kode hex sesuai palet aplikasi.

Jalankan: python ai/build_dataset.py
"""
import json, random, re
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REFERENCE_NOW = '2026-11-21T03:00:00Z'  # 21 November 2026 pukul 10.00 WIB
TODAY = date(2026, 11, 21)
rng = random.Random(2026)

MONTHS = ['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember']
COLORS = {'ungu':'#6654d9','biru':'#2563eb','hijau':'#15803d','merah':'#be123c','hitam':'#18181b','oranye':'#c2410c'}

EMAILS = ['budi@example.com','sari.wulandari@example.com','tim.desain@example.com','hrd@example.co.id','dosen.pembimbing@example.ac.id',
          'panitia@example.org','klien@example.com','andi.pratama@example.com','keuangan@example.co.id','admin@example.org',
          'rekan.kerja@example.com','marketing@example.id']
TITLES = ['Evaluasi Proyek','Rapat Koordinasi','Workshop UI/UX','Seminar AI','Laporan Bulanan','Sprint Review','Pelatihan Excel',
          'Syukuran Kantor','Gathering Tim','Bimbingan Skripsi','Kick-off Proyek','Presentasi Klien','Rapat Anggaran','Demo Produk',
          'Diskusi Kelompok 9','Town Hall','Review Desain','Onboarding Karyawan Baru','Sosialisasi SOP','Pelatihan K3']
EVENTS = ['rapat','meeting','diskusi','pertemuan','seminar','workshop','acara','sesi bimbingan','briefing','rapat mingguan']
TOPICS = ['progres proyek','laporan keuangan','revisi proposal','jadwal piket','hasil rapat','tagihan bulan ini','dokumen kontrak',
          'perubahan jadwal','absensi tim','data penjualan']
LOCS = [('di Ruang A','Ruang A'),('di Aula Kampus','Aula Kampus'),('di Gedung B lantai 3','Gedung B lantai 3'),('lokasi Zoom','Zoom'),
        ('di Kantor Pusat','Kantor Pusat'),('tempat Ruang Rapat 2','Ruang Rapat 2'),('di ruang meeting lantai 5','ruang meeting lantai 5')]
PRE = ['', '', '', 'tolong ', 'bisa ', 'mohon ', 'bantu ', 'aku mau ', 'saya ingin ', 'coba ']
SUF = ['', '', '', ' ya', ' dong', ' segera', ' sekarang', ' secepatnya', ' sebelum siang']

def iso(d): return d.isoformat()

def slot_date():
    k = rng.random()
    if k < .15: return 'besok', iso(TODAY + timedelta(1))
    if k < .25: return 'lusa', iso(TODAY + timedelta(2))
    if k < .32: return 'hari ini', iso(TODAY)
    if k < .45: return 'hari ' + rng.choice(['Senin','Selasa','Rabu','Kamis','Jumat']), ''
    d = TODAY + timedelta(rng.randint(3, 75))
    if k < .55: return d.isoformat(), iso(d)
    surface = f'{d.day} {MONTHS[d.month-1].capitalize()} {d.year}'
    return (('tanggal ' if rng.random() < .5 else '') + surface), iso(d)

def slot_time():
    h = rng.choice([8,9,10,11,13,14,15,16,19]); m = rng.choice([0,0,0,15,30,45])
    k = rng.random()
    if k < .45: return f'pukul {h:02d}.{m:02d}', f'{h:02d}:{m:02d}'
    if k < .7 and m == 0: return f'jam {h}', f'{h:02d}:00'
    if h >= 13:
        p = 'malam' if h >= 18 else 'sore' if h >= 15 else 'siang'
        return f'jam {h-12} {p}' if m == 0 else f'pukul {h-12}.{m:02d} {p}', f'{h:02d}:{m:02d}'
    return f'jam {h} pagi' if m == 0 else f'pukul {h}.{m:02d} pagi', f'{h:02d}:{m:02d}'

def slot_title(quoted=True):
    t = rng.choice(TITLES)
    if quoted:
        return rng.choice(['dengan judul "{t}"','berjudul "{t}"','judul "{t}"','tentang "{t}"']).format(t=t), t
    return f'tentang {t}', t

def slot_subject():
    t = rng.choice(TITLES)
    return rng.choice(['subjek "{t}"','dengan subjek "{t}"','tentang "{t}"']).format(t=t), t

def slot_to():
    e = rng.choice(EMAILS)
    if rng.random() < .15:
        e2 = rng.choice([x for x in EMAILS if x != e])
        return f'{rng.choice(["kepada","ke","untuk"])} {e} dan {e2}', f'{e}, {e2}'
    return f'{rng.choice(["kepada","ke","untuk"])} {e}', e

def slot_color():
    if rng.random() < .1: return 'warna #1e40af', '#1e40af'
    n = rng.choice(list(COLORS))
    return rng.choice(['warna {n}','berwarna {n}','dengan warna {n}','nuansa {n}']).format(n=n), COLORS[n]

def slot_theme():
    th = rng.choice(['minimalis','formal','sederhana'])
    return rng.choice(['tema {t}','bertema {t}','gaya {t}','dengan tema {t}']).format(t=th), th

SLOTS = {
    'D': (slot_date, 'date'), 'T': (slot_time, 'time'), 'TQ': (slot_title, 'title'),
    'TU': (lambda: slot_title(False), 'title'), 'S': (slot_subject, 'title'), 'TO': (slot_to, 'recipient'),
    'L': (lambda: rng.choice(LOCS), 'location'), 'C': (slot_color, 'color'), 'TH': (slot_theme, 'theme'),
    'EV': (lambda: (rng.choice(EVENTS), None), None), 'TP': (lambda: (rng.choice(TOPICS), None), None),
}

TEMPLATES = {
 'email': [
  'buat email {TO} {S}', 'tulis email {TO} {TU}', 'buatkan draf email {TO} {S}. isi: "Mohon kirimkan {TP} paling lambat {D}."',
  'siapkan surel {TO} soal {TP}', 'kirim email {TO} tentang {TP}', 'susun email pengingat {TO} mengenai {TP}',
  'tolong tulis email terima kasih {TO} {S}', 'buat email permohonan izin {TO}', 'saya perlu draf surel {TO} untuk konfirmasi kehadiran',
  'email {TO} {S}, isinya ucapan selamat atas kerja keras tim', 'kirimkan surat elektronik {TO} {S}',
  'bikin email follow up {TO} setelah {EV} kemarin', 'draf email balasan {TO} {S}', 'tulis surel formal {TO} mengenai {TP}',
  'buat email pengumuman {TO} bahwa {EV} diundur', 'siapkan email permintaan dokumen {TO}', 'balas email {TO} dan bilang {TP} sudah aman',
  'kirim email undangan {EV} {TO} {S}', 'email ke tim soal {TP} {TO}', 'buat surel penawaran kerja sama {TO} {S}',
  'tolong buatin email {TO} yang isinya minta maaf karena telat kirim {TP}', 'rangkum {TP} lalu jadikan email {TO}',
  'buat email pemberitahuan {EV} {D} {TO}', 'tuliskan email singkat {TO} {S}', 'draft email ke klien {TO} soal {TP}',
  'aku mau kirim surel {TO} {S}', 'kirim pesan email {TO} {TU}', 'buat email reminder pembayaran {TO}',
  'susun email laporan mingguan {TO} {S}', 'buatkan email yang sopan {TO} untuk minta jadwal bimbingan',
 ],
 'calendar': [
  'jadwalkan {EV} {TQ} {D} {T}', 'tambahkan acara ke kalender {TQ} {D} {T} {L}', 'buat jadwal {EV} {D} {T}',
  'masukkan {EV} ke agenda saya {D} {T}', 'atur jadwal {EV} {TQ} {D} {T} {L}', 'catat di kalender {EV} {D} {T}',
  'buat event kalender {TQ} {D} {T}', 'set meeting {D} {T} {L}', 'jadwalin {EV} sama tim {D} {T}',
  'tolong agendakan {EV} {TQ} {D} {T}', 'simpan jadwal {EV} {D} {T} ke kalender', 'reservasi waktu untuk {EV} {D} {T}',
  'blok kalender saya {D} {T} untuk {EV}', 'pasang pengingat {EV} {D} {T}', 'buatkan agenda {EV} {TQ} {D} {T} {L}',
  'tambah jadwal {EV} rutin {D} {T}', 'jadwalkan ulang {EV} ke {D} {T}', 'aku ada {EV} {D} {T}, masukin ke kalender',
  'buat acara {TQ} di kalender {D} {T}', 'kalenderkan {EV} {D} {T} {L}', 'agenda baru: {EV} {D} {T}',
  'jadwalkan sesi {EV} dengan klien {D} {T}', 'atur pertemuan {TQ} {D} {T}', 'tambahkan {EV} {D} {T} di kalender google',
  'buat jadwal {EV} {TQ} {L} {D} {T}', 'masukkan agenda {TQ} {D} {T}', 'jadwalkan diskusi proyek {D} {T}',
  'catat {EV} penting {D} {T} {L}', 'buat slot kalender {D} {T} untuk {EV}', 'ingatkan saya lewat kalender soal {EV} {D} {T}',
 ],
 'html_invitation': [
  'buat undangan html {TQ} {D} {T} {L}', 'desain undangan digital {TQ} {C}', 'siapkan halaman undangan {EV} {TQ} {TH}',
  'buatkan template undangan html {TQ} {D} {T}', 'bikin kartu undangan digital {TQ} {C} {TH}', 'buat halaman html undangan {EV} {D} {T} {L}',
  'rancang undangan web {TQ} {TH}', 'buat undangan digital {TQ} {TH} {C}', 'susun undangan html {TQ} {D} {T} {C}',
  'buatkan undangan online {TQ} {L}', 'desain kartu undangan {EV} {TQ} {TH}', 'siapkan undangan html {TQ} {TH} {D} {T}',
  'bikin undangan digital {EV} {TQ} {C}', 'buat situs undangan {TQ} {D} {T} {L}', 'rancang halaman undangan peserta {TQ} {C}',
  'buat invitation html {TQ} {TH}', 'bikinin invitation digital {TQ} {C} {D} {T}', 'aku butuh undangan web {TQ} {TH} {C}',
  'buat undangan dalam bentuk html {TQ} {D} {T}', 'generate undangan digital {TQ} {TH}', 'tolong buat e-invitation {TQ} {C} {L}',
  'buat kartu undangan online {EV} {TQ} {D} {T}', 'buat poster undangan html {TQ} {TH} {C}', 'siapkan undangan html yang elegan {TQ} {C}',
  'buat halaman rsvp undangan {TQ} {D} {T} {L}', 'undangan digital {TQ} {TH} tolong dibuat', 'design invitation web {TQ} {C}',
  'buat undangan html sederhana {TQ} {D} {T}', 'bikin template undangan {TQ} {TH}', 'buat landing page undangan {TQ} {L} {C}',
 ],
 'edit_template': [
  'ubah warna undangan menjadi {CN}', 'ganti tema template menjadi {THN}', 'ubah jamnya menjadi {TN}', 'ganti tanggalnya ke {DN}',
  'revisi judulnya menjadi "{TTL}"', 'ubah judul template menjadi "{TTL}"', 'ganti lokasinya ke {LN}', 'ganti penerima menjadi {EN}',
  'edit warna latar jadi {CN}', 'tolong ubah warnanya jadi {CN} dan temanya {THN}', 'perbarui waktu acara menjadi {TN}',
  'koreksi tanggal undangan menjadi {DN}', 'ganti warna tombol jadi {CN}', 'sunting template tadi, temanya jadi {THN}',
  'ubah tempatnya jadi {LN}', 'revisi subjek email menjadi "{TTL}"', 'ganti jam mulai ke {TN}', 'ubah undangan tadi jadi warna {CN}',
  'ganti desainnya jadi lebih {THN}', 'perbarui lokasi menjadi {LN}', 'edit judul email tadi jadi "{TTL}"', 'ubah tanggal acara ke {DN}',
  'revisi warna headernya menjadi {CN}', 'ganti waktu rapat jadi {TN}', 'ubah penerima email jadi {EN}', 'koreksi jamnya jadi {TN}',
  'tolong ganti temanya ke {THN}', 'hapus lokasi dari draf tadi', 'edit draf sebelumnya, ganti warnanya {CN}', 'perbaiki judulnya jadi "{TTL}"',
 ],
 'multiple_actions': [
  'jadwalkan {EV} {TQ} {D} {T} lalu buat email undangannya {TO}', 'buat email {TO} dan undangan html {TQ} {D} {T}',
  'tambahkan acara ke kalender {TQ} {D} {T} dan siapkan undangan digital {C}', 'buat jadwal {EV} {D} {T} sekaligus email untuk tim {TO}',
  'siapkan email undangan {TO} lalu masukkan acara ke kalender {D} {T}', 'buat undangan html dan email {TO} {TQ} {D} {T}',
  'jadwalkan {EV} {TQ} {D} {T}, buat email {TO}, dan undangan html {TH}', 'atur agenda {EV} {D} {T} kemudian buat draf email {TO}',
  'buat kalender {EV} {D} {T} dan halaman undangannya {C}', 'kirim email {TO} serta buat undangan html {TQ} {D} {T}',
  'jadwalkan diskusi {D} {T} sekaligus siapkan surel undangan {TO}', 'buat email {TO} dan tambahkan jadwal {EV} ke kalender {D} {T}',
  'siapkan undangan digital {TQ} serta agenda kalender {D} {T}', 'buat undangan html {TQ} {D} {T} lalu susun email {TO}',
  'atur jadwal {EV} {TQ} {D} {T} lalu buat undangan web {TH}', 'buat surel {TO} dan acara kalender {TQ} {D} {T}',
  'jadwalkan {EV} {D} {T} dan siapkan undangan html serta email {TO}', 'susun email {TO} sekaligus undangan digital {TQ} {D} {T}',
  'tambahkan agenda {EV} {D} {T} dan buat email pengingat {TO}', 'buat undangan web, email {TO}, serta jadwal kalender {TQ} {D} {T}',
  'masukkan {EV} ke kalender {D} {T} terus kirim email ke peserta {TO}', 'bikin undangan digital {TQ} {C} dan masukin ke kalender {D} {T}',
  'buat meeting {TQ} {D} {T}, kirim email undangan {TO}, dan buat invitation {TH}', 'catat {EV} di kalender {D} {T} plus email konfirmasi {TO}',
  'buatkan undangan html {TQ} {D} {T} {L} dan email pemberitahuannya {TO}', 'jadwalkan {EV} {TQ} {D} {T} {L} dan buat undangan digitalnya',
  'sekalian ya: kalender {EV} {D} {T}, email {TO}', 'buat event kalender {TQ} {D} {T} lalu bikin kartu undangan {C}',
  'atur {EV} {D} {T} di kalender, lalu buat undangan html dan email ke {EN}', 'email {TO} soal {EV} {D} {T} dan masukkan juga ke kalender',
 ],
}

def edit_slot(name):
    if name == 'CN':
        n = rng.choice(list(COLORS)); return n, 'color', COLORS[n]
    if name == 'THN':
        t = rng.choice(['minimalis','formal','sederhana']); return t, 'theme', t
    if name == 'TN':
        s, v = slot_time()
        if s.startswith('pukul') and not re.search(r'pagi|siang|sore|malam', s) and rng.random() < .5:
            s = s[len('pukul '):]  # bentuk singkat, misalnya "15.00"
        return s, 'time', v
    if name == 'DN':
        d = TODAY + timedelta(rng.randint(3, 60)); return f'{d.day} {MONTHS[d.month-1].capitalize()} {d.year}', 'date', iso(d)
    if name == 'TTL':
        t = rng.choice(TITLES); return t, 'title', t
    if name == 'LN':
        l = rng.choice(['Ruang B','Aula Utama','Gedung C','Zoom','Kantor Cabang']); return l, 'location', l
    if name == 'EN':
        e = rng.choice(EMAILS); return e, 'recipient', e
    raise KeyError(name)

def render(template):
    ents = {}
    def sub(m):
        name = m.group(1)
        if name in SLOTS:
            fn, key = SLOTS[name]; surface, value = fn()
            if key and value is not None and key not in ents: ents[key] = value
            return surface
        surface, key, value = edit_slot(name); ents.setdefault(key, value); return surface
    text = re.sub(r'\{([A-Z]+)\}', sub, template)
    # Nama hari tanpa tanggal: label date kosong (sistem harus bertanya)
    if 'date' in ents and ents['date'] == '': ents.pop('date')
    text = re.sub(r'\s+', ' ', text).strip()
    text = rng.choice(PRE) + text + rng.choice(SUF)
    if rng.random() < .55: text = text[0].upper() + text[1:]
    return text, ents

def build(per_template=6):
    rows, seen = [], set()
    for intent, temps in TEMPLATES.items():
        for ti, t in enumerate(temps):
            made, tries = 0, 0
            while made < per_template and tries < 80:
                tries += 1
                text, ents = render(t)
                key = re.sub(r'\s+', ' ', text.lower())
                if key in seen: continue
                seen.add(key); made += 1
                rows.append({'text': text, 'intent': intent, 'group': f'{intent}-t{ti:02d}', 'entities': ents,
                             'source': 'template-generator'})
    return rows

if __name__ == '__main__':
    rows = build()
    meta = {'reference_now': REFERENCE_NOW, 'count': len(rows),
            'per_intent': {k: sum(r['intent'] == k for r in rows) for k in TEMPLATES},
            'templates': {k: len(v) for k, v in TEMPLATES.items()}}
    (ROOT / 'dataset.json').write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
    (ROOT / 'dataset_meta.json').write_text(json.dumps(meta, indent=1), encoding='utf-8')
    print(json.dumps(meta))
