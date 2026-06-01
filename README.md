# @rozaqi02/reusable-dashboard

Reusable dashboard module untuk aplikasi admin UMKM berbasis React dengan Atomic Design.

## Install (Private npm)

```bash
npm login
npm install @rozaqi02/reusable-dashboard
```

## Peer Dependencies

```bash
npm install react react-dom recharts @supabase/supabase-js lucide-react prop-types
```

## Quick Start

```jsx
import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "./lib/supabaseClient";
import {
  ReusableDashboardView,
  cidikaWidgetConfig,
  createCidikaSupabaseSource,
  adaptCidikaDashboardData,
  createEmptyDashboardData,
  createDashboardLabels,
  useReusableDashboard,
} from "@rozaqi02/reusable-dashboard";

const source = createCidikaSupabaseSource(supabase);

export default function AdminDashboard() {
  const { t, i18n } = useTranslation();
  const languageCode = (i18n.language || "id").slice(0, 2);
  const dateLocale = languageCode === "id" ? "id-ID" : "en-US";
  const labels = useMemo(() => createDashboardLabels(t), [t]);

  const state = useReusableDashboard({
    config: cidikaWidgetConfig,
    dataSource: source,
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
      loading={state.loading}
      error={state.error}
      filters={state.filters}
      onFilterChange={state.updateFilter}
      onResetFilters={state.resetFilters}
      onRefresh={state.refresh}
      data={state.data}
      dateLocale={dateLocale}
      liveUpdateEnabled={state.liveUpdateEnabled}
    />
  );
}
```

## Export API

### Config
- `cidikaWidgetConfig`
- `dummyUmkmWidgetConfig`
- `tokoSepatuWidgetConfig`

### Data Adapter
- `adaptCidikaDashboardData` — Adapter Cidika Travel
- `createEmptyDashboardData` — Empty state Cidika Travel
- `adaptDummyUmkmData` — Adapter Dummy UMKM
- `createEmptyDummyUmkmData` — Empty state Dummy UMKM
- `adaptTokoSepatuData` — Adapter Toko Sepatu
- `createEmptyTokoSepatuData` — Empty state Toko Sepatu

### Data Source
- `createCidikaSupabaseSource`
- `createTokoSepatuSupabaseSource`

### Hooks
- `useReusableDashboard` — Hook utama orkestrasi dashboard
- `useRealtimeUpdate` — Hook Supabase Realtime subscription (live update)

### Presentation — Atoms
- `Button` — Tombol aksi (primary, secondary, ghost)
- `Input` — Field masukan teks
- `Icon` — Komponen ikon (Lucide React)
- `Typography` — Teks dengan hierarki heading/body
- `Badge` — Label status berwarna
- `SkeletonLoader` — Placeholder animasi loading

### Presentation — Molecules
- `StatCard` — Kartu ringkasan metrik
- `SearchBar` — Input pencarian
- `DateRangeFilter` — Filter rentang tanggal
- `ChartHeader` — Header grafik

### Presentation — Organisms
- `DataTable` — Tabel interaktif (search, sort, pagination)
- `ChartCard` — Kartu grafik (area, pie, bar)
- `FilterPanel` — Panel filter dashboard
- `SidebarNavigation` — Navigasi sidebar dengan active state indicator
- `TopbarHeader` — Header atas dengan judul dan aksi global

### Presentation — Templates
- `DashboardLayout` — Layout dashboard utama (slot: header, sidebar, children)

### Presentation — Page
- `ReusableDashboardView` — Halaman dashboard lengkap

### Utils
- `createDashboardLabels`
- `createDefaultFilters`
- `resolveDateRange`
- `formatYYYYMMDD`
- `formatIDR`
- `formatDate`
- `shortId`

## Build

```bash
npm run build
```

## Test

```bash
npm test
```

## License

Proprietary. Internal/commercial use by permitted buyers only.
