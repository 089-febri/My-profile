# LAPORAN PERTEMUAN 4
## Database, Migrasi, dan Seed

### 1. Tujuan
Mempelajari integrasi database MySQL dengan backend Node.js menggunakan Prisma ORM, melakukan migrasi struktur database, dan mengisi data awal menggunakan proses seeding.

### 2. Teknologi yang Digunakan
- Node.js
- Express.js
- MySQL 8.0
- Prisma ORM 6.19.3
- Docker
- JavaScript

### 3. Struktur Proyek
```text
lampiran-kode-lengkap/
├── docker-compose.yml
└── backend/
    ├── prisma/
    │   ├── migrations/
    │   ├── schema.prisma
    │   ├── fixtures.json
    │   ├── seed.js
    │   └── seed-data.js
    ├── src/
    │   ├── app.js
    │   ├── db.js
    │   └── server.js
    ├── package.json
    └── .env
```

### 4. Tahapan Pengerjaan
1. Membuat folder proyek backend.
2. Menyiapkan MySQL menggunakan Docker Compose.
3. Mengatur koneksi database melalui file `.env`.
4. Membuat model User, Jadwal, dan Peserta pada Prisma Schema.
5. Menginstal dependensi Node.js dan Prisma.
6. Menjalankan Prisma Client Generate.
7. Membuat migrasi database menggunakan Prisma.
8. Mengisi data awal menggunakan proses seeding.
9. Menjalankan backend Express.
10. Menguji API Health Check melalui browser.

### 5. Hasil Pengujian
API Health Check berhasil diakses melalui:

`http://localhost:3000/api/v1/health`

Respons yang diperoleh:

```json
{
  "status": "ok",
  "database": "connected"
}
```

Hasil tersebut menunjukkan bahwa backend Express berhasil berjalan dan koneksi database MySQL melalui Prisma berhasil dilakukan.

Proses seeding juga berhasil dijalankan dengan data contoh berupa 3 akun, 6 jadwal, dan contoh pendaftaran.

### 6. Kesimpulan
Pada pertemuan ini berhasil dilakukan konfigurasi database MySQL menggunakan Docker, integrasi Prisma ORM dengan backend Node.js, pembuatan migrasi database, serta pengisian data awal menggunakan seeding. Pengujian API Health Check menunjukkan bahwa backend dapat terhubung dengan database.

### 7. Catatan
File `.env` berisi konfigurasi rahasia dan tidak boleh diunggah ke GitHub. Folder `node_modules` juga tidak perlu diunggah.