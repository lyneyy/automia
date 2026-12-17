# Menghubungkan Automia ke Gmail dan Google Calendar

Fitur ini ada di **versi lokal** (`MULAI-AUTOMIA.cmd`, alamat http://127.0.0.1:4173). Setelah terhubung, hasil yang sudah kamu setujui bisa langsung dikirim lewat Gmail dan disimpan ke Google Calendar dari akunmu sendiri. Versi website tetap memakai tombol "Buka di Gmail" dan "Tambah ke Google Calendar" tanpa login.

Cukup dilakukan sekali, sekitar 10 menit.

## 1. Buat kredensial di Google Cloud

1. Buka https://console.cloud.google.com dan masuk dengan akun Google.
2. Buat project baru, misalnya **Automia**.
3. Buka **APIs & Services > Library**, lalu aktifkan **Gmail API** dan **Google Calendar API**.
4. Buka **OAuth consent screen** (di beberapa tampilan bernama **Google Auth Platform**):
   - Jenis pengguna: **External**.
   - Nama aplikasi: Automia, isi email dukungan dan email pengembang.
   - Biarkan status publikasi **Testing**.
   - Di bagian **Test users / Audience**, tambahkan alamat Gmail semua anggota yang akan mencoba.
5. Buka **Credentials > Create credentials > OAuth client ID**:
   - Application type: **Desktop app**.
   - Nama: Automia Lokal, lalu **Create**.
   - Tekan **Download JSON**.
6. Ganti nama file yang diunduh menjadi `google-client.json`, lalu taruh di folder `Automia\local\`.

File ini berisi rahasia klien. Jangan dibagikan atau diunggah ke GitHub (sudah diabaikan oleh `.gitignore`).

## 2. Hubungkan akun

1. Jalankan `MULAI-AUTOMIA.cmd`, buka http://127.0.0.1:4173 (pakai alamat ini, bukan `localhost`).
2. Buka menu **Tentang**, di bagian **Koneksi** tekan **Hubungkan**.
3. Pilih akun Google yang sudah didaftarkan sebagai test user.
4. Google akan menampilkan peringatan bahwa aplikasi belum diverifikasi. Ini wajar untuk aplikasi tugas dalam mode Testing: pilih **Lanjutkan**.
5. Centang izin **mengirim email** dan **mengelola acara kalender**, lalu setujui.
6. Kamu kembali ke Automia dengan pesan "Akun Google terhubung".

## 3. Mengirim

1. Tulis instruksi, periksa hasil, centang pemeriksaan, lalu **Setujui dan simpan**.
2. Tekan **Kirim lewat Gmail**, **Simpan ke Google Calendar**, atau **Kirim undangan lewat Gmail** (untuk undangan, isi dulu kolom **Penerima undangan**; undangan dikirim sebagai email bertampilan kartu).
3. Automia menampilkan konfirmasi sekali lagi (penerima, judul, waktu). Tekan **Kirim sekarang** atau **Simpan acara**.
4. Setelah berhasil, tombol berubah menjadi tautan ke email terkirim atau acara di kalender.

Satu revisi draf hanya bisa dikirim sekali. Menekan tombol lagi tidak membuat email atau acara ganda.

## Keamanan

- Login memakai OAuth 2.0 dengan PKCE. Kata sandi Google tidak pernah dilihat Automia.
- Izin yang diminta hanya `gmail.send` (mengirim, tidak bisa membaca inbox) dan `calendar.events` (membuat acara).
- Refresh token disimpan terenkripsi (AES-256-GCM) di `local/data/automia.sqlite` dan tidak pernah dikirim ke browser.
- Email dan acara hanya dikirim untuk draf yang sudah disetujui, pada revisi yang sama, setelah konfirmasi.
- Putuskan kapan saja lewat **Tentang > Putuskan** (token dicabut di Google) atau di https://myaccount.google.com/permissions.

## Kalau ada masalah

| Pesan | Penyebab dan solusi |
|---|---|
| Google belum dikonfigurasi | `local/google-client.json` belum ada atau namanya salah. Jalankan ulang `MULAI-AUTOMIA.cmd` setelah menaruh file. |
| redirect_uri_mismatch | Jenis klien bukan Desktop app, atau Automia dibuka lewat `localhost`. Buat klien Desktop app dan buka lewat http://127.0.0.1:4173. |
| Akses diblokir / bukan test user | Tambahkan email tersebut sebagai test user di OAuth consent screen. |
| Izin ... belum diberikan | Saat login, izin Gmail atau Calendar tidak dicentang. Putuskan lalu hubungkan ulang dan centang semuanya. |
| Sambungan Google sudah kedaluwarsa | Dalam mode Testing, Google mencabut refresh token setelah sekitar 7 hari. Hubungkan ulang. |

## Catatan pengujian

Alur ini diuji otomatis dengan server Google tiruan (`node tests/google.mjs`, 16 pemeriksaan) dan di browser dari awal sampai akhir. Pengujian dengan akun Google sungguhan perlu dilakukan setelah kredensial di atas dibuat.
