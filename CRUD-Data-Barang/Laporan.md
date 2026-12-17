# LAPORAN PRAKTIKUM PERTEMUAN 5
## CRUD, VALIDASI, DAN ERROR HANDLING

### 1. Identitas Praktikum

- **Nama:** M.FEBRI DWIDANASAPUTRA
- **NIM:** 2024520089
- **Mata Kuliah:** Praktikum Pemrograman Backend
- **Pertemuan:** 5
- **Materi:** CRUD, Validasi, dan Error Handling

### 2. Tujuan Praktikum

Praktikum ini bertujuan untuk memahami dan menerapkan operasi CRUD (Create, Read, Update, Delete) pada data jadwal menggunakan Express.js dan Prisma. Selain itu, praktikum ini mempelajari validasi input menggunakan Zod, pengelolaan autentikasi dan hak akses, serta penanganan error agar API memberikan respons HTTP yang konsisten.

### 3. Dasar Teori

**3.1 CRUD**

CRUD merupakan empat operasi dasar dalam pengelolaan data:

- Create: menambahkan data baru.
- Read: membaca atau menampilkan data.
- Update: mengubah data yang sudah tersimpan.
- Delete: menghapus data.

**3.2 Validasi Input**

Validasi input merupakan proses pemeriksaan data sebelum diproses oleh aplikasi. Pada praktikum ini digunakan Zod untuk memastikan data yang dikirimkan pengguna sesuai dengan aturan yang ditentukan.

**3.3 Error Handling**

Error handling merupakan mekanisme untuk menangani kesalahan selama aplikasi berjalan. Penanganan error yang konsisten membantu pengguna memahami penyebab kegagalan dan mencegah informasi internal server ditampilkan secara langsung.

**3.4 HTTP Status Code**

Beberapa kode status HTTP yang digunakan:

| Status | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 204 | Data berhasil dihapus tanpa response body |
| 400 | Input tidak valid |
| 401 | Belum terautentikasi |
| 403 | Tidak memiliki hak akses |
| 404 | Data atau endpoint tidak ditemukan |
| 409 | Terjadi konflik data |
| 500 | Kesalahan internal server |

### 4. Implementasi Praktikum

**4.1 Pembuatan Aplikasi Express**

File `backend/src/app.js` digunakan untuk membuat aplikasi Express, memasang middleware, mengatur router API, serta menghubungkan proses autentikasi dan operasi database.

**4.2 Validasi Menggunakan Zod**

Validasi jadwal menggunakan aturan berikut:

- Judul wajib berupa teks.
- Judul minimal 3 karakter dan maksimal 120 karakter.
- Kapasitas wajib berupa bilangan bulat.
- Kapasitas minimal 1 dan maksimal 500.
- Field tambahan yang tidak diperbolehkan akan ditolak.

Validasi ID memastikan nilai berupa bilangan bulat positif sesuai rentang kolom database.

**4.3 Operasi CRUD Jadwal**

Endpoint yang digunakan:

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/v1/jadwal` | Menampilkan daftar jadwal |
| GET | `/api/v1/jadwal/:id` | Menampilkan detail jadwal |
| POST | `/api/v1/jadwal` | Menambahkan jadwal |
| PUT | `/api/v1/jadwal/:id` | Mengubah jadwal |
| DELETE | `/api/v1/jadwal/:id` | Menghapus jadwal |

Operasi penambahan, perubahan, dan penghapusan jadwal membutuhkan autentikasi serta hak akses ADMIN.

**4.4 Penanganan Error**

File `backend/src/errors.js` berisi class `HttpError`, fungsi `asyncRoute`, dan middleware `errorHandler`.

Fungsi tersebut menangani kesalahan validasi, konflik data, data yang tidak ditemukan, dan kesalahan internal server. Dengan demikian, respons API dapat disampaikan dalam format JSON yang konsisten.

### 5. Cara Menjalankan Program

Backend dijalankan pada port 3000 dengan database MySQL lokal port 3307 sesuai panduan praktikum.

Perintah demonstrasi yang diberikan dalam modul:

```bash
node lampiran-kode-lengkap/scripts/demo.mjs
```

Sebelum menjalankan demonstrasi, pastikan database sudah tersedia, migrasi dan seed telah dijalankan, serta backend aktif sesuai panduan setup.

### 6. Hasil Pengujian

Pengujian berikut merupakan skenario yang ditentukan dalam modul. Hasil aktual perlu diisi setelah program benar-benar dijalankan.

| No. | Skenario | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Login dengan akun valid | HTTP 200 | Belum diuji |
| 2 | Menambahkan jadwal | HTTP 201 | Belum diuji |
| 3 | Membaca jadwal | HTTP 200 | Belum diuji |
| 4 | Mengubah jadwal | HTTP 200 | Belum diuji |
| 5 | Menghapus jadwal | HTTP 204 | Belum diuji |
| 6 | Membaca jadwal setelah dihapus | HTTP 404 | Belum diuji |
| 7 | Mengirim kapasitas tidak valid | HTTP 400 | Belum diuji |
| 8 | Mengakses data yang tidak tersedia | HTTP 404 | Belum diuji |

**Catatan:** Tabel ini belum merupakan bukti bahwa pengujian telah berhasil. Status aktual dan screenshot perlu ditambahkan setelah demonstrasi dijalankan.

### 7. Jawaban Pertanyaan Penjelasan Kode

**1. Dari mana input fitur ini berasal, dan di file mana input tersebut diperiksa?**

Input berasal dari request HTTP yang dikirim oleh client melalui URL, query parameter, dan request body dalam format JSON. Pemeriksaan input dilakukan di `backend/src/app.js` menggunakan skema Zod, seperti `idSchema`, `jadwalSchema`, dan `querySchema`.

**2. Fungsi mana yang mengubah data atau state, dan kapan respons ditampilkan kepada pengguna?**

Perubahan data dilakukan melalui operasi Prisma seperti `db.jadwal.create()`, fungsi `ubahJadwal()`, dan `db.jadwal.delete()`. Respons dikirim setelah operasi database berhasil dijalankan. Contohnya, POST jadwal mengirim HTTP 201 setelah data berhasil dibuat.

**3. Apa yang terjadi jika request gagal sebelum penyimpanan dan sesudah penyimpanan? Gunakan satu fungsi konkret dari source di atas.**

Contohnya pada proses penambahan jadwal melalui `db.jadwal.create()`. Jika validasi Zod gagal sebelum proses penyimpanan, request dihentikan dan server mengirim HTTP 400. Jika proses penyimpanan berhasil, server mengirim HTTP 201. Apabila terjadi kegagalan database, error diteruskan ke middleware `errorHandler` untuk menghasilkan respons yang sesuai.

### 8. Kesimpulan

Berdasarkan materi praktikum, CRUD merupakan operasi dasar dalam pengelolaan data melalui API. Validasi menggunakan Zod berfungsi memastikan input sesuai aturan sebelum diproses. Sementara itu, error handling membantu aplikasi memberikan respons yang konsisten terhadap berbagai kondisi kegagalan.

Penerapan autentikasi dan otorisasi juga penting untuk membatasi operasi perubahan data hanya kepada pengguna yang memiliki hak akses. Dengan memahami materi ini, diharapkan mahasiswa mampu membangun API yang lebih terstruktur, aman, dan mudah diuji.

---

**Akhir Laporan Praktikum Pertemuan 5**
