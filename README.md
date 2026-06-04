# @rozaqi02/reusable-dashboard

Dashboard UMKM yang dapat digunakan kembali untuk berbagai domain bisnis (travel, toko online, dll). Dibangun dengan React + Atomic Design + Supabase.

---

## 📦 Installation

```bash
npm install @rozaqi02/reusable-dashboard
```

## ✅ Prerequisites

Pastikan project kamu sudah memiliki:

- **React** >= 18.0.0
- **Supabase account** dan project yang sudah setup
- **Node.js** >= 16.x

## 🔧 Setup Dependencies

Install peer dependencies yang dibutuhkan:

```bash
npm install react react-dom recharts @supabase/supabase-js lucide-react prop-types
```

**Optional:** Jika ingin support multi-bahasa (i18n):

```bash
npm install react-i18next i18next
```


---

## 🚀 Quick Start

### Step 1: Setup Supabase Client

Buat file `src/lib/supabaseClient.js`:

```javascript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

Jangan lupa buat file `.env` di root project:

```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

### Step 2: Setup Database Schema

Jalankan SQL schema di Supabase SQL Editor. Pilih salah satu contoh schema:

- **Cidika Travel** (travel agency): `examples/cidika-travel-example/supabase-schema.sql`
- **Toko Sepatu** (online shop): `examples/toko-sepatu-example/supabase-schema.sql`
- **Dummy UMKM** (generic business): `examples/dummy-umkm-example/supabase-schema.sql`

### Step 3: Implementasi Dashboard

Gunakan salah satu preset config yang tersedia:

#### Contoh: Dashboard Toko Sepatu

```jsx
import React, { useMemo } from "react";
import { supabase } from "./lib/supabaseClient";
import {
  ReusableDashboardView,
  tokoSepatuWidgetConfig,
  createTokoSepatuSupabaseSource,
  adaptTokoSepatuData,
  createEmptyTokoSepatuData,
  createDashboardLabels,
  useReusableDashboard,
} from "@rozaqi02/reusable-dashboard";

const source = createTokoSepatuSupabaseSource(supabase);

export default function Dashboard() {
  const labels = useMemo(() => createDashboardLabels((key) => key), []);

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

### Step 4: Jalankan Aplikasi

```bash
npm start
```

Dashboard siap digunakan! 🎉

---

## 📚 Available Presets

Library ini menyediakan **3 preset config** siap pakai untuk berbagai domain bisnis:

### 1. Cidika Travel (Travel Agency)
```javascript
import {
  cidikaWidgetConfig,
  createCidikaSupabaseSource,
  adaptCidikaDashboardData,
  createEmptyDashboardData,
} from "@rozaqi02/reusable-dashboard";
```

**Fitur:**
- Statistik booking & revenue
- Grafik trend booking per bulan
- Tabel daftar booking
- Filter berdasarkan status, metode pembayaran, tanggal

### 2. Toko Sepatu (Online Shop)
```javascript
import {
  tokoSepatuWidgetConfig,
  createTokoSepatuSupabaseSource,
  adaptTokoSepatuData,
  createEmptyTokoSepatuData,
} from "@rozaqi02/reusable-dashboard";
```

**Fitur:**
- Statistik penjualan & produk
- Grafik revenue bulanan
- Tabel pesanan
- Manajemen stok produk

### 3. Dummy UMKM (Generic Business)
```javascript
import {
  dummyUmkmWidgetConfig,
  adaptDummyUmkmData,
  createEmptyDummyUmkmData,
} from "@rozaqi02/reusable-dashboard";
```

**Fitur:**
- Metrik bisnis umum
- Statistik transaksi
- Dashboard generik untuk UMKM

---

## 🎨 Customization

### Custom Config untuk Domain Bisnis Anda

Anda bisa membuat config sendiri dengan meng-extend atau membuat baru:

```javascript
const myCustomConfig = {
  id: "my-business",
  title: "Dashboard Bisnis Saya",
  stats: [
    {
      id: "total-sales",
      label: "Total Penjualan",
      icon: "DollarSign",
      color: "blue",
      getValue: (data) => data.totalSales || 0,
      format: "currency",
    },
    // ... stat cards lainnya
  ],
  charts: [
    {
      id: "sales-trend",
      type: "area",
      title: "Trend Penjualan",
      dataKey: "salesData",
      xKey: "date",
      yKey: "amount",
    },
    // ... charts lainnya
  ],
  tables: [
    {
      id: "orders-table",
      title: "Daftar Pesanan",
      dataKey: "orders",
      columns: [
        { key: "id", label: "ID", sortable: true },
        { key: "customer", label: "Pelanggan", sortable: true },
        { key: "total", label: "Total", format: "currency" },
        // ... columns lainnya
      ],
    },
  ],
};
```

### Custom Data Source

Buat data source untuk database Anda:

```javascript
export function createMySupabaseSource(supabase) {
  return {
    async fetchData(filters) {
      const { startDate, endDate } = filters;
      
      // Query database Anda
      const { data: orders } = await supabase
        .from('orders')
        .select('*')
        .gte('created_at', startDate)
        .lte('created_at', endDate);
      
      return { orders };
    },
    
    subscribeToChanges(tableName, callback) {
      return supabase
        .channel(`public:${tableName}`)
        .on('postgres_changes', 
          { event: '*', schema: 'public', table: tableName },
          callback
        )
        .subscribe();
    },
  };
}
```

### Custom Adapter

Transform data sesuai kebutuhan dashboard:

```javascript
export function adaptMyBusinessData(rawData) {
  return {
    totalSales: rawData.orders.reduce((sum, o) => sum + o.total, 0),
    totalOrders: rawData.orders.length,
    salesData: transformToChartData(rawData.orders),
    orders: rawData.orders,
  };
}
```

---

## 📖 API Reference

### Configs
| Export | Deskripsi |
|--------|-----------|
| `cidikaWidgetConfig` | Config untuk dashboard travel agency |
| `tokoSepatuWidgetConfig` | Config untuk dashboard toko online |
| `dummyUmkmWidgetConfig` | Config untuk dashboard bisnis generik |

### Data Sources
| Export | Deskripsi |
|--------|-----------|
| `createCidikaSupabaseSource(supabase)` | Data source Cidika Travel |
| `createTokoSepatuSupabaseSource(supabase)` | Data source Toko Sepatu |

### Data Adapters
| Export | Deskripsi |
|--------|-----------|
| `adaptCidikaDashboardData(rawData)` | Adapter Cidika Travel |
| `createEmptyDashboardData()` | Empty state Cidika Travel |
| `adaptTokoSepatuData(rawData)` | Adapter Toko Sepatu |
| `createEmptyTokoSepatuData()` | Empty state Toko Sepatu |
| `adaptDummyUmkmData(rawData)` | Adapter Dummy UMKM |
| `createEmptyDummyUmkmData()` | Empty state Dummy UMKM |

### Hooks
| Hook | Deskripsi |
|------|-----------|
| `useReusableDashboard(options)` | Hook utama untuk orkestrasi dashboard |
| `useRealtimeUpdate(options)` | Hook untuk Supabase Realtime subscription |

**useReusableDashboard Options:**
```typescript
{
  config: WidgetConfig,          // Config dashboard
  dataSource: DataSource,        // Data source (Supabase)
  adapter: Function,             // Transform data function
  createEmptyState: Function,    // Empty state factory
  languageCode: string,          // 'id' | 'en'
  dateLocale: string,            // 'id-ID' | 'en-US'
  labels: Object                 // Label teks UI
}
```

### Components

#### Atoms
- `Button` - Tombol aksi dengan variant (primary, secondary, ghost)
- `Input` - Input field teks
- `Icon` - Komponen ikon (menggunakan Lucide React)
- `Typography` - Komponen teks dengan hierarki (h1-h6, body, caption)
- `Badge` - Label status berwarna
- `SkeletonLoader` - Placeholder animasi loading

#### Molecules
- `StatCard` - Card untuk menampilkan metrik/statistik
- `SearchBar` - Input pencarian dengan ikon
- `DateRangeFilter` - Filter rentang tanggal
- `ChartHeader` - Header untuk grafik dengan title dan legend

#### Organisms
- `DataTable` - Tabel interaktif (search, sort, pagination)
- `ChartCard` - Card grafik dengan berbagai tipe (area, pie, bar)
- `FilterPanel` - Panel filter dashboard
- `SidebarNavigation` - Sidebar navigasi dengan active state
- `TopbarHeader` - Header atas dengan judul dan aksi

#### Templates
- `DashboardLayout` - Layout dashboard utama dengan slot sidebar dan content

#### Pages
- `ReusableDashboardView` - Halaman dashboard lengkap siap pakai

### Utility Functions
| Function | Deskripsi |
|----------|-----------|
| `createDashboardLabels(t)` | Factory untuk membuat objek label UI |
| `createDefaultFilters()` | Factory untuk membuat filter default |
| `resolveDateRange(range)` | Resolve predefined range ke startDate/endDate |
| `formatYYYYMMDD(date)` | Format tanggal ke YYYY-MM-DD |
| `formatIDR(amount)` | Format angka ke mata uang Rupiah |
| `formatDate(date, locale)` | Format tanggal dengan locale |
| `shortId(id)` | Potong UUID jadi 8 karakter pertama |

---

## 🛠️ Development

Jika ingin kontribusi atau develop library ini:

```bash
# Clone repository
git clone <repo-url>
cd reusable-dashboard-umkm

# Install dependencies
npm install

# Build library
npm run build

# Run tests
npm test

# Test locally via npm link
npm link
cd /path/to/your-project
npm link @rozaqi02/reusable-dashboard
```

---

## 📄 Examples

Lihat folder `examples/` untuk implementasi lengkap:

- `examples/cidika-travel-example/` - Contoh dashboard travel agency
- `examples/toko-sepatu-example/` - Contoh dashboard toko online
- `examples/dummy-umkm-example/` - Contoh dashboard bisnis generik

Setiap folder berisi:
- Schema SQL untuk Supabase
- Seed data untuk testing
- Komponen dashboard lengkap

---

## 🔒 License

Proprietary. Untuk penggunaan internal atau komersial oleh pembeli yang berwenang.

---

## 📞 Support

Jika ada pertanyaan atau butuh bantuan:
- Email: abrorrozaqi@gmail.com

---

**Made with ❤️ for UMKM Indonesia**
