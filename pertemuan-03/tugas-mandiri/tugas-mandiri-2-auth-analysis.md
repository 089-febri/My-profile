# LAPORAN TUGAS MANDIRI 2
## Authentication vs Authorization

**Praktikum:** Pemrograman Berbasis Platform – Pertemuan 3  
**Nama:** M.FEBRI DWIDANASAPUTRA  
**NIM:** 2024520089  
**Program Studi:** Informatika

### 1. Tujuan Praktikum

Praktikum ini bertujuan memahami perbedaan Authentication dan Authorization serta mengetahui penerapannya dalam sistem informasi berbasis web.

### 2. Pengertian Authentication

Authentication adalah proses untuk memverifikasi identitas pengguna sebelum pengguna mendapatkan akses ke dalam sistem.

Contohnya adalah proses login menggunakan username dan password. Sistem akan memeriksa apakah informasi yang dimasukkan sesuai dengan data pengguna yang tersimpan.

Jika data benar, pengguna dinyatakan berhasil melakukan autentikasi.

### 3. Pengertian Authorization

Authorization adalah proses menentukan hak akses pengguna terhadap fitur atau sumber daya tertentu setelah identitas pengguna berhasil diverifikasi.

Contohnya, mahasiswa dapat melihat nilai akademiknya, sedangkan dosen memiliki hak untuk menginput atau mengubah nilai mahasiswa sesuai kewenangannya.

### 4. Perbedaan Authentication dan Authorization

| Aspek | Authentication | Authorization |
|---|---|---|
| Pengertian | Memverifikasi identitas pengguna | Memeriksa hak akses pengguna |
| Tujuan | Memastikan siapa pengguna | Menentukan apa yang boleh dilakukan |
| Waktu proses | Sebelum authorization | Setelah authentication |
| Contoh | Login menggunakan password | Hak akses admin dan mahasiswa |
| Kegagalan | Identitas tidak valid | Tidak memiliki izin akses |

### 5. Contoh Penerapan pada SIAKAD

Dalam Sistem Informasi Akademik (SIAKAD), terdapat beberapa jenis pengguna:

**A. Mahasiswa**
- Login menggunakan NIM dan password.
- Melihat biodata pribadi.
- Melihat nilai akademik.
- Melihat informasi akademik.

**B. Dosen**
- Login menggunakan akun dosen.
- Melihat data mahasiswa.
- Mengelola nilai mahasiswa sesuai kewenangan.
- Melihat informasi kelas yang diampu.

**C. Admin**
- Mengelola data mahasiswa.
- Mengelola data dosen.
- Mengelola akun pengguna.
- Mengatur hak akses sistem.

### 6. Perbedaan HTTP 401 dan HTTP 403

**HTTP 401 Unauthorized**

Status ini diberikan ketika pengguna belum berhasil melakukan autentikasi, misalnya belum login atau token yang digunakan tidak valid.

**HTTP 403 Forbidden**

Status ini diberikan ketika pengguna sudah berhasil melakukan autentikasi, tetapi tidak mempunyai izin untuk mengakses sumber daya tertentu.

Contoh:
- Mahasiswa yang belum login mencoba membuka halaman admin: HTTP 401.
- Mahasiswa yang sudah login mencoba membuka halaman khusus admin: HTTP 403.

### 7. Kesimpulan

Authentication dan Authorization merupakan dua mekanisme penting dalam keamanan aplikasi.

Authentication berfungsi memastikan identitas pengguna, sedangkan Authorization berfungsi mengatur hak akses pengguna berdasarkan perannya.

Penerapan keduanya pada SIAKAD dapat membantu menjaga keamanan data akademik dan mencegah pengguna mengakses fitur yang bukan menjadi kewenangannya.