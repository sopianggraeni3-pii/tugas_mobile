# Bare N' Glow - Official Store
**Tugas UTS Pemrograman Aplikasi Berbasis Platform (PABP)**

Aplikasi katalog kosmetik *full-stack* yang mengimplementasikan arsitektur REST API dengan autentikasi keamanan tingkat tinggi.

## Identitas Mahasiswa
- **Nama:** Sopi Anggraeni
- **NIM:** 247006111121
- **Program Studi:** Informatika
- **Universitas:** Universitas Siliwangi

## Fitur Utama
- **Authentication:** Sistem keamanan Login & Register Admin menggunakan **JSON Web Token (JWT)** dan **Bcrypt** untuk hashing password.
- **Full CRUD Produk:** - **Create:** Menambahkan katalog produk baru (Nama, Harga, Deskripsi, URL Gambar).
  - **Read:** Menampilkan data produk secara dinamis dari database ke UI.
  - **Update:** Mengubah detail informasi produk melalui fitur Edit.
  - **Delete:** Menghapus produk dari sistem.
- **Responsive UI:** Tampilan estetik dan modern yang dibangun menggunakan Tailwind CSS.

## Tech Stack
- **Backend:** Node.js & Express.js (Environment runtime dan framework API).
- **Frontend:** Vanilla HTML5, Tailwind CSS, & JavaScript (Fetch API untuk komunikasi data).
- **Database:** MySQL (Penyimpanan data relasional).
- **Testing:** Thunder Client / Postman (Uji coba endpoint API).

## Cara Menjalankan Proyek
1. Clone atau download repository ini.
2. Impor file database `bng-uts.sql` ke dalam phpMyAdmin Anda.
3. Buka terminal di folder proyek, lalu jalankan perintah:
   ```bash
   npm install