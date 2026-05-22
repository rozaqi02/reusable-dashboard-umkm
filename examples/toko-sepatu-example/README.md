# Toko Sepatu Online — Contoh Integrasi (Studi Kasus Dummy UMKM Non-Travel)

Contoh integrasi modul `@rozaqi02/reusable-dashboard` pada dashboard admin **Toko Sepatu Online** sebagai pembuktian reusability lintas domain bisnis.

## Tujuan

Membuktikan bahwa modul reusable dashboard yang dikembangkan untuk Cidika Travel dapat digunakan pada domain bisnis yang **berbeda** (retail/e-commerce sepatu) **tanpa mengubah komponen inti**.

## Widget yang Dikonfigurasi

| Tipe | Widget | Deskripsi |
|------|--------|-----------|
| Stat Card | Total Pesanan | Jumlah pesanan confirmed |
| Stat Card | Total Pendapatan | Total revenue dari pesanan confirmed |
| Stat Card | Rata-rata / Pesanan | Average order value |
| Stat Card | Total Produk | Jumlah produk aktif |
| Chart | Tren Harian | Tren pesanan dan pendapatan harian (Area Chart) |
| Chart | Distribusi Status | Distribusi status pesanan (Donut Chart) |
| Chart | Produk Terlaris | Top 5 produk berdasarkan qty/revenue (Bar Chart) |
| Table | Pesanan Terbaru | 10 pesanan terbaru |

## Perubahan dari Modul Inti

**Tidak ada perubahan pada kode komponen inti.** Semua penyesuaian dilakukan melalui:

| File Baru | Fungsi |
|-----------|--------|
| `tokoSepatuWidgetConfig.js` | Konfigurasi widget khusus toko sepatu |
| `tokoSepatuDashboardAdapter.js` | Mapping data orders → format standar widget |
| `tokoSepatuSupabaseSource.js` | Query Supabase untuk tabel orders/products |

## File Komponen yang Di-Reuse (Tanpa Modifikasi)

- `ReusableDashboardView.jsx` — tetap sama
- `useReusableDashboard.js` — tetap sama
- `StatCard.jsx` — tetap sama
- `ChartCard.jsx` — tetap sama
- `DataTable.jsx` — tetap sama
- `FilterPanel.jsx` — tetap sama
- `formatters.js` — tetap sama
- `dateRange.js` — tetap sama

## Setup Supabase

1. Buat project baru di Supabase (terpisah dari Cidika Travel)
2. Jalankan `supabase-schema.sql` di SQL Editor
3. Set environment variables:

```bash
REACT_APP_SUPABASE_URL=https://your-toko-sepatu-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

## Cara Menjalankan

```bash
npm install @rozaqi02/reusable-dashboard react react-dom recharts @supabase/supabase-js lucide-react
```

Kemudian gunakan komponen `TokoSepatuDashboard` pada halaman admin aplikasi.
