# Spesifikasi Diagram untuk Bab 4 — Analisis dan Perancangan Sistem

Dokumen ini berisi spesifikasi tekstual semua diagram yang perlu dibuat/dilengkapi
di Bab 4 laporan skripsi. Urutan mengikuti permintaan dosen (5 Juni 2026).

---

## Urutan Bab 4 yang Diperbaiki

```
4.1  Analisis Kebutuhan
  4.1.1  Kebutuhan Fungsional       (tabel F-01 s.d. F-08)
  4.1.2  Kebutuhan Non-Fungsional   (tabel NF-01 s.d. NF-06)

4.2  Perancangan Use Case
  4.2.1  Use Case Diagram           ← Gambar 4.1
  4.2.2  Skenario Use Case          (tabel)
  4.2.3  Sequence Diagram — melihat dashboard    ← Gambar 4.2
  4.2.4  Sequence Diagram — filtering data       ← Gambar 4.3
  4.2.5  Sequence Diagram — integrasi modul      ← Gambar 4.4 (perspektif developer)

4.3  Perancangan Sistem (Skema & Arsitektur)
  4.3.1  Diagram Arsitektur Berlapis             ← Gambar 4.5
  4.3.2  Flowchart Sistem                        ← Gambar 4.6
  4.3.3  Class Diagram Modul                     ← Gambar 4.7

4.4  Perancangan Basis Data
  4.4.1  Tabel Cidika Travel
  4.4.2  Tabel UMKM Retail
  4.4.3  ERD Cidika Travel                       ← Gambar 4.8
  4.4.4  ERD UMKM Retail                         ← Gambar 4.9

4.5  Desain Antarmuka
  4.5.1  Wireframe Dashboard Utama               ← Gambar 4.10
  4.5.2  Wireframe Tabel Data                    ← Gambar 4.11

4.6  Desain Komponen Atomic Design
  4.6.1  Hierarki Komponen (diagram)             ← Gambar 4.12
  4.6.2  Tabel Atoms, Molecules, Organisms

4.7  Desain Modularitas (Adapter + Flow)
  4.7.1  Diagram Alur Adapter                    ← Gambar 4.13
  4.7.2  Alur createDashboardConfig (1 file)     ← Gambar 4.14
  4.7.3  Tabel kontrak data-adapter layer
```

---

## DIAGRAM 1 — Use Case Diagram (Gambar 4.1)

Gunakan draw.io, Lucidchart, atau PlantUML. Spesifikasi:

```
Actors:
  - Admin (stick figure, kiri)
  - Developer (stick figure, kanan)

System boundary: "Modul Reusable Dashboard"

Use Cases untuk Admin:
  UC-01  Melihat Ringkasan Dashboard
  UC-02  Filtering Data Dashboard
  UC-03  Melihat Live Update

Use Cases untuk Developer:
  UC-04  Mengintegrasikan Modul (install + konfigurasi)
  UC-05  Membuat Widget Configuration
  UC-06  Membuat Data-Adapter Layer
  UC-07  Membuat Data Source Layer

Relasi:
  Admin  ──── UC-01
  Admin  ──── UC-02
  Admin  ──── UC-03
  UC-01 <<include>> UC-03
  Developer ──── UC-04
  UC-04 <<include>> UC-05
  UC-04 <<include>> UC-06
  UC-04 <<include>> UC-07
```

**PlantUML — copy HANYA blok di bawah ini (dari @startuml sampai @enduml):**

```
@startuml UseCaseDiagram
left to right direction
skinparam packageStyle rectangle
skinparam usecase {
  BackgroundColor #EFF6FF
  BorderColor #3B82F6
  ArrowColor #1E40AF
}
skinparam actor {
  BackgroundColor #DBEAFE
  BorderColor #2563EB
}

actor "Admin" as admin
actor "Developer" as dev

rectangle "Modul Reusable Dashboard" {
  usecase "UC-01\nMelihat Ringkasan\nDashboard" as UC01
  usecase "UC-02\nFiltering Data\nDashboard" as UC02
  usecase "UC-03\nMelihat Live Update" as UC03
  usecase "UC-04\nMengintegrasikan\nModul" as UC04
  usecase "UC-05\nMembuat Widget\nConfiguration" as UC05
  usecase "UC-06\nMembuat Data-Adapter\nLayer" as UC06
  usecase "UC-07\nMembuat Data\nSource Layer" as UC07
}

admin --> UC01
admin --> UC02
admin --> UC03
UC01 ..> UC03 : <<include>>
dev --> UC04
UC04 ..> UC05 : <<include>>
UC04 ..> UC06 : <<include>>
UC04 ..> UC07 : <<include>>
@enduml
```

---

## DIAGRAM 2 — Sequence Diagram: Melihat Dashboard (Gambar 4.2)

Ini adalah sequence diagram untuk UC-01 (paling penting — dosen minta per use case).

```
Participants (kiri ke kanan):
  Admin | Browser | Dashboard.jsx | useReusableDashboard | dataSource | Supabase DB | adapter | ReusableDashboardView

Alur:
  Admin        -> Browser               : Buka halaman /admin
  Browser      -> Dashboard.jsx         : render()
  Dashboard.jsx -> useReusableDashboard : mount, panggil hook
  useReusableDashboard -> useReusableDashboard : createDefaultFilters(config.defaultFilters)
  useReusableDashboard -> useReusableDashboard : setLoading(true)
  useReusableDashboard -> dataSource    : fetchDashboardSnapshot({fromISO, toISO, ...})
  dataSource   -> Supabase DB           : query bookings, packages, package_locales
  Supabase DB  --> dataSource           : raw data rows
  dataSource   --> useReusableDashboard : { bookings, recent, staticCounts }
  useReusableDashboard -> adapter       : adaptCidikaDashboardData({raw, filters, range, ...})
  adapter      -> adapter               : buildDayBuckets(), iterasi data, hitung stats
  adapter      --> useReusableDashboard : { stats, charts, table }
  useReusableDashboard -> useReusableDashboard : setData(adapted), setLoading(false)
  useReusableDashboard --> Dashboard.jsx : { loading:false, data, filters, ... }
  Dashboard.jsx -> ReusableDashboardView : render dengan props
  ReusableDashboardView --> Browser     : UI: StatCards, Charts, DataTable tampil
  Browser      --> Admin                : Dashboard terlihat
```

**PlantUML — copy HANYA blok di bawah ini (dari @startuml sampai @enduml):**

```
@startuml SequenceDiagram_MelihatDashboard
title Sequence Diagram — UC-01: Melihat Ringkasan Dashboard

actor Admin
participant "Dashboard.jsx" as Page
participant "useReusableDashboard" as Hook
participant "dataSource" as DS
database "Supabase DB" as DB
participant "adapter" as Adapter
participant "ReusableDashboardView" as View

Admin -> Page : Buka halaman /admin
activate Page

Page -> Hook : mount hook
activate Hook

Hook -> Hook : createDefaultFilters(config.defaultFilters)
Hook -> Hook : setLoading(true)
Hook -> DS : fetchDashboardSnapshot(\n  {fromISO, toISO, statusScope, audience})
activate DS

DS -> DB : SELECT bookings WHERE\n  created_at BETWEEN fromISO AND toISO
activate DB
DB --> DS : rows bookings
DB --> DS : rows package_locales
DB --> DS : count packages, sections
deactivate DB

DS --> Hook : { bookings, recent,\n  packageLocales, staticCounts }
deactivate DS

Hook -> Adapter : adaptCidikaDashboardData(\n  {raw, filters, range, labels, ...})
activate Adapter
Adapter -> Adapter : buildDayBuckets(daysWindow, fromISO)
Adapter -> Adapter : single-pass iteration:\n  hitung stats, isi bucket harian,\n  distribusi status, top packages
Adapter --> Hook : { stats, charts, table }
deactivate Adapter

Hook -> Hook : setData(adapted)\nsetLoading(false)
Hook --> Page : state: { loading:false, data, filters, ... }

Page -> View : render ReusableDashboardView
activate View
View --> Admin : Dashboard tampil:\n  StatCards, Charts, DataTable
deactivate View
deactivate Hook
deactivate Page
@enduml
```

---

## DIAGRAM 3 — Sequence Diagram: Filtering Data (Gambar 4.3)

**PlantUML — copy HANYA blok di bawah ini (dari @startuml sampai @enduml):**

```
@startuml SequenceDiagram_Filtering
title Sequence Diagram — UC-02: Filtering Data Dashboard

actor Admin
participant "ReusableDashboardView\n(FilterPanel)" as View
participant "useReusableDashboard" as Hook
participant "dataSource" as DS
database "Supabase DB" as DB
participant "adapter" as Adapter

Admin -> View : Pilih filter (status = "pending")
activate View

View -> Hook : onFilterChange("statusScope", "pending")
activate Hook

Hook -> Hook : setFilters({...filters, statusScope:"pending"})
note right: useEffect([refresh]) terpicu\nkarena filters berubah

Hook -> Hook : setLoading(true)
Hook -> DS : fetchDashboardSnapshot(\n  {fromISO, toISO, statusScope:"pending", ...})
activate DS

DS -> DB : SELECT bookings WHERE\n  status = 'pending' AND ...\n  created_at BETWEEN fromISO AND toISO
activate DB
DB --> DS : filtered rows
deactivate DB

DS --> Hook : { bookings, recent, ... }
deactivate DS

Hook -> Adapter : adaptCidikaDashboardData({raw, filters:{statusScope:"pending"}, ...})
activate Adapter
Adapter --> Hook : data terupdate
deactivate Adapter

Hook -> Hook : setData(adapted)\nsetLoading(false)
Hook --> View : state terupdate
View --> Admin : Dashboard tampil data\nsesuai filter pending
deactivate Hook
deactivate View

Admin -> View : Tekan tombol Reset
activate View
View -> Hook : onResetFilters()
activate Hook
Hook -> Hook : setFilters(createDefaultFilters())
note right: Filter kembali ke default,\nrefresh otomatis terpicu
Hook --> View : state terupdate
deactivate Hook
View --> Admin : Dashboard kembali ke tampilan default
deactivate View
@enduml
```

---

## DIAGRAM 4 — Sequence Diagram: Integrasi Modul oleh Developer (Gambar 4.4)

**PlantUML — copy HANYA blok di bawah ini (dari @startuml sampai @enduml):**

```
@startuml SequenceDiagram_Developer
title Sequence Diagram — UC-04: Integrasi Modul oleh Developer

actor Developer
participant "Terminal / npm" as NPM
participant "Dashboard.jsx\n(project client)" as Page
participant "createDashboardConfig()" as Factory
participant "useReusableDashboard()" as Hook
participant "ReusableDashboardView" as View
participant "SetupWizard" as Wizard

Developer -> NPM : npm install @rozaqi02/reusable-dashboard

Developer -> Page : Buat Dashboard.jsx,\nimport dari modul
Developer -> Page : Isi widgetConfig,\ndataSource, adapter, labels

Page -> Factory : createDashboardConfig({\n  widgetConfig, dataSource,\n  adapter, createEmptyState, labels })
activate Factory
Factory -> Factory : Validasi _meta:\n  cek missing properties
Factory --> Page : dashboardConfig\n  (termasuk _meta.isValid)
deactivate Factory

Page -> Hook : useReusableDashboard({...dashboardConfig, labels})
activate Hook
Hook --> Page : state: { loading, error, data, ... }
deactivate Hook

Page -> View : ReusableDashboardView dengan\n  config, dashboardConfig, supabase
activate View

View -> View : validateDashboardConfig(dashboardConfig)

alt Konfigurasi tidak valid
  View -> Wizard : Tampilkan SetupWizard\n(issues=[...])
  activate Wizard
  Wizard --> Developer : Pop-up muncul:\n  Step 1 Data Source\n  Step 2 Adapter\n  Step 3 Widget Config\n  + Baca tabel Supabase
  Developer -> Wizard : Ikuti panduan,\nlengkapi konfigurasi
  Developer -> Wizard : Klik Tutup dan lanjutkan
  Wizard --> View : onDismiss()
  deactivate Wizard
else Konfigurasi valid
  View --> Developer : Dashboard tampil langsung
end
deactivate View
@enduml
```

---

## DIAGRAM 5 — Class Diagram Modul (Gambar 4.7)

Menampilkan kelas/modul utama dan relasinya. Fokus pada kontrak antar lapisan.

**PlantUML — copy HANYA blok di bawah ini (dari @startuml sampai @enduml):**

```
@startuml ClassDiagram
title Class Diagram — Modul Reusable Dashboard

package "Configuration Layer" {
  class WidgetConfig {
    +id: string
    +defaultFilters: object
    +widgets: object
  }
  class DashboardConfig {
    +config: WidgetConfig
    +dataSource: object
    +adapter: Function
    +createEmptyState: Function
    +languageCode: string
    +dateLocale: string
    +labels: object
    +_meta: object
    --
    +createDashboardConfig(): DashboardConfig
    +validateDashboardConfig(): object
  }
}

package "Data Source Layer" {
  interface DataSourceContract {
    +fetchDashboardSnapshot(params): Promise
    +subscribeLiveUpdate(onEvent): Function
  }
  class CidikaSupabaseSource {
    -supabase: object
    +fetchDashboardSnapshot(params): Promise
    +subscribeLiveUpdate(onEvent): Function
  }
  class TokoSepatuSupabaseSource {
    -supabase: object
    +fetchDashboardSnapshot(params): Promise
    +subscribeLiveUpdate(onEvent): Function
  }
}

package "Data Adapter Layer" {
  class CidikaAdapter {
    +adaptCidikaDashboardData(params): object
    +createEmptyDashboardData(): object
  }
  class TokoSepatuAdapter {
    +adaptTokoSepatuData(params): object
    +createEmptyTokoSepatuData(): object
  }
}

package "Hook Layer" {
  class useReusableDashboard {
    -filters: object
    -loading: boolean
    -error: string
    -data: object
    --
    +updateFilter(field, value): void
    +resetFilters(): void
    +refresh(silent): Promise
    +liveUpdateEnabled: boolean
  }
  class useRealtimeUpdate {
    -liveUpdateEnabled: boolean
    --
    +subscribe(dataSource, onUpdate): void
    +unsubscribe(): void
  }
}

package "Presentation Layer" {
  class ReusableDashboardView {
    +config: object
    +labels: object
    +loading: boolean
    +data: object
    +dashboardConfig: object
    +supabase: object
    --
    -validateConfig(): string[]
  }
  class SetupWizard {
    +issues: string[]
    +supabase: object
    --
    +readTablesFromSupabase(): Promise
  }
  class StatCard { }
  class ChartCard { }
  class DataTable { }
  class FilterPanel { }
}

DashboardConfig --> WidgetConfig
DashboardConfig --> DataSourceContract
CidikaSupabaseSource ..|> DataSourceContract
TokoSepatuSupabaseSource ..|> DataSourceContract
useReusableDashboard --> DataSourceContract
useReusableDashboard --> useRealtimeUpdate
ReusableDashboardView --> useReusableDashboard
ReusableDashboardView --> DashboardConfig
ReusableDashboardView --> SetupWizard
ReusableDashboardView --> StatCard
ReusableDashboardView --> ChartCard
ReusableDashboardView --> DataTable
ReusableDashboardView --> FilterPanel
@enduml
```

---

## DIAGRAM 6 — Alur Adapter (Gambar 4.13)

Flowchart yang menjelaskan proses di dalam adapter (single-pass iteration):

```
START
  │
  ▼
Terima parameter:
{ raw, filters, range, dateLocale, labels }
  │
  ▼
raw == null?──YES──► kembalikan createEmptyXxxData()
  │NO
  ▼
buildDayBuckets(range.daysWindow, range.fromISO, dateLocale)
→ Array bucket harian (dateKey, label, count=0, revenue=0)
  │
  ▼
Buat dayLookup Map (dateKey → bucket)
Buat statusMap Map (kosong)
Inisialisasi counter: confirmed=0, revenue=0
  │
  ▼
forEach(raw.bookings) ─────────────────────────────┐
  │                                                 │
  ▼                                                 │
  Ekstrak: status, amount, dayKey, audience, packageId │
  │                                                 │
  ├─► statusMap.set(status, count+1)                │
  ├─► audienceMap.set(audience, count+1)            │
  ├─► packageCountMap/packageRevenueMap update      │
  │                                                 │
  ├─ status == "confirmed"? ──YES──► bucket.count++ │
  │                                   bucket.revenue+= amount
  │                                   confirmed++, revenue+= amount
  │                                                 │
  └─ status == "pending"? ──YES──► bucket.pendingCount++
                                                    │
                                              loop next row
  │
  ▼
Hitung derived stats:
  avgRevenue = revenue / confirmed (atau 0)
  conversionRate = confirmed / (confirmed + pending) * 100
  │
  ▼
Susun output:
  stats: { bookingsConfirm, revenueConfirm, avgRevenue, conversionRate, ... }
  charts: { dailyTrends: buckets, statusDistribution, audienceDistribution, topPackages }
  table: { recentBookings: raw.recent.map(...) }
  │
  ▼
RETURN { stats, charts, table }
```

---

## DIAGRAM 7 — Alur createDashboardConfig / 1-File Config (Gambar 4.14)

```
Developer membuat 3 file:
  myDataSource.js  →  createMySupabaseSource(supabase)
  myAdapter.js     →  adaptMyData() + createEmptyMyData()
  myConfig.js      →  myWidgetConfig (objek deklaratif)

         ┌──────────────────────────────────────────────────┐
         │          createDashboardConfig({                  │
         │            widgetConfig,                          │
         │            dataSource,                            │
         │            adapter,                               │
         │            createEmptyState,                      │
         │            labels, languageCode, dateLocale       │
         │          })                                       │
         └───────────────────────┬──────────────────────────┘
                                 │ returns
                                 ▼
                    dashboardConfig (1 objek)
                    ┌─────────────────────────────┐
                    │ .config          → widgetConfig
                    │ .dataSource      → source object
                    │ .adapter         → adapt fn
                    │ .createEmptyState→ empty fn
                    │ .labels          → labels obj
                    │ ._meta           → validasi info
                    │   .isValid: true/false
                    │   .missing: []
                    │   .hasDataSource: true
                    │   .hasRealtimeSupport: true
                    └─────────────────────────────┘
                                 │
              ┌──────────────────┴──────────────────┐
              ▼                                     ▼
     useReusableDashboard(          ReusableDashboardView
       { ...dashboardConfig,          dashboardConfig={dashboardConfig}
         labels })                    ↓ auto-detects _meta.isValid
                                      ↓ false → SetupWizard muncul
                                      ↓ true  → Dashboard tampil
```

---

## Catatan untuk Gambar yang Masih [akan ditambahkan]

Semua gambar di bawah ini perlu dibuat di Figma / draw.io / PlantUML
dan di-screenshot/export untuk dimasukkan ke laporan Word:

| Gambar | Konten | Tool Rekomendasi |
|--------|--------|------------------|
| Gambar 4.1 | Use Case Diagram | PlantUML / draw.io |
| Gambar 4.2 | Sequence Diagram UC-01 | PlantUML |
| Gambar 4.3 | Sequence Diagram UC-02 (Filtering) | PlantUML |
| Gambar 4.4 | Sequence Diagram UC-04 (Developer) | PlantUML |
| Gambar 4.5 | Arsitektur Berlapis (4 layer) | draw.io |
| Gambar 4.6 | Flowchart Sistem | draw.io |
| Gambar 4.7 | Class Diagram Modul | PlantUML |
| Gambar 4.8 | ERD Cidika Travel | draw.io |
| Gambar 4.9 | ERD UMKM Retail | draw.io |
| Gambar 4.10 | Wireframe Dashboard Utama | Figma |
| Gambar 4.11 | Wireframe Halaman Tabel | Figma |
| Gambar 4.12 | Hierarki Atomic Design | draw.io |
| Gambar 4.13 | Flowchart Alur Adapter | draw.io |
| Gambar 4.14 | Alur createDashboardConfig | draw.io |

### Cara pakai PlantUML online:
1. Buka https://www.plantuml.com/plantuml/uml/
2. Copy-paste source PlantUML dari file ini
3. Screenshot hasilnya → masukkan ke Word

### Cara pakai draw.io:
1. Buka https://app.diagrams.net/
2. Buat diagram sesuai spesifikasi di atas
3. Export sebagai PNG → masukkan ke Word
