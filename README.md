# @rozaqi02/reusable-dashboard

Modul dashboard admin **reusable** untuk aplikasi UMKM berbasis **React + Supabase**.

Cocok untuk domain bisnis berbeda (travel, retail, jasa, dll.) lewat **Setup Wizard** (pemetaan tabel/kolom) atau lewat **konfigurasi production** (widget config + data source + adapter). CSS sudah ter-bundle — **tidak** memerlukan Tailwind CSS.

[![version](https://img.shields.io/badge/version-1.3.9-blue)](./CHANGELOG.md)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![npm](https://img.shields.io/badge/npm-%40rozaqi02%2Freusable--dashboard-red)](https://www.npmjs.com/package/@rozaqi02/reusable-dashboard)

---

## Daftar Isi

1. [Mulai dengan AutoDashboard & Setup Wizard](#1-mulai-dengan-autodashboard--setup-wizard)
2. [Instalasi & prasyarat](#2-instalasi--prasyarat)
3. [Props AutoDashboard](#3-props-autodashboard)
4. [Standalone admin app (app admin terpisah)](#4-standalone-admin-app-app-admin-terpisah)
5. [JOIN / VIEW Builder](#5-join--view-builder)
6. [Supabase Realtime (live update)](#6-supabase-realtime-live-update)
7. [Production: simpan hasil wizard ke file](#7-production-simpan-hasil-wizard-ke-file)
8. [Jalur advanced (API manual)](#8-jalur-advanced-api-manual)
9. [Catatan teks UI (`labels`)](#9-catatan-teks-ui-labels)

---

## 1. Mulai dengan AutoDashboard & Setup Wizard

Cara **paling sederhana** memasang dashboard: render `AutoDashboard` dan ikuti wizard di browser.

> **Catatan:** Ini *setup terbimbing*, bukan “tanpa konfigurasi sama sekali”. Anda tetap memetakan tabel/kolom (lewat wizard atau props), lalu opsional mengekspor kode ke file production.

```jsx
import { AutoDashboard } from "@rozaqi02/reusable-dashboard";
import { supabase } from "./lib/supabaseClient";
import "@rozaqi02/reusable-dashboard/dist/index.css";

export default function Dashboard() {
  return <AutoDashboard supabase={supabase} />;
}
```

### Alur kerja

1. **Setup Wizard** — deteksi tabel Supabase, pilih tabel (atau VIEW), map kolom transaksi (`date`, `status`, `total`, dll.), isi **judul dashboard**.
2. **Persistensi lokal** — hasil disimpan di `localStorage` (`rdb_wizard_config`) agar kunjungan berikutnya langsung menampilkan dashboard.
3. **Filter & paginasi** — status, rentang tanggal, page size **5 / 10 / 25 / 50** tersedia out-of-the-box.
4. **Live update** — jika Realtime Supabase aktif, perubahan data dapat memicu refresh otomatis (debounce 350 ms).

### Contoh dengan props (tanpa wizard, jika mapping sudah diketahui)

```jsx
<AutoDashboard
  supabase={supabase}
  table="orders"
  columns={{
    date: "created_at",
    status: "status",
    total: "total_amount",
    customer: "customer_name",
    item: "product_name",
  }}
  confirmedValue="confirmed"
  pendingValue="pending"
  title="Dashboard Toko"
/>
```

---

## 2. Instalasi & prasyarat

```bash
npm install @rozaqi02/reusable-dashboard
npm install recharts @supabase/supabase-js
```

| Peer dependency | Versi |
|-----------------|--------|
| React / React DOM | `^18` atau `^19` |
| Recharts | `^2` atau `^3` |
| `@supabase/supabase-js` | `^2` |

### Impor CSS

Sekali saja di entry style project:

```css
/* src/index.css atau src/main.jsx */
@import "@rozaqi02/reusable-dashboard/dist/index.css";
```

atau:

```jsx
import "@rozaqi02/reusable-dashboard/dist/index.css";
```

---

## 3. Props AutoDashboard

| Prop | Wajib | Default | Keterangan |
|------|--------|---------|------------|
| `supabase` | Ya* | — | Client Supabase (`createClient`) |
| `table` | Tidak | dari wizard / `localStorage` | Nama tabel atau VIEW |
| `columns` | Tidak | dari wizard | Mapping: `date` (wajib jika tanpa wizard), `status`, `total`, `customer`, `item`, `audience` |
| `confirmedValue` | Tidak | `"confirmed"` | Nilai status “berhasil” di DB |
| `pendingValue` | Tidak | `"pending"` | Nilai status “menunggu” di DB |
| `title` | Tidak | `"Dashboard"` | **Judul** yang tampil di header (juga bisa diisi di wizard) |
| `labels` | Tidak | default Indonesia | Override kamus teks UI (lihat [§9](#9-catatan-teks-ui-labels)) |
| `languageCode` | Tidak | `"id"` | Kode bahasa (untuk pipeline data) |
| `dateLocale` | Tidak | `"id-ID"` | Locale format tanggal |

\*Tanpa `supabase`, wizard/dashboard tidak bisa mengambil data.

Jika `table` + `columns.date` belum ada (props maupun `localStorage`), **Setup Wizard** ditampilkan otomatis.

---

## 4. Standalone admin app (app admin terpisah)

Pola untuk tim yang **sudah punya app bisnis** (Laravel, PHP, ASP.NET, Django, WordPress, dll.) tetapi ingin admin dashboard di **React terpisah**.

```text
[App utama: Laravel / PHP / .NET / …]  ← operasional bisnis
              │
              │  data di Supabase / DB
              ▼
         [Supabase]
              ▲
              │  query + realtime
              │
[App admin: React]  ← project TERPISAH
   └── @rozaqi02/reusable-dashboard
```

> Modul ini **bukan** package PHP/.NET. Instal lewat **npm** di project React. SSO / shared session antara app utama dan admin **di luar cakupan** paket ini.

### Setup singkat (Vite)

```bash
npm create vite@latest my-umkm-admin -- --template react
cd my-umkm-admin
npm install
npm install @rozaqi02/reusable-dashboard recharts @supabase/supabase-js
```

`src/lib/supabaseClient.js`:

```js
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

`.env`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

`src/App.jsx`:

```jsx
import { AutoDashboard } from "@rozaqi02/reusable-dashboard";
import { supabase } from "./lib/supabaseClient";
import "@rozaqi02/reusable-dashboard/dist/index.css";

export default function App() {
  return <AutoDashboard supabase={supabase} />;
}
```

```bash
npm run dev
```

Ikuti Setup Wizard, sesuaikan **RLS/policy** Supabase agar client boleh `SELECT` (dan Realtime bila dipakai).

---

## 5. JOIN / VIEW Builder

Untuk skema relasional (mis. `orders` + `order_items` + `products`), di **langkah 2** wizard:

1. Aktifkan **"Saya perlu JOIN beberapa tabel"**.
2. Pilih tabel utama, tambah tabel relasi, tentukan FK.
3. Pilih kolom dari tabel relasi yang ikut ke VIEW.
4. Salin SQL `CREATE OR REPLACE VIEW` → jalankan di **SQL Editor Supabase**.
5. Lanjutkan wizard memakai **nama VIEW** sebagai sumber data.

Generator menambahkan `GRANT SELECT` ke role `anon` dan `authenticated` (sesuaikan policy production Anda).

---

## 6. Supabase Realtime (live update)

Badge **Live** dan refresh otomatis membutuhkan:

1. Tabel/VIEW yang dipantau masuk **Realtime publication**, misalnya:

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
```

2. Policy RLS yang mengizinkan client membaca perubahan (sesuai kebutuhan app).
3. Koneksi jaringan yang mengizinkan WebSocket ke project Supabase.

Tanpa langkah di atas, dashboard tetap jalan; pembaruan data perlu **refresh manual**.

---

## 7. Production: simpan hasil wizard ke file

`localStorage` nyaman untuk dev. Untuk production, salin **Langkah 4 (Kode Jadi)** wizard ke project:

```text
src/
├── adapters/
│   └── myDashboardAdapter.js
├── config/
│   └── myDashboardConfig.js
├── datasources/
│   └── myDashboardSource.js
├── lib/
│   └── supabaseClient.js
└── pages/
    └── Dashboard.jsx
```

Struktur ini memisahkan **config / source / adapter** di sisi app host — tanpa mengubah komponen inti paket.

---

## 8. Jalur advanced (API manual)

Selain AutoDashboard, paket mengekspor building block:

```js
import {
  createDashboardConfig,
  validateDashboardConfig,
  createUniversalWidgetConfig,
  createUniversalSource,
  adaptUniversalData,
  createEmptyUniversalData,
  useReusableDashboard,
  ReusableDashboardView,
  // atoms / molecules / organisms / …
} from "@rozaqi02/reusable-dashboard";
```

Pola ringkas:

```jsx
import {
  createUniversalSource,
  adaptUniversalData,
  createEmptyUniversalData,
  createUniversalWidgetConfig,
  useReusableDashboard,
  ReusableDashboardView,
  createDashboardLabels, // opsional, jika pakai i18n `t()`
} from "@rozaqi02/reusable-dashboard";
import "@rozaqi02/reusable-dashboard/dist/index.css";

const columns = { date: "created_at", status: "status", total: "total_idr" };
const config = createUniversalWidgetConfig(columns);
const dataSource = createUniversalSource(supabase, {
  table: "bookings",
  columns,
  confirmedValue: "confirmed",
  pendingValue: "pending",
});

const labels = {
  title: "Dashboard",
  // …override teks UI bila perlu; atau pakai createDashboardLabels(t)
  formatStatusLabel: (s) => String(s),
  formatAudienceLabel: (a) => String(a ?? "unknown"),
  loadFailed: "Gagal memuat data.",
  retry: "Coba lagi",
  // …key lain sesuai DEFAULT di AutoDashboard
};

export default function DashboardPage() {
  const dash = useReusableDashboard({
    config,
    dataSource,
    adapter: adaptUniversalData,
    createEmptyState: createEmptyUniversalData,
    languageCode: "id",
    dateLocale: "id-ID",
    labels,
  });

  return (
    <ReusableDashboardView
      config={config}
      labels={labels}
      loading={dash.loading}
      error={dash.error}
      filters={dash.filters}
      onFilterChange={dash.updateFilter}
      onResetFilters={dash.resetFilters}
      onRefresh={dash.refresh}
      data={dash.data}
      dateLocale="id-ID"
      liveUpdateEnabled={dash.liveUpdateEnabled}
      supabase={supabase}
    />
  );
}
```

Gunakan jalur ini jika butuh kontrol penuh di luar wizard / `localStorage`.

---

## 9. Catatan teks UI (`labels`)

- Di **Setup Wizard**, field teks UI yang diisi pengguna utamanya **judul dashboard** (`title` / `dashTitle`). Mapping lain = **nama tabel & kolom database**, bukan kamus seluruh UI.
- Teks filter, stat card, chart, error, dll. memakai **default berbahasa Indonesia** di dalam modul (`DEFAULT_LABELS` pada AutoDashboard).
- Developer dapat menimpa teks lewat prop **`labels`** (objek), tanpa mengubah source komponen. Itu **bukan** language switcher interaktif di UI admin.
- `createDashboardLabels(t)` tersedia jika app host memakai fungsi i18n `t(...)`.

---

## Lisensi

MIT © Ahmad Abror Rozaqi Fatoni

---

**Made with ❤️ for UMKM Indonesia**
