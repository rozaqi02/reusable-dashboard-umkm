# Panduan Demo Instalasi Modul ke Cidika Travel

## Kondisi cidika-travel SEKARANG (siap demo "sebelum"):
- `Dashboard.jsx` → tampilan ORIGINAL cidika-travel, TANPA modul
- `package.json` → TIDAK ada `@rozaqi02/reusable-dashboard`
- `node_modules/@rozaqi02/` → masih ada (perlu dihapus manual sebelum demo)
- URL: `/admin` → dashboard original

---

## PERSIAPAN SEBELUM DEMO (lakukan sekali)

### Hapus folder modul dari node_modules

Di File Explorer Windows, hapus folder:
```
D:\Projek\cidika-travel\node_modules\@rozaqi02\
```

Ini memastikan kondisi benar-benar "belum install".

---

## SAAT DEMO — Step by step

---

### Step 1 — Tunjukkan kondisi "sebelum" (URL: /admin)

Buka browser → login admin → buka `/admin`

Tunjukkan ke dosen:
- Dashboard sudah berjalan dengan data real Supabase
- Tabel "Recent Bookings": package ID tampil sebagai UUID mentah (`abc12345...`)
- Tabel: **tidak ada search bar**, **tidak ada pagination**
- Semua kode ada dalam 1 file besar `Dashboard.jsx` (~300 baris)

Buka `Dashboard.jsx` di VS Code → tunjukkan bahwa semua logika,
komponen, dan tampilan ada dalam 1 file saja (tidak modular).

Jelaskan:
> "Ini dashboard yang sudah ada sebelumnya di cidika-travel.
> Dibuat manual dari nol — semua komponen inline dalam 1 file.
> Kalau mau dipakai di project lain, harus copy-paste dan ubah dari awal."

---

### Step 2 — Install modul dari npm

```bash
cd D:\Projek\cidika-travel
npm install @rozaqi02/reusable-dashboard
```

Tunjukkan output: `added 1 package` → modul dari npm.

Buka browser: https://www.npmjs.com/package/@rozaqi02/reusable-dashboard

Jelaskan:
> "Modul ini sudah dipublish ke npm registry.
> Siapa saja bisa install dengan 1 perintah ini."

---

### Step 3 — Ganti Dashboard.jsx ke versi yang pakai modul

Buka `Dashboard.jsx`, ganti SELURUH isinya dengan versi yang pakai modul:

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
  const dateLocale = ({ id:"id-ID", en:"en-US", ja:"ja-JP" })[languageCode] || "en-US";
  const labels = useMemo(() => createDashboardLabels(t), [t]);

  const { filters, updateFilter, resetFilters, loading, error, data, refresh, liveUpdateEnabled } =
    useReusableDashboard({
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

Tunjukkan: file yang tadinya ~300 baris → sekarang **~45 baris saja**.

---

### Step 4 — Lihat perbedaan di browser (URL yang sama: /admin)

Simpan file → browser auto-refresh (atau `npm start` lagi)

Buka `/admin` → tunjukkan perbedaan:

| Fitur | Sebelum (manual) | Sesudah (modul) |
|-------|-----------------|-----------------|
| Tabel search | ❌ Tidak ada | ✅ Ada SearchBar |
| Tabel pagination | ❌ Tidak ada | ✅ Ada pagination |
| Package ID di tabel | UUID mentah `abc123...` | Nama paket yang sebenarnya |
| Live update badge | ❌ Tidak ada | ✅ Badge "Live update" |
| Kode Dashboard.jsx | ~300 baris | ~45 baris |
| Komponen modular | ❌ Semua inline | ✅ Dari npm package |

---

### Step 5 — Tunjukkan reusability (bonus)

Buka `D:\Projek\reusable-dashboard-umkm\examples\toko-sepatu-app\src\pages\Dashboard.jsx`

Tunjukkan bahwa Toko Sepatu juga import dari `@rozaqi02/reusable-dashboard`
dengan konfigurasi berbeda (tokoSepatu vs cidika), tapi komponen tampilan **100% sama**.

Jelaskan:
> "Cidika Travel dan Toko Sepatu pakai modul yang sama.
> Yang berbeda hanya 3 file: config, adapter, data source.
> Komponen StatCard, ChartCard, DataTable — identik, tidak ditulis ulang."

---

## Checklist sebelum demo

- [ ] Folder `node_modules/@rozaqi02/` sudah dihapus dari cidika-travel
- [ ] `npm start` di cidika-travel berjalan (versi original tanpa modul)
- [ ] Dashboard `/admin` tampil dengan data (konfirmasi kondisi awal oke)
- [ ] Screenshot dashboard versi original sebagai backup
