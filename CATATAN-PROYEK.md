# Catatan Proyek Automia

Terakhir diperbarui: 22 November 2026

## Ringkasan

Automia adalah AI workflow assistant berbahasa Indonesia untuk SDG 8. Satu kalimat instruksi diubah menjadi draf email, acara kalender, dan undangan HTML. Intent classification memakai TF-IDF + Logistic Regression yang dilatih sendiri (tanpa API, tanpa bobot pre-trained), entity extraction memakai aturan regex.

Pembanding: Worme (github.com/clarsbyte/work-agent), agen berbasis Gemini dengan login Google. Inspirasi tampilan Automia diambil dari Worme, tetapi pendekatannya berbeda (lihat bagian UVP).

## Tugas dan tenggat

Tenggat dari Ms. Rani Puspita: **26 November 2026 pukul 23.59**.

| No | Yang diminta | Status | File |
|---|---|---|---|
| 1 | Eksperimen model AI sesuai kerangka pikir + Word penjelasan progress | Selesai | `docs/Automia_Progress_Eksperimen_AI_Kelompok9.docx` |
| 2 | Final report dengan bab Analisis Data Gathering | Selesai (tinggal lampiran dari proposal) | `docs/Automia_Final_Report_Kelompok9.docx` |
| 3 | Survei Data Gathering | Selesai, 50 responden (22 sampai 25 November 2026), sudah dianalisis | `survey/ringkasan_survei.json`, `survey/ringkasan_uji_model.json` |
| Tambahan | Laporan UVP dan pengembangan v1.1 | Selesai | `docs/Automia_Laporan_Pengembangan_v1.1_Kelompok9.docx` |
| Tambahan | Login Google, kirim Gmail, simpan Google Calendar (versi lokal) | Selesai, diuji dengan server Google tiruan | `local/google.ts`, `docs/PANDUAN-GOOGLE.md` |

## Yang masih harus dikerjakan

- [ ] Jalankan `BERSIHKAN.cmd` sekali supaya hanya ada satu folder Automia.
- [ ] Buat kredensial Google (ikuti `docs/PANDUAN-GOOGLE.md`), daftarkan email anggota sebagai test user, lalu coba kirim email dan acara sungguhan.
- [x] Kumpulkan dan analisis jawaban survei (50 responden), uji model pada 120 contoh instruksi responden.
- [x] Isi bab Analisis Data Gathering, abstrak, metode, dan kesimpulan final report.
- [ ] Salin Lampiran 1 sampai 5 (biodata, kontribusi, surat pernyataan, cek similaritas) dari proposal ke final report.
- [x] Latih ulang model dengan dataset v2 dan kalimat responden (v2.0), perbaiki aturan "ingatkan", "kirimlah", dan kalimat tanpa kata kerja.
- [ ] Upload ke GitHub dengan `SIAPKAN-GITHUB.cmd`.
- [ ] Pengembangan berikutnya: kumpulkan lebih banyak kalimat pengguna (terutama instruksi majemuk dan revisi), pilihan maksud yang bisa diklik, jam selesai dan pengingat acara.
- [ ] Salin Lampiran 1 sampai 5 (biodata, kontribusi, surat pernyataan, cek similaritas) dari draft proposal ke final report.
- [ ] Tim memeriksa sampel `ai/dataset.json`. Dataset dibangkitkan dari templat; sebutkan ini apa adanya bila ditanya.
- [ ] Cek ulang venue tiga referensi (Grandini 2020, Minaee 2021, Nasar 2021) sebelum submit.
- [ ] Opsional: masukkan contoh instruksi dari responden ke dataset, latih ulang, laporkan accuracy pada kalimat nyata.
- [ ] Opsional: hosting `website/dist` ke HTTPS lalu uji pasang PWA di HP Android dan iPhone.

## Angka penting (untuk presentasi)

| Hal | Nilai |
|---|---|
| Dataset | 900 kalimat, 5 intent, split 630/138/132 per templat |
| Accuracy dan macro F1 data uji | 0,939 dan 0,936 (target lebih dari 0,90 tercapai) |
| Rerata 10 split acak | 0,909, simpangan baku 0,054 |
| Challenge set (gaya bebas) | 0,888 (belum mencapai 0,90) |
| Holdout v1.0 | accuracy 0,950; akurasi entitas 97,3%, presisi 98,6% |
| Holdout v1.1 (30 kalimat santai) | akurasi entitas 61,5% (v1.0) menjadi 95,4% (v1.1) |
| Split acak biasa vs per templat | 100% vs 93,9%, bukti pentingnya mencegah kebocoran pola |
| Kesalahan terbanyak | Calendar tertukar dengan Multiple Actions |
| Tes perangkat lunak | 43 inti, 49 API, 11 klien, 9 PWA, 16 Google, uji browser termasuk offline: semua lulus |
| Model AI v2.0 | Akurasi kalimat asli responden 94,2% (cross-validation), holdout v1.0 100%, holdout v1.1 90,0% |

## Unique value proposition

Asisten kerja berbahasa Indonesia yang mengubah satu kalimat menjadi email, jadwal, dan undangan, dengan AI yang berjalan di perangkat pengguna, transparan tentang apa yang dipahaminya, dan tidak bertindak tanpa persetujuan pengguna.

1. Paham bahasa sehari-hari dan singkatan chat.
2. Datamu tetap di perangkat: tanpa API, tanpa login Google.
3. Kamu lihat cara ia berpikir: jenis tugas, keyakinan model, detail yang ditangkap.
4. Satu kalimat, beberapa hasil, revisi dengan kalimat berikutnya.

## Keputusan desain dan alasannya

- **Split per templat**, bukan acak: split acak memberi 100% palsu karena model menghafal pola templat.
- **Holdout terpisah** untuk tiap versi: aturan v1.0 dan v1.1 diperbaiki dari kesalahan pada data uji, jadi angka akhir diambil dari set yang ditulis setelah aturan dibekukan.
- **Model ikut menentukan aksi** (v1.0): di v0.2 skor model hanya dicatat sehingga 50 dari 132 kalimat uji ditolak.
- **Penjaga fallback model**: fallback hanya aktif bila ada kata domain dan penanda permintaan, agar "Tuliskan puisi tentang langit" tidak menjadi email.
- **Ambang kepercayaan 0,60** dipilih dari data validasi (menjawab langsung minimal 90% instruksi).
- **Dua jalur ke Google**: website memakai tautan tanpa login; versi lokal memakai OAuth dengan backend (sesuai rancangan proposal: Gmail API dan Google Calendar API melalui OAuth 2.0). Keduanya hanya bertindak setelah persetujuan.
- **Klien Desktop app + PKCE + loopback**: paling sederhana untuk aplikasi lokal, tanpa domain atau HTTPS.
- **Refresh token tidak pernah ke browser** dan disimpan terenkripsi; izin dibatasi `gmail.send` dan `calendar.events`.
- **Font disertakan di aplikasi** agar tampil saat offline.
- Gaya tulisan: tanpa huruf kapital semua dan tanpa em dash.

## Riwayat kerja singkat

- 27 Oktober 2026: v0.2, 100 contoh sintetis, accuracy uji 0,733.
- 21 November 2026: v1.0, dataset 900 kalimat, evaluasi lengkap, model ikut menentukan aksi, Word progress dan draft final report.
- 22 November 2026: tampilan baru (Montserrat, biru), v1.1 (singkatan, panel keyakinan, tautan Gmail/Calendar), laporan pengembangan, final report, v1.2 (login Google dan kirim langsung), proyek dirapikan.

Rincian per versi ada di `CHANGELOG.md`.
