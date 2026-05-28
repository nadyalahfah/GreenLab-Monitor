CREATE DATABASE IF NOT EXISTS greenlab_monitor;
USE greenlab_monitor;

CREATE TABLE labs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_lab VARCHAR(10) NOT NULL UNIQUE,
  nama_lab VARCHAR(100) NOT NULL,
  jumlah_pc_utama INT NOT NULL DEFAULT 1,
  jumlah_pc_praktikan INT NOT NULL DEFAULT 24,
  jumlah_ac INT NOT NULL DEFAULT 3,
  jumlah_proyektor INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE devices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lab_id INT NOT NULL,
  nama_perangkat VARCHAR(100) NOT NULL,
  jenis ENUM('PC', 'AC', 'PROYEKTOR', 'LAMPU') NOT NULL,
  lokasi VARCHAR(100),
  daya_watt DECIMAL(8,2) NOT NULL,
  status ENUM('Menyala', 'Mati') NOT NULL DEFAULT 'Mati',
  kondisi ENUM('Aman', 'Perlu Cek', 'Boros', 'Mati') NOT NULL DEFAULT 'Aman',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lab_id) REFERENCES labs(id)
);

CREATE TABLE lab_schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lab_id INT NOT NULL,
  semester VARCHAR(30) NOT NULL,
  hari ENUM('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu') NOT NULL,
  jam_mulai TIME NOT NULL,
  jam_selesai TIME NOT NULL,
  nama_praktikum VARCHAR(120) NOT NULL,
  kelas VARCHAR(40) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (lab_id) REFERENCES labs(id)
);

CREATE TABLE daily_inputs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  lab_id INT NOT NULL,
  nama_asisten VARCHAR(120) NOT NULL,
  nama_kegiatan VARCHAR(150) NOT NULL,
  jumlah_pc_digunakan INT NOT NULL DEFAULT 0,
  durasi_pc_jam DECIMAL(5,2) NOT NULL DEFAULT 0,
  status_ac ENUM('Menyala', 'Mati') NOT NULL,
  durasi_ac_jam DECIMAL(5,2) NOT NULL DEFAULT 0,
  status_proyektor ENUM('Menyala', 'Mati') NOT NULL,
  durasi_proyektor_jam DECIMAL(5,2) NOT NULL DEFAULT 0,
  status_lampu ENUM('Menyala', 'Mati') NOT NULL,
  durasi_lampu_jam DECIMAL(5,2) NOT NULL DEFAULT 0,
  catatan TEXT,
  dokumentasi_foto VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lab_id) REFERENCES labs(id)
);

CREATE TABLE energy_readings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  daily_input_id INT NOT NULL,
  device_id INT NOT NULL,
  durasi_jam DECIMAL(5,2) NOT NULL,
  energi_kwh DECIMAL(8,2) NOT NULL,
  potensi_terbuang_kwh DECIMAL(8,2) NOT NULL DEFAULT 0,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (daily_input_id) REFERENCES daily_inputs(id),
  FOREIGN KEY (device_id) REFERENCES devices(id)
);

CREATE TABLE checklist_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  daily_input_id INT NOT NULL,
  pc_dimatikan BOOLEAN NOT NULL DEFAULT FALSE,
  proyektor_dimatikan BOOLEAN NOT NULL DEFAULT FALSE,
  ac_dimatikan BOOLEAN NOT NULL DEFAULT FALSE,
  lampu_dimatikan BOOLEAN NOT NULL DEFAULT FALSE,
  pengecekan_akhir BOOLEAN NOT NULL DEFAULT FALSE,
  mahasiswa_diingatkan BOOLEAN NOT NULL DEFAULT FALSE,
  ruangan_aman BOOLEAN NOT NULL DEFAULT FALSE,
  skor_energi_baik INT NOT NULL DEFAULT 0,
  status_kepatuhan VARCHAR(40) NOT NULL,
  rekomendasi TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (daily_input_id) REFERENCES daily_inputs(id)
);

CREATE TABLE alerts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lab_id INT NOT NULL,
  tipe ENUM('Critical', 'Warning', 'Reminder', 'Positive') NOT NULL,
  pesan VARCHAR(255) NOT NULL,
  status ENUM('Aktif', 'Selesai') NOT NULL DEFAULT 'Aktif',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lab_id) REFERENCES labs(id)
);

CREATE TABLE impact_reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  periode_mulai DATE NOT NULL,
  periode_selesai DATE NOT NULL,
  penghematan_kwh DECIMAL(8,2) NOT NULL,
  pengurangan_emisi_kg DECIMAL(8,2) NOT NULL,
  mahasiswa_terdampak INT NOT NULL,
  sesi_termonitor INT NOT NULL,
  perangkat_dipantau INT NOT NULL,
  kepatuhan_checklist DECIMAL(5,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leaderboard_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  periode VARCHAR(50) NOT NULL,
  kelas_kelompok VARCHAR(120) NOT NULL,
  skor_energi_baik INT NOT NULL,
  kepatuhan_checklist DECIMAL(5,2) NOT NULL,
  catatan VARCHAR(150),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO labs (kode_lab, nama_lab) VALUES
('A', 'Laboratorium A'),
('B', 'Laboratorium B'),
('C', 'Laboratorium C'),
('E', 'Laboratorium E');

INSERT INTO devices (lab_id, nama_perangkat, jenis, lokasi, daya_watt, status, kondisi) VALUES
(1, 'PC-01', 'PC', 'Baris A', 150, 'Menyala', 'Aman'),
(1, 'PC-02', 'PC', 'Baris A', 150, 'Mati', 'Mati'),
(1, 'AC-01', 'AC', 'Depan', 800, 'Menyala', 'Boros'),
(1, 'Proyektor', 'PROYEKTOR', 'Depan', 300, 'Menyala', 'Perlu Cek'),
(1, 'Lampu Lab', 'LAMPU', 'Tengah', 200, 'Menyala', 'Aman');

INSERT INTO lab_schedules (lab_id, semester, hari, jam_mulai, jam_selesai, nama_praktikum, kelas) VALUES
(1, 'SEM GENAP 2025/2026', 'Senin', '08:00:00', '10:00:00', 'JARKOM', 'B1'),
(2, 'SEM GENAP 2025/2026', 'Senin', '08:00:00', '10:00:00', 'PJK', 'A1'),
(3, 'SEM GENAP 2025/2026', 'Senin', '08:00:00', '10:00:00', 'KRIPTO', 'B2'),
(4, 'SEM GENAP 2025/2026', 'Senin', '08:00:00', '10:00:00', 'AI', 'B1'),
(1, 'SEM GENAP 2025/2026', 'Senin', '10:30:00', '12:30:00', 'JARKOM', 'A2'),
(2, 'SEM GENAP 2025/2026', 'Senin', '10:30:00', '12:30:00', 'SIM', 'A1'),
(3, 'SEM GENAP 2025/2026', 'Senin', '10:30:00', '12:30:00', 'PJK', 'A2'),
(4, 'SEM GENAP 2025/2026', 'Senin', '10:30:00', '12:30:00', 'AI', 'B2');

INSERT INTO impact_reports (
  periode_mulai,
  periode_selesai,
  penghematan_kwh,
  pengurangan_emisi_kg,
  mahasiswa_terdampak,
  sesi_termonitor,
  perangkat_dipantau,
  kepatuhan_checklist
) VALUES ('2026-05-18', '2026-05-24', 18.6, 14.8, 120, 15, 25, 88.00);

INSERT INTO leaderboard_records (periode, kelas_kelompok, skor_energi_baik, kepatuhan_checklist, catatan) VALUES
('Minggu 4 Mei 2026', 'Praktikum PTI A', 95, 100.00, 'Sangat baik'),
('Minggu 4 Mei 2026', 'Praktikum Kriptografi B', 89, 92.00, 'Baik'),
('Minggu 4 Mei 2026', 'Praktikum Statistik C', 84, 88.00, 'Baik');
