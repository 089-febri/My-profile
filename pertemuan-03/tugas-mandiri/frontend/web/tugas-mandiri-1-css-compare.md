# LAPORAN PERBANDINGAN COMPONENT-BASED CSS DAN UTILITY-FIRST CSS

## Tugas Mandiri 1 — Praktikum Pemrograman Berbasis Platform

**Nama:** M.FEBRI DWIDANASAPUTRA  
**NIM:** 2024520089  
**Program Studi:** Informatika  
**Materi:** Component-based CSS/UI Framework vs Utility-first CSS

---

## 1. Tujuan Praktikum

Praktikum ini bertujuan memahami perbedaan pendekatan Component-based CSS dan Utility-first CSS dalam membangun antarmuka website. Implementasi dilakukan dengan membuat dua halaman biodata menggunakan Bootstrap dan Tailwind CSS.

## 2. Implementasi Program

### A. Component-based CSS (Bootstrap)

File: `tugas-mandiri-1-component.html`

Pada implementasi pertama, saya menggunakan Bootstrap 5.3.3 sebagai framework CSS. Tampilan biodata dibuat menggunakan komponen card, button, dan beberapa class Bootstrap.

Penyesuaian desain tambahan dilakukan menggunakan CSS pada bagian `<style>`, meliputi:
- Pengaturan ukuran dan posisi kartu.
- Pengaturan foto profil.
- Pengaturan warna dan tipografi.
- Efek bayangan dan sudut kartu.
- Media query untuk tampilan layar kecil.

### B. Utility-first CSS (Tailwind)

File: `tugas-mandiri-1-utility.html`

Pada implementasi kedua, saya menggunakan Tailwind CSS melalui CDN. Tampilan dibangun langsung menggunakan utility class pada elemen HTML.

Beberapa class yang digunakan:
- `flex` untuk mengatur layout.
- `items-center` untuk mengatur posisi vertikal.
- `justify-center` untuk mengatur posisi horizontal.
- `rounded-3xl` untuk membuat sudut kartu membulat.
- `bg-blue-600` untuk memberikan warna tombol.
- `shadow-2xl` untuk memberikan efek bayangan.
- `sm:p-10` untuk mengatur padding pada layar tertentu.

## 3. Perbandingan Kedua Pendekatan

| Aspek | Bootstrap / Component-based | Tailwind / Utility-first |
|---|---|---|
| Pendekatan | Menggunakan komponen dan class siap pakai | Menggunakan utility class |
| Penulisan CSS | Dapat menggunakan CSS tambahan | Sebagian besar melalui class HTML |
| Pengaturan desain | Menggunakan komponen dan CSS tambahan | Menggunakan kombinasi utility class |
| Fleksibilitas | Baik | Sangat fleksibel |
| Kemudahan penggunaan | Mudah untuk pemula | Membutuhkan pemahaman class |
| Konsistensi | Menggunakan komponen yang tersedia | Bergantung pada konsistensi utility yang digunakan |

## 4. Perbandingan Jumlah CSS dan Utility Class

**Bootstrap:**
Aturan CSS tambahan ditulis pada bagian `<style>` di dalam HTML. Framework Bootstrap juga menyediakan aturan CSS bawaan sehingga tidak semua aturan perlu ditulis sendiri.

**Tailwind:**
Desain dibuat menggunakan utility class langsung pada elemen HTML. Pendekatan ini mengurangi kebutuhan menulis aturan CSS khusus untuk setiap elemen.

Catatan: Jumlah aturan CSS dan utility class dapat dihitung langsung dari kode final yang digunakan.

## 5. Responsivitas

Kedua halaman dirancang agar dapat menyesuaikan ukuran layar.

Pengujian dilakukan pada:
- Laptop/desktop.
- Layar ponsel dengan lebar 360px.

Pada Bootstrap, responsivitas dibantu oleh media query dan aturan layout. Pada Tailwind, responsivitas menggunakan utility class dan breakpoint.

## 6. Perubahan Tema

Pada Bootstrap, perubahan warna dapat dilakukan melalui CSS tambahan, misalnya dengan mengubah properti `background` pada class `.profile-button`.

Pada Tailwind, perubahan warna dapat dilakukan dengan mengganti utility class, misalnya `bg-blue-600` menjadi `bg-purple-600`.

## 7. Kesimpulan

Berdasarkan implementasi yang dilakukan, Bootstrap dan Tailwind CSS memiliki pendekatan yang berbeda dalam membangun antarmuka website.

Bootstrap lebih mengutamakan komponen siap pakai sehingga memudahkan pengembangan tampilan secara cepat dan konsisten. Sementara itu, Tailwind CSS memberikan fleksibilitas lebih besar karena desain dapat dibentuk melalui utility class secara langsung.

Menurut saya, Bootstrap cocok digunakan ketika membutuhkan komponen siap pakai, sedangkan Tailwind lebih cocok ketika ingin membuat desain yang fleksibel dan memiliki karakter visual khusus.

## 8. Bukti Pengujian

Bukti pengujian akan dilampirkan setelah kedua halaman dijalankan pada browser dengan ukuran layar laptop dan 360px.

**Catatan:** Hasil pengujian dan dokumentasi screenshot dilengkapi berdasarkan pengujian aktual.