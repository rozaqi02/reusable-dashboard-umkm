# @rozaqi02/reusable-dashboard

Modul dashboard admin reusable untuk aplikasi UMKM berbasis React + Supabase.
Mendukung berbagai domain bisnis (travel, retail, jasa laundry) secara plug-and-play tanpa menulis ulang komponen presentasi. CSS sudah ter-bundle — tidak memerlukan konfigurasi Tailwind CSS tambahan.

[![version](https://img.shields.io/badge/version-1.3.6-blue)](./CHANGELOG.md)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![npm](https://img.shields.io/badge/npm-%40rozaqi02%2Freusable--dashboard-red)](https://www.npmjs.com/package/@rozaqi02/reusable-dashboard)

---

## Daftar Isi

1. [⚡ Cara Tercepat — `<AutoDashboard>` (Zero-Config)](#1-cara-tercepat--autodashboard-zero-config)
2. [📦 Instalasi & Prasyarat](#2-instalasi--prasyarat)
3. [🛠️ Quick Start 1 — Toko Sepatu (UMKM Retail)](#3-quick-start-1--toko-sepatu-umkm-retail)
4. [✈️ Quick Start 2 — Cidika Travel (UMKM Travel)](#4-quick-start-2--cidika-travel-umkm-travel)
5. [🧺 Cara Membuat Adapter Baru — Laundry App (UMKM Jasa)](#5-cara-membuat-adapter-baru--laundry-app-umkm-jasa)
6. [⚙️ Konfigurasi Widget (Widget Config)](#6-konfigurasi-widget-widget-config)
7. [🌐 Label & Lokalisasi](#7-label--lokalisasi)
8. [📖 API Reference](#8-api-reference)
9. [🧙 Setup Wizard & AutoDashboard Config](#9-setup-wizard--autodashboard-config)
10. [🚀 Pengembangan & Rilis Paket](#10-pengembangan--rilis-paket)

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
1. **Setup Wizard Otomatis**: Saat halaman pertama kali dibuka, wizard interaktif akan membimbing Anda untuk memilih tabel Supabase dan memetakan kolom-kolom transaksi (tanggal, status, total harga, nama pelanggan, nama item).
2. **Local Persistence**: Hasil konfigurasi disimpan di `localStorage` (`rdb_wizard_config`) dan dashboard langsung dirender secara real-time.
3. **Paginasi & Filter**: Dilengkapi selector baris (**5/10/25/50**) dan filter global (status, tanggal) secara out-of-the-box.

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

## 3. Quick Start 1 — Toko Sepatu (UMKM Retail)

Studi kasus ini mendemonstrasikan implementasi dashboard retail dengan relasi transaksi yang kompleks (`orders` -> `order_items` -> `products`).

### Langkah 1: Setup Database Supabase
Jalankan skema SQL berikut di SQL Editor Supabase Anda:
```sql
CREATE TABLE public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price_idr integer NOT NULL
);

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES public.customers(id),
  total_amount integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE public.order_items (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id),
  qty integer NOT NULL DEFAULT 1,
  subtotal integer NOT NULL
);

-- Aktifkan Realtime Replication
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
```

### Langkah 2: Buat Supabase Client
```javascript
// src/lib/supabaseClient.js
import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

### Langkah 3: Rangkai Dashboard di Halaman React
Gunakan preset bawaan `tokoSepatuWidgetConfig`, `createTokoSepatuSupabaseSource`, dan `adaptTokoSepatuData` yang sudah di-export oleh modul:

```jsx
// src/pages/TokoSepatuDashboard.jsx
import { supabase } from "../lib/supabaseClient";
import {
  ReusableDashboardView, useReusableDashboard,
  tokoSepatuWidgetConfig,
  createTokoSepatuSupabaseSource,
  adaptTokoSepatuData, createEmptyTokoSepatuData
} from "@rozaqi02/reusable-dashboard";

const source = createTokoSepatuSupabaseSource(supabase);
const labels = {
  title: "Dashboard Toko Sepatu",
  confirmedBookings: "Total Transaksi",
  confirmedRevenue: "Total Pendapatan",
  avgRevenue: "Rata-rata Pendapatan",
  totalProducts: "Total Terjual",
  dailyTrends: "Tren Penjualan Harian",
  statusDistribution: "Distribusi Status Pesanan",
  topPackages: "Produk Sepatu Terlaris",
  recentBookings: "Daftar Pesanan Terbaru",
  // ... override label UI lainnya
};

export default function TokoSepatuDashboard() {
  const state = useReusableDashboard({
    config: tokoSepatuWidgetConfig,
    dataSource: source,
    adapter: adaptTokoSepatuData,
    createEmptyState: createEmptyTokoSepatuData,
    languageCode: "id",
    dateLocale: "id-ID",
    labels,
  });

  return <ReusableDashboardView {...state} config={tokoSepatuWidgetConfig} labels={labels} />;
}
```

---

## 4. Quick Start 2 — Cidika Travel (UMKM Travel)

Cidika Travel menggunakan skema multibahasa untuk nama paket wisata dan filter audiens (domestic/foreign). 

### Langkah 1: Struktur Tabel yang Dibutuhkan
```sql
bookings (id, created_at, total_idr, status, package_id, audience, customer_name)
packages (id, slug, price, is_active)
package_locales (package_id, lang, title)
page_sections (id, page_id, type)
```

### Langkah 2: Kode Integrasi Halaman
Ganti preset impor pada langkah quick start sebelumnya dengan kode berikut:
```javascript
import {
  cidikaWidgetConfig,
  createCidikaSupabaseSource,
  adaptCidikaDashboardData,
  createEmptyDashboardData
} from "@rozaqi02/reusable-dashboard";

const source = createCidikaSupabaseSource(supabase);
// Masukkan parameter ke useReusableDashboard...
```

---

## 5. Cara Membuat Adapter Baru — Laundry App (UMKM Jasa)

Jika domain bisnis Anda berbeda dari preset (misalnya jasa laundry), Anda cukup membuat 3 file kustomisasi di tingkat aplikasi Anda tanpa memodifikasi kode modul.

### Langkah 1: Buat Data Source (`laundryDataSource.js`)
Data source adalah satu-satunya komponen yang berinteraksi langsung dengan database Anda.
```javascript
// src/datasources/laundryDataSource.js
export function createLaundrySupabaseSource(supabase) {
  return {
    async fetchDashboardSnapshot({ fromISO, toISO }) {
      const { data: bookings = [] } = await supabase
        .from("laundry_orders")
        .select("id, created_at, customer_name, total_price, status, service_type")
        .gte("created_at", fromISO)
        .lte("created_at", toISO);

      const { data: recent = [] } = await supabase
        .from("laundry_orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10);

      return { bookings, recent, staticCounts: {} };
    },
    subscribeLiveUpdate(onEvent) {
      const ch = supabase.channel("laundry-live")
        .on("postgres_changes", { event: "*", schema: "public", table: "laundry_orders" }, onEvent)
        .subscribe();
      return () => supabase.removeChannel(ch);
    }
  };
}
```

### Langkah 2: Buat Data Adapter (`laundryAdapter.js`)
Adapter mentransformasikan struktur data mentah database menjadi format standar dashboard.
```javascript
// src/adapters/laundryAdapter.js
import { toNumber, buildDayBuckets } from "@rozaqi02/reusable-dashboard";

export function createEmptyLaundryData() {
  return {
    stats: { bookingsConfirm: 0, revenueConfirm: 0 },
    charts: { dailyTrends: [], statusDistribution: [] },
    table: { recentBookings: [] }
  };
}

export function adaptLaundryData({ raw, range, dateLocale, labels }) {
  if (!raw) return createEmptyLaundryData();
  const orders = raw.bookings || [];
  
  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(dailyBuckets.map(b => [b.dateKey, b]));
  const statusMap = new Map();
  let confirmed = 0;
  let revenue = 0;

  orders.forEach(row => {
    const status = String(row.status || "").toLowerCase();
    const amount = toNumber(row.total_price);
    const dayKey = String(row.created_at || "").slice(0, 10);

    statusMap.set(status, (statusMap.get(status) || 0) + 1);

    const bucket = dayLookup.get(dayKey);
    if (bucket && status === "confirmed") {
      bucket.count += 1;
      bucket.revenue += amount;
    }
    if (status === "confirmed") {
      confirmed++;
      revenue += amount;
    }
  });

  return {
    stats: { bookingsConfirm: confirmed, revenueConfirm: revenue },
    charts: {
      dailyTrends: dailyBuckets,
      statusDistribution: Array.from(statusMap.entries()).map(([status, count]) => ({
        status,
        label: labels?.formatStatusLabel?.(status) || status,
        count
      }))
    },
    table: {
      recentBookings: (raw.recent || []).map(row => ({
        id: row.id,
        createdAt: row.created_at,
        customerName: row.customer_name,
        packageName: row.service_type,
        totalIDR: toNumber(row.total_price),
        status: row.status,
        statusLabel: labels?.formatStatusLabel?.(row.status) || row.status
      }))
    }
  };
}
```

### Langkah 3: Buat Widget Config (`laundryConfig.js`)
Mendefinisikan tipe komponen UI secara deklaratif.
```javascript
// src/config/laundryConfig.js
export const laundryConfig = {
  id: "laundry.dashboard",
  defaultFilters: { statusScope: "confirmed", daysPreset: 30 },
  widgets: {
    stats: [
      { id: "orders", label: "confirmedBookings", icon: "TrendingUp", valueKey: "bookingsConfirm", format: "number" },
      { id: "revenue", label: "confirmedRevenue", icon: "DollarSign", valueKey: "revenueConfirm", format: "currency" }
    ],
    charts: [
      { id: "trend", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" },
      { id: "status", type: "statusPie", label: "statusDistribution", icon: "PieChart" }
    ],
    table: {
      id: "recentOrders",
      label: "recentBookings",
      icon: "Calendar",
      emptyLabel: "noRecentBookings",
      columns: [
        { id: "date", label: "date", accessor: "createdAt", type: "date" },
        { id: "customer", label: "customer", accessor: "customerName" },
        { id: "service", label: "package", accessor: "packageName" },
        { id: "total", label: "total", accessor: "totalIDR", type: "currency" },
        { id: "status", label: "status", accessor: "statusLabel", type: "statusBadge", statusAccessor: "status" }
      ]
    }
  }
};
```

---

## 6. Konfigurasi Widget (Widget Config)

Konfigurasi widget bertindak secara deklaratif penuh. Properti penting dalam widget config:

* **`stats[].format`**: Pilihan format `"number"` (angka biasa), `"currency"` (dengan prefix Rp dan pemisah ribuan), atau `"percent"` (ditambah simbol %).
* **`charts[].type`**: Pilihan tipe grafik:
  * `"dailyArea"`: AreaChart grafik garis tren harian.
  * `"statusPie"`: PieChart distribusi status transaksi.
  * `"audiencePie"`: PieChart segmentasi pelanggan.
  * `"topPackagesBar"`: BarChart horizontal peringkat item terlaris.
* **`table.columns[].type`**: Pilihan formatter sel kolom tabel: `"date"`, `"currency"`, `"statusBadge"`.

---

## 7. Label & Lokalisasi

Modul mendukung override bahasa dan lokalisasi secara dinamis melalui objek `labels` yang dilewatkan ke komponen presentasi. Minimal wajib mendefinisikan objek label berikut:

```javascript
const labels = {
  title: "Dashboard",
  refresh: "Segarkan",
  liveUpdate: "Live",
  loadFailed: "Gagal memuat data",
  retry: "Coba lagi",
  allStatus: "Semua Status",
  confirmedBookings: "Total Sukses",
  confirmedRevenue: "Pendapatan",
  dailyTrends: "Tren Penjualan",
  recentBookings: "Transaksi Terbaru",
  noRecentBookings: "Tidak ada transaksi",
  dayLabel: (n) => `${n} hari`,
  formatStatusLabel: (status) => ({ confirmed: "Selesai", pending: "Proses" })[status] || status,
  formatAudienceLabel: (v) => v || "-"
};
```

---

## 8. API Reference

### useReusableDashboard Hook
```typescript
const state = useReusableDashboard({
  config: Object,
  dataSource: Object,
  adapter: Function,
  createEmptyState: Function,
  languageCode: "id" | "en",
  dateLocale: "id-ID" | "en-US",
  labels: Object
});
```

### ReusableDashboardView Component
```jsx
<ReusableDashboardView
  config={config}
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
```

---

## 9. Setup Wizard & AutoDashboard Config

Mulai versi `1.1.3`, helper `createDashboardConfig` diperkenalkan untuk menyatukan semua lapisan menjadi satu objek config terintegrasi:

```javascript
import { createDashboardConfig } from "@rozaqi02/reusable-dashboard";

const dashboardConfig = createDashboardConfig({
  widgetConfig: myWidgetConfig,
  dataSource: mySource,
  adapter: myAdapter,
  createEmptyState: createEmptyData
});
```

Jika terjadi kesalahan konfigurasi (properti wajib tidak terdefinisi), `ReusableDashboardView` secara otomatis akan merender modal overlay **Setup Wizard** untuk membimbing developer melakukan perbaikan secara interaktif.

---

## 10. Pengembangan & Rilis Paket

### Skrip Lokal
```bash
# Jalankan pengujian unit
npm test

# Build modul ke folder dist/ (ESM & CommonJS)
npm run build
```

### Langkah Rilis Versi Baru ke NPM (v1.3.6)
1. Pastikan Anda sudah login ke registry npm:
   ```bash
   npm login
   ```
2. Jalankan perintah kenaikan versi dan rilis:
   ```bash
   npm version patch  # Menaikkan versi patch, misal: 1.3.5 -> 1.3.6
   npm publish        # Masukkan kode OTP 2FA saat diminta terminal
   ```

---
**Made with ❤️ for UMKM Indonesia**
