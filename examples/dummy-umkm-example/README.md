# Dummy UMKM Non-Travel — Contoh Integrasi

Contoh integrasi modul `@rozaqi02/reusable-dashboard` pada aplikasi UMKM **non-travel** (penjualan produk).

## Tujuan

Membuktikan bahwa modul reusable dashboard dapat digunakan pada **domain bisnis berbeda** tanpa mengubah komponen inti modul.

## Widget yang Dikonfigurasi

| Tipe | Widget | Deskripsi |
|------|--------|-----------|
| Stat Card | Total Order Selesai | Jumlah order terkonfirmasi |
| Stat Card | Total Pendapatan | Total pendapatan terkonfirmasi |
| Chart | Tren Harian | Tren order harian (Area Chart) |
| Chart | Distribusi Status | Distribusi status order (Donut Chart) |
| Table | Order Terbaru | 10 order terbaru |

## Perubahan dari Modul Inti

**Komponen inti modul TIDAK diubah.** Perubahan hanya pada:

| Layer | File | Deskripsi Perubahan |
|-------|------|---------------------|
| Widget Config | `dummyUmkmWidgetConfig` | Menggunakan config bawaan modul (2 stat, 2 chart) |
| Data Source | `createDummyUmkmSource()` | Custom source: query tabel `orders` (bukan `bookings`) |
| Data Adapter | `adaptDummyUmkmData()` | Custom adapter: mapping field `total_amount` (bukan `total_idr`) |
| Labels | `createSimpleLabels()` | Label bahasa Indonesia tanpa i18n library |

## Perbedaan dengan Cidika Travel

| Aspek | Cidika Travel | Dummy UMKM |
|-------|---------------|------------|
| Domain | Travel & wisata | Penjualan produk |
| Tabel Supabase | `bookings`, `packages`, `package_locales` | `orders`, `products` |
| Stat Cards | 4 (booking, revenue, avg, conversion) | 2 (order, revenue) |
| Charts | 4 (daily, status, audience, top packages) | 2 (daily, status) |
| Bahasa | i18n (multi-bahasa) | Bahasa Indonesia statis |
