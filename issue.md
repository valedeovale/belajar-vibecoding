# Project Setup: Bun, ElysiaJS, Drizzle ORM, MySQL

Tugas ini bertujuan untuk melakukan inisialisasi awal (scaffolding) sebuah project backend baru menggunakan stack yang telah ditentukan.

## Spesifikasi Tech Stack
- **Runtime & Package Manager:** Bun
- **Web Framework:** ElysiaJS
- **ORM:** Drizzle ORM
- **Database:** MySQL

## Langkah-langkah Implementasi (High Level)

1. **Inisialisasi Project**
   - Inisialisasi project Bun kosong di direktori ini.
   - Pastikan struktur dasar project (termasuk `package.json` dan `tsconfig.json`) berhasil dibuat.

2. **Instalasi Dependensi**
   - Install framework ElysiaJS.
   - Install package Drizzle ORM, Drizzle Kit (untuk keperluan migrasi), dan driver database MySQL yang kompatibel (seperti `mysql2`).

3. **Konfigurasi Database & ORM**
   - Buat konfigurasi koneksi ke database MySQL.
   - Buat file konfigurasi untuk Drizzle (`drizzle.config.ts` atau sejenisnya).
   - Buat sebuah file schema awal (schema definition) yang berisi contoh satu tabel sederhana (misalnya tabel `users`).

4. **Setup Server ElysiaJS**
   - Buat file utama (entry point) untuk aplikasi backend.
   - Inisialisasi server ElysiaJS.
   - Buat route endpoint sederhana (contoh: `GET /`) yang mengintegrasikan ElysiaJS dengan Drizzle untuk memverifikasi bahwa koneksi database dan query berjalan dengan baik.

5. **Penyelesaian & Pengujian**
   - Tambahkan script yang diperlukan pada `package.json` (seperti script untuk run mode development dan menjalankan migrasi database).
   - Pastikan aplikasi dapat dijalankan dan endpoint dapat dipanggil tanpa terjadi error.

## Catatan Penting untuk Implementator
- Gunakan **TypeScript**.
- Gunakan environment variables (file `.env`) untuk menyimpan kredensial database (jangan melakukan hardcode).
- Instruksi ini bersifat high-level; gunakan best practice struktur direktori dari ekosistem Bun dan Elysia.
