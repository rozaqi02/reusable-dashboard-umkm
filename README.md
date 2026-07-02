# @rozaqi02/reusable-dashboard

Modul dashboard admin reusable untuk aplikasi UMKM berbasis React + Supabase.
Mendukung berbagai domain bisnis secara plug-and-play menggunakan fitur otomatisasi Setup Wizard tanpa perlu menulis file konfigurasi secara manual. CSS sudah ter-bundle — tidak memerlukan konfigurasi Tailwind CSS tambahan.

[![version](https://img.shields.io/badge/version-1.3.8-blue)](./CHANGELOG.md)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![npm](https://img.shields.io/badge/npm-%40rozaqi02%2Freusable--dashboard-red)](https://www.npmjs.com/package/@rozaqi02/reusable-dashboard)

---

## Daftar Isi

1. [⚡ Cara Tercepat — `<AutoDashboard>` (Zero-Config)](#1-cara-tercepat--autodashboard-zero-config)
2. [📦 Instalasi & Prasyarat](#2-instalasi--prasyarat)
3. [⚙️ Fitur JOIN / VIEW Builder (Relational Database)](#3-fitur-join--view-builder-relational-database)
4. [🚀 Production Deployment (Menyimpan Hasil Wizard)](#4-production-deployment-menyimpan-hasil-wizard)
5. [📦 Pengembangan & Rilis Paket](#5-pengembangan--rilis-paket)

---

## 1. Cara Tercepat — `<AutoDashboard>` (Zero-Config)

Jika ingin membuat dashboard fungsional tanpa menulis file konfigurasi, gunakan komponen `<AutoDashboard>`:

```jsx
import { AutoDashboard } from "@rozaqi02/reusable-dashboard";
import { supabase } from "./lib/supabaseClient";
import "@rozaqi02/reusable-dashboard/dist/index.css";

export default function Dashboard() {
  return <AutoDashboard supabase={supabase} />;
}
```

### Mekanisme Kerja AutoDashboard:
1. **Setup Wizard Otomatis**: Saat halaman pertama kali dibuka, wizard interaktif akan membimbing Anda untuk mendeteksi database, memilih tabel utama, dan memetakan kolom-kolom transaksi secara otomatis.
2. **Local Persistence**: Hasil konfigurasi disimpan di `localStorage` (`rdb_wizard_config`) sehingga dashboard langsung termuat di browser Anda pada kunjungan berikutnya.
3. **Paginasi & Filter**: Dilengkapi pengatur baris (**5/10/25/50**) dan filter global (status, rentang tanggal) secara out-of-the-box.

---

## 2. Instalasi & Prasyarat

### Instalasi Paket
```bash
npm install @rozaqi02/reusable-dashboard
npm install recharts @supabase/supabase-js
```

### Prasyarat Versi
* **React**: `>=18.0.0` (Mendukung React 19)
* **Recharts**: `>=2.0.0`
* **Supabase Client SDK**: `>=2.0.0`

### Impor CSS Utama
Tambahkan impor CSS modul sekali saja pada berkas entri stylesheet utama proyek Anda:
```css
/* src/index.css atau src/main.jsx */
@import "@rozaqi02/reusable-dashboard/dist/index.css";
```

---

## 3. Fitur JOIN / VIEW Builder (Relational Database)

Jika skema database Anda bersifat relasional (misal data transaksi terpecah di tabel `orders`, `order_items`, dan `products`), wizard menyediakan fitur **JOIN Builder** terintegrasi pada **Langkah 2**:

1. Klik tombol **"Saya perlu JOIN beberapa tabel"**.
2. Pilih tabel utama, tambahkan tabel relasi, dan tentukan relasi kunci asing (Foreign Key).
3. Pilih kolom spesifik dari masing-masing tabel relasi yang ingin disertakan ke dalam visualisasi dashboard.
4. Salin kode SQL `CREATE OR REPLACE VIEW` yang telah di-generate, lalu jalankan di **SQL Editor Supabase** Anda.
5. Konfirmasi pada wizard untuk menggunakan VIEW tersebut sebagai sumber data transaksi.

*Catatan: SQL generator otomatis memberikan hak akses (`GRANT SELECT`) ke role `anon` dan `authenticated` untuk menjamin keamanan API Supabase.*

---

## 4. Production Deployment (Menyimpan Hasil Wizard)

Penyimpanan konfigurasi di `localStorage` sangat membantu untuk pengujian cepat di lingkungan pengembangan. Namun, untuk rilis produksi (production), sangat direkomendasikan untuk menyalin kode yang dihasilkan oleh Setup Wizard ke dalam struktur direktori proyek Anda:

### Struktur Direktori yang Direkomendasikan
```
src/
├── adapters/
│   └── myDashboardAdapter.js       # Mentransformasi skema database ke skema UI
├── config/
│   └── myDashboardConfig.js         # Deklarasi layout widget, chart, & kolom tabel
├── datasources/
│   └── myDashboardSource.js        # Logika query & live update Supabase
├── lib/
│   └── supabaseClient.js           # Supabase Client instansiasi
└── pages/
    └── Dashboard.jsx               # Halaman utama integrator dashboard
```

Cukup salin masing-masing kode dari tab **Langkah 4 (Kode Jadi)** pada Setup Wizard dan simpan ke lokasi file di atas tanpa perlu melakukan modifikasi kode tambahan.

---

## 5. Pengembangan & Rilis Paket

### Skrip Lokal
```bash
# Jalankan pengujian unit (Jest)
npm test

# Build modul ke folder dist/ (ESM & CommonJS)
npm run build
```

### Langkah Rilis Versi Baru ke NPM (v1.3.8)
1. Pastikan Anda sudah login ke registry npm:
   ```bash
   npm login
   ```
2. Jalankan perintah kenaikan versi dan rilis:
   ```bash
   npm version patch  # Menaikkan versi patch, misal: 1.3.7 -> 1.3.8
   npm publish        # Masukkan kode OTP 2FA saat diminta terminal
   ```

---
**Made with ❤️ for UMKM Indonesia**
