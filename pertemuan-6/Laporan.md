# LAPORAN PRAKTIKUM PERTEMUAN 6
# RELASI DAN TRANSAKSI PESERTA

## 1. Tujuan Praktikum

Praktikum Pertemuan 6 bertujuan untuk memahami penerapan relasi antartabel menggunakan Prisma ORM serta penggunaan transaksi database untuk menjaga konsistensi data ketika beberapa pengguna melakukan pendaftaran secara bersamaan.

Tujuan khusus praktikum ini adalah:

1. Membuat relasi antara tabel User, Jadwal, dan Peserta.
2. Mengimplementasikan pendaftaran mahasiswa ke dalam jadwal.
3. Mencegah mahasiswa melakukan pendaftaran ganda.
4. Membatasi jumlah peserta berdasarkan kapasitas jadwal.
5. Menerapkan transaksi dengan tingkat isolasi Serializable.
6. Menguji API menggunakan Postman dan pengujian otomatis.

## 2. Alat dan Bahan

Perangkat dan teknologi yang digunakan:

| No. | Alat/Teknologi | Kegunaan |
|---|---|---|
| 1 | Visual Studio Code | Editor kode program |
| 2 | Node.js | Menjalankan backend |
| 3 | Express.js | Membuat REST API |
| 4 | Prisma ORM 6.19.1 | Mengelola database |
| 5 | MySQL XAMPP | Database |
| 6 | Postman | Pengujian API |
| 7 | JavaScript | Bahasa pemrograman |

Konfigurasi database yang digunakan:

- Nama database: `pertemuan6`
- Host: `localhost`
- Port MySQL: `3306`
- Username: `root`
- Password: kosong
- Port backend: `3000`

Catatan: Modul praktikum menyebutkan port MySQL 3307, tetapi implementasi pada komputer praktikan menggunakan port 3306 sesuai konfigurasi XAMPP yang berhasil dijalankan.

## 3. Perancangan Database dan Relasi

Database yang dibuat bernama `pertemuan6` dan terdiri dari tiga tabel utama.

### 3.1 Tabel User

Tabel User digunakan untuk menyimpan informasi pengguna, termasuk mahasiswa dan administrator.

Atribut:
- id
- nim
- nama
- passwordHash
- role

NIM dibuat unik agar tidak terdapat dua pengguna dengan NIM yang sama.

### 3.2 Tabel Jadwal

Tabel Jadwal digunakan untuk menyimpan informasi kelas atau kegiatan yang dapat diikuti mahasiswa.

Atribut:
- id
- judul
- kapasitas
- createdAt

Atribut kapasitas digunakan untuk membatasi jumlah mahasiswa yang dapat mendaftar.

### 3.3 Tabel Peserta

Tabel Peserta digunakan sebagai tabel penghubung antara User dan Jadwal.

Atribut:
- id
- jadwalId
- userId

Tabel ini memiliki relasi dengan tabel User dan Jadwal menggunakan foreign key.

### 3.4 Relasi Antartabel

Relasi database yang diterapkan:

1. User memiliki relasi one-to-many dengan Peserta.
2. Jadwal memiliki relasi one-to-many dengan Peserta.
3. Peserta menghubungkan satu mahasiswa dengan satu jadwal.

Constraint yang digunakan:

- `@@unique([jadwalId, userId])` untuk mencegah pendaftaran ganda.
- `@@index([userId])` untuk membantu pencarian berdasarkan pengguna.
- `onDelete: Cascade` untuk menghapus data peserta ketika pengguna atau jadwal terkait dihapus.

## 4. Implementasi Prisma ORM

Prisma digunakan sebagai ORM untuk menghubungkan aplikasi Node.js dengan database MySQL.

Konfigurasi schema berada pada:

`prisma/schema.prisma`

Model yang digunakan adalah User, Jadwal, dan Peserta.

Migrasi database dilakukan menggunakan perintah:

```bash
npx prisma migrate dev --name init
```

Perintah tersebut berhasil dijalankan dan menghasilkan tabel database sesuai schema.

Selanjutnya dilakukan pengisian data awal menggunakan:

```bash
npm run seed
```

Hasil seeding:
- 3 akun pengguna.
- 6 jadwal.
- 2 pendaftaran awal.

## 5. Implementasi Backend Express

Backend dibuat menggunakan Express.js dan dijalankan pada port 3000.

File utama:

`index.js`

Backend menggunakan Prisma Client untuk melakukan operasi database.

### 5.1 API Halaman Utama

Endpoint:

```http
GET http://localhost:3000/
```

Endpoint ini digunakan untuk memastikan backend berjalan.

Respons berhasil:

```json
{
  "message": "Backend API Pendaftaran Peserta berjalan!"
}
```

### 5.2 API Menampilkan Jadwal

Endpoint:

```http
GET http://localhost:3000/jadwal
```

Endpoint mengambil seluruh data jadwal dan jumlah peserta yang sudah terdaftar menggunakan `_count`.

Hasilnya berupa informasi ID jadwal, judul, kapasitas, waktu pembuatan, dan jumlah peserta.

### 5.3 API Pendaftaran Peserta

Endpoint:

```http
POST http://localhost:3000/peserta
```

Contoh request:

```json
{
  "jadwalId": 3,
  "userId": 2
}
```

Jika pendaftaran berhasil, server mengembalikan HTTP 201.

Jika mahasiswa sudah terdaftar, server mengembalikan HTTP 409.

Jika data ID tidak valid, server mengembalikan HTTP 400.

### 5.4 API Menampilkan Daftar Peserta

Endpoint:

```http
GET http://localhost:3000/peserta
```

Endpoint ini menampilkan data pendaftaran beserta informasi NIM, nama mahasiswa, dan judul jadwal.

Data diambil dengan menggunakan relasi Prisma melalui `include`.

## 6. Implementasi Transaksi Serializable

Transaksi Serializable digunakan untuk menjaga konsistensi data ketika beberapa mahasiswa melakukan pendaftaran secara bersamaan.

Pada implementasi proyek, proses pendaftaran dilakukan dalam satu transaksi yang mencakup:

1. Memeriksa keberadaan jadwal.
2. Memeriksa keberadaan mahasiswa.
3. Memeriksa apakah mahasiswa sudah terdaftar.
4. Menghitung jumlah peserta.
5. Membandingkan jumlah peserta dengan kapasitas.
6. Menyimpan pendaftaran apabila seluruh pemeriksaan berhasil.

Penggunaan tingkat isolasi Serializable diterapkan melalui:

```javascript
{
  isolationLevel:
    Prisma.TransactionIsolationLevel.Serializable
}
```

Apabila terjadi konflik transaksi dengan kode Prisma `P2034`, server mengembalikan HTTP 409 dengan pesan:

```json
{
  "message": "Transaksi bentrok. Silakan coba pendaftaran kembali."
}
```

Dengan demikian, sistem dapat mencegah jumlah peserta melebihi kapasitas akibat pendaftaran bersamaan.

Catatan: Implementasi saat pengujian belum menggunakan mekanisme retry otomatis maksimal tiga kali sebagaimana contoh pada modul dosen.

## 7. Hasil Pengujian

Pengujian dilakukan menggunakan Postman dan script Node.js.

### 7.1 Pengujian API

| No. | Kasus Pengujian | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| 1 | GET halaman utama | HTTP 200 | HTTP 200 | Berhasil |
| 2 | GET daftar jadwal | HTTP 200 | HTTP 200 | Berhasil |
| 3 | GET daftar peserta | HTTP 200 | HTTP 200 | Berhasil |
| 4 | POST data tidak valid | HTTP 400 | HTTP 400 | Berhasil |
| 5 | POST pendaftaran duplikat | HTTP 409 | HTTP 409 | Berhasil |

Script pengujian dibuat pada file:

`test-api.js`

Perintah menjalankan:

```bash
node test-api.js
```

Hasil aktual:

```text
=== MULAI PENGUJIAN API ===

[BERHASIL] GET halaman utama - HTTP 200
[BERHASIL] GET daftar jadwal - HTTP 200
[BERHASIL] GET daftar peserta - HTTP 200
[BERHASIL] POST data tidak valid - HTTP 400
[BERHASIL] POST pendaftaran duplikat - HTTP 409

=== HASIL PENGUJIAN ===
Berhasil: 5/5
Gagal: 0/5
```

Kesimpulan pengujian API: seluruh lima kasus pengujian berhasil.

### 7.2 Pengujian Transaksi Bersamaan

Pengujian dilakukan menggunakan file:

`test-serializable.js`

Jadwal yang digunakan adalah jadwal ID 4, yaitu Kecerdasan Buatan.

Kapasitas jadwal sementara diubah menjadi satu peserta. Kemudian dua mahasiswa mencoba mendaftar secara bersamaan.

Hasil aktual:

```text
Memulai dua pendaftaran secara bersamaan...

Respons mahasiswa 1: 409
{
  message: 'Transaksi bentrok. Silakan coba pendaftaran kembali.'
}

Respons mahasiswa 2: 201
{
  message: 'Pendaftaran berhasil.',
  data: {
    id: 5,
    jadwalId: 4,
    userId: 3
  }
}

Total peserta setelah pengujian: 1
Kapasitas jadwal: 1
```

Hasil tersebut menunjukkan bahwa satu pendaftaran berhasil dan satu pendaftaran ditolak akibat konflik transaksi.

Jumlah peserta tetap satu sehingga tidak melampaui kapasitas.

Setelah pengujian, script mengembalikan kapasitas jadwal menjadi tiga.

### 7.3 Kondisi Data Akhir

Hasil pemeriksaan API GET `/jadwal`:

| ID | Nama Jadwal | Kapasitas | Jumlah Peserta |
|---|---|---:|---:|
| 1 | Pemrograman Web | 2 | 2 |
| 2 | Basis Data | 3 | 1 |
| 3 | Pemrograman Mobile | 2 | 1 |
| 4 | Kecerdasan Buatan | 3 | 1 |
| 5 | Jaringan Komputer | 2 | 0 |
| 6 | Rekayasa Perangkat Lunak | 3 | 0 |

Jumlah pendaftaran akhir yang tercatat adalah lima data.

## 8. Analisis dan Pembahasan

Berdasarkan hasil implementasi dan pengujian, relasi antartabel berhasil diterapkan menggunakan Prisma ORM.

Relasi antara User, Jadwal, dan Peserta memungkinkan sistem menyimpan data pendaftaran secara terstruktur.

Constraint unik pada kombinasi jadwalId dan userId membantu mencegah mahasiswa melakukan pendaftaran ganda pada jadwal yang sama.

Penerapan transaksi Serializable memberikan perlindungan terhadap konflik ketika dua mahasiswa mencoba mendapatkan kapasitas kelas yang terbatas secara bersamaan.

Pengujian menggunakan dua request secara bersamaan menunjukkan bahwa sistem tidak mengizinkan jumlah peserta melampaui kapasitas.

Selain itu, pengujian otomatis menggunakan Node.js berhasil menjalankan lima skenario API dengan hasil seluruhnya sesuai harapan.

### 8.1 Keterbatasan Implementasi

Beberapa fitur yang tercantum pada modul belum diselesaikan dalam implementasi ini, yaitu:

1. Retry otomatis transaksi maksimal tiga kali ketika terjadi konflik P2034.
2. Endpoint pembatalan pendaftaran mahasiswa.
3. Endpoint perubahan kapasitas jadwal dengan validasi jumlah peserta.
4. Endpoint penghapusan jadwal khusus administrator.
5. Unit test aturan transaksi tanpa database.
6. Demo lengkap sesuai seluruh skenario modul.

Autentikasi token dan penggunaan `req.user.id` juga belum diterapkan. Pada implementasi saat ini, `userId` masih dikirim melalui request body.

Keterbatasan tersebut dicatat agar hasil laporan sesuai dengan pekerjaan yang benar-benar dilakukan.

## 9. Jawaban Pertanyaan Penjelasan Kode

### Pertanyaan 1. Dari mana input fitur ini berasal, dan di file mana input tersebut diperiksa?

Input pendaftaran berasal dari request HTTP yang dikirim melalui Postman. Data yang dikirim berupa `jadwalId` dan `userId` dalam format JSON.

Pemeriksaan input dilakukan pada file `index.js`, khususnya endpoint POST `/peserta`.

Program memeriksa apakah kedua nilai merupakan bilangan bulat, kemudian memeriksa keberadaan jadwal, pengguna, status pendaftaran, dan kapasitas kelas sebelum menyimpan data.

### Pertanyaan 2. Fungsi mana yang mengubah data atau state, dan kapan respons ditampilkan kepada pengguna?

Operasi yang mengubah data dilakukan menggunakan Prisma Client, terutama fungsi `tx.peserta.create()` di dalam transaksi.

Data baru disimpan setelah seluruh pemeriksaan berhasil.

Respons ditampilkan kepada pengguna setelah transaksi berhasil atau gagal. Jika berhasil, server memberikan HTTP 201. Jika terjadi konflik transaksi, server memberikan HTTP 409.

### Pertanyaan 3. Apa yang terjadi jika request gagal pada titik sebelum penyimpanan dan sesudah penyimpanan?

Contohnya pada fungsi pendaftaran peserta di `index.js`.

Jika request gagal sebelum penyimpanan, seperti ketika jadwal tidak ditemukan, mahasiswa sudah terdaftar, atau kapasitas penuh, transaksi dibatalkan dan data pendaftaran baru tidak dibuat.

Jika terjadi konflik ketika transaksi berlangsung, database membatalkan salah satu transaksi sehingga perubahan yang belum berhasil dikomit tidak menjadi data permanen.

Jika transaksi sudah berhasil dikomit, data pendaftaran tersimpan di database. Kegagalan pengiriman respons setelah commit perlu ditangani secara hati-hati karena pengulangan request dapat menyebabkan respons duplikat 409 meskipun pendaftaran pertama sebenarnya sudah berhasil.

## 10. Kesimpulan

Berdasarkan praktikum Pertemuan 6, dapat disimpulkan bahwa Prisma ORM dapat digunakan untuk membangun relasi database antara tabel User, Jadwal, dan Peserta.

Backend Express berhasil menyediakan API untuk menampilkan jadwal, melakukan pendaftaran, dan menampilkan daftar peserta.

Pencegahan pendaftaran ganda berhasil diterapkan menggunakan pemeriksaan aplikasi dan constraint unik database.

Penggunaan transaksi Serializable berhasil diuji melalui dua pendaftaran bersamaan. Hasil pengujian menunjukkan bahwa hanya satu pendaftaran yang berhasil ketika kapasitas kelas dibatasi satu peserta.

Pengujian otomatis API juga berhasil dengan hasil lima dari lima kasus sesuai harapan.

Dengan demikian, tujuan utama pembelajaran mengenai relasi database dan transaksi peserta telah berhasil diterapkan pada proyek. Namun, beberapa fitur lanjutan yang diwajibkan dalam modul masih memerlukan pengembangan lebih lanjut.

---

**Akhir Laporan Praktikum Pertemuan 6**
