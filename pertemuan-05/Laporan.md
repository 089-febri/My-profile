# LAPORAN PRAKTIKUM PERTEMUAN 5
## CRUD, VALIDASI, DAN ERROR HANDLING

### 1. Identitas Praktikum

- **Nama:** M.FEBRI DWIDANASAPUTRA
- **NIM:** 2024520089
- **Mata Kuliah:** Praktikum Pemrograman Backend
- **Pertemuan:** 5
- **Materi:** CRUD, Validasi, dan Error Handling

### 2. Tujuan Praktikum

1. Memahami operasi CRUD pada data jadwal.
2. Mengimplementasikan validasi input menggunakan Zod.
3. Memahami autentikasi dan otorisasi pengguna.
4. Menerapkan error handling pada aplikasi Express.js.
5. Menguji API menggunakan berbagai skenario berhasil dan gagal.

### 3. Dasar Teori

**3.1 CRUD**

CRUD merupakan empat operasi utama dalam pengelolaan data, yaitu Create, Read, Update, dan Delete.

**3.2 Validasi Input**

Validasi input merupakan proses pemeriksaan data sebelum diproses oleh aplikasi. Praktikum ini menggunakan Zod untuk memastikan data sesuai dengan ketentuan yang telah ditentukan.

**3.3 Error Handling**

Error handling merupakan mekanisme untuk menangani kesalahan dalam aplikasi agar server dapat memberikan respons yang konsisten dan mudah dipahami.

**3.4 HTTP Status Code**

| Status | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 204 | Data berhasil dihapus |
| 400 | Input tidak valid |
| 401 | Belum terautentikasi |
| 403 | Tidak memiliki hak akses |
| 404 | Data tidak ditemukan |
| 409 | Terjadi konflik data |
| 500 | Kesalahan internal server |

### 4. Implementasi Praktikum

**4.1 Pembuatan Aplikasi Express**

File `backend/src/app.js` digunakan untuk mengatur aplikasi Express, middleware, routing API, autentikasi, dan operasi database.

**4.2 Validasi Menggunakan Zod**

Validasi jadwal dilakukan dengan ketentuan:
- Judul minimal 3 karakter.
- Judul maksimal 120 karakter.
- Kapasitas berupa bilangan bulat.
- Kapasitas minimal 1 dan maksimal 500.
- Field tambahan yang tidak diperbolehkan akan ditolak.

Validasi ID juga dilakukan untuk memastikan ID berupa bilangan bulat positif.

**4.3 Implementasi CRUD**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/v1/jadwal` | Menampilkan daftar jadwal |
| GET | `/api/v1/jadwal/:id` | Menampilkan detail jadwal |
| POST | `/api/v1/jadwal` | Menambahkan jadwal |
| PUT | `/api/v1/jadwal/:id` | Mengubah jadwal |
| DELETE | `/api/v1/jadwal/:id` | Menghapus jadwal |

Operasi penambahan, perubahan, dan penghapusan jadwal dilindungi autentikasi serta hak akses ADMIN.

**4.4 Error Handling**

File `backend/src/errors.js` mengatur penanganan kesalahan menggunakan `HttpError`, `asyncRoute`, dan `errorHandler`.

Middleware tersebut menangani kesalahan validasi, konflik data, data yang tidak ditemukan, dan kesalahan internal server.

### 5. Cara Menjalankan Program

Sebelum menjalankan program, database MySQL harus tersedia, migrasi dan seed sudah dijalankan, serta backend aktif pada port 3000.

Perintah demonstrasi:

```bash
node lampiran-kode-lengkap/scripts/demo.mjs
```

Perintah tersebut digunakan untuk menjalankan rangkaian pengujian login dan operasi CRUD.

### 6. Hasil Pengujian

Tabel berikut berisi target hasil pengujian berdasarkan kontrak modul. Hasil aktual perlu dicocokkan dengan output demonstrasi.

| No. | Skenario Pengujian | Status yang Diharapkan |
|---|---|---|
| 1 | Login menggunakan akun valid | 200 |
| 2 | Menambahkan jadwal baru | 201 |
| 3 | Membaca data jadwal | 200 |
| 4 | Mengubah data jadwal | 200 |
| 5 | Menghapus data jadwal | 204 |
| 6 | Membaca jadwal setelah dihapus | 404 |
| 7 | Mengirim kapasitas 0 | 400 |
| 8 | Mengirim kapasitas 501 | 400 |
| 9 | Mengirim kapasitas pecahan | 400 |
| 10 | Mengirim kapasitas berupa string | 400 |
| 11 | Mengirim ID yang tidak valid | 400 |
| 12 | Mengakses jadwal yang tidak ditemukan | 404 |

**Kriteria keberhasilan:** Pengujian dinyatakan berhasil apabila setiap skenario menghasilkan status HTTP sesuai ketentuan dan tidak ditemukan kegagalan yang belum ditangani.

### 7. Jawaban Pertanyaan Penjelasan Kode

**1. Dari mana input fitur ini berasal, dan di file mana input tersebut diperiksa?**

Input berasal dari request HTTP yang dikirimkan client melalui URL, query parameter, dan request body JSON. Pemeriksaan dilakukan di `backend/src/app.js` menggunakan skema Zod, seperti `idSchema`, `jadwalSchema`, dan `querySchema`.

**2. Fungsi mana yang mengubah data atau state, dan kapan respons ditampilkan kepada pengguna?**

Perubahan data dilakukan menggunakan operasi Prisma seperti `db.jadwal.create()`, fungsi `ubahJadwal()`, dan `db.jadwal.delete()`. Respons dikirim setelah operasi database berhasil dijalankan. Contohnya, operasi POST memberikan status HTTP 201 setelah jadwal berhasil dibuat.

**3. Apa yang terjadi jika request gagal sebelum penyimpanan dan sesudah penyimpanan?**

Jika validasi gagal sebelum penyimpanan, proses dihentikan dan server mengirimkan respons HTTP 400. Jika penyimpanan berhasil, server mengirimkan respons sesuai operasi, misalnya HTTP 201 untuk penambahan data. Jika terjadi kesalahan database, error diteruskan ke middleware `errorHandler` untuk diproses sesuai jenis kesalahannya.

### 8. Kesimpulan

Praktikum Pertemuan 5 membahas penerapan operasi CRUD, validasi input, autentikasi, otorisasi, dan error handling pada aplikasi backend menggunakan Express.js.

Validasi Zod membantu memastikan data yang diterima sesuai aturan. Operasi Prisma digunakan untuk mengelola data pada database, sedangkan middleware error handling memastikan kesalahan dapat ditangani secara konsisten.

Melalui praktikum ini, mahasiswa mempelajari bagaimana membangun API yang terstruktur, memiliki validasi data, serta memberikan respons HTTP sesuai kondisi request.

---

**Akhir Laporan Praktikum Pertemuan 5**
