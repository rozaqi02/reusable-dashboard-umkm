# Buyer Integration Guide (Template)

Dokumen ini untuk developer aplikasi yang sudah memiliki akses ke package private:

- `@abrorrf/reusable-dashboard`

## 1) Prasyarat

1. Node.js `>=18` (disarankan `20.x`).
2. NPM account yang sudah diberi akses package.
3. React app yang sudah memiliki `react`, `react-dom`, `recharts`, dan `@supabase/supabase-js`.

## 2) Autentikasi Registry

Pilih salah satu cara:

1. Login langsung:
```bash
npm login
```

2. Token (CI/server):
```bash
npm config set //registry.npmjs.org/:_authToken=<NPM_TOKEN>
```

Opsional `.npmrc` proyek:
```ini
@abrorrf:registry=https://registry.npmjs.org/
always-auth=true
```

## 3) Instalasi Package

```bash
npm install @abrorrf/reusable-dashboard
```

## 4) Integrasi Dasar

```jsx
import {
  ReusableDashboardView,
  useReusableDashboard,
  createSupabaseSource,
  createDashboardAdapter,
} from "@abrorrf/reusable-dashboard";
```

Langkah integrasi:

1. Buat `widget config` sesuai kebutuhan domain bisnis.
2. Buat `data adapter` untuk mapping data backend ke kontrak widget.
3. Hubungkan `data source` (Supabase/API internal).
4. Render `ReusableDashboardView` di halaman admin.

## 5) Update Versi

```bash
npm update @abrorrf/reusable-dashboard
```

Untuk upgrade mayor:

```bash
npm install @abrorrf/reusable-dashboard@2
```

## 6) Troubleshooting

1. `404 Not Found`: akun belum diberi akses package private.
2. `401 Unauthorized`: token npm invalid/expired.
3. `Peer dependency warning`: versi `react/recharts/supabase-js` belum cocok.
