# @rozaqi02/reusable-dashboard

Modul dashboard admin reusable untuk aplikasi UMKM berbasis React + Supabase.
Mendukung berbagai domain bisnis (travel, toko online, UMKM generik) tanpa menulis ulang komponen.
CSS sudah terbundle — tidak perlu konfigurasi Tailwind.

[![version](https://img.shields.io/badge/version-1.1.1-blue)](./CHANGELOG.md)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![npm](https://img.shields.io/badge/npm-%40rozaqi02%2Freusable--dashboard-red)](https://www.npmjs.com/package/@rozaqi02/reusable-dashboard)

---

## Daftar Isi

1. [Instalasi](#1-instalasi)
2. [Prasyarat Teknis](#2-prasyarat-teknis)
3. [Preset yang Tersedia](#3-preset-yang-tersedia)
4. [Quick Start — Toko Sepatu (Contoh Lengkap)](#4-quick-start--toko-sepatu)
5. [Quick Start — Cidika Travel](#5-quick-start--cidika-travel)
6. [Setup Database Supabase](#6-setup-database-supabase)
7. [Cara Membuat Adapter untuk Domain Bisnis Baru](#7-cara-membuat-adapter-untuk-domain-bisnis-baru)
8. [Konfigurasi Widget](#8-konfigurasi-widget)
9. [Label & Internasionalisasi](#9-label--internasionalisasi)
10. [API Reference Lengkap](#10-api-reference-lengkap)
11. [Pengembangan & Kontribusi](#11-pengembangan--kontribusi)

---

## 1. Instalasi

```bash
npm install @rozaqi02/reusable-dashboard
npm install recharts @supabase/supabase-js
```

### Import CSS

CSS modul harus di-import secara eksplisit di file CSS utama project kamu.

**Create React App** — tambahkan di `src/index.css`:
```css
@import "~@rozaqi02/reusable-dashboard/dist/index.css";
```

**Vite** — tambahkan di `src/index.css` atau `src/main.jsx`:
```css
/* index.css */
@import "@rozaqi02/reusable-dashboard/dist/index.css";
```
```jsx
// atau di main.jsx
import "@rozaqi02/reusable-dashboard/dist/index.css";
```

**Next.js** — tambahkan di `app/globals.css` atau `pages/_app.jsx`:
```css
@import "@rozaqi02/reusable-dashboard/dist/index.css";
```

---

## 2. Prasyarat Teknis

| Prasyarat | Versi Minimum | Keterangan |
|-----------|---------------|------------|
| Node.js | 16.x | Runtime JavaScript |
| React | 18.0.0 | UI framework |
| recharts | 2.0.0 | Library chart (AreaChart, PieChart, BarChart) |
| @supabase/supabase-js | 2.0.0 | Client Supabase untuk koneksi database |
| Akun Supabase | — | Gratis di [supabase.com](https://supabase.com) |

Modul ini dirancang khusus untuk aplikasi React yang menggunakan Supabase sebagai backend.
Belum mendukung backend lain (Firebase, REST API, GraphQL) tanpa menulis data source sendiri.

---

## 3. Preset yang Tersedia

Modul menyediakan **3 preset siap pakai** untuk domain bisnis yang berbeda:

| Preset | Domain | Tabel Supabase yang Dibutuhkan |
|--------|--------|-------------------------------|
| **Cidika Travel** | Travel agency / paket wisata | `bookings`, `packages`, `package_locales`, `page_sections` |
| **Toko Sepatu** | Toko online / e-commerce | `orders`, `order_items`, `products`, `customers` |
| **Dummy UMKM** | UMKM generik | Bisa pakai struktur toko sepatu atau buat sendiri |

Setiap preset sudah termasuk: konfigurasi widget, data adapter, dan data source Supabase.

---

## 4. Quick Start — Toko Sepatu

Ini adalah contoh paling lengkap. Ikuti step by step dari nol.

### Step 1 — Setup Supabase

**A. Buat project Supabase** di [app.supabase.com](https://app.supabase.com)

**B. Jalankan SQL schema** berikut di Supabase SQL Editor
(Settings → SQL Editor → New Query):

```sql
-- Tabel pelanggan
CREATE TABLE public.customers (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  city text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT customers_pkey PRIMARY KEY (id)
);

-- Tabel produk
CREATE TABLE public.products (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL DEFAULT 'Generic',
  category text NOT NULL DEFAULT 'sneakers',
  price_idr integer NOT NULL,
  stock integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT products_pkey PRIMARY KEY (id)
);

-- Tabel pesanan
CREATE TABLE public.orders (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL,
  total_amount integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT orders_pkey PRIMARY KEY (id),
  CONSTRAINT orders_customer_id_fkey FOREIGN KEY (customer_id)
    REFERENCES public.customers(id)
);

-- Tabel detail item pesanan
CREATE TABLE public.order_items (
  id bigint GENERATED ALWAYS AS IDENTITY,
  order_id uuid NOT NULL,
  product_id uuid NOT NULL,
  qty integer NOT NULL DEFAULT 1,
  price_idr integer NOT NULL,
  subtotal integer NOT NULL,
  CONSTRAINT order_items_pkey PRIMARY KEY (id),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id)
    REFERENCES public.orders(id),
  CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id)
    REFERENCES public.products(id)
);

-- Aktifkan Realtime (untuk fitur live update)
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
ALTER PUBLICATION supabase_realtime ADD TABLE public.customers;
```

**C. Isi data contoh** (opsional, untuk testing):

File seed data lengkap tersedia di:
`examples/toko-sepatu-example/seed-data.sql` dalam repositori ini.

**D. Aktifkan Realtime** di Supabase Dashboard:
Database → Replication → centang tabel `orders`, `products`, `customers`.

### Step 2 — Buat Supabase client

```js
// src/lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,    // CRA
  process.env.REACT_APP_SUPABASE_ANON_KEY
  // Jika pakai Vite: import.meta.env.VITE_SUPABASE_URL
);
```

```env
# .env (di root project)
REACT_APP_SUPABASE_URL=https://xxxxxx.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Jika pakai Vite:
# VITE_SUPABASE_URL=https://xxxxxx.supabase.co
# VITE_SUPABASE_ANON_KEY=eyJ...
```

Nilai URL dan ANON KEY didapat dari Supabase Dashboard:
**Settings → API → Project URL & anon key**.

### Step 3 — Implementasi halaman Dashboard

```jsx
// src/pages/Dashboard.jsx
import React, { useMemo } from "react";
import { supabase } from "../lib/supabaseClient";
import {
  ReusableDashboardView,
  tokoSepatuWidgetConfig,
  createTokoSepatuSupabaseSource,
  adaptTokoSepatuData,
  createEmptyTokoSepatuData,
  useReusableDashboard,
} from "@rozaqi02/reusable-dashboard";

// Inisialisasi data source — dibuat sekali di luar komponen
const source = createTokoSepatuSupabaseSource(supabase);

// Label UI dalam Bahasa Indonesia
// Ganti nilai-nilai ini sesuai bahasa/konteks bisnis kamu
const labels = {
  title: "Dashboard Toko Saya",
  refresh: "Refresh",
  liveUpdate: "Live",
  loadFailed: "Gagal memuat data.",
  retry: "Coba Lagi",
  confirmedOnly: "Confirmed",
  pendingOnly: "Pending",
  allStatus: "Semua Status",
  showPendingOverlay: "Tampilkan pending",
  allAudience: "Semua",
  audienceDomestic: "Domestic",
  audienceForeign: "Foreign",
  customDate: "Kustom",
  reset: "Reset",
  topSort: "Urutkan",
  sortBookings: "Qty Terjual",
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
  date: "Tanggal",
  customer: "Pelanggan",
  package: "Produk",
  audience: "Audiens",
  total: "Total",
  status: "Status",
  noRecentBookings: "Belum ada pesanan",
  bookingsMetric: "Pesanan",
  revenueMetric: "Pendapatan",
  pendingMetric: "Pesanan (Pending)",
  confirmedBookingMetric: "Pesanan (Confirmed)",
  confirmedRevenueMetric: "Pendapatan (Confirmed)",
  unknownAudience: "Unknown",
  dayLabel: (n) => `${n} hari`,
  formatStatusLabel: (s) => ({ confirmed: "Confirmed", pending: "Pending", cancelled: "Cancelled" })[s] || s,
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

### Step 4 — Jalankan

```bash
npm start   # Create React App
# atau
npm run dev  # Vite
```

Buka browser → dashboard tampil dengan data dari Supabase.

---

## 5. Quick Start — Cidika Travel

Ganti hanya 4 baris dari contoh Toko Sepatu di atas:

```jsx
import {
  ReusableDashboardView,
  cidikaWidgetConfig,              // ← ganti ini
  createCidikaSupabaseSource,      // ← ganti ini
  adaptCidikaDashboardData,        // ← ganti ini
  createEmptyDashboardData,        // ← ganti ini
  createDashboardLabels,
  useReusableDashboard,
} from "@rozaqi02/reusable-dashboard";

// Jika pakai react-i18next:
const { t } = useTranslation();
const labels = useMemo(() => createDashboardLabels(t), [t]);

// Jika tidak pakai i18n, gunakan objek labels manual seperti contoh Toko Sepatu

const source = createCidikaSupabaseSource(supabase);

const state = useReusableDashboard({
  config: cidikaWidgetConfig,
  dataSource: source,
  adapter: adaptCidikaDashboardData,
  createEmptyState: createEmptyDashboardData,
  languageCode: "id",
  dateLocale: "id-ID",
  labels,
});
```

**Tabel Supabase yang dibutuhkan untuk Cidika Travel:**

```sql
-- Tabel utama
bookings (id, created_at, total_idr, status, package_id, audience, customer_name)
packages (id, slug, price, is_active)
package_locales (package_id, lang, title)  -- untuk nama paket multi-bahasa
page_sections (id, page_id, type, order)   -- untuk menghitung jumlah section
```

---

## 6. Setup Database Supabase

### Cara mendapatkan URL dan API Key

1. Login ke [app.supabase.com](https://app.supabase.com)
2. Buka project kamu
3. Klik **Settings** (ikon gear) di sidebar kiri
4. Klik **API**
5. Salin:
   - **Project URL** → `REACT_APP_SUPABASE_URL`
   - **anon public** key → `REACT_APP_SUPABASE_ANON_KEY`

### Mengaktifkan Realtime (wajib untuk live update)

1. Di Supabase Dashboard, klik **Database** di sidebar
2. Klik **Replication**
3. Di bagian **Source**, aktifkan toggle untuk tabel yang ingin di-listen
4. Atau jalankan SQL berikut:

```sql
-- Untuk Toko Sepatu:
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;

-- Untuk Cidika Travel:
ALTER PUBLICATION supabase_realtime ADD TABLE public.bookings;
ALTER PUBLICATION supabase_realtime ADD TABLE public.packages;
```

### Row Level Security (RLS)

Jika dashboard tidak menampilkan data padahal data sudah ada, kemungkinan
RLS (Row Level Security) memblokir query. Solusi sementara untuk development:

```sql
-- PERHATIAN: Hanya untuk development. Jangan gunakan di production
-- tanpa menambahkan policy yang benar.
ALTER TABLE public.orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.products DISABLE ROW LEVEL SECURITY;
```

Untuk production, tambahkan policy yang sesuai:

```sql
-- Contoh policy: izinkan semua operasi SELECT untuk role anon
CREATE POLICY "Allow read for anon" ON public.orders
  FOR SELECT TO anon USING (true);
```

---

## 7. Cara Membuat Adapter untuk Domain Bisnis Baru

Jika bisnis kamu tidak cocok dengan preset yang ada, kamu bisa membuat
adapter sendiri. Adapter adalah fungsi JavaScript yang mengubah data mentah
dari Supabase ke format yang dipahami oleh komponen dashboard.

### Kontrak data yang harus dikembalikan adapter

```javascript
// Format yang harus dikembalikan oleh adapter
{
  stats: {
    bookingsConfirm: number,  // jumlah transaksi confirmed
    bookingsPending: number,  // jumlah transaksi pending
    revenueConfirm: number,   // total pendapatan (dalam Rupiah, integer)
    packages: number,         // jumlah produk/paket
    sections: number,         // jumlah kategori/section (opsional, bisa 0)
    avgRevenue: number,       // rata-rata pendapatan per transaksi
    conversionRate: number,   // persentase konversi (0–100)
  },
  charts: {
    dailyTrends: [            // untuk area chart tren harian
      {
        dateKey: "2026-05-01",          // format YYYY-MM-DD
        label: "01 Mei",               // label untuk sumbu X chart
        count: 5,                      // jumlah transaksi confirmed
        revenue: 2500000,              // total revenue
        pendingCount: 2,               // jumlah pending (untuk overlay)
      }
    ],
    statusDistribution: [     // untuk pie chart distribusi status
      { status: "confirmed", label: "Confirmed", count: 30 },
      { status: "pending",   label: "Pending",   count: 10 },
    ],
    audienceDistribution: [], // untuk pie chart distribusi audiens (boleh kosong [])
    topPackages: [            // untuk bar chart produk/paket terlaris
      { packageId: "uuid", name: "Nama Produk", value: 10 },
    ],
  },
  table: {
    recentBookings: [         // untuk tabel transaksi terbaru
      {
        id: "uuid",
        createdAt: "2026-05-01T10:00:00Z",  // ISO string
        customerName: "Budi Santoso",
        packageName: "Nama Produk",
        audienceLabel: "Domestic",          // label audiens (boleh "-")
        totalIDR: 500000,                   // dalam Rupiah (integer)
        status: "confirmed",                // lowercase
        statusLabel: "Confirmed",           // label untuk ditampilkan
      }
    ],
  },
}
```

### Contoh adapter sederhana

```javascript
// src/adapters/laundryAdapter.js
import { toNumber, buildDayBuckets } from "@rozaqi02/reusable-dashboard";

export function createEmptyLaundryData() {
  return {
    stats: { bookingsConfirm: 0, bookingsPending: 0, revenueConfirm: 0,
             packages: 0, sections: 0, avgRevenue: 0, conversionRate: 0 },
    charts: { dailyTrends: [], statusDistribution: [], audienceDistribution: [], topPackages: [] },
    table: { recentBookings: [] },
  };
}

export function adaptLaundryData({ raw, filters, range, dateLocale, labels }) {
  if (!raw) return createEmptyLaundryData();

  const orders = raw.bookings || [];   // nama field bisa disesuaikan di data source
  const recent = raw.recent || [];

  // Bangun bucket harian
  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(dailyBuckets.map(b => [b.dateKey, b]));

  let confirmed = 0, pending = 0, revenue = 0;
  const statusMap = new Map();

  orders.forEach(row => {
    const status = (row.status || "pending").toLowerCase();
    const amount = toNumber(row.total_price);  // sesuaikan nama kolom
    const dayKey = row.created_at?.slice(0, 10);

    statusMap.set(status, (statusMap.get(status) || 0) + 1);

    const bucket = dayLookup.get(dayKey);
    if (bucket && status === "confirmed") {
      bucket.count += 1;
      bucket.revenue += amount;
    }

    if (status === "confirmed") { confirmed++; revenue += amount; }
    else if (status === "pending") pending++;
  });

  return {
    stats: {
      bookingsConfirm: confirmed,
      bookingsPending: pending,
      revenueConfirm: revenue,
      packages: toNumber(raw.staticCounts?.packages),
      sections: 0,
      avgRevenue: confirmed > 0 ? Math.round(revenue / confirmed) : 0,
      conversionRate: confirmed + pending > 0 ? Math.round(confirmed / (confirmed + pending) * 100) : 0,
    },
    charts: {
      dailyTrends: dailyBuckets,
      statusDistribution: Array.from(statusMap.entries()).map(([status, count]) => ({
        status, label: labels?.formatStatusLabel?.(status) || status, count
      })),
      audienceDistribution: [],
      topPackages: [],
    },
    table: {
      recentBookings: recent.map(row => ({
        id: row.id,
        createdAt: row.created_at,
        customerName: row.customer_name || "-",
        packageName: row.service_type || "-",  // sesuaikan nama kolom
        audienceLabel: "-",
        totalIDR: toNumber(row.total_price),
        status: (row.status || "pending").toLowerCase(),
        statusLabel: labels?.formatStatusLabel?.(row.status) || row.status,
      })),
    },
  };
}
```

### Contoh data source sederhana

```javascript
// src/datasources/laundryDataSource.js
export function createLaundrySupabaseSource(supabase) {
  return {
    async fetchDashboardSnapshot({ fromISO, toISO, statusScope }) {
      // Query utama
      const { data: orders = [] } = await supabase
        .from("laundry_orders")       // sesuaikan nama tabel
        .select("id, created_at, customer_name, total_price, status, service_type")
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: true });

      // Query recent (10 terbaru)
      const recentQuery = supabase
        .from("laundry_orders")
        .select("id, created_at, customer_name, total_price, status, service_type")
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: false })
        .limit(10);
      if (statusScope && statusScope !== "all") recentQuery.eq("status", statusScope);
      const { data: recent = [] } = await recentQuery;

      // Hitung jumlah layanan (opsional)
      const { count: serviceCount } = await supabase
        .from("services")
        .select("*", { count: "exact", head: true });

      return {
        bookings: orders,             // wajib, nama harus "bookings"
        recent,                       // wajib, nama harus "recent"
        packageLocales: [],           // kosong jika tidak ada multi-bahasa
        staticCounts: {
          packages: serviceCount || 0,
          sections: 0,
        },
      };
    },

    // Opsional: subscribe ke perubahan realtime
    subscribeLiveUpdate(onEvent) {
      const channel = supabase
        .channel("laundry-dashboard-live")
        .on("postgres_changes", { event: "*", schema: "public", table: "laundry_orders" }, onEvent)
        .subscribe();
      return () => supabase.removeChannel(channel);
    },
  };
}
```

---

## 8. Konfigurasi Widget

Widget configuration menentukan apa yang ditampilkan di dashboard.
Kamu bisa gunakan preset yang ada atau buat konfigurasi baru.

```javascript
export const myConfig = {
  id: "my.dashboard",

  // Filter default saat pertama kali dibuka
  defaultFilters: {
    statusScope: "confirmed",          // "confirmed" | "pending" | "all"
    includePendingOverlay: false,      // tampilkan overlay pending di chart?
    audience: "",                      // "" | "domestic" | "foreign"
    daysPreset: 30,                    // 7 | 30 | 90 | 0 (0 = custom range)
    sortPkgBy: "revenue",              // "bookings" | "revenue"
    sortPkgDir: "desc",                // "desc" | "asc"
  },

  widgets: {
    // Stat cards (1–4 kartu)
    stats: [
      {
        id: "totalOrders",
        label: "confirmedBookings",     // key dari objek labels
        icon: "TrendingUp",             // nama ikon Lucide
        valueKey: "bookingsConfirm",    // key dari data.stats yang dikembalikan adapter
        format: "number",              // "number" | "currency" | "percent"
        accentColor: "blue",           // "blue" | "green" | "violet" | "orange" | "sky" | "rose"
      },
      {
        id: "totalRevenue",
        label: "confirmedRevenue",
        icon: "DollarSign",
        valueKey: "revenueConfirm",
        format: "currency",
        accentColor: "green",
      },
    ],

    // Chart cards (1–4 chart)
    charts: [
      {
        id: "trendHarian",
        type: "dailyArea",             // "dailyArea" | "statusPie" | "audiencePie" | "topPackagesBar"
        label: "dailyTrends",          // key dari objek labels
        icon: "BarChart3",
      },
      {
        id: "distribusiStatus",
        type: "statusPie",
        label: "statusDistribution",
        icon: "PieChart",
      },
    ],

    // Tabel (hanya 1)
    table: {
      id: "recentOrders",
      label: "recentBookings",         // key dari objek labels
      icon: "Calendar",
      emptyLabel: "noRecentBookings",  // key dari objek labels, untuk empty state
      columns: [
        { id: "date",     label: "date",     accessor: "createdAt",    type: "date" },
        { id: "customer", label: "customer", accessor: "customerName" },
        { id: "product",  label: "package",  accessor: "packageName" },
        { id: "total",    label: "total",    accessor: "totalIDR",     type: "currency" },
        {
          id: "status", label: "status", accessor: "statusLabel",
          type: "statusBadge",
          statusAccessor: "status",   // kolom yang berisi status lowercase (confirmed/pending/cancelled)
        },
      ],
    },
  },
};
```

**Tipe kolom tabel:**
| `type` | Format Output |
|--------|---------------|
| `date` | Diformat dengan `dateLocale` (contoh: "01 Mei 2026") |
| `currency` | Diformat dengan prefix "Rp" dan titik ribuan |
| `statusBadge` | Badge berwarna sesuai status |
| _(tanpa type)_ | Ditampilkan apa adanya (string) |

**Nama ikon yang tersedia:**
`TrendingUp`, `TrendingDown`, `DollarSign`, `Users`, `PieChart`, `BarChart3`,
`Calendar`, `RotateCcw`, `Search`, `ChevronLeft`, `ChevronRight`, `ArrowUp`,
`ArrowDown`, `AlertCircle`

---

## 9. Label & Internasionalisasi

### Tanpa i18n (objek manual)

Buat objek labels dengan semua key yang diperlukan:

```javascript
const labels = {
  // Header
  title: "Dashboard",
  refresh: "Refresh",
  liveUpdate: "Live",
  loadFailed: "Gagal memuat data.",
  retry: "Coba Lagi",

  // Filter
  confirmedOnly: "Confirmed",
  pendingOnly: "Pending",
  allStatus: "Semua Status",
  showPendingOverlay: "Tampilkan pending",
  allAudience: "Semua",
  audienceDomestic: "Domestic",
  audienceForeign: "Foreign",
  customDate: "Kustom",
  reset: "Reset",
  topSort: "Urutkan",
  sortBookings: "Qty Terjual",
  sortRevenue: "Revenue",
  sortDesc: "Turun",
  sortAsc: "Naik",

  // Stat cards (sesuaikan dengan valueKey di config)
  confirmedBookings: "Total Pesanan",
  confirmedRevenue: "Total Pendapatan",
  avgRevenue: "Rata-rata / Pesanan",
  conversionRate: "Conversion Rate",
  totalProducts: "Total Produk",

  // Chart & tabel
  dailyTrends: "Tren Harian",
  statusDistribution: "Distribusi Status",
  audienceDistribution: "Distribusi Audiens",
  topPackages: "Produk Terlaris",
  recentBookings: "Pesanan Terbaru",
  date: "Tanggal",
  customer: "Pelanggan",
  package: "Produk",
  audience: "Audiens",
  total: "Total",
  status: "Status",
  noRecentBookings: "Belum ada pesanan",

  // Chart metrics
  bookingsMetric: "Pesanan",
  revenueMetric: "Pendapatan",
  pendingMetric: "Pesanan (Pending)",
  confirmedBookingMetric: "Pesanan (Confirmed)",
  confirmedRevenueMetric: "Pendapatan (Confirmed)",
  unknownAudience: "Unknown",

  // Fungsi formatter (wajib ada)
  dayLabel: (n) => `${n} hari`,
  formatStatusLabel: (status) => ({
    confirmed: "Confirmed",
    pending: "Pending",
    cancelled: "Cancelled",
    shipped: "Dikirim",
    delivered: "Terkirim",
  })[status] || status,
  formatAudienceLabel: (value) => value || "Unknown",
};
```

### Dengan react-i18next

```jsx
import { useTranslation } from "react-i18next";
import { createDashboardLabels } from "@rozaqi02/reusable-dashboard";

function Dashboard() {
  const { t, i18n } = useTranslation();
  const languageCode = (i18n.language || "id").slice(0, 2);
  const dateLocale = languageCode === "id" ? "id-ID" : "en-US";
  const labels = useMemo(() => createDashboardLabels(t), [t]);
  // ...
}
```

> `createDashboardLabels(t)` menggunakan key i18n dari namespace default.
> Pastikan file terjemahan kamu memiliki key `admin.dashboard.*`.

---

## 10. API Reference Lengkap

### Config

| Export | Tipe | Deskripsi |
|--------|------|-----------|
| `cidikaWidgetConfig` | Object | Config dashboard Cidika Travel |
| `tokoSepatuWidgetConfig` | Object | Config dashboard Toko Sepatu |
| `dummyUmkmWidgetConfig` | Object | Config dashboard UMKM generik |

### Data Source

| Export | Parameter | Deskripsi |
|--------|-----------|-----------|
| `createCidikaSupabaseSource(supabase)` | Supabase client | Data source Cidika Travel |
| `createTokoSepatuSupabaseSource(supabase)` | Supabase client | Data source Toko Sepatu |

### Data Adapter

| Export | Parameter | Deskripsi |
|--------|-----------|-----------|
| `adaptCidikaDashboardData({ raw, filters, range, dateLocale, languageCode, labels })` | — | Adapter Cidika |
| `createEmptyDashboardData()` | — | Empty state Cidika |
| `adaptTokoSepatuData({ raw, filters, range, dateLocale, labels })` | — | Adapter Toko Sepatu |
| `createEmptyTokoSepatuData()` | — | Empty state Toko Sepatu |
| `adaptDummyUmkmData({ raw, filters, range, dateLocale, labels })` | — | Adapter UMKM generik |
| `createEmptyDummyUmkmData()` | — | Empty state UMKM generik |

### Hook Utama

```typescript
const state = useReusableDashboard({
  config: object,              // Widget configuration
  dataSource: object,          // Objek dari createXxxSupabaseSource()
  adapter: Function,           // Fungsi adaptXxxData
  createEmptyState: Function,  // Fungsi createEmptyXxxData
  languageCode: "id" | "en",
  dateLocale: "id-ID" | "en-US",
  labels: object,
});

// state yang dikembalikan:
state.data              // Data dashboard terproses
state.loading           // boolean — sedang loading?
state.error             // string — pesan error (kosong jika tidak ada)
state.filters           // State filter aktif saat ini
state.updateFilter      // (field: string, value: any) => void
state.resetFilters      // () => void
state.refresh           // ({ silent?: boolean }) => void
state.liveUpdateEnabled // boolean — realtime subscription aktif?
state.lastUpdatedAt     // Date | null
state.range             // { fromISO, toISO, daysWindow }
```

### Komponen

| Komponen | Deskripsi |
|----------|-----------|
| `ReusableDashboardView` | Halaman dashboard lengkap — gunakan ini untuk integrasi cepat |
| `StatCard` | Kartu metrik dengan warna aksen |
| `ChartCard` | Kartu grafik (area/pie/bar) |
| `DataTable` | Tabel dengan search, sort, pagination |
| `FilterPanel` | Panel filter |
| `SearchBar` | Input pencarian |
| `DateRangeFilter` | Filter rentang tanggal (dropdown picker) |
| `Badge` | Label status berwarna |
| `Button` | Tombol |
| `Input` | Input field |
| `Typography` | Komponen teks |
| `Icon` | Ikon (Lucide) |
| `SkeletonLoader` | Placeholder loading |
| `DashboardLayout` | Template layout dengan slot sidebar dan content |
| `SidebarNavigation` | Navigasi sidebar |
| `TopbarHeader` | Header atas |

### Utility

| Function | Deskripsi |
|----------|-----------|
| `createDashboardLabels(t)` | Buat labels dari fungsi `t` react-i18next |
| `createDefaultFilters(base?)` | Buat state filter default |
| `resolveDateRange({ daysPreset, dateFrom, dateTo })` | Resolve ke `{ fromISO, toISO, daysWindow }` |
| `formatYYYYMMDD(date)` | Format `Date` ke `"YYYY-MM-DD"` |
| `formatIDR(value)` | Format angka ke format Rupiah (`1.500.000`) |
| `formatDate(value, locale)` | Format ISO date string dengan locale |
| `shortId(value, length?)` | Potong string (default 8 karakter) |
| `toNumber(value)` | Konversi ke angka, fallback ke 0 |
| `buildDayBuckets(daysWindow, fromISO, dateLocale)` | Bangun array bucket harian untuk chart |
| `sortMapEntries(map, direction)` | Urutkan entri Map berdasarkan nilai |

---

## 11. Pengembangan & Kontribusi

```bash
# Clone repository
git clone https://github.com/rozaqi02/reusable-dashboard-umkm.git
cd reusable-dashboard-umkm

# Install dependencies
npm install

# Build
npm run build        # Output ke dist/

# Test
npm test             # Jest + React Testing Library
npm test -- --coverage  # Lihat code coverage

# Publish versi baru
npm version patch    # 1.0.0 → 1.0.1
npm version minor    # 1.0.0 → 1.1.0
npm publish          # Build otomatis sebelum publish
```

---

## License

MIT — Ahmad Abror Rozaqi Fatoni

---

**Made with ❤️ for UMKM Indonesia**
