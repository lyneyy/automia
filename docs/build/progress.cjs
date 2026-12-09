// Dokumen Word: Penjelasan Progress Eksperimen Model AI Automia
const C = require('./common.cjs');
const { P, H1, H2, H3, bullet, num, caption, eq, image, table, spacer, pct, dec, readJSON, AlignmentType, Paragraph, TextRun } = C;
const ev = readJSON('ai/evaluation.json');
const en = readJSON('ai/entity_evaluation_v10.json');
const epre = readJSON('ai/entity_evaluation_v10_sebelum_R7.json');
const meta = readJSON('ai/dataset_meta.json');
const v11 = readJSON('ai/entity_evaluation_v11.json');
const v11pre = readJSON('ai/entity_evaluation_v11_sebelum_fix_tema.json');
const S = readJSON('survey/ringkasan_survei.json');
const U = readJSON('survey/ringkasan_uji_model.json');
const E2 = readJSON('ai/evaluation_v2.json');
const X2 = readJSON('ai/experiment_v2.json');
const M2 = readJSON('ai/dataset_v2_meta.json');
const S20 = readJSON('ai/entity_evaluation_v20.json');
const S11 = readJSON('ai/entity_evaluation_v11.json');
const L = { calendar: 'Calendar', edit_template: 'Edit Template', email: 'Email', html_invitation: 'HTML Invitation', multiple_actions: 'Multiple Actions' };
const rep = ev.repeated_splits.summary;
const thr = ev.threshold; const T = thr.chosen;
const thrRow = part => thr[part].find(r => r.threshold === T);
const F = { recipient: 'Penerima (email)', title: 'Judul / subjek', date: 'Tanggal', time: 'Jam', location: 'Lokasi', color: 'Warna', theme: 'Tema' };

const caption2 = t => C.caption(t, false);
const out = [];
const push = (...x) => out.push(...x);

// Sampul
push(new Paragraph({ spacing: { before: 1800, after: 200 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'LAPORAN PROGRESS', bold: true, size: 28 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: 'EKSPERIMEN MODEL AI DAN PENGEMBANGAN APLIKASI AUTOMIA', bold: true, size: 32 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [new TextRun({ text: 'Intent Classification (TF-IDF + Logistic Regression) dan Entity Extraction Berbasis Aturan', italics: true, size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: 'Project Artificial Intelligence, Kelompok 9', size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [new TextRun({ text: 'SDG 8: Decent Work and Economic Growth', size: 24 })] }),
  ...[['Evelyn Loveina', '2902723396'], ['Peter Enriqe Herlambang', '2902718686'], ['Naura Aisyah Rahmanita', '2902723446'], ['Komang Widi Arsita Pratiwi', '2902702284'], ['Sakhina Siam Mardhia', '2902717512']]
    .map(([n, id]) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: `${n} (${id})`, size: 24 })] })),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 600, after: 60 }, children: [new TextRun({ text: 'Dosen Pembimbing: Rani Puspita', size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 400, after: 60 }, children: [new TextRun({ text: 'Computer Science, Software Engineering', size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'BINUS University @Bekasi, November 2026', size: 24 })] }),
  new Paragraph({ children: [new C.d.PageBreak()] }));

// 1. Ringkasan
push(H1('1. Ringkasan Progress'),
  P(`Eksperimen model AI Automia telah dijalankan sesuai kerangka pikir pada bagian metode penelitian, mulai dari penyusunan dataset, pelabelan, preprocessing, pemodelan mandiri, integrasi ke aplikasi, hingga evaluasi kuantitatif. Model intent classification dilatih sendiri dengan TF-IDF dan Logistic Regression (scikit-learn) tanpa API LLM dan tanpa bobot pre-trained, lalu dipasang langsung di aplikasi Automia (website, PWA, dan backend lokal). Entity extraction menggunakan aturan berbasis regular expression.`),
  P('Hasil utama eksperimen dirangkum pada Tabel 1.'),
  caption('**Tabel 1.** Ringkasan hasil evaluasi'),
  table(['Pengujian', 'Jumlah kalimat', 'Accuracy', 'Macro F1'], [
    ['Data uji (pola kalimat tidak dilihat saat training)', ev.test.count, dec(ev.test.accuracy), dec(ev.test.macro_f1)],
    ['Rerata 10 split acak (simpangan baku)', '10 split', `${dec(rep.test.accuracy.mean)} (${dec(rep.test.accuracy.std)})`, `${dec(rep.test.macro_f1.mean)} (${dec(rep.test.macro_f1.std)})`],
    ['Challenge set (gaya bebas, ditulis manual)', ev.challenge.count, dec(ev.challenge.accuracy), dec(ev.challenge.macro_f1)],
    ['Holdout (uji akhir, belum pernah dilihat)', ev.holdout.count, dec(ev.holdout.accuracy), dec(ev.holdout.macro_f1)],
  ], [4300, 1800, 1450, 1520], { alignNum: true }),
  spacer(),
  P('Temuan penting dari eksperimen ini:'),
  bullet(`Target accuracy dan macro F1 di atas 0,90 **tercapai pada data uji (${dec(ev.test.accuracy)}) dan holdout (${dec(ev.holdout.accuracy)})**, tetapi **belum tercapai pada challenge set (${dec(ev.challenge.accuracy)})** yang berisi singkatan dan campuran bahasa Inggris.`),
  bullet(`Kesalahan paling sering terjadi antara **Calendar dan Multiple Actions**, sesuai prediksi awal pada proposal.`),
  bullet(`Pada sistem lengkap (model AI + aturan ekstraksi), akurasi entitas pada holdout mencapai ${pct(en.holdout.overall.accuracy)} dan akurasi intent sistem ${pct(en.holdout.system_intent_accuracy)}.`),
  bullet(`Target ekstraksi entitas (presisi 95% dan akurasi minimal 85%) **tercapai**: presisi ${pct(en.holdout.overall.precision)} dan akurasi ${pct(en.holdout.overall.accuracy)} pada holdout.`),
  bullet(`Pengembangan lanjutan: v1.1 menaikkan akurasi entitas pada kalimat santai baru dari ${pct(en.holdout2.overall.accuracy)} menjadi ${pct(v11pre.holdout2.overall.accuracy)}, dan v1.2 menghubungkan hasil yang disetujui ke Gmail serta Google Calendar melalui OAuth 2.0 (bagian 7).`),
  bullet(`Model AI dilatih ulang menjadi v2.0 (TF-IDF n-gram karakter + Logistic Regression) dengan dataset ${M2.count} kalimat ditambah kalimat responden; akurasi pada kalimat asli responden naik dari ${pct(E2.stage_a.responden.model_v1_terpasang.accuracy)} menjadi ${pct(E2.stage_b.dengan_data_responden.accuracy)} (cross-validation, bagian 7.4).`),
  bullet('Aplikasi Automia didesain ulang agar sederhana dan mudah dipakai (font Montserrat, aksen biru), dapat dipasang di HP sebagai PWA, tetap berjalan offline, dan seluruh tes perangkat lunak lulus (bagian 8).'),
  bullet(`Survei Data Gathering selesai dengan ${S.responden} responden dan sudah dianalisis di final report. Pada ${U.dinilai} contoh instruksi yang ditulis responden, sistem lengkap mengenali jenis tugas dengan benar pada ${pct(U.sistem_accuracy)} kalimat (model saja ${pct(U.model_accuracy)}) (bagian 9).`),
  P('Urutan pekerjaan dari awal hingga laporan ini ditulis dirangkum pada Tabel 2.'),
  caption('**Tabel 2.** Kronologi progress Automia'),
  table(['Tahap', 'Yang dikerjakan', 'Hasil'], [
    ['1. Eksperimen model AI', `Menyusun dataset ${meta.count} instruksi berlabel, melatih TF-IDF + Logistic Regression sendiri tanpa API, mengevaluasi pada data uji, challenge set, dan holdout`, `Accuracy uji ${dec(ev.test.accuracy)}, holdout ${dec(ev.holdout.accuracy)}; model dipasang di aplikasi`],
    ['2. Penyempurnaan sistem v1.0', 'Skor model ikut menentukan aksi dan mendeteksi revisi; aturan ekstraksi entitas diperbaiki dari analisis kesalahan', `Akurasi entitas holdout ${pct(en.holdout.overall.accuracy)}, presisi ${pct(en.holdout.overall.precision)}`],
    ['3. Desain ulang tampilan', 'Nama Automia, font Montserrat, aksen biru, tampilan sederhana tanpa label huruf kapital, beranda dengan pintasan tugas', 'Website/PWA dan versi lokal dengan tampilan baru'],
    ['4. Pengembangan v1.1', 'Kamus singkatan chat, panel "Yang Automia tangkap", tombol lanjutan ke Gmail dan Google Calendar, bagian "Kenapa Automia" dan "Cara kerjanya"', `Akurasi entitas pada kalimat santai baru ${pct(en.holdout2.overall.accuracy)} menjadi ${pct(v11pre.holdout2.overall.accuracy)}`],
    ['5. Penulisan dokumen', 'Laporan progress, final report, laporan pengembangan v1.1, kuesioner Data Gathering, script analisis survei', 'Tiga dokumen Word dan kuesioner siap dipakai'],
    ['6. Pengembangan v1.2', 'Login Google (OAuth 2.0 + PKCE), kirim lewat Gmail API, simpan ke Google Calendar API dari backend lokal', '16 tes integrasi lulus dengan server Google tiruan'],
    ['7. Perapian proyek', 'Menghapus sisa template lama, meringkas dependensi, menyusun README, catatan proyek, panduan, dan riwayat versi', 'Satu folder Automia yang rapi dan dapat dibangun ulang'],
    ['8. Data Gathering', `Survei 20 pertanyaan lewat Google Form, analisis statistik deskriptif, koding tema jawaban terbuka, dan uji model pada contoh instruksi responden`, `${S.responden} responden; ketepatan jenis tugas ${pct(U.sistem_accuracy)} pada ${U.dinilai} kalimat responden`],
    ['9. Pelatihan ulang v2.0', 'Dataset diperluas, lima representasi fitur dan tiga algoritma dibandingkan dengan cross-validation, kalimat responden ikut dilatih', `Akurasi kalimat responden (CV) ${pct(E2.stage_b.dengan_data_responden.accuracy)}, sebelumnya ${pct(E2.stage_a.responden.model_v1_terpasang.accuracy)}`],
  ], [2300, 4270, 2500]),
);

// 2. Kerangka
push(H1('2. Pelaksanaan Sesuai Kerangka Pikir'),
  P('Setiap tahap kerangka pikir pada Tabel 3.1 proposal dijalankan dan menghasilkan keluaran yang dapat diperiksa ulang. Pemetaannya ditunjukkan pada Tabel 3.'),
  caption('**Tabel 3.** Pemetaan tahapan kerangka pikir ke pelaksanaan eksperimen'),
  table(['Tahap kerangka pikir', 'Yang dilakukan', 'Keluaran (folder Automia)'], [
    ['Pengumpulan dataset mandiri dan labelling', `${meta.count} instruksi bahasa Indonesia, 5 kategori x ${meta.per_intent.email}, dengan label intent dan entitas`, 'ai/build_dataset.py, ai/dataset.json'],
    ['Preprocessing data', 'Cek duplikat, normalisasi teks, tokenisasi unigram dan bigram, split 70/15/15 per templat', 'ai/train.py, ai/splits.json'],
    ['Pemodelan AI mandiri', 'TF-IDF + Logistic Regression, pemilihan C dengan data validasi; entitas berbasis regex', 'ai/train.py, lib/model.json, lib/nlp.ts'],
    ['Integrasi arsitektur dan pratinjau', 'Model dipakai di browser dan backend, keluaran JSON, pratinjau dan persetujuan pengguna', 'lib/nlp.ts, website/dist, local/'],
    ['Analisis statistik dan evaluasi', 'Accuracy, precision, recall, F1, confusion matrix, entity extraction accuracy, rerata dan simpangan baku', 'ai/evaluation.json, ai/entity_evaluation_v10.json, ai/figures/'],
  ], [2500, 4070, 2500]),
);

// 3. Dataset
push(H1('3. Dataset dan Preprocessing'),
  H2('3.1 Penyusunan dataset'),
  P(`Dataset utama berisi **${meta.count} instruksi** berbahasa Indonesia yang dibangkitkan dari **${Object.values(meta.templates).reduce((a, b) => a + b, 0)} templat kalimat** (30 templat per kategori) menggunakan generator ai/build_dataset.py. Setiap templat diisi slot yang bervariasi, yaitu alamat email penerima, judul acara, tanggal (relatif seperti besok dan lusa, nama hari, maupun tanggal lengkap), jam (format 24 jam, pagi, siang, sore, malam), lokasi, warna, dan tema. Variasi juga ditambahkan melalui kata sapaan di awal (tolong, mohon, bisa, aku mau) dan kata pengisi di akhir (ya, dong, segera). Setiap templat menghasilkan 6 kalimat unik sehingga tiap kategori berisi ${meta.per_intent.email} kalimat dan dataset seimbang.`),
  P('Contoh kalimat untuk setiap kategori ditunjukkan pada Tabel 4.'),
  caption('**Tabel 4.** Contoh instruksi dalam dataset'),
  table(['Kategori', 'Contoh instruksi'], [
    ['Email', 'buat email kepada budi@example.com subjek "Laporan Bulanan"'],
    ['Calendar', 'atur jadwal rapat judul "Sprint Review" 28 November 2026 pukul 14.00 di Ruang A'],
    ['HTML Invitation', 'bikin kartu undangan digital judul "Syukuran Kantor" warna biru tema minimalis'],
    ['Edit Template', 'ubah jamnya menjadi 15.00 / ganti tema template menjadi formal'],
    ['Multiple Actions', 'jadwalkan rapat besok jam 10 lalu buat email undangannya kepada tim.desain@example.com'],
  ], [2200, 6870]),
  spacer(),
  P('Pelabelan entitas mengikuti aturan yang konsisten: judul hanya dilabel bila disebut eksplisit (judul, subjek, berjudul, tentang), tanggal ditulis YYYY-MM-DD relatif terhadap 21 November 2026 pukul 10.00 WIB, jam ditulis HH:MM, dan warna ditulis dalam kode hex sesuai palet aplikasi. Nama hari tanpa tanggal (misalnya "hari Jumat") dilabel kosong karena sistem dirancang untuk menanyakan tanggal lengkap agar tidak menebak.'),
  H2('3.2 Set uji tambahan'),
  P('Selain data uji dari dataset utama, disiapkan dua set uji yang ditulis manual dan tidak pernah dipakai untuk training maupun pemilihan hyperparameter:'),
  bullet(`**Challenge set (${ev.challenge.count} kalimat, 16 per kategori)** dengan gaya yang tidak ada di templat, misalnya singkatan ("tlg", "bsk", "jm"), bahasa santai, dan campuran bahasa Inggris ("Schedule ...", "make an html invitation"). Set ini mengukur kemampuan generalisasi.`),
  bullet(`**Holdout (${ev.holdout.count} kalimat, 8 per kategori)** yang ditulis setelah seluruh perbaikan sistem selesai dan hanya dipakai satu kali untuk angka akhir. Set ini dibuat karena perbaikan aturan pada bagian 5.8 disusun dari analisis kesalahan pada data uji dan challenge set, sehingga angka pada kedua set tersebut setelah perbaikan menjadi terlalu optimis.`),
  H2('3.3 Preprocessing'),
  num('**Data cleaning:** pemeriksaan otomatis memastikan tidak ada kalimat duplikat dan tidak ada kalimat challenge maupun holdout yang ikut masuk dataset latih.', 'n2'),
  num('**Text normalization:** huruf kecil, lalu alamat email, teks dalam tanda kutip (judul), nama bulan, dan angka diganti spasi. Langkah ini membuat model belajar dari kata tindakan, bukan dari isi entitas, sehingga judul atau tanggal tidak memengaruhi kategori.', 'n2'),
  num('**Tokenization:** token kata alfanumerik, lalu dibentuk fitur unigram dan bigram (contoh bigram: "email undangan", "undangan digital").', 'n2'),
  num('**Data labeling:** label intent dan entitas dibuat otomatis oleh generator saat slot diisi, sehingga label konsisten dengan isi kalimat.', 'n2'),
  num(`**Data splitting 70/15/15 per templat:** 30 templat setiap kategori dibagi menjadi 21 templat latih, 4 atau 5 templat validasi, dan 5 atau 4 templat uji. Hasilnya ${ev.split_counts.train} kalimat latih, ${ev.split_counts.validation} validasi, dan ${ev.split_counts.test} uji (70,0%, 15,3%, 14,7%). Pembagian per templat mencegah kalimat yang mirip berada di data latih dan data uji sekaligus.`, 'n2'),
  P(`Pentingnya split per templat dibuktikan dengan percobaan pembanding: bila dataset dibagi acak biasa, akurasi data uji menjadi **${pct(ev.leakage_check.random_split_test.accuracy)}** karena model cukup menghafal pola templat. Dengan split per templat, akurasi menjadi ${pct(ev.leakage_check.group_split_test.accuracy)}, angka yang lebih jujur untuk kalimat baru.`),
);

// 4. Pemodelan
push(H1('4. Pemodelan'),
  H2('4.1 Intent classification'),
  P('Setiap kalimat diubah menjadi vektor TF-IDF. Implementasi scikit-learn yang dipakai menggunakan sublinear term frequency dan smoothing IDF:'),
  eq('TF-IDF(t, d) = (1 + ln tf(t, d)) × [ ln((1 + n) / (1 + df(t))) + 1 ]'),
  P('dengan tf(t, d) adalah frekuensi token t pada kalimat d, n adalah jumlah kalimat latih, dan df(t) adalah jumlah kalimat yang memuat t. Vektor kemudian dinormalisasi L2. Logistic Regression multinomial menghitung peluang setiap kategori k dengan fungsi softmax:'),
  eq('P(y = k | x) = exp(wₖ · x + bₖ) / Σⱼ exp(wⱼ · x + bⱼ)'),
  P('Kategori dengan peluang tertinggi menjadi prediksi, dan peluang tersebut dipakai sebagai skor kepercayaan (confidence).'),
  H2('4.2 Pemilihan hyperparameter'),
  P(`Parameter regularisasi C dipilih berdasarkan macro F1 pada data validasi, tanpa melihat data uji. Hasilnya ditunjukkan pada Tabel 5. Nilai **C = ${ev.C_best}** dipilih karena memberi macro F1 validasi tertinggi (${dec(ev.validation.macro_f1)}).`),
  caption('**Tabel 5.** Hasil tuning C pada data validasi'),
  table(['C', 'Accuracy', 'Macro precision', 'Macro recall', 'Macro F1'], ev.tuning.map(t => [String(t.C).replace('.', ','), dec(t.accuracy), dec(t.macro_precision), dec(t.macro_recall), dec(t.macro_f1)]), [1400, 1900, 1950, 1900, 1920], { alignNum: true }),
  H2('4.3 Entity extraction'),
  P('Entitas diekstraksi dengan aturan regular expression di lib/nlp.ts: alamat email penerima, judul (setelah kata judul, subjek, berjudul, tentang, atau dalam tanda kutip), tanggal (YYYY-MM-DD, tanggal dengan nama bulan, besok, lusa, hari ini), jam (pukul atau jam dengan keterangan pagi, siang, sore, malam), lokasi (setelah lokasi, tempat, di, via), warna, dan tema. Pendekatan berbasis aturan dipilih karena deterministik dan tidak berhalusinasi: bila informasi tidak jelas, sistem bertanya dan tidak menebak.'),
);

// 5. Hasil
const rowsCls = part => ev.classes.map(c => { const r = ev[part].classification_report[c]; return [L[c], dec(r.precision), dec(r.recall), dec(r['f1-score']), r.support]; });
push(H1('5. Hasil Evaluasi'),
  H2('5.1 Klasifikasi intent pada data uji'),
  P(`Pada ${ev.test.count} kalimat uji, model mencapai accuracy **${dec(ev.test.accuracy)}**, macro precision ${dec(ev.test.macro_precision)}, macro recall ${dec(ev.test.macro_recall)}, dan macro F1 **${dec(ev.test.macro_f1)}**. Rincian per kategori ada pada Tabel 6 dan Gambar 1.`),
  caption('**Tabel 6.** Precision, recall, dan F1 per kategori pada data uji'),
  table(['Kategori', 'Precision', 'Recall', 'F1-score', 'Jumlah'], [...rowsCls('test'), ['**Rerata makro**', dec(ev.test.macro_precision), dec(ev.test.macro_recall), dec(ev.test.macro_f1), ev.test.count]], [2770, 1600, 1600, 1600, 1500], { alignNum: true }),
  image('ai/figures/confusion_matrix_test.png', 420),
  caption2('**Gambar 1.** Confusion matrix data uji'),
  P(`HTML Invitation diklasifikasikan sempurna karena kosakatanya khas (undangan, html, desain, kartu). Kesalahan terbanyak terjadi antara **Calendar dan Multiple Actions** (2 kalimat Calendar diprediksi Multiple Actions dan 3 sebaliknya). Contohnya, "Buat event kalender berjudul ..." dianggap Multiple Actions karena kata "buat" dan "event" sering muncul pada instruksi majemuk, sedangkan "jadwalkan workshop ... dan buat undangan digitalnya" dianggap Calendar karena bagian kalendernya dominan. Kesalahan lainnya adalah 3 kalimat "revisi subjek email menjadi ..." yang diprediksi Email karena kata "email" sangat kuat; kalimat ini memang ambigu antara membuat email baru dan merevisi email.`),
  H2('5.2 Stabilitas hasil'),
  P(`Karena satu kali split dapat kebetulan mudah atau sulit, eksperimen diulang dengan 10 pembagian templat acak yang berbeda (C tetap ${ev.C_best}). Rerata dan simpangan baku ditunjukkan pada Tabel 7. Accuracy rata-rata ${dec(rep.test.accuracy.mean)} dengan rentang ${dec(rep.test.accuracy.min)} sampai ${dec(rep.test.accuracy.max)}, sehingga target 0,90 tercapai secara rata-rata tetapi tidak pada setiap split. Simpangan baku sekitar 0,05 menunjukkan hasil masih cukup bergantung pada templat mana yang masuk data uji, wajar untuk 30 templat per kategori.`),
  caption('**Tabel 7.** Rerata dan simpangan baku 10 split acak'),
  table(['Metrik', 'Data uji: rerata (simp. baku)', 'Challenge set: rerata (simp. baku)'], ['accuracy', 'macro_precision', 'macro_recall', 'macro_f1'].map(k => [
    { accuracy: 'Accuracy', macro_precision: 'Macro precision', macro_recall: 'Macro recall', macro_f1: 'Macro F1' }[k],
    `${dec(rep.test[k].mean)} (${dec(rep.test[k].std)})`, `${dec(rep.challenge[k].mean)} (${dec(rep.challenge[k].std)})`]), [3000, 3035, 3035], { alignNum: true }),
  H2('5.3 Generalisasi ke kalimat bergaya bebas'),
  P(`Pada challenge set, accuracy turun menjadi **${dec(ev.challenge.accuracy)}** (macro F1 ${dec(ev.challenge.macro_f1)}). Penurunan ini wajar karena kalimat ditulis dengan gaya yang tidak ada di dataset. Sebagian besar kesalahan berasal dari kata yang tidak dikenal model, misalnya "Change the theme to formal please" dan "bikin lebih minimalis lagi dong desainnya" yang diprediksi HTML Invitation, padahal maksudnya merevisi template. Pada holdout, accuracy mencapai **${dec(ev.holdout.accuracy)}** dengan hanya ${ev.holdout_errors.length} kesalahan, keduanya kembali antara Calendar dan Multiple Actions. Perbandingan F1 per kategori pada ketiga set ditunjukkan pada Gambar 2.`),
  image('ai/figures/f1_per_kelas.png', 560),
  caption2('**Gambar 2.** F1-score per kategori pada data uji, challenge set, dan holdout'),
  H2('5.4 Perbandingan dengan metode lain'),
  P('Untuk menguji pilihan metode, beberapa model dilatih pada fitur dan split yang sama (Tabel 8 dan Gambar 3). Logistic Regression dengan unigram dan bigram setara dengan Linear SVM dan lebih baik dari Naive Bayes pada data uji. Menambahkan bigram menaikkan macro F1 data uji dari 0,882 menjadi 0,936 karena pasangan kata seperti "email undangan" dan "undangan digital" membantu membedakan kategori. Logistic Regression tetap dipilih karena menghasilkan peluang yang bisa dipakai sebagai skor kepercayaan, sedangkan Linear SVM tidak.'),
  caption('**Tabel 8.** Perbandingan metode klasifikasi'),
  table(['Model', 'Accuracy uji', 'Macro F1 uji', 'Macro F1 challenge'], ev.baselines.map(b => [b.model.replace(` (C=${ev.C_best}, model usulan)`, ' (usulan)'), dec(b.test.accuracy), dec(b.test.macro_f1), dec(b.challenge.macro_f1)]), [4270, 1600, 1600, 1600], { alignNum: true }),
  image('ai/figures/perbandingan_model.png', 520),
  caption2('**Gambar 3.** Macro F1 beberapa metode klasifikasi'),
  H2('5.5 Pengaruh jumlah data latih'),
  P(`Kurva belajar (Gambar 4) dibuat dengan melatih model memakai 10% sampai 100% templat latih, diulang 5 kali. Accuracy naik tajam dari ${dec(ev.learning_curve[0].accuracy_mean)} (${ev.learning_curve[0].train_size} kalimat) menjadi ${dec(ev.learning_curve[3].accuracy_mean)} (${ev.learning_curve[3].train_size} kalimat), lalu mulai melandai. Artinya target 0,90 baru tercapai setelah sekitar 300 kalimat latih, dan penambahan data berikutnya sebaiknya berupa **variasi kalimat baru** (terutama dari responden), bukan sekadar menambah jumlah dari templat yang sama.`),
  image('ai/figures/kurva_belajar.png', 500),
  caption2('**Gambar 4.** Kurva belajar model'),
  H2('5.6 Ambang kepercayaan (confidence threshold)'),
  P(`Sesuai rancangan, sistem meminta konfirmasi bila skor kepercayaan rendah. Ambang dipilih dari data validasi sebagai nilai tertinggi yang masih menjawab langsung minimal 90% instruksi, yaitu **${dec(T, 2)}**. Pada data uji, ambang ini membuat ${pct(thrRow('test').coverage)} instruksi dijawab langsung dengan akurasi ${pct(thrRow('test').accuracy_kept)}, dan ${thrRow('test').errors_flagged} dari ${thrRow('test').errors_total} kesalahan tertangkap sebagai kurang yakin sehingga pengguna diminta memeriksa. Pada challenge set, ${thrRow('challenge').errors_flagged} dari ${thrRow('challenge').errors_total} kesalahan tertangkap.`),
);

// 5.7 & 5.8 entitas dan sistem
const fieldRows = d => Object.keys(F).map(f => { const s = d.per_field[f]; return [F[f], `${s.correct}/${s.labeled}`, s.accuracy == null ? '-' : pct(s.accuracy), s.precision == null ? '-' : pct(s.precision)]; });
push(H2('5.7 Ekstraksi entitas'),
  P('Ekstraksi entitas dievaluasi pada sistem yang benar-benar dipakai aplikasi (lib/nlp.ts). Akurasi dihitung sebagai jumlah entitas yang tepat dibagi seluruh entitas terlabel, dan presisi sebagai jumlah entitas yang tepat dibagi seluruh entitas yang diisi sistem. Hasil versi akhir pada holdout ditunjukkan pada Tabel 9.'),
  caption(`**Tabel 9.** Ekstraksi entitas Automia v1.0 pada holdout (${en.holdout.count} kalimat)`),
  table(['Entitas', 'Benar / terlabel', 'Akurasi', 'Presisi'], [...fieldRows(en.holdout), ['**Keseluruhan**', `${en.holdout.overall.correct}/${en.holdout.overall.labeled}`, pct(en.holdout.overall.accuracy), pct(en.holdout.overall.precision)]], [3070, 2000, 2000, 2000], { alignNum: true }),
  spacer(),
  P(`Entitas berpola tetap (email, tanggal lengkap, warna) diekstraksi sempurna, sesuai prediksi proposal bahwa entitas deterministik lebih mudah. Kesalahan tersisa ada pada bentuk yang belum didukung aturan, seperti "jamnya dimajuin jadi 13.00" (jam tanpa kata pukul atau jam di depannya) dan "Lokasinya ganti ke Ruang Serbaguna". Pada challenge set, singkatan "bsk" dan "jm" juga belum dikenali; keduanya ditangani pada v1.1 (bagian 7.1).`),
  H2('5.8 Evaluasi sistem lengkap dan perbaikan'),
  P('Sistem lengkap menggabungkan model AI dengan aturan ekstraksi entitas. Cara keduanya bekerja sama adalah sebagai berikut:'),
  bullet('**Model AI ikut menentukan aksi.** Bila aturan tidak menemukan kata tindakan, prediksi model dipakai selama skor kepercayaan di atas ambang, minimal dua token dikenal, dan kalimat menyebut kata domain (email, rapat, kalender, undangan) serta penanda permintaan (tolong, mohon, ya, dong). Penjaga ini mencegah kalimat di luar cakupan seperti "Tuliskan puisi tentang langit" atau "Saya membaca email kemarin" diubah menjadi aksi.'),
  bullet('**Model AI mendeteksi revisi** saat ada draf terbuka, sehingga kalimat seperti "gak jadi ungu, pakai merah" dikenali sebagai perubahan warna.'),
  bullet('**Aturan ekstraksi** mengenali kata kerja berbentuk -kan, -in, dan -nya; kata pengisi di akhir kalimat tidak masuk ke isian; lokasi dikenali dari "via"; judul dikenali pada pola "subjek email menjadi ..." dan dari teks berkutip; "jam 10 dan 11 siang" tetap pagi hari.'),
  P(`Hasil sistem lengkap pada seluruh set uji ditunjukkan pada Tabel 10. Angka holdout dipakai sebagai acuan utama karena aturan disusun dari kesalahan pada data uji dan challenge set. Holdout juga menemukan bug "jam 11 siang" yang terbaca 23.00; sebelum diperbaiki akurasi entitas pada holdout ${pct(epre.holdout.overall.accuracy)}, setelah diperbaiki ${pct(en.holdout.overall.accuracy)}.`),
  caption('**Tabel 10.** Sistem lengkap Automia pada seluruh set uji'),
  table(['Set uji', 'Akurasi entitas', 'Presisi entitas', 'Kalimat tanpa kesalahan', 'Akurasi intent sistem'],
    [['test', `Data uji (${en.test.count})`], ['challenge', `Challenge set (${en.challenge.count})`], ['holdout', `Holdout (${en.holdout.count})`]].map(([k, l]) => [l, pct(en[k].overall.accuracy), pct(en[k].overall.precision), pct(en[k].sentence_exact_match), pct(en[k].system_intent_accuracy)]),
    [2670, 1600, 1600, 1600, 1600], { alignNum: true }),
  spacer(),
  P('Gambar 5 memperlihatkan tampilan Automia saat ini untuk instruksi bergaya santai. Panel "Yang Automia tangkap" menampilkan jenis tugas menurut model beserta persentase keyakinannya, lalu detail yang diekstraksi (judul, tanggal, jam, lokasi) langsung mengisi pratinjau acara kalender yang masih dapat diedit sebelum disetujui.'),
  image('docs/gambar/v12_hasil_kalender.png', 470),
  caption2('**Gambar 5.** Tampilan hasil untuk instruksi santai Kalenderkan "Diskusi Kelompok" bsk jm 3 sore di Ruang A'),
);

// 6. Target
push(H1('6. Ketercapaian Target'),
  caption('**Tabel 11.** Perbandingan hasil dengan target pada proposal'),
  table(['Target', 'Hasil', 'Status'], [
    ['Accuracy klasifikasi > 0,90', `Uji ${dec(ev.test.accuracy)}; rerata 10 split ${dec(rep.test.accuracy.mean)}; holdout ${dec(ev.holdout.accuracy)}; challenge ${dec(ev.challenge.accuracy)}`, 'Tercapai, kecuali challenge set'],
    ['Macro F1 klasifikasi > 0,90', `Uji ${dec(ev.test.macro_f1)}; rerata 10 split ${dec(rep.test.macro_f1.mean)}; holdout ${dec(ev.holdout.macro_f1)}; challenge ${dec(ev.challenge.macro_f1)}`, 'Tercapai, kecuali challenge set'],
    ['Presisi ekstraksi entitas 95%', `Holdout ${pct(en.holdout.overall.precision)}; challenge ${pct(en.challenge.overall.precision)}`, 'Tercapai'],
    ['Akurasi ekstraksi entitas minimal 85%', `Holdout ${pct(en.holdout.overall.accuracy)}; challenge ${pct(en.challenge.overall.accuracy)}`, 'Tercapai'],
    ['HTML Invitation dan Edit Template berperforma tinggi; Calendar dan Multiple Actions rawan tertukar', 'HTML Invitation F1 1,000 pada uji; kesalahan terbanyak Calendar dan Multiple Actions', 'Sesuai prediksi'],
  ], [3200, 4070, 1800]),
);

// 7. Integrasi
push(H1('7. Integrasi ke Aplikasi dan Pengembangan Lanjutan'),
  P(`Model hasil training diekspor ke lib/model.json berisi kosakata (${Object.keys(readJSON('ai/model_v1.json').vocabulary).length} fitur), bobot IDF, bobot Logistic Regression, dan ambang ${dec(T, 2)}. Fungsi classify() di lib/nlp.ts menghitung ulang TF-IDF dan softmax dalam JavaScript sehingga model berjalan langsung di browser tanpa server dan tanpa API. Kesetaraan perhitungan Python dan JavaScript diuji pada 1.020 kalimat dengan selisih peluang di bawah 0,000000001.`),
  P('Alur aplikasi tetap human-in-the-loop: instruksi dianalisis, hasilnya diubah menjadi data terstruktur JSON, ditampilkan sebagai pratinjau yang dapat diedit, dan baru disimpan atau diunduh (.eml, .ics, .html) setelah pengguna menyetujui.'),
  P('Automia tersedia dalam dua cara menjalankan. **Versi website** (MULAI-WEBSITE.cmd) memproses instruksi seluruhnya di browser, menyimpan draf di IndexedDB, dan dapat dipasang di HP sebagai Progressive Web App yang tetap berjalan offline. **Versi lokal** (MULAI-AUTOMIA.cmd) memakai backend Node.js dengan database SQLite untuk riwayat draf, dan menjadi tempat integrasi Google pada v1.2.'),
  H2('7.1 Desain ulang tampilan'),
  P('Tampilan aplikasi dirancang ulang agar sederhana dan tidak terasa seperti produk AI generik. Nama aplikasi ditetapkan menjadi Automia, seluruh teks memakai font Montserrat, warna aksen biru, dan label ditulis dengan huruf biasa (bukan huruf kapital semua). Alurnya dibuat tiga langkah: tulis instruksi, periksa hasil, lalu setujui. Beranda berisi kotak instruksi, pintasan tugas (Tulis email, Atur jadwal, Buat undangan, Semuanya sekaligus), serta penanda bahwa AI berjalan di perangkat dan tetap jalan offline (Gambar 6). Menu lain adalah Riwayat, Agenda, Contoh, dan Tentang. Gambar 7 menunjukkan halaman Periksa hasilnya untuk instruksi majemuk yang menghasilkan draf email dan acara kalender sekaligus, dan Gambar 8 menunjukkan tampilan di HP.'),
  image('docs/gambar/v12_beranda.png', 470),
  caption2('**Gambar 6.** Beranda Automia: kotak instruksi, pintasan tugas, dan penanda AI berjalan di perangkat'),
  image('docs/gambar/v12_hasil_majemuk.png', 470),
  caption2('**Gambar 7.** Instruksi majemuk diproses menjadi draf email dan acara kalender'),
  image('docs/gambar/v11_hp.png', 200),
  caption2('**Gambar 8.** Automia di layar HP (lebar 390 piksel)'),
  H2('7.2 Pengembangan lanjutan: versi 1.1'),
  P('Kesalahan tersisa pada evaluasi v1.0 didominasi singkatan chat dan jam tanpa kata "pukul". Versi 1.1 menambahkan kamus normalisasi singkatan (bsk, lsa, jm, pkl, tgl, tlg, dan lainnya), pengenalan jam tanpa kata "pukul" pada revisi, lokasi pada pola "pindah ke", serta panel "Yang Automia tangkap" yang menampilkan tiga jenis tugas teratas beserta persentase keyakinan model. Model intent tidak dilatih ulang, sehingga perubahan hanya terjadi pada tahap normalisasi dan ekstraksi entitas. Setelah hasil disetujui, tombol **Buka di Gmail** dan **Tambah ke Google Calendar** membuka layanan Google dengan penerima, subjek, isi, waktu WIB, dan lokasi sudah terisi, tanpa login.'),
  P(`Untuk mengukur dampaknya secara jujur, ${v11.holdout2.count} kalimat holdout baru bergaya santai ditulis setelah aturan v1.1 dibekukan (Tabel 12). Akurasi entitas naik dari ${pct(en.holdout2.overall.accuracy)} menjadi ${pct(v11pre.holdout2.overall.accuracy)}, dan kalimat tanpa kesalahan entitas naik dari ${pct(en.holdout2.sentence_exact_match)} menjadi ${pct(v11pre.holdout2.sentence_exact_match)}. Angka tersebut diambil sebelum satu perbaikan kecil pada kata tema, agar holdout tidak ikut dipakai untuk menyetel aturan.`),
  caption('**Tabel 12.** Akurasi ekstraksi entitas sistem lengkap v1.0 dan v1.1'),
  table(['Set uji', 'v1.0', 'v1.1'], [
    [`Data uji (${v11.test.count})`, pct(en.test.overall.accuracy), pct(v11.test.overall.accuracy)],
    [`Challenge set (${v11.challenge.count})`, pct(en.challenge.overall.accuracy), pct(v11.challenge.overall.accuracy)],
    [`Holdout v1.0 (${v11.holdout.count})`, pct(en.holdout.overall.accuracy), pct(v11.holdout.overall.accuracy)],
    [`Holdout v1.1 (${v11.holdout2.count}), acuan utama`, pct(en.holdout2.overall.accuracy), pct(v11pre.holdout2.overall.accuracy)],
  ], [4670, 2200, 2200], { alignNum: true }),
  spacer(),
  H2('7.3 Pengembangan lanjutan: versi 1.2 (integrasi Google)'),
  P('Versi 1.2 mewujudkan rancangan proposal untuk menghubungkan Automia ke Gmail API dan Google Calendar API melalui OAuth 2.0. Integrasi ini berada di backend versi lokal: pengguna menghubungkan akun Google sekali, lalu setelah hasil disetujui dapat menekan Kirim lewat Gmail atau Simpan ke Google Calendar dengan konfirmasi tambahan (Gambar 9). Model AI tidak berubah; integrasi hanya menjalankan hasil yang sudah diperiksa pengguna.'),
  bullet('OAuth 2.0 dengan PKCE dan alamat kembali lokal 127.0.0.1, dengan izin minimum gmail.send dan calendar.events.'),
  bullet('Refresh token disimpan terenkripsi AES-256-GCM di database lokal dan tidak pernah dikirim ke browser.'),
  bullet('Hanya draf yang disetujui pada revisi terbaru yang dapat dikirim, dan setiap revisi serta tindakan hanya dijalankan sekali.'),
  image('docs/gambar/v12_kirim_google.png', 470),
  caption2('**Gambar 9.** Tombol kirim, dialog konfirmasi, dan hasil setelah terkirim'),
  P('Pengujian dengan akun Google sungguhan belum dilakukan karena memerlukan kredensial OAuth milik kelompok. Langkah pembuatannya sudah ditulis di docs/PANDUAN-GOOGLE.md.'),
);

// 7.4 Pelatihan ulang v2.0
const bestOf = (f, a) => X2.terbaik_per_kombinasi.find(r => r.fitur === f && r.algoritma === a);
push(H2('7.4 Pelatihan ulang model: versi 2.0'),
  P(`Uji pada kalimat asli responden survei menunjukkan model v1 hanya benar ${pct(E2.stage_a.responden.model_v1_terpasang.accuracy)}, terutama lemah pada undangan dan revisi, karena seluruh data latihnya berasal dari templat. Model kemudian dilatih ulang dalam tiga langkah. **Pertama**, dataset diperluas dari ${meta.count} menjadi ${M2.count} kalimat dengan ${M2.new_templates.email * 5} templat baru bergaya pengguna nyata: sapaan ke Automia, isian sementara seperti [nama penerima], permintaan nada bahasa, rentang jam, pengingat, kalimat tanpa kata kerja, revisi isi yang umum, dan undangan acara yang memuat tanggal. Kalimat responden tidak disalin ke templat. **Kedua**, lima representasi fitur dan tiga algoritma dibandingkan dengan 5-fold GroupKFold pada data latih dan validasi serta challenge set, tanpa menyentuh data uji (Tabel 13). **Ketiga**, kalimat responden ikut dilatih, dan manfaatnya diukur dengan 5-fold cross-validation.`),
  caption('**Tabel 13.** Perbandingan representasi fitur dan algoritma (macro F1, data pengembangan)'),
  table(['Fitur', 'Algoritma', 'CV 5-fold', 'Challenge set'], [
    ['Kata 1-2 gram (v1)', 'Logistic Regression'], ['Kata 1-2 gram (v1)', 'Linear SVM'], ['Kata 1-2 gram (v1)', 'Complement Naive Bayes'],
    ['Kata 1-3 gram', 'Logistic Regression'], ['Karakter 2-5 gram', 'Logistic Regression'], ['Karakter 2-5 gram', 'Linear SVM'],
    ['Kata 1-2 + karakter 2-5 gram', 'Logistic Regression'], ['Kata 1-2 + karakter 3-5 gram', 'Logistic Regression'],
  ].map(([f, a]) => { const r = bestOf(f.charAt(0).toLowerCase() + f.slice(1), a); const sel = r.fitur === X2.dipilih.fitur && r.algoritma === X2.dipilih.algoritma; const b = t => sel ? `**${t}**` : t;
    return [b(f), b(`${a} (${a.includes('Bayes') ? 'alpha' : 'C'} = ${String(r.C).replace('.', ',')})`), b(dec(r.cv_macro_f1, 3)), b(dec(r.challenge_macro_f1, 3))]; }),
  [3000, 3270, 1400, 1400], { alignNum: true }),
  spacer(),
  P(`Representasi **n-gram karakter 2 sampai 5** dengan Logistic Regression (C = ${X2.dipilih.C}) terpilih karena skor rata-rata CV dan challenge set tertinggi. Fitur karakter mengenali potongan kata, sehingga lebih tahan terhadap singkatan, salah ketik, dan imbuhan (misalnya "jdwlin", "revisu", "buatlah") dibanding fitur kata utuh. Gambar 10 menunjukkan hasilnya. Tanpa data responden (Tahap A), model v2 naik dari ${pct(E2.stage_a.holdout.model_v1_terpasang.accuracy)} menjadi ${pct(E2.stage_a.holdout.model_v2.accuracy)} pada holdout v1.0, dari ${pct(E2.stage_a.holdout2.model_v1_terpasang.accuracy)} menjadi ${pct(E2.stage_a.holdout2.model_v2.accuracy)} pada holdout v1.1, dan dari ${pct(E2.stage_a.responden.model_v1_terpasang.accuracy)} menjadi ${pct(E2.stage_a.responden.model_v2.accuracy)} pada kalimat responden. Kenaikan terbesar datang dari data nyata: dengan kalimat responden ikut dilatih (Tahap B), akurasi cross-validation pada kalimat responden menjadi **${pct(E2.stage_b.dengan_data_responden.accuracy)}**, dengan recall Calendar ${pct(E2.stage_b.dengan_data_responden.per_class.calendar.recall)}, Email ${pct(E2.stage_b.dengan_data_responden.per_class.email.recall)}, Edit Template ${pct(E2.stage_b.dengan_data_responden.per_class.edit_template.recall)}, dan HTML Invitation ${pct(E2.stage_b.dengan_data_responden.per_class.html_invitation.recall)}.`),
  image('ai/figures/v2_perbandingan.png', 470),
  caption2('**Gambar 10.** Akurasi model v1 dan v2 pada set uji yang tidak dilatih (kiri) dan cross-validation kalimat responden (kanan)'),
  P(`Model yang dipasang di aplikasi dilatih pada ${E2.deployed.training_count} kalimat (dataset v2, challenge set, dan kalimat responden dengan bobot 3), dengan ${E2.deployed.blocks[0].features} fitur n-gram karakter. Ambang keyakinan ditetapkan ${dec(E2.threshold.chosen, 2)} dengan aturan yang sama seperti v1 (minimal 90% instruksi dijawab langsung). Prediksi Python dan TypeScript diperiksa identik hingga 1e-9. Pada sistem lengkap, akurasi intent di holdout v1.1 naik dari ${pct(S11.holdout2.system_intent_accuracy)} menjadi ${pct(S20.holdout2.system_intent_accuracy)} tanpa penurunan akurasi entitas. Aturan sistem juga diperbaiki agar mengenali "ingatkan saya", "kirimlah", "buatlah", serta pernyataan acara bertanggal tanpa kata kerja; kalimat responden valid yang ditolak turun dari 15 menjadi 3, sedangkan permintaan di luar tugas seperti menulis puisi tetap ditolak.`),
  P(`Catatan kejujuran: templat baru disusun setelah melihat jenis kesalahan pada kalimat responden, sehingga angka Tahap A pada kalimat responden tidak sepenuhnya independen. Angka yang paling jujur untuk pengguna nyata adalah cross-validation Tahap B. Holdout v1.0 dan v1.1 tetap tidak pernah dipakai untuk training. Data uji templat v2 (${pct(E2.stage_a.test.model_v2.accuracy)}) tidak dibandingkan dengan v1 karena sebagian kalimatnya sudah dilihat model v1 saat training.`),
);

// 8. Pengujian
push(H1('8. Pengujian Perangkat Lunak'),
  P('Selain evaluasi model, aplikasi diuji dengan tes otomatis yang dijalankan ulang setiap kali ada perubahan. Hasil terakhir ditunjukkan pada Tabel 14; seluruh tes lulus.'),
  caption('**Tabel 14.** Hasil pengujian perangkat lunak'),
  table(['Kelompok tes', 'Jumlah', 'Yang diperiksa'], [
    ['Inti (tests/core.mjs)', '43', 'Analisis instruksi, ekstraksi entitas, revisi, penolakan di luar cakupan, pembuatan file .eml, .ics, .html, tes regresi, paritas model v2 Python dan TypeScript'],
    ['API backend (tests/api.mjs)', '49', 'Simpan, ubah, setujui, dan hapus draf pada database uji terpisah; validasi isian'],
    ['Klien (tests/client.mjs)', '11', 'Penyimpanan draf di browser dan kesesuaian dengan API'],
    ['PWA (tests/pwa.mjs)', '9', 'Manifest, ikon, service worker, dan aturan cache'],
    ['Integrasi Google (tests/google.mjs)', '16', 'PKCE, state sekali pakai, token tidak bocor, isi email, waktu acara WIB, tanpa kiriman ganda, pembaruan dan pencabutan token'],
    ['Browser (tests/browser.mjs)', '1 alur', 'Tampilan laptop, HP 390 piksel tanpa geser samping, muat ulang offline, AI tetap jalan offline'],
  ], [2700, 1100, 5270]),
  spacer(),
);

// 9. Kerapian dan dokumen
push(H1('9. Kerapian Proyek, Dokumen, dan Data Gathering'),
  P('Folder proyek dirapikan agar hanya ada satu salinan Automia. Sisa template lama yang tidak dipakai dihapus melalui BERSIHKAN.cmd, dependensi diringkas menjadi React, zod, esbuild, TypeScript, Playwright, dan docx, lalu struktur folder dibakukan (Tabel 15). Catatan proyek, README, panduan pemakaian, panduan Google, dan riwayat versi ditulis agar anggota kelompok dapat menjalankan dan membangun ulang proyek.'),
  caption('**Tabel 15.** Struktur folder Automia'),
  table(['Folder', 'Isi'], [
    ['ai/', 'Dataset, script training dan evaluasi, hasil evaluasi, grafik'],
    ['app/, lib/, public/', 'Tampilan React, mesin analisis dan model terlatih, ikon, font, service worker'],
    ['local/, website/', 'Backend lokal (SQLite, integrasi Google) dan website siap hosting'],
    ['survey/', 'Kuesioner 20 pertanyaan dan script analisis jawaban survei'],
    ['docs/', 'Dokumen Word, panduan, gambar laporan, dan script pembuat dokumen'],
    ['tests/', 'Tes otomatis'],
  ], [2700, 6370]),
  spacer(),
  P('Dokumen yang sudah dihasilkan: laporan progress ini, final report berformat artikel PKM-AI, laporan pengembangan v1.1, serta kuesioner Data Gathering 20 pertanyaan.'),
  P(`Survei Data Gathering disebarkan melalui Google Form pada ${S.periode[0].slice(8)} sampai ${S.periode[1].slice(8)} November 2026 dan dijawab ${S.responden} responden (${C.pct(S.q2.Mahasiswa.persen / 100)} mahasiswa). Jawaban dianalisis dengan survey/analisis_survei.py (frekuensi, persentase, rerata skala 1 sampai 5, dan koding tema jawaban terbuka), lalu ${U.total_jawaban} contoh instruksi responden diberi label manual dan diuji ke model dengan survey/uji_model_responden.mjs tanpa mengubah model terlebih dahulu. Hasil lengkapnya ada di bab Analisis Data Gathering pada final report. Temuan yang paling berpengaruh pada pengembangan berikutnya: fitur yang paling diprioritaskan adalah beberapa tindakan dalam satu instruksi (${C.pct(S.q10['Beberapa tindakan dalam satu instruksi'].persen / 100)}) dan revisi template (${C.pct(S.q10['Revisi template'].persen / 100)}), sedangkan pada kalimat responden kategori revisi masih paling lemah (${C.pct(U.per_kelas.edit_template.sistem_benar / U.per_kelas.edit_template.n)} pada sistem lengkap).`),
);

// 10. Keterbatasan
push(H1('10. Keterbatasan dan Rencana Berikutnya'),
  bullet(`**Data pengguna nyata masih sedikit.** Model v2.0 sudah memakai ${E2.split_counts.responden} kalimat responden, tetapi sebagian besar data latih masih berasal dari templat, dan kelas Multiple Actions hanya punya 1 contoh dari responden. Rencana: mengumpulkan lebih banyak kalimat pengguna, terutama instruksi majemuk dan revisi, lalu melatih ulang dengan protokol yang sama.`),
  bullet('Model belum memiliki kelas "di luar cakupan". Saat ini penolakan ditangani penjaga aturan. Rencana: menambah kelas out_of_scope dengan contoh kalimat yang tidak didukung.'),
  bullet('Singkatan umum sudah dinormalisasi sejak v1.1, tetapi kamusnya masih terbatas. Rencana: menambah singkatan dan kosakata dari jawaban responden survei.'),
  bullet('Integrasi Gmail API dan Google Calendar API (v1.2) baru diuji dengan server Google tiruan. Rencana: membuat kredensial OAuth kelompok, mendaftarkan anggota sebagai test user, lalu menguji kirim email dan buat acara sungguhan. Instalasi PWA di HP nyata juga belum diuji.'),
);

// 9. Lampiran
push(H1('Lampiran: Reproduksi Eksperimen'),
  P('Seluruh eksperimen dapat diulang dari folder proyek Automia dengan perintah berikut (Python 3 dan Node.js):'),
  ...['pip install -r ai/requirements.txt', 'python ai/build_dataset.py', 'python ai/train.py', 'node ai/eval_entities.mjs', 'python ai/make_figures.py', 'python ai/patch_bundles.py']
    .map(c => new Paragraph({ spacing: { after: 20 }, indent: { left: 567 }, children: [new TextRun({ text: c, font: 'Courier New', size: 20 })] })),
  spacer(),
  caption('**Tabel 16.** File hasil eksperimen'),
  table(['File', 'Isi'], [
    ['ai/dataset.json, ai/dataset_meta.json', 'Dataset 900 kalimat berlabel intent dan entitas'],
    ['ai/challenge_set.py, ai/holdout_set.py', 'Set uji yang ditulis manual (80 dan 40 kalimat)'],
    ['ai/splits.json', 'Daftar kalimat latih, validasi, dan uji'],
    ['ai/evaluation.json', 'Seluruh metrik klasifikasi, tuning, pengulangan, pembanding, kurva belajar, ambang'],
    ['ai/entity_evaluation_v10.json', 'Evaluasi entitas dan sistem lengkap v1.0'],
    ['ai/holdout2_set.py, ai/entity_evaluation_v11.json', 'Holdout v1.1 (30 kalimat santai) dan evaluasi sistem v1.1'],
    ['ai/build_dataset_v2.py, ai/dataset_v2.json, ai/responden.json', 'Dataset v2 (1.620 kalimat) dan 128 kalimat responden berlabel (email disamarkan)'],
    ['ai/experiment_v2.py, ai/train_v2.py, ai/evaluation_v2.json', 'Perbandingan fitur dan algoritma, training v2, evaluasi Tahap A dan B'],
    ['ai/model_v1.json, lib/model.json', 'Model v1 (arsip) dan model v2 yang dipasang di aplikasi'],
    ['ai/figures/*.png', 'Grafik pada laporan ini'],
    ['lib/model.json, lib/nlp.ts', 'Model terlatih dan kode analisis yang dipakai aplikasi'],
  ], [4200, 4870]),
);

C.save(C.doc(out, 'Progress Eksperimen Model AI Automia, Kelompok 9'), process.argv[2]);
