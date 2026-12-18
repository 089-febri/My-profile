# TUGAS MANDIRI 4
## Implementasi dan Pengujian JSON Web Token (JWT)

### 1. Pendahuluan

JSON Web Token (JWT) merupakan standar token yang digunakan untuk melakukan pertukaran informasi secara aman antara client dan server. JWT dapat digunakan dalam proses autentikasi untuk memastikan bahwa pengguna yang mengakses suatu endpoint telah memiliki token yang valid.

Pada praktikum ini dilakukan pengujian autentikasi menggunakan JWT, mulai dari proses login, pembacaan payload, hingga pengujian token yang telah dimodifikasi.

### 2. Tujuan

1. Memahami proses autentikasi menggunakan JWT.
2. Mengetahui struktur token JWT.
3. Memahami fungsi payload dan signature.
4. Menguji akses endpoint menggunakan token valid.
5. Membuktikan bahwa token yang dimodifikasi tanpa signature baru akan ditolak server.

### 3. Lingkungan Pengujian

Pengujian dilakukan menggunakan:

| Komponen | Keterangan |
|---|---|
| Sistem operasi | Windows |
| Terminal | PowerShell |
| Runtime | Node.js |
| Framework | Express.js |
| Library autentikasi | jsonwebtoken |
| Server lokal | localhost:3000 |
| Endpoint login | POST /auth/login |
| Endpoint profil | GET /auth/me |

Pengujian menggunakan API lokal yang dibuat untuk simulasi praktikum JWT.

### 4. Implementasi Pengujian

#### 4.1 Pengujian Login

Pengguna melakukan login menggunakan NIM dan password yang telah disiapkan pada API lokal.

Hasil pengujian:
- Login berhasil.
- Server memberikan token JWT.
- Token berhasil disimpan dalam variabel PowerShell.

Bukti: `01-login-berhasil.png`

#### 4.2 Pengujian Token Asli

Token JWT digunakan untuk mengakses endpoint `/auth/me` melalui metode GET dengan header Authorization Bearer.

Hasil pengujian:

- Pesan: Akses profil berhasil.
- Status HTTP: 200 OK.
- Pengguna berhasil dikenali oleh server.

Bukti: `02-token-asli.png`

#### 4.3 Pemeriksaan Payload JWT

Payload JWT dibaca untuk mengetahui informasi yang terdapat di dalam token.

Informasi payload:

| Claim | Keterangan |
|---|---|
| sub | Identitas pengguna |
| role | Peran pengguna |
| iat | Waktu token diterbitkan |
| exp | Waktu token kedaluwarsa |

Hasil pembacaan payload menunjukkan:
- sub: 1
- role: PARTICIPANT
- iat: 1797597350
- exp: 1797600950

Bukti: `03-payload-jwt.png`

#### 4.4 Modifikasi Payload JWT

Pada pengujian ini, nilai role pada payload diubah dari `PARTICIPANT` menjadi `ADMIN`.

Namun, signature tetap menggunakan signature lama dan tidak dibuat ulang.

Tujuan pengujian ini adalah mengetahui apakah server dapat mendeteksi perubahan isi token.

Bukti: `04-payload-modifikasi.png`

#### 4.5 Pengujian Token yang Dimodifikasi

Token yang telah dimodifikasi digunakan untuk mengakses endpoint `/auth/me`.

Hasil pengujian:

- Status HTTP: 401 Unauthorized.
- Server menolak token yang telah dimodifikasi.
- Akses profil tidak diberikan.

Bukti: `05-token-ditolak.png`

### 5. Hasil Pengujian

| No. | Pengujian | Hasil |
|---|---|---|
| 1 | Login pengguna | Berhasil |
| 2 | Penerimaan token JWT | Berhasil |
| 3 | Akses profil menggunakan token asli | HTTP 200 |
| 4 | Pembacaan payload JWT | Berhasil |
| 5 | Modifikasi payload | Berhasil |
| 6 | Akses menggunakan token modifikasi | HTTP 401 |

### 6. Analisis

Berdasarkan hasil pengujian, token JWT yang diterbitkan oleh server dapat digunakan untuk mengakses endpoint yang dilindungi autentikasi.

Ketika token asli digunakan, server berhasil memverifikasi signature sehingga pengguna mendapatkan akses ke endpoint `/auth/me`.

Sebaliknya, ketika nilai payload diubah tanpa menghasilkan signature baru, server tidak dapat memverifikasi token tersebut. Akibatnya, server memberikan respons HTTP 401 Unauthorized.

Hal ini menunjukkan bahwa signature memiliki peran penting dalam menjaga integritas token JWT. Perubahan pada payload akan menyebabkan signature tidak lagi sesuai dengan isi token.

### 7. Kesimpulan

Berdasarkan praktikum yang telah dilakukan, dapat disimpulkan bahwa JWT dapat digunakan sebagai mekanisme autentikasi untuk melindungi endpoint API.

Token yang valid dapat digunakan untuk mengakses data pengguna, sedangkan token yang telah dimodifikasi tanpa signature yang sesuai akan ditolak oleh server.

Dengan demikian, pengujian berhasil menunjukkan pentingnya verifikasi signature dalam implementasi autentikasi JWT.

### 8. Dokumentasi

Bukti screenshot pengujian disimpan pada folder:

`pertemuan-03/tugas-mandiri/screenshots/jwt/`

Daftar dokumentasi:

1. 01-login-berhasil.png
2. 02-token-asli.png
3. 03-payload-jwt.png
4. 04-payload-modifikasi.png
5. 05-token-ditolak.png