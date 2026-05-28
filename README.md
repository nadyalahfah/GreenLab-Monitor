# GreenLab Monitor

**GreenLab Monitor** adalah dashboard web modern untuk membantu asisten laboratorium dan mahasiswa memantau penggunaan energi di Laboratorium Teknik Informatika secara sederhana, visual, dan mudah dipahami.

Dashboard ini dibuat untuk mendukung budaya hemat energi melalui monitoring perangkat, deteksi potensi pemborosan listrik, checklist harian, laporan dampak, dan rekomendasi penghematan berbasis data.

## Fitur Utama

- Sidebar navigasi untuk akses cepat ke setiap bagian dashboard.
- Header dengan tanggal hari ini dan status lab aktif/tidak aktif.
- Overview cards untuk ringkasan energi, perangkat aktif, emisi, skor energi baik, dan kepatuhan checklist.
- Alert notification untuk critical alert, warning, reminder, dan pencapaian positif.
- Grafik konsumsi energi harian selama 7 hari.
- Grafik distribusi konsumsi energi berdasarkan jenis perangkat.
- Tabel monitoring perangkat dengan badge status.
- Jadwal lab SEM GENAP 2025/2026 dan deteksi potensi pemborosan.
- Checklist Energi Baik dengan perhitungan skor otomatis.
- Laporan dampak penghematan energi dan emisi.
- Leaderboard kelas/kelompok praktikum hemat energi.
- Panel rekomendasi sistem.
- Form input data harian untuk pengembangan ke database.
- Skema database MySQL awal.

## Teknologi

- HTML5
- CSS3
- JavaScript
- Chart.js
- Lucide Icons
- MySQL schema

## Cara Menjalankan

1. Clone repository ini:

```bash
git clone https://github.com/nadyalahfah/GreenLab-Monitor.git
```

2. Masuk ke folder project:

```bash
cd GreenLab-Monitor
```

3. Buka file `index.html` di browser.

Dashboard masih berupa web statis, jadi tidak perlu menjalankan server atau XAMPP untuk melihat tampilannya.

## Struktur File

```text
GreenLab-Monitor/
├── index.html
├── styles.css
├── script.js
├── database-schema.sql
└── README.md
```

## Integrasi MySQL

Project ini sudah menyediakan file `database-schema.sql` sebagai rancangan awal database.

Cara import ke MySQL Workbench:

1. Buka MySQL Workbench.
2. Pilih koneksi database lokal.
3. Pilih `File > Open SQL Script`.
4. Buka file `database-schema.sql`.
5. Jalankan script.

Database yang dibuat:

```sql
greenlab_monitor
```

## Formula Perhitungan Energi

```text
Energi listrik = Daya perangkat x Durasi pemakaian / 1000
```

Contoh:

```text
PC 150 watt digunakan selama 3 jam
150 x 3 / 1000 = 0.45 kWh
```

## Catatan Pengembangan

Saat ini data dashboard masih menggunakan data dummy di `script.js`. Agar data dapat disimpan ke MySQL, project perlu dikembangkan dengan backend seperti PHP, Laravel, Node.js/Express, atau Python Flask.

Pengembangan berikutnya dapat mencakup:

- Login asisten laboratorium.
- CRUD data perangkat.
- Penyimpanan form input harian ke MySQL.
- Export laporan ke PDF atau Excel.
- Upload dokumentasi foto ke server.
- Dashboard admin untuk mengelola jadwal lab.

## Nilai yang Diangkat

- Sustainability
- Collaboration
- Empowerment
- Real impact
- Energy awareness
