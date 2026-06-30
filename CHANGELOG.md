# Changelog

All notable changes to this project are documented in this file.

## [1.3.7] - 2026-06-30

### Removed

1. **Domain-specific presets dihapus** — File `cidikaWidgetConfig.js`, `tokoSepatuWidgetConfig.js`, `dummyUmkmWidgetConfig.js`, `cidikaSupabaseSource.js`, `tokoSepatuSupabaseSource.js`, `cidikaDashboardAdapter.js`, `tokoSepatuDashboardAdapter.js`, dan `dummyUmkmDashboardAdapter.js` dihapus. Modul kini hanya menyediakan jalur universal (`createUniversalSource` + `adaptUniversalData` + `createUniversalWidgetConfig`) yang dikonfigurasi melalui SetupWizard.

### Added

1. **Reusability test RT-04 s.d. RT-07** — Pengujian reusability diperluas dari 3 menjadi 7 skenario (StatCard, ChartCard dailyArea, ChartCard statusPie, ChartCard topBar, DataTable, FilterPanel, SetupWizard) dengan 3 domain (Cidika Travel, StepUp Shoes, Laundry App).
2. **CSS mock untuk Jest** — `tests/__mocks__/styleMock.cjs` ditambahkan agar SetupWizard (yang mengimpor CSS) dapat di-test tanpa error.

### Fixed

1. **Layout chart ganjil** — CSS `.rdb-charts-grid > :last-child:nth-child(odd)` ditambahkan agar chart terakhir pada grid 2-kolom dengan jumlah ganjil span full width.
2. **Export `index.js` dibersihkan** — Export untuk file domain-specific yang sudah dihapus dihapus dari barrel export.

## [1.3.4] - 2026-06-23

### Fixed

1. **Unclosed `<div>` di SetupWizard** — Tag penutup `</div>` dan `)}` yang hilang pada blok `rdb-wizard-supabase-reader` menyebabkan error build.
2. **Template literal terekscape** — `\${...}` yang tidak sengaja terekscape di SetupWizard diperbaiki menjadi `${...}` agar kode yang di-generate valid.
3. **Self-dependency dihapus** — `@rozaqi02/reusable-dashboard` di `dependencies` package.json (merujuk ke dirinya sendiri) dihapus.
4. **`onUpdate` dependency array** — `onUpdate` ditambahkan ke dependency array `useEffect` di `useRealtimeUpdate` untuk mencegah stale closure.
5. **Missing `Settings` icon** — Ikon `Settings` ditambahkan ke `ICON_REGISTRY` di komponen `Icon` agar tombol Wizard tidak fallback ke `BarChart3`.

## [1.3.3] - 2026-06-09

### Added

1. **Pemisahan Filter Global & Lokal** — Kontrol pengurutan grafik item teratas ("Urutkan item") dipindahkan dari panel filter global (`FilterPanel`) ke dalam komponen grafik terkait (`ChartCard` tipe `topPackagesBar`) sebagai filter lokal. Filter global kini hanya berfokus pada filter data secara umum (status, segmen, rentang tanggal).

### Fixed

1. `ChartCard` kini menerima prop `onFilterChange` untuk menangani aksi filter/pengurutan lokal secara dinamis.

## [1.3.1] - 2026-06-07

### Added

1. **Zero-Config Mode & Terapkan Langsung** di `<AutoDashboard>` — Developer bisa memanggil `<AutoDashboard supabase={supabase} />` tanpa props `table` & `columns`. Wizard akan terbuka otomatis, dan tombol **"🚀 Terapkan Langsung"** di langkah terakhir akan menyimpan konfigurasi ke `localStorage` (`rdb_wizard_config`) dan merender dashboard secara instant.
2. **Tombol Reconfigure ("🛠️ Wizard")** — Ditambahkan di header dashboard untuk memicu kembali Setup Wizard agar pengguna dapat mengubah konfigurasi/pemetaan tabel sewaktu-waktu.
3. **Configurable Page Size** — Dropdown selector di atas tabel transaksi terbaru untuk memilih ukuran halaman (**5 / 10 / 25 / 50** baris). Pilihan pengguna disimpan di `localStorage` (`rdb_table_page_size`) agar persisten saat halaman direfresh.

### Fixed

1. Batasan ukuran halaman (pageSize) pada `DataTable` diperketat antara minimal 5 dan maksimal 50 baris untuk menjaga performa rendering dashboard.
2. Penyesuaian styling CSS untuk dropdown `.rdb-select-sm` yang modern, clean, dan support dark mode.

## [1.2.1] - 2026-06-07

### Fixed

1. Tambahkan `"./dist/index.css": "./dist/index.css"` ke field `exports` di `package.json` — Vite (dan bundler modern yang menghormati `exports` field) sebelumnya memunculkan error `Missing "./dist/index.css" specifier` saat consumer mencoba `@import "@rozaqi02/reusable-dashboard/dist/index.css"`.
2. Ubah `sideEffects: false` menjadi `sideEffects: ["./dist/index.css"]` agar CSS tidak di-tree-shake oleh bundler.

## [1.2.0] - 2026-06-06

### Added

1. `<AutoDashboard>` — komponen plug-and-play untuk domain transaksional. Client cukup memberi prop `supabase`, `table`, dan pemetaan `columns`; data source, adapter, dan widget config dirakit otomatis tanpa menulis file konfigurasi terpisah.
2. `createUniversalSource(supabase, { table, columns })` — data source generik yang menormalkan baris ke bentuk kanonik berdasarkan pemetaan kolom runtime.
3. `adaptUniversalData` + `createEmptyUniversalData` — adapter generik yang menghasilkan struktur `{ stats, charts, table }` dari data kanonik.
4. `createUniversalWidgetConfig(columns)` — membangun widget config secara dinamis sesuai kolom yang dipetakan.

### Notes

- Preset `cidika`, `tokoSepatu`, dan `dummyUmkm` tetap tersedia untuk kasus yang butuh kontrol penuh.
- `<AutoDashboard>` ditujukan untuk data transaksional (waktu + status + nilai). Domain non-transaksional tetap memakai adapter manual.

## [1.0.0] - 2026-04-15

### Added

1. Initial reusable dashboard module release.
2. Reusable dashboard presentation components (`stat`, `chart`, `table`, `layout`).
3. Widget configuration layer for travel and dummy UMKM domain.
4. Data adapter and Supabase data source with live update subscription.
5. Hook orchestration for filters, snapshot refresh, and realtime update.
