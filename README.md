# SITAPSTI - Sistem Informasi Tracer Study

SITAPSTI adalah aplikasi berbasis web untuk pelacakan (tracer study) dan manajemen data alumni. Aplikasi ini telah dimodernisasi menggunakan arsitektur monolitik modern dengan performa tinggi.

## Tech Stack
- **Backend**: Laravel 11.x (PHP 8.2+)
- **Frontend**: React 18
- **Bridge**: Inertia.js (Tanpa API terpisah, routing langsung dari Laravel ke React)
- **Styling**: Tailwind CSS & FontAwesome
- **Database**: MySQL / MariaDB

## Persyaratan Sistem
- PHP >= 8.2
- Composer
- Node.js >= 18 & NPM
- MySQL / MariaDB

## Setup & Instalasi

1. **Install dependensi Backend (PHP):**
```bash
composer install
```

2. **Install dependensi Frontend (Node):**
```bash
npm install
```

3. **Konfigurasi Environment:**
Duplikat file `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Sesuaikan konfigurasi database di dalam `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=db_sitapsti
DB_USERNAME=root
DB_PASSWORD=
```

4. **Generate Application Key:**
```bash
php artisan key:generate
```

5. **Setup Storage Link (Sangat Penting untuk Fitur Upload & Survey):**
```bash
php artisan storage:link
```

6. **Migrasi Database (Opsional jika belum ada tabel):**
```bash
php artisan migrate
```
*(Catatan: Anda mungkin perlu menjalankan seeder jika tersedia untuk data dummy)*

## Menjalankan Aplikasi (Development)

Karena menggunakan Inertia.js, Anda perlu menjalankan dua server secara bersamaan:

**Terminal 1 (Backend Laravel):**
```bash
php artisan serve
```
Aplikasi akan berjalan di `http://127.0.0.1:8000`

**Terminal 2 (Frontend Vite/React):**
```bash
npm run dev
```
*(Vite server akan berjalan di background untuk memproses perubahan file React/Tailwind secara real-time HMR).*

## Build untuk Production
Ketika akan di-deploy ke server online, Anda harus melakukan build aset frontend:
```bash
npm run build
```
Perintah ini akan membuat file statis di dalam folder `public/build/`. Setelah di-build, Anda hanya perlu menjalankan server PHP/Nginx tanpa perlu `npm run dev` lagi.

## Fitur Utama & Roles
Aplikasi mendukung 3 peran pengguna utama (diatur melalui middleware Laravel):
- **Alumni**: Dapat mengelola profil, riwayat karier (pekerjaan, studi, magang, pelatihan), dan mengunggah dokumen jawaban survey tracer study.
- **Dosen**: Dapat membuat survey baru, mengunggah file panduan survey, dan melihat/mengunduh respons dari alumni.
- **Mahasiswa**: Dapat melihat data alumni secara read-only.

Semua UI telah dioptimalkan dengan animasi *scroll reveal*, *counting numbers*, dan komponen *modal* modern.
