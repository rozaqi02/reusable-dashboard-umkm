# 🎬 Panduan Demo Instalasi Modul (untuk Bimbingan)

## Pilih sesuai situasi

---

## ✅ OPSI A — Jalankan app yang sudah ada (tercepat, <2 menit)

Gunakan ini kalau cuma ingin menunjukkan dashboard berjalan.

```bash
cd D:\Projek\reusable-dashboard-umkm\examples\toko-sepatu-app
npm install
npm start
```

Buka browser: http://localhost:3000

---

## 🆕 OPSI B — Demo instalasi dari nol ke project baru (lebih kuat untuk demo)

Gunakan ini kalau dosen ingin melihat proses integrasi modul ke aplikasi baru.

### Langkah 1: Build modul dulu (pastikan dist/ fresh)

```bash
cd D:\Projek\reusable-dashboard-umkm
npm run build
```

Output: `dist/index.js` dan `dist/index.cjs` ← ini yang diinstall klien.

### Langkah 2: Buat project React baru dengan Vite

```bash
cd D:\Projek
npm create vite@latest demo-app -- --template react
cd demo-app
npm install
```

### Langkah 3: Install modul dari local path

```bash
npm install file:../reusable-dashboard-umkm
```

> Ini mensimulasikan `npm install @rozaqi02/reusable-dashboard`
> bedanya source dari lokal, bukan npm registry.

### Langkah 4: Install peer dependencies

```bash
npm install recharts @supabase/supabase-js lucide-react prop-types
npm install -D tailwindcss @tailwindcss/vite
```

### Langkah 5: Setup Tailwind

Tambahkan ke `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Di `src/index.css`, ganti semua isinya dengan:
```css
@import "tailwindcss";
```

### Langkah 6: Buat Supabase client

Buat file `src/lib/supabaseClient.js`:
```javascript
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

Buat file `.env` di root demo-app:
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```
(copy dari toko-sepatu-app/.env)

### Langkah 7: Pasang komponen dashboard

Ganti isi `src/App.jsx` dengan:
```jsx
import Dashboard from './pages/Dashboard';
import './index.css';

export default function App() {
  return <Dashboard />;
}
```

Buat `src/pages/Dashboard.jsx`:
```jsx
import React, { useMemo } from "react";
import { supabase } from "../lib/supabaseClient";
import {
  ReusableDashboardView,
  useReusableDashboard,
  tokoSepatuWidgetConfig,
  adaptTokoSepatuData,
  createEmptyTokoSepatuData,
  createTokoSepatuSupabaseSource,
} from "@rozaqi02/reusable-dashboard";

const source = createTokoSepatuSupabaseSource(supabase);

const labels = {
  title: "Dashboard Toko Sepatu",
  refresh: "Refresh",
  liveUpdate: "Live",
  loadFailed: "Gagal memuat data.",
  retry: "Coba Lagi",
  confirmedOnly: "Confirmed",
  pendingOnly: "Pending",
  allStatus: "Semua Status",
  showPendingOverlay: "Tampilkan pending",
  allAudience: "Semua",
  customDate: "Kustom",
  reset: "Reset",
  topSort: "Urutkan",
  sortBookings: "Qty",
  sortRevenue: "Revenue",
  sortDesc: "Turun",
  sortAsc: "Naik",
  confirmedBookings: "Total Pesanan",
  confirmedRevenue: "Total Pendapatan",
  avgRevenue: "Rata-rata / Pesanan",
  conversionRate: "Conversion Rate",
  totalProducts: "Total Produk",
  dailyTrends: "Tren Harian",
  statusDistribution: "Distribusi Status",
  topPackages: "Produk Terlaris",
  recentBookings: "Pesanan Terbaru",
  date: "Tanggal", customer: "Pelanggan",
  package: "Produk", total: "Total", status: "Status",
  noRecentBookings: "Belum ada pesanan",
  bookingsMetric: "Pesanan",
  revenueMetric: "Pendapatan",
  pendingMetric: "Pesanan (Pending)",
  confirmedBookingMetric: "Pesanan (Confirmed)",
  confirmedRevenueMetric: "Pendapatan (Confirmed)",
  unknownAudience: "Unknown",
  dayLabel: (n) => `${n} hari`,
  formatStatusLabel: (s) =>
    ({ confirmed: "Confirmed", pending: "Pending", cancelled: "Cancelled" })[s] || s,
  formatAudienceLabel: (v) => v || "Unknown",
};

export default function Dashboard() {
  const state = useReusableDashboard({
    config: tokoSepatuWidgetConfig,
    dataSource: source,
    adapter: adaptTokoSepatuData,
    createEmptyState: createEmptyTokoSepatuData,
    languageCode: "id",
    dateLocale: "id-ID",
    labels,
  });

  return (
    <ReusableDashboardView
      config={tokoSepatuWidgetConfig}
      labels={labels}
      loading={state.loading}
      error={state.error}
      filters={state.filters}
      onFilterChange={state.updateFilter}
      onResetFilters={state.resetFilters}
      onRefresh={state.refresh}
      data={state.data}
      dateLocale="id-ID"
      liveUpdateEnabled={state.liveUpdateEnabled}
    />
  );
}
```

### Langkah 8: Jalankan

```bash
npm run dev
```

Buka browser: http://localhost:5173

---

## 💡 Poin yang bisa dijelaskan ke dosen saat demo

1. **"Saya hanya perlu 1 perintah install"**
   `npm install @rozaqi02/reusable-dashboard`

2. **"Komponen inti tidak diubah sama sekali"**
   File `ReusableDashboardView`, `useReusableDashboard`, `StatCard`, `ChartCard`, `DataTable`
   → semua dari modul, tidak ada yang ditulis ulang.

3. **"Yang perlu saya buat hanya 3 hal"**
   - Widget config (sudah disediakan: `tokoSepatuWidgetConfig`)
   - Data adapter (sudah disediakan: `adaptTokoSepatuData`)
   - Data source (sudah disediakan: `createTokoSepatuSupabaseSource`)

4. **"Untuk domain bisnis lain, saya hanya ganti 3 file itu"**
   Cidika Travel pakai `cidikaWidgetConfig`, `adaptCidikaDashboardData`, `createCidikaSupabaseSource`
   → komponen tampilan 100% sama.

5. **"Live update otomatis tanpa reload"**
   Insert/update data di Supabase → dashboard refresh otomatis.
