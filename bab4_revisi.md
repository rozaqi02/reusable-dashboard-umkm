# REVISI BAB IV ANALISIS DAN PERANCANGAN SISTEM
*(Gunakan konten di bawah ini untuk menggantikan atau menyisipkan bagian yang relevan pada Bab IV Laporan Skripsi Anda)*

---

### 4.1.1 Kebutuhan Fungsional (MODIFIKASI)
*Silakan ganti Tabel 4.1 dengan tabel di bawah ini yang telah ditambahkan fitur Setup Wizard (F-09), AutoDashboard (F-10), dan Paginasi Fleksibel (F-11).*

#### Tabel 4.1 Analisis Kebutuhan Fungsional
| Kode | Kebutuhan Fungsional | Deskripsi |
| :--- | :--- | :--- |
| **F-01** | Visualisasi Stat Card | Menampilkan ringkasan data penting dalam bentuk kartu statistik (total transaksi, total pendapatan, rata-rata transaksi, persentase konversi). |
| **F-02** | Visualisasi Grafik | Menampilkan grafik (area, bar, pie/donut) untuk memvisualisasikan tren temporal, perbandingan kategori, dan distribusi proporsi data. |
| **F-03** | Manajemen Tabel Data | Menyediakan tabel data interaktif dengan kolom yang dapat dikonfigurasi, format nilai otomatis (tanggal, mata uang, status badge), serta penanganan data kosong. |
| **F-04** | Filtering Data Dashboard | Menyediakan filtering berdasarkan rentang tanggal (preset dan kustom), status transaksi, dan kategori audiens. |
| **F-05** | Widget Configuration | Developer dapat mendefinisikan widget melalui konfigurasi deklaratif berbasis objek JavaScript tanpa mengubah komponen inti. |
| **F-06** | Data-Adapter Layer | Menyediakan pemetaan data dari Supabase ke format standar widget. Adapter bersifat pure function sehingga mudah diuji dan diganti. |
| **F-07** | Live Update | Memperbarui tampilan secara otomatis ketika terjadi perubahan data melalui Supabase Realtime (Postgres Changes). |
| **F-08** | Reusability Lintas Aplikasi | Dapat diintegrasikan pada minimal dua aplikasi admin berbeda domain tanpa mengubah komponen inti; penyesuaian hanya pada konfigurasi dan adapter. |
| **F-09** | **Setup Wizard (New)** | Menyediakan wizard pop-up interaktif untuk mendeteksi tabel database secara langsung, melakukan auto-mapping kolom, dan melakukan live preview konfigurasi di runtime. |
| **F-10** | **AutoDashboard (New)** | Memungkinkan inisialisasi dashboard instan (Zero-Config) dengan mendeteksi config dari browser storage atau secara otomatis memicu Setup Wizard jika belum ada. |
| **F-11** | **Paginasi Fleksibel (New)** | DataTable menyediakan dropdown selektor ukuran baris halaman (5, 10, 25, atau 50 baris) dengan persistensi filter di browser local storage. |

---

### 4.2.1 Arsitektur Sistem (MODIFIKASI & DIAGRAM MERMAID)
*Silakan ganti sub-bab 4.2.1 beserta diagram arsitekturnya dengan konten di bawah ini.*

Modul reusable dashboard dirancang dengan arsitektur berlapis (layered architecture) yang memisahkan tanggung jawab ke dalam lima lapisan utama. Pendekatan ini terinspirasi dari prinsip Separation of Concerns, di mana setiap lapisan bertanggung jawab atas satu aspek tertentu dan berkomunikasi melalui kontrak (interface) yang terdefinisi. Kelima lapisan tersebut adalah:

1.  **Presentation Layer** — Lapisan paling atas yang bertanggung jawab atas tampilan visual antarmuka. Berisi komponen React yang terklasifikasi berdasarkan Atomic Design (atoms, molecules, organisms, templates, dan pages). Lapisan ini bersifat stateless terhadap sumber data spesifik.
2.  **Configuration Layer** — Lapisan yang mendefinisikan struktur dan komposisi widget dashboard secara deklaratif.
3.  **Data-Adapter Layer** — Lapisan yang bertanggung jawab atas transformasi data mentah dari database ke format standar kontrak komponen.
4.  **Data Source Layer** — Lapisan yang menangani komunikasi langsung dengan Supabase API untuk fetching dan realtime subscription.
5.  **Context / Setup Layer (New)** — Lapisan yang mengelola integrasi runtime, persistensi konfigurasi local storage, dan inisialisasi interaktif Setup Wizard.

Alur data pada arsitektur ini mengalir secara satu arah (unidirectional) dari database ke UI, digambarkan pada Gambar 4.1.

```mermaid
graph TB
    subgraph "Presentation Layer"
        View["ReusableDashboardView (Page)"]
        Layout["DashboardLayout (Template)"]
        Org["Organisms (DataTable, ChartCard, FilterPanel)"]
        Mol["Molecules (StatCard, SearchBar, ChartHeader)"]
        Atm["Atoms (Badge, Button, Input, Skeleton)"]
    end
    
    subgraph "Context & Setup Layer"
        Auto["AutoDashboard Component"]
        Wizard["SetupWizard Component"]
    end
    
    subgraph "Logic & Source Layer"
        Hook["useReusableDashboard (Hook)"]
        Adapter["universalAdapter / Custom Adapter"]
        Source["universalSupabaseSource / Custom Source"]
    end

    subgraph "Database"
        DB[(Supabase DB)]
    end

    Auto --> Wizard
    Auto --> View
    View --> Layout
    Layout --> Org
    Org --> Mol
    Mol --> Atm
    View ..> Hook
    Hook --> Adapter
    Hook --> Source
    Source --> DB
```
**Gambar 4.1 Diagram Arsitektur Modul Reusable Dashboard**

---

### 4.2.2 Perancangan Arsitektur Atomic Design (DIAGRAM MERMAID & MODIFIKASI)
*Silakan sisipkan Gambar 4.2 di bawah tabel komponen Atomic.*

```mermaid
graph TD
    Page[ReusableDashboardView] --> Template[DashboardLayout]
    Template --> Org1[TopbarHeader]
    Template --> Org2[SidebarNavigation]
    Template --> Org3[FilterPanel]
    Template --> Org4[StatCard Grid]
    Template --> Org5[ChartCard Grid]
    Template --> Org6[DataTable]
    
    Org3 --> Mol1[DateRangeFilter]
    Org4 --> Mol2[StatCard]
    Org5 --> Mol3[ChartHeader]
    Org6 --> Mol4[SearchBar]
    
    Mol2 --> Atm1[Icon]
    Mol2 --> Atm2[Typography]
    Org6 --> Atm3[Badge]
```
**Gambar 4.2 Hierarki Komponen Atomic Design Modul Dashboard**

---

### 4.2.5 Perancangan Basis Data (DIAGRAM MERMAID & ERD)
*Silakan sisipkan ERD di bawah sub-bab 4.2.5.1 dan 4.2.5.2.*

#### Gambar ERD Studi Kasus 1: Cidika Travel
```mermaid
erDiagram
    bookings }|--|| packages : "package_id"
    package_locales }|--|| packages : "package_id"
```
**Gambar 4.3 Entity Relationship Diagram Studi Kasus Cidika Travel**

#### Gambar ERD Studi Kasus 2: UMKM Retail
```mermaid
erDiagram
    orders }|--|| customers : "customer_id"
    order_items }|--|| orders : "order_id"
    order_items }|--|| products : "product_id"
```
**Gambar 4.4 Entity Relationship Diagram Studi Kasus UMKM Retail**

---

### 4.2.6 Perancangan Use Case dan Alur Sistem (TAMBAHAN & DIAGRAM MERMAID)
*Silakan ganti bagian use case skenario lama dengan pemodelan lengkap di bawah ini.*

Sistem menyediakan antarmuka konfigurasi otomatis (Setup Wizard) serta komponen runtime dinamis (AutoDashboard). Gambar 4.5 menjabarkan use case diagram sistem.

```mermaid
graph TD
    Admin((Admin / Pengguna))
    Dev((Developer))

    subgraph "Reusable Dashboard Module"
        UC1(Melihat Ringkasan Dashboard)
        UC2(Menyaring Data Dashboard)
        UC3(Melihat Live Update Realtime)
        UC4(Melakukan Paginasi Fleksibel)
        UC5(Mengonfigurasi via Setup Wizard)
        UC6(Inisialisasi Zero-Config AutoDashboard)
    end

    Admin --> UC1
    Admin --> UC2
    Admin --> UC3
    Admin --> UC4
    
    Dev --> UC5
    Dev --> UC6
```
**Gambar 4.5 Use Case Diagram Reusable Dashboard System**

#### Skenario Use Case Baru (Tambahan)

#### Tabel 4.12 Skenario Penggunaan: Konfigurasi dengan Setup Wizard (New)
*   **Nama Use Case**: Konfigurasi dengan Setup Wizard
*   **Aktor**: Developer / Admin
*   **Tujuan**: Mengonfigurasi modul secara otomatis dengan membaca langsung basis data.
*   **Kondisi Awal**: Sistem mendeteksi tidak ada konfigurasi di `localStorage` dan merender `SetupWizard`.
*   **Alur Utama**:
    1. Wizard membaca daftar tabel publik dari Supabase.
    2. User memilih tabel utama untuk dashboard.
    3. Wizard mendeteksi tipe kolom dan meminta user melakukan pemetaan (mapping) untuk tanggal, status, total, dan nama item.
    4. Wizard menghasilkan preview runtime dashboard langsung di halaman yang sama.
    5. User menekan "Simpan & Terapkan", konfigurasi disimpan ke `localStorage`.

#### Tabel 4.13 Skenario Penggunaan: Menjalankan AutoDashboard (New)
*   **Nama Use Case**: Menjalankan AutoDashboard Zero-Config
*   **Aktor**: Developer
*   **Tujuan**: Memasang dashboard plug-and-play tanpa menulis kode konfigurasi manual.
*   **Alur Utama**:
    1. Developer merender komponen `<AutoDashboard supabase={supabase} />`.
    2. Komponen memicu pemuatan konfigurasi dari browser storage.
    3. Jika konfigurasi ditemukan, dashboard langsung dirender. Jika tidak, Setup Wizard dipicu secara otomatis.

#### Activity Diagram Setup Wizard
Alur aktivitas Setup Wizard dari deteksi hingga render dashboard digambarkan pada Gambar 4.6.

```mermaid
flowchart TD
    Start([Buka Aplikasi]) --> Check{Config Ada di Storage?}
    Check -- Ya --> Load[Muat Konfigurasi] --> Render[Render ReusableDashboardView]
    Check -- Tidak --> RenderWizard[Tampilkan Setup Wizard]
    
    RenderWizard --> Step1[Step 1: Pilih Tabel dari Database]
    Step1 --> Step2[Step 2: Pemetaan Kolom Tanggal, Status, Total]
    Step2 --> Step3[Step 3: Preview Visualisasi Runtime]
    Step3 --> Step4[Step 4: Konfirmasi & Simpan]
    Step4 --> Save[Simpan ke LocalStorage]
    Save --> Load
    Render --> End([Dashboard Aktif])
```
**Gambar 4.6 Activity Diagram Alur Setup Wizard**

#### Sequence Diagram Setup Wizard
Sequence diagram yang menggambarkan interaksi antar objek selama proses Setup Wizard dijabarkan pada Gambar 4.7.

```mermaid
sequenceDiagram
    autonumber
    actor User as Developer/Admin
    participant Wizard as SetupWizard Component
    participant Supabase as Supabase API
    participant Storage as LocalStorage
    participant View as ReusableDashboardView

    User->>Wizard: Render AutoDashboard
    Wizard->>Supabase: Fetch list of public tables & schema
    Supabase-->>Wizard: Return metadata (tables & columns)
    Wizard->>User: Render Step 1 (Pilih Tabel)
    User->>Wizard: Memilih tabel transaksi
    Wizard->>User: Render Step 2 (Auto-mapping Kolom)
    User->>Wizard: Menyetujui / menyesuaikan kolom data
    Wizard->>Wizard: Generate runtime configuration
    Wizard->>User: Render Step 3 (Live Preview Dashboard)
    User->>Wizard: Klik "Simpan & Terapkan"
    Wizard->>Storage: Simpan config (rdb_wizard_config)
    Wizard->>View: Inisialisasi & Render Dashboard
    View-->>User: Tampilkan Dashboard Visualisasi Data
```
**Gambar 4.7 Sequence Diagram Setup Wizard**

#### Class Diagram Modul
Hubungan antar komponen React dan helper digambarkan pada Class Diagram di Gambar 4.8.

```mermaid
classDiagram
    class AutoDashboard {
        +Props props
        +State wizardResult
        +State showWizardForce
        +render()
    }
    class SetupWizard {
        +Props props
        +State step
        +State selectedTable
        +detectPreset()
        +saveConfig()
        +render()
    }
    class ReusableDashboardView {
        +Object config
        +Object data
        +Boolean loading
        +render()
    }
    class useReusableDashboard {
        <<hook>>
        +Object filters
        +Boolean loading
        +Object data
        +refresh()
    }
    class useRealtimeUpdate {
        <<hook>>
        +Boolean liveUpdateEnabled
    }
    class universalAdapter {
        +adaptUniversalData()
    }
    class universalSupabaseSource {
        +createUniversalSource()
    }

    AutoDashboard --> SetupWizard : renders conditionally
    AutoDashboard --> ReusableDashboardView : renders when configured
    ReusableDashboardView ..> useReusableDashboard : uses state
    useReusableDashboard --> useRealtimeUpdate : delegates subscription
    useReusableDashboard --> universalAdapter : transforms data
    useReusableDashboard --> universalSupabaseSource : fetches data
```
**Gambar 4.8 Class Diagram Modul Reusable Dashboard**

#### Diagram Arsitektur Modularitas (Adapter Pattern)
Gambar 4.9 memperlihatkan bagaimana modularitas dibangun melalui data-adapter layer yang menstandardisasi input dinamis dari berbagai domain basis data UMKM.

```mermaid
flowchart LR
    subgraph "Dynamic DB (Domain UMKM)"
        DB1[(Cidika Travel)]
        DB2[(Toko Sepatu)]
        DB3[(Laundry App)]
    end

    subgraph "Data Source Layer"
        DS1[cidikaSource]
        DS2[tokoSepatuSource]
        DS3[universalSource]
    end

    subgraph "Adapter Layer (Standardization)"
        AD1[adaptCidikaData]
        AD2[adaptTokoSepatuData]
        AD3[universalAdapter]
    end

    subgraph "Presentation Layer"
        View[ReusableDashboardView]
    end

    DB1 --> DS1 --> AD1
    DB2 --> DS2 --> AD2
    DB3 --> DS3 --> AD3
    
    AD1 -->|Standard Contract| View
    AD2 -->|Standard Contract| View
    AD3 -->|Standard Contract| View
```
**Gambar 4.9 Diagram Alur Modularitas Adapter Pattern**

---

### 4.2.7 Perancangan Antarmuka (TAMBAHAN WIREFRAME & MODIFIKASI)
*Silakan sisipkan rancangan UI baru ini ke sub-bab 4.2.7.*

#### 4.2.7.3 Rancangan Antarmuka Setup Wizard (New)
Antarmuka Setup Wizard dirancang sebagai pop-up dialog yang terbagi menjadi empat langkah progresif:
1.  **Pilih Tabel**: Dropdown yang menampilkan tabel-tabel terdeteksi dari skema Supabase.
2.  **Pemetaan Kolom**: Form dinamis yang mencocokkan kolom tanggal, status, total nominal, dan nama item.
3.  **Live Preview**: Kontainer terisolasi yang memuat visualisasi instan berdasarkan pemetaan yang dilakukan.
4.  **Konfirmasi & Simpan**: Menampilkan kode konfigurasi terbuat dan tombol simpan.

#### 4.2.7.4 Rancangan Filter Lokal dan Paginasi (New)
Rancangan antarmuka diperbarui untuk memisahkan filter global (di panel atas) dan filter lokal (di dalam masing-masing ChartCard). Dropdown pengurutan ditempatkan pada pojok kanan atas grafik Item Teratas. DataTable dirancang memiliki dropdown selektor baris (5, 10, 25, 50) pada pojok kiri bawah.

```
+-----------------------------------------------------------------------------+
| [=] Sidebar       Reusable Dashboard Admin                     Live (o) [Ref]|
+-----------------------------------------------------------------------------+
| Filter: [Semua Status v] [Hanya Sukses [x]] [7 Hari Terakhir v]    [Reset]  |
+-----------------------------------------------------------------------------+
| [ Kartu Statistik ] [ Kartu Statistik ] [ Kartu Statistik ] [ Kartu Statistik]|
|   Transaksi Sukses    Total Pendapatan    Nilai Transaksi     Konversi Rate |
|   120 Transaksi       Rp 42.000.000       Rp 350.000          85%           |
+-----------------------------------------------------------------------------+
| [ Grafik Tren Harian (Area Chart) ]     [ Distribusi Status (Pie Chart) ]   |
|   Hari 1 s.d Hari 30                      Confirmed (70%) Pending (30%)     |
+-----------------------------------------------------------------------------+
| [ Grafik Item Teratas (Bar Chart) ] -> Urutkan: [Nilai v] [Turun v] (Lokal) |
|   Sepatu A  ====== Rp 15.000.000                                            |
|   Sepatu B  ==== Rp 10.000.000                                              |
+-----------------------------------------------------------------------------+
| [ Tabel Transaksi Terbaru (DataTable) ]                                     |
|   Cari: [___________]                                                       |
|   +---------------------------------------------------------------------+   |
|   | Tanggal    | Pelanggan   | Item       | Total       | Status        |   |
|   +------------+-------------+------------+-------------+---------------+   |
|   | 01-06-2026 | Budi        | Sepatu A   | Rp 500.000  | Confirmed     |   |
|   +---------------------------------------------------------------------+   |
|   Tampilkan: [10 v] baris                                Halaman: < 1 2 >   |
+-----------------------------------------------------------------------------+
```
**Gambar 4.10 Rancangan Antarmuka Modul Dashboard Utama dengan Filter Lokal & Paginasi**

```
+-----------------------------------------------------------------------------+
|                             SETUP WIZARD (Pop-up)                           |
+-----------------------------------------------------------------------------+
|  Langkah: [x] 1. Pilih Tabel  --> [x] 2. Mapping --> [ ] 3. Preview         |
+-----------------------------------------------------------------------------+
|  Pilih Kolom dari Tabel "orders":                                           |
|  - Kolom Tanggal:  [ created_at     v ]                                     |
|  - Kolom Status:   [ status         v ]                                     |
|  - Kolom Total:    [ total_amount   v ]                                     |
|  - Kolom Pelanggan:[ customer_name  v ]                                     |
+-----------------------------------------------------------------------------+
|                                                   [ < Kembali ] [ Lanjut > ]|
+-----------------------------------------------------------------------------+
```
**Gambar 4.11 Rancangan Antarmuka Setup Wizard Langkah 2 (Mapping Kolom)**
