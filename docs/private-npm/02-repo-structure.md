# Struktur Repository Yang Direkomendasikan

```txt
reusable-dashboard-umkm/
├─ src/
│  ├─ index.js
│  ├─ config/
│  │  ├─ createWidgetConfig.js
│  │  └─ defaults.js
│  ├─ data-adapter/
│  │  └─ createDashboardAdapter.js
│  ├─ data-source/
│  │  └─ createSupabaseSource.js
│  ├─ hooks/
│  │  └─ useReusableDashboard.js
│  ├─ presentation/
│  │  ├─ ReusableDashboardView.jsx
│  │  └─ widgets/
│  │     ├─ StatCardWidget.jsx
│  │     ├─ ChartCardWidget.jsx
│  │     └─ DataTableWidget.jsx
│  └─ utils/
│     ├─ labels.js
│     ├─ dateRange.js
│     └─ formatters.js
├─ examples/
│  ├─ cidika-travel-example/
│  └─ dummy-umkm-example/
├─ tests/
│  ├─ unit/
│  ├─ reusability/
│  └─ blackbox/
├─ docs/
│  ├─ integration-guide.md
│  ├─ adapter-contract.md
│  └─ release-notes.md
├─ .npmrc.example
├─ LICENSE
├─ CHANGELOG.md
├─ README.md
└─ package.json
```

## Catatan

1. `src/` adalah library yang dipublish ke npm.
2. `examples/` tidak wajib dipublish, tapi penting untuk bukti reusability skripsi.
3. `tests/` dipakai untuk menyusun output pengujian Bab 4.
4. `docs/` berisi dokumentasi teknis untuk buyer/developer.
