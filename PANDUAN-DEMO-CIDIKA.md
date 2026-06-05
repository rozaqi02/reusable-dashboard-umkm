# Panduan Install Modul ke Cidika Travel (dari kondisi sekarang)

## Kondisi cidika-travel SEKARANG:

- `Dashboard.jsx` → versi **ORIGINAL manual** (tanpa modul, ~300 baris, semua inline)
- `package.json` → belum ada `@rozaqi02/reusable-dashboard`
- `supabaseClient.js` → sudah ada, pakai `REACT_APP_SUPABASE_URL`
- `.env` → sudah ada dengan kredensial Supabase cidika
- `recharts`, `lucide-react`, `@supabase/supabase-js` → sudah terinstall
- Tailwind CSS → sudah terinstall dan dikonfigurasi

---

## LANGKAH INSTALL (jalankan satu per satu)

### Langkah 1 — Install modul

Buka terminal, arahkan ke cidika-travel:

```bash
cd D:\Projek\cidika-travel
npm install @rozaqi02/reusable-dashboard@latest
```

Output yang diharapkan: `added 1 package`

### Langkah 1b — Import CSS modul

Buka `D:\Projek\cidika-travel\src\index.css`, tambahkan baris ini
**tepat setelah baris `@tailwind utilities;`**:

```css
@import "../node_modules/@rozaqi02/reusable-dashboard/dist/index.css";
```

Ini wajib untuk CRA (Create React App). Tanpa ini dashboard tidak punya styling.

---

### Langkah 2 — Ganti isi Dashboard.jsx

Buka file: `D:\Projek\cidika-travel\src\pages\admin\Dashboard.jsx`

**Hapus seluruh isinya**, ganti dengan kode berikut:

```jsx
import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "../../lib/supabaseClient.js";
import {
  cidikaWidgetConfig,
  adaptCidikaDashboardData,
  createEmptyDashboardData,
  createCidikaSupabaseSource,
  useReusableDashboard,
  ReusableDashboardView,
  createDashboardLabels,
} from "@rozaqi02/reusable-dashboard";

const dashboardSource = createCidikaSupabaseSource(supabase);

export default function Dashboard() {
  const { t, i18n } = useTranslation();
  const languageCode = (i18n.language || "id").slice(0, 2);
  const dateLocale = useMemo(
    () => ({ id: "id-ID", en: "en-US", ja: "ja-JP" })[languageCode] || "en-US",
    [languageCode]
  );
  const labels = useMemo(() => createDashboardLabels(t), [t]);

  const {
    filters, updateFilter, resetFilters,
    loading, error, data, refresh, liveUpdateEnabled,
  } = useReusableDashboard({
    config: cidikaWidgetConfig,
    dataSource: dashboardSource,
    adapter: adaptCidikaDashboardData,
    createEmptyState: createEmptyDashboardData,
    languageCode,
    dateLocale,
    labels,
  });

  return (
    <ReusableDashboardView
      config={cidikaWidgetConfig}
      labels={labels}
      loading={loading}
      error={error}
      filters={filters}
      onFilterChange={updateFilter}
      onResetFilters={resetFilters}
      onRefresh={refresh}
      data={data}
      dateLocale={dateLocale}
      liveUpdateEnabled={liveUpdateEnabled}
    />
  );
}
```

Simpan file (Ctrl+S).

---

### Langkah 3 — Jalankan aplikasi

```bash
npm start
```

Buka browser → login admin → buka `/admin`

Dashboard seharusnya tampil dengan:
- ✅ 4 stat cards dengan warna aksen berbeda (biru, hijau, violet, orange)
- ✅ Badge "Live update" di header
- ✅ SearchBar di tabel recent bookings
- ✅ Pagination di tabel

---

## Tidak perlu mengubah apapun lagi

| Yang tidak perlu diubah | Alasan |
|---|---|
| `tailwind.config.js` | Modul sudah punya CSS sendiri, tidak butuh Tailwind project |
| `.env` | Supabase credentials sudah ada dan valid |
| `supabaseClient.js` | Sudah ada dan dipakai langsung oleh modul |
| `package.json` | `recharts`, `@supabase/supabase-js` sudah ada |

---

## Poin untuk dosen saat demo

**Tunjukkan perbandingan:**

| | Dashboard manual (sebelum) | Pakai modul (sesudah) |
|---|---|---|
| Baris kode | ~300 baris | **~35 baris** |
| Search di tabel | ❌ | ✅ |
| Pagination | ❌ | ✅ |
| Live update badge | ❌ | ✅ |
| Stat card berwarna | ❌ | ✅ |
| Nama paket di tabel | UUID mentah | Nama asli |

**Penjelasan:** 
> "Dengan 1 perintah `npm install` dan mengganti import, dashboard langsung
> dapat fitur tambahan tanpa menulis ulang komponen. Komponen StatCard, ChartCard,
> DataTable — semuanya dari modul, tidak ditulis ulang."

**Tunjukkan Toko Sepatu juga:**
> Buka `D:\Projek\reusable-dashboard-umkm\examples\toko-sepatu-app\src\pages\Dashboard.jsx`
> → import dari modul yang sama, domain berbeda, komponen identik.

---

## Kalau ada error

**Error: Cannot find module '@rozaqi02/reusable-dashboard'**
→ Jalankan ulang `npm install @rozaqi02/reusable-dashboard@latest`

**Dashboard tampil tapi stat cards tidak berwarna**
→ Pastikan versi modul yang terinstall adalah 1.1.1+
→ Cek dengan: `npm list @rozaqi02/reusable-dashboard`

**Data semua 0**
→ Filter mungkin "Confirmed only" — coba ganti ke "All status"
→ Atau data di database memang kosong untuk rentang waktu default (30 hari terakhir)
