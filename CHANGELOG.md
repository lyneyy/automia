# Riwayat Versi Automia

## 2.2 (17 Desember 2026)

- Undangan bisa dikirim lewat Gmail. Di versi lokal yang terhubung ke Google, tombol "Kirim undangan lewat Gmail" mengirim undangan sebagai email bertampilan kartu (HTML) dengan cadangan teks biasa, setelah konfirmasi. Di versi web, tombol "Kirim undangan di Gmail" menyalin kartu undangan dalam bentuk HTML lalu membuka Gmail dengan penerima dan subjek terisi; pengguna tinggal menempelkan (Ctrl + V) di isi email. Jika browser menolak penyalinan, Gmail dibuka dengan versi teks.
- Formulir undangan punya kolom "Penerima undangan (opsional)".
- Pengujian Google bertambah menjadi 18 pemeriksaan.

## 2.1 (9 Desember 2026)

- Isi email disusun lengkap sesuai tujuan instruksi (undangan, pengingat, izin, permintaan maaf, terima kasih, follow-up, permintaan, tagihan, perubahan jadwal, pembatalan, penawaran, lamaran, laporan, konfirmasi, pengumuman) dan nadanya (formal, netral, santai): sapaan dengan nama penerima, beberapa paragraf, rincian acara dengan tanggal lengkap, ajakan konfirmasi, dan penutup. Nada bisa diubah dengan revisi, misalnya "buat emailnya lebih santai".
- Undangan: label "Anda diundang" tidak lagi berhuruf kapital semua, warna terang (misalnya putih) tetap terbaca, tanggal ditulis lengkap, teks pembuka lebih hangat. Warna baru: putih, pink, kuning, abu.
- README berbahasa Inggris dan versi web online di GitHub Pages.

## 2.0 (9 Desember 2026)

**Model AI dilatih ulang**
- Dataset v2: 1.620 kalimat dari 270 templat (120 templat baru bergaya pengguna nyata: sapaan, isian sementara, nada bahasa, rentang jam, pengingat, kalimat tanpa kata kerja, revisi umum, undangan acara).
- Perbandingan 5 representasi fitur dan 3 algoritma dengan 5-fold GroupKFold dan challenge set. Terpilih TF-IDF n-gram karakter 2 sampai 5 + Logistic Regression (C = 3).
- 120 kalimat responden survei ikut dilatih (email disamarkan). Akurasi cross-validation pada kalimat responden 94,2% (model v1: 79,2%).
- Holdout v1.0 95,0% menjadi 100%, holdout v1.1 83,3% menjadi 90,0%; intent sistem lengkap di holdout v1.1 96,7% menjadi 100%, akurasi entitas tidak turun.
- `lib/nlp.ts` mendukung fitur n-gram karakter dengan hasil identik Python (paritas 1e-9).

**Aturan sistem**
- Mengenali "ingatkan saya", "kirimlah", "buatlah", serta pernyataan acara bertanggal tanpa kata kerja. Kalimat responden valid yang ditolak turun dari 15 menjadi 3; permintaan di luar tugas tetap ditolak.
- Tes regresi baru (43 tes inti).

**Lainnya**
- Laporan progress (bagian 7.4) dan final report (bagian 3.7) memuat hasil v2.0.
- `SIAPKAN-GITHUB.cmd` untuk commit pertama ke Git dengan pemeriksaan file rahasia.

## 1.2 (22 November 2026)

**Sambungan Google (versi lokal)**
- Login Google dengan OAuth 2.0 + PKCE (klien Desktop app, redirect loopback 127.0.0.1).
- Kirim email lewat Gmail API dan buat acara lewat Google Calendar API dari backend, hanya untuk draf yang disetujui pada revisi yang sama, setelah konfirmasi.
- Refresh token terenkripsi AES-256-GCM di database lokal, diperbarui otomatis, bisa dicabut lewat tombol Putuskan.
- Tidak ada kiriman ganda: tiap revisi dan tindakan dicatat; klik ulang hanya menampilkan tautan hasil.
- UI: status akun di Tentang, tombol Kirim lewat Gmail dan Simpan ke Google Calendar, dialog konfirmasi.
- Tes baru `tests/google.mjs` (16 pemeriksaan dengan server Google tiruan). Uji browser offline PWA kini lulus.

**Kerapian proyek**
- `package.json` dan `tsconfig.json` diringkas: hanya React, zod, esbuild, TypeScript, Playwright, docx.
- `BERSIHKAN.cmd` menghapus sisa template Codex (Next.js, Cloudflare, shadcn) dan salinan lama di luar folder.
- Kuesioner Data Gathering dipindah ke `survey/kuesioner/`.

## 1.1 (22 November 2026)

**Fitur**
- Panel "Yang Automia tangkap": tiga jenis tugas teratas dengan persentase keyakinan model dan detail yang diekstraksi.
- Tombol "Buka di Gmail", "Tambah ke Google Calendar", dan "Aplikasi email lain" setelah hasil disetujui, tanpa login.
- Beranda: bagian "Kenapa Automia", "Cara kerjanya" dengan contoh kalimat berwarna, dan baris kepercayaan.

**Mesin analisis (`lib/nlp.ts`)**
- Normalisasi singkatan chat: bsk, besuk, lsa, jm, pkl, tgl, tlg, kpd, utk, dgn, ttg, sblm, skrg, krm, jdwl, mtg, hr ini. Teks berkutip dan alamat email tidak diubah.
- Jam tanpa kata "pukul" pada revisi ("jadi 13.00", "harusnya 16.00").
- Lokasi pada pola "lokasinya ganti ke" dan "tempatnya pindah ke".
- Gaya undangan hanya berubah bila konteksnya undangan, revisi, atau disebut "tema/gaya" (kata "email formal" tidak lagi mengubah tema).
- Kata "terus/trus/sekalian/plus/serta" menjadi batas isian.

**Evaluasi**
- Holdout v1.1 (30 kalimat santai, `ai/holdout2_set.py`): akurasi entitas 61,5% (v1.0) menjadi 95,4% (v1.1), sesudah dua perbaikan kecil 96,9%.
- 3 tes regresi baru, total 42 tes inti.

## Tampilan baru (22 November 2026)

- Gaya bersih terinspirasi Worme: header dengan menu tengah, judul besar, garis grid tipis, kotak instruksi di tengah, cahaya lembut di sisi.
- Font Montserrat disertakan (`public/fonts/`), aksen biru, ikon garis tanpa dependensi, favicon dan ikon aplikasi baru.
- Tanpa label huruf kapital semua.
- Bundel website dan lokal dibangun ulang dari kode sumber dengan esbuild.

## 1.0 (21 November 2026)

- Dataset 900 kalimat berlabel intent dan entitas, split 70/15/15 per templat.
- Pemilihan C dengan data validasi (C = 100), ambang kepercayaan 0,60.
- Evaluasi: data uji, 10 split acak, pembanding (Naive Bayes, Linear SVM, unigram), kurva belajar, challenge set 80 kalimat, holdout 40 kalimat, evaluasi entitas dan sistem lengkap.
- Model ikut menentukan aksi dan mendeteksi revisi; daftar kata kerja diperluas; kata pengisi tidak masuk isian; perbaikan "jam 11 siang".
- Script analisis survei, dokumen Word progress dan draft final report.

## 0.2 (27 Oktober 2026)

- Aplikasi website/PWA dan backend lokal pertama.
- Model dari 100 contoh sintetis, accuracy uji 11/15 (73,3%).
