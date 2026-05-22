# Cidika Travel — Contoh Integrasi

Contoh integrasi modul `@rozaqi02/reusable-dashboard` pada dashboard admin **Cidika Travel**.

## Widget yang Dikonfigurasi

| Tipe | Widget | Deskripsi |
|------|--------|-----------|
| Stat Card | Confirmed Bookings | Jumlah booking terkonfirmasi |
| Stat Card | Confirmed Revenue | Total pendapatan terkonfirmasi |
| Stat Card | Avg Revenue | Rata-rata pendapatan per booking |
| Stat Card | Conversion Rate | Persentase konversi booking |
| Chart | Daily Trends | Tren booking dan pendapatan harian (Area Chart) |
| Chart | Status Distribution | Distribusi status booking (Donut Chart) |
| Chart | Audience Distribution | Distribusi audience domestic/foreign (Donut Chart) |
| Chart | Top Packages | Paket terlaris (Bar Chart) |
| Table | Recent Bookings | 10 booking terbaru |

## Perubahan dari Modul Inti

**Tidak ada perubahan pada kode komponen inti.** Semua penyesuaian dilakukan melalui:
1. `cidikaWidgetConfig` — konfigurasi widget bawaan modul
2. `createSupabaseSource` — data source bawaan modul
3. `adaptDashboardData` — data adapter bawaan modul

## Cara Menjalankan

```bash
# Install dependencies
npm install @rozaqi02/reusable-dashboard react react-dom recharts @supabase/supabase-js lucide-react prop-types

# Set environment variables
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```
