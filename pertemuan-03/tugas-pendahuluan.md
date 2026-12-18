# TUGAS PENDAHULUAN
## Praktikum Pemrograman Berbasis Platform — Pertemuan 3

**Nama:** M. Febri Dw id anasaputra  
**NIM:** 2024520089  
**Materi:** Component-based CSS/UI Framework vs Utility-first CSS & Authentication vs Authorization

### Soal 1 — Perbandingan Bootstrap dan Tailwind

Bootstrap merupakan framework CSS berbasis komponen yang menyediakan tampilan siap pakai, seperti `card`, `btn`, dan `container`. Tailwind CSS menggunakan pendekatan utility-first, yaitu menyusun tampilan menggunakan class kecil seperti `bg-blue-500`, `p-4`, `rounded-lg`, dan `shadow`.

Menurut saya, Bootstrap lebih mudah digunakan oleh pemula karena menyediakan komponen yang siap digunakan. Namun, Tailwind lebih fleksibel untuk membuat desain sesuai kebutuhan.

### Soal 2 — Rancangan Kartu Biodata dengan Dua Pendekatan

Kartu biodata yang dibuat memiliki empat elemen utama, yaitu foto, nama lengkap, NIM, dan tombol Lihat Profil.

**A. Versi Component-based**

Contoh HTML:

```html
<div class="card">
    <img src="foto.jpg" alt="Foto Profil">
    <h2>M. Febri Dw id anasaputra</h2>
    <p>NIM: 2024520089</p>
    <button class="btn">Lihat Profil</button>
</div>
```

Contoh CSS:

```css
.card {
    width: 300px;
    padding: 20px;
    border-radius: 12px;
    background: white;
    text-align: center;
    box-shadow: 0 4px 10px #0002;
}

.card img {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
}

.btn {
    background: blue;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
}
```

**B. Versi Utility-first**

Contoh HTML:

```html
<div class="w-[300px] rounded-xl bg-white p-5 text-center shadow-lg">
    <img src="foto.jpg" alt="Foto Profil"
         class="mx-auto h-24 w-24 rounded-full object-cover">

    <h2 class="mt-4 text-xl font-bold">
        M. Febri Dw id anasaputra
    </h2>

    <p class="mt-2 text-gray-600">
        NIM: 2024520089
    </p>

    <button class="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white">
        Lihat Profil
    </button>
</div>
```

**Perbandingan:**

- Component-based: aturan CSS ditulis dalam satu tempat dan dapat digunakan kembali melalui class.
- Utility-first: tampilan dibangun langsung menggunakan class utility pada elemen HTML.
- Menurut saya, utility-first lebih mudah untuk mengubah warna secara langsung karena class warna dapat diganti pada elemen yang digunakan.

### Soal 3 — Mengamati Isi JSON Web Token (JWT)

JWT merupakan token yang digunakan untuk membawa informasi atau klaim pengguna setelah proses autentikasi.

JWT terdiri dari **3 bagian**, yaitu:
1. Header: berisi informasi algoritma dan tipe token.
2. Payload: berisi informasi atau klaim pengguna.
3. Signature: digunakan untuk memverifikasi keaslian token.

Pada token contoh yang diberikan dalam modul, payload memuat data `sub`, `name`, dan `iat`.

Password tidak boleh disimpan dalam payload JWT karena isi payload dapat dibaca oleh pihak yang memperoleh token. Oleh karena itu, informasi rahasia seperti password tidak boleh dimasukkan ke dalam JWT.

### Soal 4 — Analogi Gerbang Kampus

Authentication merupakan proses pemeriksaan identitas seseorang untuk memastikan bahwa orang tersebut benar-benar pengguna yang terdaftar. Contohnya adalah pemeriksaan kartu identitas mahasiswa di gerbang kampus.

Authorization merupakan proses pemeriksaan hak akses seseorang terhadap fasilitas tertentu. Contohnya adalah pemeriksaan izin sebelum memasuki ruang server laboratorium.

Seseorang dapat berhasil melewati pemeriksaan identitas di gerbang kampus, tetapi tetap tidak diizinkan masuk ke ruang server karena tidak memiliki hak akses.

### Soal 5 — Peran dalam Aplikasi SIAKAD

Dalam aplikasi SIAKAD terdapat beberapa peran pengguna, yaitu:

1. **Mahasiswa:** dapat melihat biodata, nilai, dan informasi akademik.
2. **Dosen:** dapat melihat data mahasiswa dan mengelola nilai sesuai kewenangannya.
3. **Admin:** dapat mengelola data pengguna, data akademik, dan konfigurasi sistem.

Contoh fitur yang dibatasi adalah pengelolaan data mahasiswa. Fitur tersebut hanya dapat digunakan oleh admin.

Dua status HTTP yang digunakan adalah:

- **401 Unauthorized:** diberikan ketika pengguna belum login atau tidak menyertakan token autentikasi yang valid.
- **403 Forbidden:** diberikan ketika pengguna sudah login dan memiliki identitas valid, tetapi tidak memiliki izin untuk mengakses fitur tertentu.

Dengan demikian, authentication digunakan untuk memeriksa identitas pengguna, sedangkan authorization digunakan untuk memeriksa hak akses pengguna.