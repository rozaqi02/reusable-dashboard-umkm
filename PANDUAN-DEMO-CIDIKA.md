# Panduan Demo Instalasi Modul ke Cidika Travel (Dari Nol)

## Kondisi cidika-travel saat ini (sebelum demo):

- `src/modules/reusable-dashboard/` → modul LAMA ditanam langsung di dalam project
- `Dashboard.jsx` → import dari path lokal `../../modules/reusable-dashboard/...`
- `package.json` → BELUM ada `@rozaqi02/reusable-dashboard`

## Tujuan demo:
Menunjukkan bahwa modul bisa diinstall via npm dan dashboard langsung berjalan
TANPA mengubah komponen inti, hanya ganti cara import.

---

## LANGKAH DEMO (lakukan berurutan)

### PERSIAPAN MALAM INI (sebelum bimbingan)

---

### Langkah 0 — Build modul terlebih dahulu

Buka terminal di folder modul:

```
cd D:\Projek\reusable-dashboard-umkm
npm run build
```

Pastikan muncul pesan "Build success". Ini menghasilkan `dist/index.js` dan `dist/index.cjs`.

---

### Langkah 1 — Hapus folder modul lama dari cidika-travel

Di File Explorer Windows, hapus folder ini:

```
D:\Projek\cidika-travel\src\modules\
```

(klik kanan → Delete)

Ini mensimulasikan kondisi "sebelum modul diinstall" — developer belum punya modul apapun.

---

### Langkah 2 — Install modul via npm

Buka terminal baru, arahkan ke cidika-travel:

```
cd D:\Projek\cidika-travel
npm install file:../reusable-dashboard-umkm
```

> Catatan untuk dosen:
> Di production setelah publish ke npm registry, perintahnya cukup:
> npm install @rozaqi02/reusable-dashboard

Tunggu sampai selesai. Kalau berhasil, akan muncul:
`added X packages` dan tidak ada error merah.

Verifikasi modul sudah terinstall:
```
dir node_modules\@rozaqi02\reusable-dashboard\dist
```
Harus ada file `index.js` dan `index.cjs`.

---

### Langkah 3 — Update Dashboard.jsx (ganti import path)

Buka file:
```
D:\Projek\cidika-travel\src\pages\admin\Dashboard.jsx
```

Ganti SEMUA baris import yang mengacu ke `../../modules/reusable-dashboard/...`
menjadi satu import tunggal dari paket npm:

**SEBELUM (import lama — path lokal):**
```javascript
import { cidikaWidgetConfig } from "../../modules/reusable-dashboard/config/cidikaWidgetConfig.js";
import {
  adaptCidikaDashboardData,
  createEmptyDashboardData,
} from "../../modules/reusable-dashboard/data-adapter/cidikaDashboardAdapter.js";
import { createCidikaSupabaseSource } from "../../modules/reusable-dashboard/data-source/cidikaSupabaseSource.js";
import { useReusableDashboard } from "../../modules/reusable-dashboard/hooks/useReusableDashboard.js";
import { ReusableDashboardView } from "../../modules/reusable-dashboard/presentation/ReusableDashboardView.jsx";
import { createDashboardLabels } from "../../modules/reusable-dashboard/utils/labels.js";
```

**SESUDAH (import baru — dari npm package):**
```javascript
import {
  cidikaWidgetConfig,
  adaptCidikaDashboardData,
  createEmptyDashboardData,
  createCidikaSupabaseSource,
  useReusableDashboard,
  ReusableDashboardView,
  createDashboardLabels,
} from "@rozaqi02/reusable-dashboard";
```

Simpan file (Ctrl+S).

---

### Langkah 4 — Jalankan aplikasi

```
cd D:\Projek\cidika-travel
npm start
```

Tunggu browser buka di http://localhost:3000

Login ke halaman admin, lalu buka halaman Dashboard.

---

### Langkah 5 — Verifikasi berhasil

Dashboard seharusnya tampil persis sama seperti sebelumnya, tapi sekarang:
- Modul berjalan dari `node_modules/@rozaqi02/reusable-dashboard/`
- Folder `src/modules/` sudah tidak ada
- Import cukup 1 baris dari `@rozaqi02/reusable-dashboard`

---

## Poin yang bisa dijelaskan ke dosen saat demo:

**1. "Hanya 1 perintah install"**
```
npm install @rozaqi02/reusable-dashboard
```

**2. "Dari 6 import terpisah menjadi 1 baris"**
Sebelum: 6 baris import ke path file yang berbeda-beda
Sesudah: 1 baris import dari package name

**3. "Komponen inti TIDAK diubah sama sekali"**
- `ReusableDashboardView` → dari modul, tidak ditulis ulang
- `useReusableDashboard` → dari modul, tidak ditulis ulang
- `StatCard`, `ChartCard`, `DataTable` → dari modul, tidak ditulis ulang

**4. "Yang berubah hanya cara import, bukan logikanya"**
Sisa kode di Dashboard.jsx (useReusableDashboard, return ReusableDashboardView)
100% sama persis — tidak ada yang diubah.

**5. "Ini membuktikan reusability"**
Cidika Travel dan Toko Sepatu pakai modul yang sama.
Yang berbeda hanya 3 hal: config, adapter, data source.

---

## Jika ada error saat npm start:

**Error: Cannot find module '@rozaqi02/reusable-dashboard'**
→ Ulangi Langkah 2, pastikan ada `node_modules/@rozaqi02/reusable-dashboard/dist/`

**Error: Module has no export named 'xxx'**
→ Pastikan nama export yang diimport sesuai dengan yang ada di README modul
→ Cek file D:\Projek\reusable-dashboard-umkm\src\index.js untuk daftar export lengkap

**Error: Tailwind CSS tidak muncul (dashboard tanpa style)**
→ Sudah ada tailwindcss di node_modules cidika-travel, tidak perlu install ulang

**Error: Supabase connection failed**
→ Pastikan file .env di cidika-travel sudah benar (tidak diubah)

---

## Checklist sebelum bimbingan:

- [ ] `npm run build` di reusable-dashboard-umkm berhasil (ada dist/index.js)
- [ ] Folder `src/modules/` di cidika-travel SUDAH dihapus
- [ ] `npm install file:../reusable-dashboard-umkm` di cidika-travel berhasil
- [ ] Dashboard.jsx sudah diupdate import-nya
- [ ] `npm start` berhasil, dashboard tampil di browser
- [ ] Screenshot dashboard untuk backup kalau koneksi internet bermasalah
