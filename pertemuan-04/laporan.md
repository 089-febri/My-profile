# LAPORAN PERTEMUAN 4
## DATABASE, MIGRASI, DAN SEED

### 1. Tujuan Praktikum

Praktikum Pertemuan 4 bertujuan untuk mempelajari dan menerapkan integrasi database MySQL dengan backend Node.js menggunakan Prisma ORM. Praktikum ini mencakup proses konfigurasi database, pembuatan struktur tabel melalui migrasi, pengisian data awal menggunakan seeding, serta pengujian koneksi dan konsistensi data.

### 2. Teknologi yang Digunakan

Teknologi dan perangkat yang digunakan dalam praktikum ini meliputi:

1. **Node.js** – Menjalankan aplikasi backend menggunakan JavaScript.
2. **Express.js** – Framework untuk membangun server dan API.
3. **MySQL 8.0** – Sistem manajemen basis data relasional.
4. **Prisma ORM 6.19.3** – Mengelola model, migrasi, dan akses database.
5. **Docker** – Menjalankan database MySQL dalam container.
6. **JavaScript** – Bahasa pemrograman untuk implementasi backend dan proses seeding.
7. **Visual Studio Code** – Editor kode dan terminal untuk pengerjaan praktikum.

### 3. Struktur Proyek

Proyek praktikum disimpan dalam folder `lampiran-kode-lengkap`, sedangkan laporan dan bukti dokumentasi disimpan secara terpisah di folder `pertemuan-04`.

Struktur kode program:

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

Struktur laporan dan dokumentasi:

```text
pertemuan-04/
├── laporan.md
└── dokumentasi/
    ├── 01-docker.png
    ├── 02-migrasi.png
    ├── 03-seed.png
    ├── 04-health-check.png
    ├── 05-database.png
    ├── 06-seed-idempotent.png
    ├── 07-health-check-restart.png
    └── 08-persistensi-database.png
```

### 4. Tahapan Pengerjaan

#### 4.1. Persiapan Database MySQL dengan Docker

Database MySQL 8.0 dijalankan menggunakan Docker Compose. Konfigurasi ini digunakan agar database dapat berjalan dalam container dan tetap menyimpan data melalui Docker Volume.

Database yang digunakan bernama `mikrokredensial`, dengan pemetaan port komputer `3307` ke port MySQL container `3306`.

Container diperiksa menggunakan perintah:

```bash
docker ps
```

Hasil pengujian menunjukkan container `pertemuan-04-mysql` berhasil berjalan dengan status `healthy`.

Bukti: `01-docker.png`.

#### 4.2. Konfigurasi Koneksi Database

Konfigurasi koneksi database disimpan dalam file `.env`. File tersebut berisi pengaturan koneksi database, port aplikasi, dan secret untuk kebutuhan konfigurasi backend.

File `.env` tidak disertakan dalam repositori GitHub karena mengandung informasi konfigurasi yang bersifat rahasia.

#### 4.3. Pembuatan Model Prisma

Struktur database didefinisikan menggunakan Prisma Schema dengan tiga model utama:

- **User**: Menyimpan informasi pengguna, seperti NIM, nama, password hash, dan role.
- **Jadwal**: Menyimpan informasi jadwal kegiatan, judul, dan kapasitas.
- **Peserta**: Menyimpan hubungan antara pengguna dan jadwal yang diikuti.

Relasi antara model User dan Jadwal dikelola melalui model perantara Peserta. Model Peserta juga menggunakan batasan unik gabungan antara `jadwalId` dan `userId` untuk mencegah pendaftaran ganda pada jadwal yang sama.

#### 4.4. Instalasi Dependensi dan Generate Prisma Client

Dependensi proyek dipasang menggunakan:

```bash
npm install
```

Setelah instalasi selesai, Prisma Client dibuat menggunakan:

```bash
npx prisma generate
```

Proses ini menghasilkan Prisma Client yang digunakan backend untuk berkomunikasi dengan database MySQL.

#### 4.5. Migrasi Database

Migrasi digunakan untuk menerapkan struktur tabel berdasarkan model yang telah didefinisikan dalam Prisma Schema.

Perintah yang digunakan:

```bash
npx prisma migrate dev --name init
```

Pemeriksaan status migrasi dilakukan menggunakan:

```bash
npx prisma migrate status
```

Hasil pemeriksaan menunjukkan bahwa migrasi berhasil diterapkan dan struktur database telah sesuai dengan Prisma Schema.

Bukti: `02-migrasi.png`.

#### 4.6. Implementasi Database Seeding

Proses seeding digunakan untuk mengisi database dengan data awal atau data contoh.

Data awal disimpan dalam file `fixtures.json`, sedangkan proses pengolahan data dilakukan melalui `seed-data.js` dan dijalankan menggunakan `seed.js`.

Data yang dimasukkan meliputi:

- 3 akun pengguna.
- 6 data jadwal.
- 2 data pendaftaran peserta.

Password pengguna diproses menggunakan bcryptjs sehingga yang disimpan dalam database adalah password hash, bukan password dalam bentuk teks biasa.

Perintah untuk menjalankan seeding:

```bash
npm run db:seed
```

Hasil proses menunjukkan:

```text
Data fiktif siap: 3 akun, 6 jadwal (ID 1001–1006), dan contoh pendaftaran.
```

Bukti: `03-seed.png`.

#### 4.7. Menjalankan Backend

Backend dijalankan menggunakan perintah:

```bash
npm run dev
```

Server berhasil dijalankan pada alamat:

```text
http://localhost:3000
```

Berkas `server.js` bertugas menginisialisasi aplikasi, menghubungkan Prisma Client ke database, dan menjalankan server Express.

#### 4.8. Pengujian API Health Check

Pengujian dilakukan melalui browser dengan membuka alamat:

```text
http://localhost:3000/api/v1/health
```

Respons yang diperoleh:

```json
{
  "status": "ok",
  "database": "connected"
}
```

Respons tersebut menunjukkan bahwa server backend berjalan dan pemeriksaan koneksi database berhasil dilakukan.

Bukti: `04-health-check.png`.

### 5. Hasil Pengujian

#### 5.1. Verifikasi Jumlah Data Database

Verifikasi dilakukan menggunakan query SQL untuk menghitung jumlah data pada masing-masing tabel.

```sql
SELECT 'User' AS Tabel, COUNT(*) AS Jumlah FROM `User`
UNION ALL
SELECT 'Jadwal', COUNT(*) FROM `Jadwal`
UNION ALL
SELECT 'Peserta', COUNT(*) FROM `Peserta`;
```

Hasil pengujian:

| Nama Tabel | Jumlah Data |
|---|---:|
| User | 3 |
| Jadwal | 6 |
| Peserta | 2 |
| **Total** | **11** |

Hasil tersebut menunjukkan bahwa proses seeding berhasil memasukkan data sesuai dengan data contoh yang telah disiapkan.

Bukti: `05-database.png`.

#### 5.2. Pengujian Idempotensi Seed

Pengujian idempotensi dilakukan dengan menjalankan proses seeding sebanyak dua kali.

Perintah yang digunakan:

```bash
npm run db:seed
```

Setelah proses seeding kedua selesai, jumlah data diperiksa kembali menggunakan query SQL.

Hasil pengujian tetap menunjukkan:

- User: 3 data.
- Jadwal: 6 data.
- Peserta: 2 data.

Jumlah data tidak bertambah setelah proses seeding diulang. Hal ini menunjukkan bahwa mekanisme seeding telah dirancang agar tidak membuat data duplikat pada proses pengulangan.

Bukti: `06-seed-idempotent.png`.

#### 5.3. Pengujian Backend Setelah Restart

Backend dihentikan dan dijalankan kembali menggunakan:

```