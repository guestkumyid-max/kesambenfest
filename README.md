# Nusantara Marathon 2026 - Running Event Registration & Ticketing System

Sistem Manajemen Pendaftaran Tiket dan Portal Panitia Event Lari (*Running Event Registration & Ticketing Management System*) berbasis **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase PostgreSQL & Storage**, dan **Resend**.

---

## 🌟 Fitur Utama

### 1. Frontend Peserta
- **Hero & Landing Page Modern Sporty**: Hitung mundur (*live countdown*), banner dinamis, highlight rute & jadwal, FAQ interaktif, serta sponsor marquee.
- **Pilihan Kategori Dinamis**: Single 10K, Duo 5K, Triple Fun Run, hingga Quarted Family Run langsung dari database.
- **Formulir Pendaftaran Multi-Peserta**: Mendukung pengisian 1 hingga N peserta per formulir sesuai kuota paket, data PIC penanggung jawab, kontak darurat, varian lari, ukuran jersey, dan golongan darah.
- **Sistem Alokasi Nomor BIB & Username Otomatis**: Backend database sequence menghasilkan nomor BIB unik (`BIB-0001`, `BIB-0002`) dan username pelari otomatis tanpa risiko benturan (*atomic*).
- **Pencegahan Pendaftaran Ganda**: Validasi ketat di tingkat server & database berdasarkan nomor identitas (NIK) dan email agar peserta yang aktif/disetujui tidak dapat mendaftar ganda.
- **Voucher & Kode Promo**: Validasi potongan harga di sisi server (persentase & nominal) dengan syarat minimum transaksi.
- **Halaman Pembayaran & Salin Rekening**: Pilihan rekening bank (BCA, Mandiri, BRI, BNI), tombol salin nomor rekening, batas waktu pembayaran 24 jam.
- **Unggah Bukti Transfer**: Upload bukti transfer (JPG, PNG, PDF) ke Supabase Storage (private bucket) dengan pratinjau instan.
- **Konfirmasi WhatsApp Otomatis**: Tombol konfirmasi langsung terhubung ke WhatsApp panitia dengan pesan pre-filled berisi kode registrasi dan total tagihan.
- **Pelacakan Status & E-Ticket**: Peserta dapat mengecek status tiket kapan saja dan melihat rincian BIB number serta kartu e-ticket resmi.

### 2. Backend Admin Dashboard
- **Overview & Statistik**: Total pendaftar, total peserta, verifikasi pending, total pendapatan lunas, okupansi kuota per paket, serta grafik status.
- **Manajemen Pendaftaran**: Filter status, pencarian nomor registrasi/nama, pagination, dan ekspor data ke Excel/CSV.
- **Verifikasi Pembayaran**: Pratinjau bukti transfer zoomable, tombol **SETUJUI PEMBAYARAN** (status `APPROVED` + pengiriman email berisi BIB ke PIC), dan tombol **TOLAK PEMBAYARAN** (modal dengan alasan wajib + email instruksi revisi).
- **Master Peserta & BIB**: Tabel data pelari lengkap, rekapitulasi kebutuhan ukuran jersey (XS - 3XL), dan kontak darurat.
- **Kelola Paket Tiket**: CRUD kategori lari, harga, kuota tiket, usia minimal, fasilitas peserta, dan urutan tampil.
- **Kelola Rekening Bank**: Pengaturan nomor rekening transfer, nama pemilik, dan logo bank secara dinamis.
- **Kelola Sponsor & Media Partner**: Manajemen logo dan link mitra resmi event.
- **Voucher Promo**: Atur kode diskon, kuota limit, dan tanggal berlaku.
- **Pengaturan Event**: Ubah banner, tanggal event, lokasi, maps, WhatsApp panitia, dan FAQ secara real-time tanpa ubah source code.
- **Log Email & Otomasi Expired**: Pencatatan histori pengiriman email notifikasi Resend dan scheduler pembersihan pendaftaran kedaluwarsa.

---

## 🛠️ Arsitektur Teknologi

| Komponen | Teknologi |
|---|---|
| Framework Frontend & Backend | Next.js 16 (App Router) |
| Bahasa Pemrograman | TypeScript |
| Desain & Styling | Tailwind CSS v4 (Sporty Editorial Design System) |
| Database Utama | Supabase PostgreSQL |
| Autentikasi | Supabase Auth |
| File Storage | Supabase Storage (`event-assets` & `payment-proofs`) |
| Validasi Data | Zod |
| Form Handling | React Hook Form |
| Transaksional Email | Resend |
| Icon | Lucide React |

---

## 🚀 Panduan Instalasi Lokal

### 1. Clone & Masuk ke Folder Project
```bash
cd "d:/client website"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Konfigurasi Environment Variables
Salin file `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```

Isi variabel konfigurasi di `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
RESEND_API_KEY=re_your_resend_api_key
EMAIL_FROM=Nusantara Marathon <noreply@nusantaramarathon.id>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CRON_SECRET=super_secret_cron_token_2026
```

> **Catatan Mode Pengembangan:**
> Aplikasi ini dilengkapi dengan **Unified Data Layer** bawaan. Anda dapat langsung menjalankan dan menguji seluruh alur (pendaftaran, validasi BIB, upload bukti, admin approve/reject, dan voucher) baik sebelum maupun sesudah mengonfigurasi API key Supabase.

### 4. Eksekusi SQL Migration di Supabase
Buka dashboard project Supabase Anda, masuk ke menu **SQL Editor**, dan jalankan skrip berikut:
1. `supabase/schema.sql` — Membuat seluruh tabel relasional, sequences BIB number, fungsi verifikasi duplikat, auto-expired, RLS policies, dan storage bucket.
2. `supabase/seed.sql` — Mengisi data awal event lari, paket Single/Duo/Triple/Quarted, rekening bank, sponsor, dan voucher promo.

### 5. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka browser di:
- **Frontend Peserta:** [http://localhost:3000](http://localhost:3000)
- **Portal Panitia / Admin:** [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard)
  - Default Admin Email: `admin@nusantaramarathon.id`
  - Default Password: `admin123`

---

## ⏱️ Otomasi Pendaftaran Kedaluwarsa (Cron)
Sistem menyediakan endpoint:
```
GET /api/cron/cleanup-expired?key=super_secret_cron_token_2026
```
Atau menggunakan header: `Authorization: Bearer super_secret_cron_token_2026`.
Endpoint ini secara otomatis mencari pendaftaran berstatus `PENDING_PAYMENT` yang melewati `payment_deadline`, mengubah status menjadi `EXPIRED`, dan mengembalikan kuota tiket ke paket terkait. Anda dapat menjadwalkannya via **Vercel Cron** atau **Supabase pg_cron**.

---

## 📦 Deployment ke Vercel

1. Push repository ke GitHub / GitLab.
2. Impor project ke [Vercel](https://vercel.com).
3. Masukkan seluruh environment variables dari `.env.example`.
4. Deploy! Aplikasi siap melayani ribuan pelari dengan aman dan andal.
