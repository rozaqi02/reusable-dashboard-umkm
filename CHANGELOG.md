# Changelog

All notable changes to this project are documented in this file.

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
