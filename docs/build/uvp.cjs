// Dokumen Word: Laporan Pengembangan Automia v1.1 (UVP dan peningkatan)
const C = require('./common.cjs');
const { P, H1, H2, bullet, num, caption, image, table, spacer, pct, dec, readJSON, AlignmentType, Paragraph, TextRun } = C;
const cap2 = t => C.caption(t, false);
const ev = readJSON('ai/evaluation.json');
const v02 = readJSON('ai/entity_evaluation_v02.json');
const v10 = readJSON('ai/entity_evaluation_v10.json');
const v11pre = readJSON('ai/entity_evaluation_v11_sebelum_fix_tema.json');
const v11 = readJSON('ai/entity_evaluation_v11.json');
const out = []; const push = (...x) => out.push(...x);
const ctr = (t, size = 24, o = {}) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: o.after ?? 80, before: o.before ?? 0 }, children: [new TextRun({ text: t, size, bold: o.bold, italics: o.italics })] });

push(ctr('LAPORAN PENGEMBANGAN', 28, { bold: true, before: 1600, after: 160 }),
  ctr('AUTOMIA v1.1', 32, { bold: true, after: 120 }),
  ctr('Unique Value Proposition, Peningkatan Fitur, dan Tampilan Baru', 24, { italics: true, after: 600 }),
  ctr('Project Artificial Intelligence, Kelompok 9', 24),
  ctr('SDG 8: Decent Work and Economic Growth', 24, { after: 500 }),
  ...['Evelyn Loveina (2902723396)', 'Peter Enriqe Herlambang (2902718686)', 'Naura Aisyah Rahmanita (2902723446)', 'Komang Widi Arsita Pratiwi (2902702284)', 'Sakhina Siam Mardhia (2902717512)'].map(t => ctr(t, 24, { after: 60 })),
  ctr('Dosen Pembimbing: Rani Puspita', 24, { before: 500 }),
  ctr('BINUS University @Bekasi, November 2026', 24, { before: 300 }),
  new Paragraph({ children: [new C.d.PageBreak()] }));

push(H1('1. Ringkasan'),
  P('Laporan ini menjelaskan pengembangan Automia dari versi 1.0 ke versi 1.1. Pengembangan berfokus pada tiga hal: merumuskan unique value proposition (UVP) Automia, menambahkan fitur yang mewujudkan UVP tersebut, dan memperbarui tampilan agar lebih sederhana dan mudah digunakan.'),
  P(`Hasil utamanya: Automia kini memahami singkatan chat bahasa Indonesia, menampilkan apa yang ditangkap model beserta tingkat keyakinannya, dan dapat meneruskan hasil ke Gmail serta Google Calendar tanpa meminta login Google. Pada 30 kalimat uji baru bergaya santai, akurasi ekstraksi entitas naik dari **${pct(v10.holdout2.overall.accuracy)}** (v1.0) menjadi **${pct(v11pre.holdout2.overall.accuracy)}** (v1.1).`),
);

push(H1('2. Unique Value Proposition Automia'),
  P('**Automia adalah asisten kerja berbahasa Indonesia yang mengubah satu kalimat menjadi email, jadwal, dan undangan, dengan AI yang berjalan di perangkatmu sendiri, transparan tentang apa yang ia pahami, dan tidak pernah bertindak tanpa persetujuanmu.**'),
  P('Empat nilai yang membedakan Automia dan kini ditampilkan di beranda aplikasi:'),
  num('**Paham bahasa sehari-hari.** Pengguna menulis seperti chat, termasuk singkatan seperti "bsk", "jm", "tgl", dan "pkl".', 'n2'),
  num('**Datamu tetap di perangkat.** Model dilatih sendiri dan berjalan di browser, tanpa API dan tanpa login Google, sehingga risiko kebocoran data yang dibahas pada pendahuluan proposal (Ngong dkk., 2026; Goel dan Gurevych, 2026) dapat ditekan.', 'n2'),
  num('**Kamu lihat cara ia berpikir.** Setiap hasil menampilkan jenis tugas menurut model, persentase keyakinan, dan detail yang ditangkap, sehingga pengguna tahu apa yang perlu diperiksa.', 'n2'),
  num('**Satu kalimat, beberapa hasil.** Email, agenda, dan undangan untuk satu acara dibuat sekaligus, lalu direvisi cukup dengan kalimat berikutnya.', 'n2'),
  image('docs/gambar/v11_kenapa.png', 560),
  cap2('**Gambar 1.** Bagian "Kenapa Automia" di beranda'),
);

push(H1('3. Peningkatan Fitur v1.1'),
  C.H2('3.1 Panel "Yang Automia tangkap"'),
  P('Setelah instruksi dianalisis, Automia menampilkan tiga jenis tugas teratas menurut model beserta persentase keyakinannya, serta detail yang berhasil diekstraksi (penerima, judul, tanggal, jam, lokasi, warna, gaya). Bila keyakinan model di bawah ambang 0,60, panel memberi tahu pengguna agar memeriksa lebih teliti. Fitur ini mewujudkan prinsip explainable AI, sehingga pengguna dapat menelusuri cara model memahami instruksinya.'),
  image('docs/gambar/v11_ditangkap.png', 560),
  cap2('**Gambar 2.** Panel "Yang Automia tangkap" untuk instruksi bergaya santai'),
  C.H2('3.2 Lanjutkan ke Gmail dan Google Calendar tanpa login'),
  P('Setelah hasil disetujui, pengguna dapat menekan **Buka di Gmail** untuk membuka jendela tulis email yang sudah berisi penerima, subjek, dan isi, atau **Tambah ke Google Calendar** untuk membuka formulir acara yang sudah berisi judul, waktu WIB, durasi 60 menit, dan lokasi. Tersedia juga pilihan aplikasi email lain melalui mailto. Pendekatan ini memberi kemudahan integrasi tanpa menyimpan token akun, dan keputusan akhir untuk mengirim tetap di tangan pengguna.'),
  image('docs/gambar/v11_handoff.png', 560),
  cap2('**Gambar 3.** Tombol lanjutan ke Gmail dan Google Calendar'),
  C.H2('3.3 Pemahaman bahasa santai yang lebih baik'),
  P('Mesin ekstraksi entitas diperbarui berdasarkan kesalahan yang ditemukan pada evaluasi sebelumnya:'),
  bullet('Normalisasi singkatan chat sebelum analisis: bsk, lsa, jm, pkl, tgl, tlg, kpd, utk, dgn, ttg, sblm, skrg, krm, jdwl, mtg, dan hr ini. Teks dalam tanda kutip dan alamat email tidak diubah, misalnya alamat jm@example.com tetap utuh.'),
  bullet('Jam tanpa kata "pukul" atau "jam" pada revisi, misalnya "jadi 13.00" dan "harusnya 16.00".'),
  bullet('Lokasi pada pola "lokasinya ganti ke ..." dan "tempatnya pindah ke ...".'),
  bullet('Kata "formal" pada "email formal" tidak lagi mengubah gaya undangan.'),
  bullet('Kata sambung "trus", "terus", "sekalian", "plus", dan "serta" menjadi batas isian, sehingga lokasi tidak ikut membawa sisa kalimat.'),
  C.H2('3.4 Tampilan baru'),
  P('Tampilan dirombak menjadi lebih sederhana dengan font Montserrat, warna aksen biru, tanpa label huruf kapital semua, dan ikon garis yang ringan. Beranda kini memuat kotak instruksi, contoh cepat, tiga penanda kepercayaan (berjalan di perangkat, tanpa login, tetap jalan offline), bagian "Kenapa Automia", serta bagian "Cara kerjanya" dengan contoh kalimat yang disorot per jenis informasi. Font disertakan di dalam aplikasi (lisensi SIL Open Font License) agar tetap tampil saat offline.'),
  image('docs/gambar/v11_beranda.png', 560),
  cap2('**Gambar 4.** Beranda Automia v1.1'),
  image('docs/gambar/v11_carakerja.png', 520),
  cap2('**Gambar 5.** Bagian "Cara kerjanya" dengan contoh kalimat yang disorot'),
  image('docs/gambar/v11_hp.png', 230),
  cap2('**Gambar 6.** Tampilan di layar HP'),
);

const row = (label, k) => [label, pct(v02[k].overall.accuracy), pct(v10[k].overall.accuracy), pct(v11[k].overall.accuracy)];
push(H1('4. Evaluasi'),
  P(`Model intent classification tidak diubah pada v1.1 (accuracy data uji tetap ${dec(ev.test.accuracy)}). Perubahan ada pada aturan ekstraksi entitas, sehingga evaluasi difokuskan pada sistem lengkap. Untuk mengukur dampaknya secara tidak bias, disusun **holdout v1.1 berisi 30 kalimat baru** (6 per kategori) bergaya santai dengan singkatan dan revisi, yang ditulis setelah aturan v1.1 dibekukan.`),
  caption(`**Tabel 1.** Akurasi ekstraksi entitas sistem lengkap`),
  table(['Set uji', 'v0.2', 'v1.0', 'v1.1'], [
    row(`Data uji (${v11.test.count} kalimat)`, 'test'),
    row(`Challenge set (${v11.challenge.count} kalimat)`, 'challenge'),
    row(`Holdout v1.0 (${v11.holdout.count} kalimat)`, 'holdout'),
    [`Holdout v1.1 (${v11.holdout2.count} kalimat, pengukuran pertama)`, pct(v02.holdout2.overall.accuracy), pct(v10.holdout2.overall.accuracy), pct(v11pre.holdout2.overall.accuracy)],
  ], [4370, 1500, 1600, 1600], { alignNum: true }),
  spacer(),
  P(`Pada holdout v1.1, v1.1 juga menaikkan presisi entitas dari ${pct(v10.holdout2.overall.precision)} menjadi ${pct(v11pre.holdout2.overall.precision)}, kalimat tanpa kesalahan entitas dari ${pct(v10.holdout2.sentence_exact_match)} menjadi ${pct(v11pre.holdout2.sentence_exact_match)}, dan akurasi intent sistem dari ${pct(v10.holdout2.system_intent_accuracy)} menjadi ${pct(v11pre.holdout2.system_intent_accuracy)}.`),
  P(`Beberapa catatan agar angka dibaca dengan tepat:`),
  bullet('Angka v1.1 pada data uji, challenge set, dan holdout v1.0 terlalu optimis, karena perbaikan aturan disusun dari analisis kesalahan pada set-set tersebut. Angka acuan yang tidak bias adalah holdout v1.1.'),
  bullet(`Setelah pengukuran pertama holdout v1.1, dua perbaikan kecil dilakukan (penanda gaya undangan dan batas kata "trus"). Setelah perbaikan itu, akurasi holdout v1.1 menjadi ${pct(v11.holdout2.overall.accuracy)}, tetapi angka ini tidak lagi sepenuhnya bebas bias.`),
  bullet(`Kesalahan tersisa antara lain "jamnya jd 14.30 aja" (singkatan "jd" belum dikenali sebagai "jadi") dan judulnya ganti “Rapat Akbar” (pola judul tanpa kata menjadi).`),
  P('Pengujian perangkat lunak setelah perubahan: 42 tes inti (termasuk 3 tes regresi baru v1.1), 49 tes API, 11 tes klien, 9 tes PWA, dan uji HTTP website lulus. Uji di browser tanpa tampilan (Chromium) untuk versi laptop dan HP tidak menemukan error JavaScript maupun teks berhuruf kapital semua, dan tautan Gmail serta Google Calendar memuat data yang benar (contoh: pukul 10.00 WIB menjadi 03.00 UTC dengan durasi 60 menit).'),
);

push(H1('5. Keterbatasan dan Rencana'),
  bullet('Tombol Gmail dan Google Calendar membuka layanan Google di browser, sehingga membutuhkan internet dan pengguna yang sudah masuk ke akun Google di browsernya. Email tetap dikirim oleh pengguna sendiri.'),
  bullet('Klaim "berjalan di perangkat" berlaku untuk versi website dan versi lokal. Versi hosted yang memakai server belum diuji.'),
  bullet('Singkatan lain (misalnya "jd", "aja", "gpp") dan variasi daerah belum tercakup. Rencana: mengumpulkan instruksi asli dari responden survei Data Gathering untuk memperluas kamus singkatan dan dataset.'),
  bullet('UVP perlu divalidasi dengan pengguna nyata. Pertanyaan tentang privasi, kebiasaan menulis instruksi, dan minat terhadap tombol lanjutan ke Gmail dapat dijawab dari hasil survei Data Gathering.'),
);

push(H1('Lampiran: File yang Berubah'),
  table(['File', 'Perubahan'], [
    ['lib/nlp.ts', 'Normalisasi singkatan, jam tanpa "pukul", lokasi "pindah ke", penanda gaya, batas kata sambung'],
    ['app/workspace.tsx, app/icons.tsx, app/globals.css', 'Tampilan baru, panel "Yang Automia tangkap", tombol Gmail dan Google Calendar, bagian Kenapa Automia dan Cara kerjanya'],
    ['public/fonts/, public/icons/, public/favicon.svg', 'Font Montserrat dan ikon aplikasi biru'],
    ['ai/holdout2_set.py, ai/holdout2.json', 'Set uji v1.1 (30 kalimat)'],
    ['ai/entity_evaluation_v11*.json', 'Hasil evaluasi v1.1 sebelum dan sesudah perbaikan kecil'],
    ['tests/core.mjs', 'Tiga tes regresi baru v1.1'],
    ['website/dist/, local/', 'Dibangun ulang dengan esbuild dari kode sumber'],
  ], [3600, 5470]),
);

C.save(C.doc(out, 'Laporan Pengembangan Automia v1.1, Kelompok 9'), process.argv[2]);
