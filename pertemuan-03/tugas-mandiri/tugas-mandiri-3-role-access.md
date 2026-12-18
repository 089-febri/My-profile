# LAPORAN TUGAS MANDIRI 3
## Analisis Role dan Hak Akses Pengguna

**Praktikum:** Pemrograman Berbasis Platform – Pertemuan 3  
**Nama:** M.FEBRI DWIDANASAPUTRA  
**NIM:** 2024520089  
**Program Studi:** Informatika

### 1. Tujuan

Tujuan tugas ini adalah memahami penerapan Role-Based Access Control (RBAC) dalam aplikasi berbasis web, menentukan hak akses setiap pengguna, serta memahami penggunaan middleware autentikasi dan otorisasi.

### 2. Identifikasi Role Pengguna

Dalam Sistem Informasi Mikrokredensial, terdapat tiga jenis pengguna:

**A. Admin**
- Mengelola seluruh data pengguna.
- Mengelola kelas dan jadwal.
- Melihat seluruh data pendaftaran peserta.
- Mengakses laporan dan rekapitulasi.

**B. Instruktur**
- Melihat kelas yang diampu.
- Melihat daftar peserta kelas.
- Mengelola materi pembelajaran.
- Memperbarui informasi kegiatan pembelajaran sesuai kewenangan.

**C. Peserta**
- Melihat daftar kelas.
- Mendaftarkan diri ke kelas.
- Melihat kelas yang diikuti.
- Melihat informasi dan status pendaftaran.

### 3. Matriks Hak Akses

Keterangan:
- ✓ = Diizinkan
- ✗ = Tidak diizinkan

| No. | Fitur | Admin | Instruktur | Peserta |
|---|---|---|---|---|
| 1 | Melihat daftar pengguna | ✓ | ✗ | ✗ |
| 2 | Menambah pengguna | ✓ | ✗ | ✗ |
| 3 | Mengelola kelas | ✓ | ✗ | ✗ |
| 4 | Melihat kelas | ✓ | ✓ | ✓ |
| 5 | Mengelola jadwal | ✓ | ✓ | ✗ |
| 6 | Melihat daftar peserta | ✓ | ✓ | ✗ |
| 7 | Mendaftar kelas | ✓ | ✗ | ✓ |
| 8 | Melihat kelas yang diikuti | ✓ | ✗ | ✓ |
| 9 | Melihat laporan pendaftaran | ✓ | ✗ | ✗ |

### 4. Rancangan HTTP Method dan Endpoint

| No. | Fitur | Method | Endpoint |
|---|---|---|---|
| 1 | Melihat daftar pengguna | GET | /api/users |
| 2 | Menambah pengguna | POST | /api/users |
| 3 | Mengelola kelas | POST | /api/classes |
| 4 | Melihat kelas | GET | /api/classes |
| 5 | Mengelola jadwal | PUT | /api/schedules/:id |
| 6 | Melihat peserta kelas | GET | /api/classes/:id/participants |
| 7 | Mendaftar kelas | POST | /api/classes/:id/participants |
| 8 | Melihat kelas yang diikuti | GET | /api/my/classes |
| 9 | Melihat laporan pendaftaran | GET | /api/reports/registrations |

Catatan: Endpoint di atas merupakan rancangan untuk analisis. Nama endpoint harus disesuaikan dengan route yang benar-benar digunakan pada backend proyek.

### 5. Penerapan Authentication dan Authorization

Authentication digunakan untuk memastikan pengguna sudah melakukan login dan memiliki identitas yang valid.

Authorization digunakan untuk memastikan pengguna mempunyai izin mengakses fitur tertentu berdasarkan role.

Dalam implementasi backend, middleware dapat digunakan sebagai berikut:

**A. requireAuth**

Middleware `requireAuth` digunakan untuk memeriksa token JWT yang dikirimkan pengguna.

Jika token valid, sistem dapat melanjutkan request. Jika token tidak tersedia atau tidak valid, sistem mengembalikan HTTP 401.

**B. requireRole**

Middleware `requireRole` digunakan untuk memeriksa role pengguna.

Contohnya, endpoint pengelolaan pengguna hanya dapat diakses oleh Admin. Jika pengguna sudah login tetapi role-nya tidak sesuai, sistem mengembalikan HTTP 403.

Contoh penggunaan konseptual:

```javascript
router.get(
  "/users",
  requireAuth,
  requireRole("ADMIN"),
  getUsers
);
```

Kode tersebut merupakan contoh penerapan dan perlu disesuaikan dengan struktur backend proyek.

### 6. Perbedaan HTTP 401 dan HTTP 403

**HTTP 401 Unauthorized**

Diberikan ketika pengguna belum melakukan autentikasi atau token JWT tidak valid.

Contoh:
- Pengguna mengakses halaman profil tanpa login.
- Pengguna mengirimkan token yang sudah tidak valid.

**HTTP 403 Forbidden**

Diberikan ketika pengguna sudah berhasil login, tetapi tidak mempunyai izin untuk mengakses fitur tertentu.

Contoh:
- Peserta mencoba mengakses endpoint pengelolaan pengguna.
- Instruktur mencoba mengakses laporan khusus Admin.

### 7. Endpoint yang Dilindungi Middleware

Berikut rancangan perlindungan endpoint:

| Endpoint | Middleware | Hak Akses |
|---|---|---|
| GET /api/users | requireAuth, requireRole | ADMIN |
| POST /api/users | requireAuth, requireRole | ADMIN |
| POST /api/classes | requireAuth, requireRole | ADMIN |
| PUT /api/schedules/:id | requireAuth, requireRole | ADMIN, INSTRUCTOR |
| GET /api/classes/:id/participants | requireAuth, requireRole | ADMIN, INSTRUCTOR |
| POST /api/classes/:id/participants | requireAuth, requireRole | ADMIN, PARTICIPANT |
| GET /api/my/classes | requireAuth, requireRole | PARTICIPANT |
| GET /api/reports/registrations | requireAuth, requireRole | ADMIN |

### 8. Integrasi dengan Proyek Pertemuan 4–7

Dua contoh endpoint proyek yang perlu dilindungi:

**A. Pendaftaran Peserta ke Kelas**

- Method: POST
- Endpoint: `/api/classes/:id/participants`
- Middleware: `requireAuth`
- Hak akses: Peserta yang sudah login.
- Tujuan: Mendaftarkan peserta ke kelas yang dipilih.

**B. Melihat Daftar Peserta Kelas**

- Method: GET
- Endpoint: `/api/classes/:id/participants`
- Middleware: `requireAuth` dan `requireRole`.
- Hak akses: Admin dan Instruktur.
- Tujuan: Menampilkan daftar peserta yang terdaftar pada kelas.

Kedua endpoint tersebut merupakan contoh rancangan. Nama dan perilakunya harus dicocokkan dengan API yang benar-benar dibuat pada pertemuan sebelumnya.

### 9. Keamanan JWT_SECRET

`JWT_SECRET` merupakan kunci rahasia yang digunakan untuk menandatangani dan memverifikasi token JWT.

Kunci tersebut harus disimpan pada file environment, misalnya:

```env
JWT_SECRET=isi_dengan_kunci_rahasia_yang_kuat
```

File `.env` tidak boleh diunggah ke GitHub karena dapat menyebabkan kebocoran informasi rahasia.

Untuk menjaga keamanan, file `.env` harus dimasukkan ke `.gitignore`.

Contoh:

```gitignore
.env
backend/.env
```

Untuk memeriksa apakah file environment backend sudah terlacak oleh Git, gunakan perintah:

```bash
git ls-files backend/.env
```

Jika tidak menghasilkan output, berarti file tersebut tidak tercatat sebagai file yang dilacak Git.

### 10. Kesimpulan

Role-Based Access Control membantu membatasi akses pengguna berdasarkan tugas dan tanggung jawabnya.

Penerapan middleware `requireAuth` dan `requireRole` membantu menjaga keamanan endpoint backend. Selain itu, penyimpanan `JWT_SECRET` di environment variable dan tidak mengunggah file `.env` ke GitHub merupakan langkah penting untuk melindungi informasi rahasia aplikasi.