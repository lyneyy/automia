# Automia

Asisten kerja berbahasa Indonesia yang mengubah satu kalimat menjadi draf email, acara kalender, dan undangan digital. Model AI-nya dilatih sendiri oleh Kelompok 9 (TF-IDF + Logistic Regression), berjalan tanpa API, dan tidak bertindak sebelum pengguna menyetujui hasilnya. Versi lokal bisa terhubung ke Gmail dan Google Calendar untuk mengirim langsung.

Project Artificial Intelligence, Kelompok 9, BINUS University @Bekasi. SDG 8: Decent Work and Economic Growth.

## Mulai cepat

Pasang Node.js 24, lalu klik dua kali salah satu:

| Versi | File | Buka di browser | Cocok untuk |
|---|---|---|---|
| Website / PWA | `MULAI-WEBSITE.cmd` | http://127.0.0.1:4174 | Demo, dipasang di HP, offline |
| Lokal dengan backend | `MULAI-AUTOMIA.cmd` | http://127.0.0.1:4173 | Riwayat di database, kirim langsung ke Gmail dan Google Calendar |

Kalau tampilan lama masih muncul, tekan Ctrl + Shift + R sekali. Cara pakai ada di `PANDUAN.txt`. Cara menghubungkan Google ada di `docs/PANDUAN-GOOGLE.md`.

## Dokumen yang dikumpulkan

| Tugas | File |
|---|---|
| Word penjelasan progress eksperimen AI | `docs/Automia_Progress_Eksperimen_AI_Kelompok9.docx` |
| Final report (lengkap dengan analisis Data Gathering 50 responden) | `docs/Automia_Final_Report_Kelompok9.docx` |
| Laporan pengembangan v1.1 | `docs/Automia_Laporan_Pengembangan_v1.1_Kelompok9.docx` |
| Kuesioner 20 pertanyaan Data Gathering | `survey/kuesioner/` |

Status, tenggat, dan daftar pekerjaan berikutnya ada di `CATATAN-PROYEK.md`. Riwayat versi ada di `CHANGELOG.md`.

## Fitur

- Satu kalimat menjadi email, agenda, dan undangan HTML sekaligus, lalu revisi cukup dengan kalimat berikutnya.
- Paham bahasa sehari-hari dan singkatan chat (bsk, lsa, jm, pkl, tgl, tlg, dan lainnya).
- Panel "Yang Automia tangkap": jenis tugas menurut model, persentase keyakinan, dan detail yang diekstraksi.
- Pertanyaan klarifikasi bila detail kurang atau ambigu, bukan menebak.
- Pratinjau dan persetujuan sebelum apa pun dikirim.
- Versi lokal: login Google (OAuth 2.0 + PKCE), kirim lewat Gmail API, simpan ke Google Calendar API, dengan konfirmasi dan tanpa kiriman ganda.
- Versi website: tombol "Buka di Gmail" dan "Tambah ke Google Calendar" tanpa login, unduh `.eml`, `.ics`, `.html`, bisa dipasang di HP dan dipakai offline.

## Model AI (v2.0)

Model dilatih sendiri dengan scikit-learn, diekspor ke `lib/model.json`, dan dijalankan di browser lewat `lib/nlp.ts` tanpa API. Hasil Python dan TypeScript diuji identik hingga 1e-9.

| Komponen | Isi |
|---|---|
| Algoritma | TF-IDF n-gram karakter 2 sampai 5 (sublinear tf) + Logistic Regression multinomial, C = 3 |
| Pemilihan | 5 representasi fitur x 3 algoritma, 5-fold GroupKFold + challenge set (`ai/experiment_v2.json`) |
| Data latih | 1.620 kalimat dari 270 templat, 80 kalimat challenge set, 120 kalimat responden survei (bobot 3) |
| Ambang keyakinan | 0,75 (minimal 90% instruksi dijawab langsung) |

| Evaluasi (data yang tidak dilatih) | Model v1 | Model v2 |
|---|---|---|
| Holdout v1.0 (40 kalimat) | 95,0% | 100% |
| Holdout v1.1 (30 kalimat santai) | 83,3% | 90,0% |
| Kalimat responden, tanpa data responden | 79,2% | 82,5% |
| Kalimat responden, 5-fold cross-validation dengan data responden | | **94,2%** |
| Intent sistem lengkap, holdout v1.1 | 96,7% | 100% |

Templat baru v2 disusun setelah melihat jenis kesalahan pada kalimat responden, jadi angka jujur untuk pengguna nyata adalah cross-validation. Rincian: `ai/evaluation_v2.json`, grafik `ai/figures/v2_perbandingan.png`. Eksperimen v1.0 (900 kalimat, TF-IDF kata) tetap tersimpan di `ai/evaluation.json` dan `ai/model_v1.json`.

## Struktur folder

| Folder / file | Isi |
|---|---|
| `app/` | Tampilan aplikasi (React): `workspace.tsx`, `icons.tsx`, `globals.css` |
| `lib/` | Mesin analisis (`nlp.ts`), model terlatih (`model.json`), validasi, pembuat file ekspor, klien API |
| `local/` | Backend lokal: server SQLite (`server.ts`), sambungan Google (`google.ts`), hasil build |
| `website/` | Server website statis dan hasil build siap hosting (`website/dist/`) |
| `public/` | Ikon, font Montserrat, manifest, service worker |
| `ai/` | Dataset, script training dan evaluasi, hasil evaluasi, grafik |
| `survey/` | Kuesioner dan script analisis jawaban survei |
| `docs/` | Dokumen Word, panduan, gambar laporan, script pembuat dokumen |
| `tests/` | Tes otomatis |


## Pengembangan

```sh
npm install                 # sekali, butuh internet
npm run build               # website/dist dan local/
npm test                    # tes inti, klien, PWA, dan Google (server tiruan)
npm run check               # pemeriksaan TypeScript

pip install -r ai/requirements.txt
npm run train               # dataset v2, perbandingan model, training, ekspor lib/model.json, grafik
npm run build               # pasang model baru ke aplikasi
node ai/eval_entities.mjs   # evaluasi entitas dan sistem lengkap
# Eksperimen v1.0 (arsip): python ai/build_dataset.py && python ai/train.py
```


Tes tambahan: `npm run test:api` (butuh server lokal berjalan dengan `AUTOMIA_DATA_DIR` folder uji dan `AUTOMIA_TEST_URL`), `npm run test:browser` (butuh website berjalan dan Playwright).

Dokumen Word dibuat ulang dengan `node docs/build/progress.cjs`, `final.cjs`, atau `uvp.cjs`.

## Analisis survei Data Gathering

Survei sudah selesai: 50 responden (22 sampai 25 November 2026). Hasilnya ada di bab Analisis Data Gathering pada final report.

Untuk mengulang analisis, simpan ekspor Google Form sebagai `survey/jawaban.xlsx`, lalu jalankan `python survey/analyze_survey.py survey/jawaban.xlsx`. Perintah ini memberi label contoh instruksi responden (`label_kalimat.py`), menguji model pada kalimat tersebut (`uji_model_responden.mjs`), lalu menghitung statistik dan membuat grafik (`analisis_survei.py`). Angka agregat tersimpan di `survey/ringkasan_survei.json` dan `survey/ringkasan_uji_model.json`, grafik di `docs/gambar/survei_*.png`. Jawaban mentah dan berkas berisi kalimat responden (`survey/hasil/`) tidak ikut Git.

## Penyimpanan dan privasi

- Website menyimpan draf di IndexedDB browser dan memproses instruksi di browser.
- Versi lokal menyimpan draf di `local/data/`. Bila Google dihubungkan, refresh token disimpan terenkripsi di sana dan tidak pernah dikirim ke browser.
- Izin Google yang diminta hanya `gmail.send` dan `calendar.events`. Email dan acara dikirim hanya untuk draf yang disetujui, setelah konfirmasi.
- Jangan membagikan `local/data/` dan `local/google-client.json`.

## Lisensi aset

Font Montserrat memakai SIL Open Font License (`public/fonts/Montserrat-OFL.txt`).

## Upload ke GitHub

Klik dua kali `SIAPKAN-GITHUB.cmd` (butuh Git). Script ini memeriksa bahwa file rahasia (`local/data/`, `local/google-client.json`, jawaban survei mentah) tidak ikut, lalu membuat commit pertama. Setelah itu buat repositori kosong di github.com dan jalankan dua perintah yang ditampilkan script (`git remote add origin ...` dan `git push -u origin main`).
