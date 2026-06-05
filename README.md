# @rozaqi02/reusable-dashboard

Modul dashboard admin reusable untuk UMKM. Dibangun dengan React + Atomic Design + Supabase.
Mendukung berbagai domain bisnis tanpa mengubah komponen inti.

[![version](https://img.shields.io/badge/version-1.1.0-blue)](./CHANGELOG.md)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

---

## Install

```bash
npm install @rozaqi02/reusable-dashboard
npm install recharts @supabase/supabase-js
```

Hanya 2 perintah. CSS sudah otomatis terbundle — tidak perlu konfigurasi Tailwind.

---

## Quick Start (5 menit)

### 1. Buat Supabase client

```js
// src/lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js';
export const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);
```

```env
# .env
REACT_APP_SUPABASE_URL=https://xxx.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJ...
```

### 2. Pakai di halaman dashboard

```jsx
import React, { useMemo } from "react";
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

export default function Dashboard() {
  const labels = useMemo(() => createDashboardLabels((key) => key), []);

  const state = useReusableDashboard({
    config: cidikaWidgetConfig,
    dataSource: source,
    adapter: adaptCidikaDashboardData,
    createEmptyState: createEmptyDashboardData,
    languageCode: "id",
    dateLocale: "id-ID",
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
      dateLocale="id-ID"
      liveUpdateEnabled={state.liveUpdateEnabled}
    />
  );
}
```

### 3. Jalankan

```bash
npm start
```

Selesai.

---

## Preset yang tersedia

| Preset | Import | Tabel Supabase yang dibutuhkan |
|--------|--------|-------------------------------|
| **Cidika Travel** | `cidikaWidgetConfig`, `createCidikaSupabaseSource`, `adaptCidikaDashboardData` | `bookings`, `packages`, `package_locales`, `page_sections` |
| **Toko Sepatu** | `tokoSepatuWidgetConfig`, `createTokoSepatuSupabaseSource`, `adaptTokoSepatuData` | `orders`, `order_items`, `products`, `customers` |
| **Dummy UMKM** | `dummyUmkmWidgetConfig`, `adaptDummyUmkmData` | (gunakan salah satu source di atas) |

---

## Pakai dengan i18n (react-i18next)

```jsx
import { useTranslation } from "react-i18next";
import { createDashboardLabels } from "@rozaqi02/reusable-dashboard";

const { t } = useTranslation();
const labels = useMemo(() => createDashboardLabels(t), [t]);
```

---

## API Ringkas

```js
// Config
import { cidikaWidgetConfig, tokoSepatuWidgetConfig, dummyUmkmWidgetConfig }

// Data source
import { createCidikaSupabaseSource, createTokoSepatuSupabaseSource }

// Adapter
import { adaptCidikaDashboardData, createEmptyDashboardData }
import { adaptTokoSepatuData, createEmptyTokoSepatuData }
import { adaptDummyUmkmData, createEmptyDummyUmkmData }

// Hook
import { useReusableDashboard, useRealtimeUpdate }

// View
import { ReusableDashboardView }

// Utils
import { createDashboardLabels, createDefaultFilters, resolveDateRange }
import { formatIDR, formatDate, shortId, formatYYYYMMDD }
```

---

## Development

```bash
git clone <repo>
cd reusable-dashboard-umkm
npm install
npm run build   # output ke dist/
npm test
```

---

## License

MIT — Ahmad Abror Rozaqi Fatoni
