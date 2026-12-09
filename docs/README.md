# Dokumen Automia

## Untuk dikumpulkan

| File | Isi | Status |
|---|---|---|
| `Automia_Progress_Eksperimen_AI_Kelompok9.docx` | Word penjelasan progress: pelaksanaan kerangka pikir, dataset, pemodelan, evaluasi lengkap, ketercapaian target (13 halaman) | Siap |
| `Automia_Final_Report_Kelompok9.docx` | Artikel PKM-AI lengkap: abstrak, pendahuluan, metode, hasil eksperimen, pengembangan v1.1 dan UVP, bab Analisis Data Gathering, kesimpulan, daftar pustaka (12 halaman) | Siap, kecuali bagian berstabilo kuning yang menunggu data survei |
| `Automia_Laporan_Pengembangan_v1.1_Kelompok9.docx` | Unique value proposition, fitur baru, evaluasi v1.1, tampilan baru | Siap |

Draft final report versi lama dihapus oleh `BERSIHKAN.cmd` karena sudah digantikan final report.

## Folder lain

| Folder | Isi |
|---|---|
| `gambar/` | Screenshot aplikasi yang dipakai di laporan |
| `build/` | Script pembuat dokumen Word (`progress.cjs`, `final.cjs`, `uvp.cjs`, `common.cjs`) |
| `AGENT-PROMPTS.md` | Pola instruksi, aturan pemahaman, dan kontrak perilaku Automia |
| `PANDUAN-GOOGLE.md` | Cara membuat kredensial Google dan menghubungkan Gmail serta Google Calendar |

## Membuat ulang dokumen

Dari folder utama, dengan paket npm `docx` tersedia:

```sh
node docs/build/progress.cjs docs/Automia_Progress_Eksperimen_AI_Kelompok9.docx
node docs/build/final.cjs docs/Automia_Final_Report_Kelompok9.docx
node docs/build/uvp.cjs docs/Automia_Laporan_Pengembangan_v1.1_Kelompok9.docx
```

Angka di dokumen dibaca langsung dari `ai/evaluation.json` dan `ai/entity_evaluation*.json`, jadi setelah eksperimen diulang, cukup buat ulang dokumennya.

## Gaya penulisan

Bahasa Indonesia baku, tanpa em dash, dan tanpa label huruf kapital semua di aplikasi.
