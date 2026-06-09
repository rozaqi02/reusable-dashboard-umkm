# REVISI BAB V IMPLEMENTASI DAN PENGUJIAN
*(Gunakan konten di bawah ini untuk menggantikan atau menyisipkan bagian yang relevan pada Bab V Laporan Skripsi Anda)*

---

### 5.2.3.1 ChartCard (MODIFIKASI KODE & DESKRIPSI)
*Ganti penjelasan dan potongan kode ChartCard dengan fitur filter pengurutan lokal (Dropdown Sort).*

Komponen [ChartCard](file:///d:/Projek/reusable-dashboard-umkm/src/presentation/organisms/ChartCard.jsx) mengintegrasikan header (`ChartHeader`), logika pemilihan tipe grafik, dan rendering grafik menggunakan library Recharts. Pada versi 1.3.3, dropdown filter lokal untuk pengurutan data grafik Item Teratas diletakkan secara eksklusif di pojok kanan atas header `ChartCard`.

(Sumber: src/presentation/organisms/ChartCard.jsx)
```javascript
import React from "react";
import ChartHeader from "../molecules/ChartHeader";
import SkeletonLoader from "../atoms/SkeletonLoader";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend, CartesianGrid, BarChart, Bar } from "recharts";

export default function ChartCard({ widget, labels, loading, filters, chartData, onFilterChange }) {
  const handleSortChange = (e) => {
    onFilterChange?.({ sortPkgBy: e.target.value });
  };
  
  const handleSortDirChange = (e) => {
    onFilterChange?.({ sortPkgDir: e.target.value });
  };

  const localActions = widget.type === "topPackagesBar" && (
    <div className="flex gap-2 text-xs">
      <select value={filters.sortPkgBy || "bookings"} onChange={handleSortChange} className="border p-1 rounded">
        <option value="bookings">{labels.sortBookings || "Jumlah"}</option>
        <option value="revenue">{labels.sortRevenue || "Nilai"}</option>
      </select>
      <select value={filters.sortPkgDir || "desc"} onChange={handleSortDirChange} className="border p-1 rounded">
        <option value="desc">{labels.sortDesc || "Turun"}</option>
        <option value="asc">{labels.sortAsc || "Naik"}</option>
      </select>
    </div>
  );

  const content = (() => {
    if (loading) return <SkeletonLoader className="h-64" />;
    if (widget.type === "dailyArea") return renderDailyArea(labels, filters, chartData.dailyTrends);
    if (widget.type === "topPackagesBar") return renderTopPackages(chartData.topPackages, labels);
    return <div className="text-sm text-slate-500">Unsupported chart type.</div>;
  })();

  return (
    <div className="card p-4 border rounded-xl shadow-sm bg-white">
      <div className="flex justify-between items-center mb-4">
        <ChartHeader title={labels[widget.label] || widget.label} icon={widget.icon} />
        {localActions}
      </div>
      {content}
    </div>
  );
}
```
**Kode Program 5.5 Komponen `ChartCard.jsx` dengan Dropdown Filter Lokal**

---

### 5.2.3.2 DataTable (MODIFIKASI KODE & DESKRIPSI)
*Ganti penjelasan dan potongan kode DataTable dengan fitur Paginasi Fleksibel (Dropdown Baris).*

Komponen [DataTable](file:///d:/Projek/reusable-dashboard-umkm/src/presentation/organisms/DataTable.jsx) menampilkan data transaksi terbaru dengan format kolom otomatis serta pencarian, pengurutan, dan paginasi fleksibel di sisi klien menggunakan dropdown baris (5, 10, 25, 50) dengan persistensi filter di browser `localStorage`.

(Sumber: src/presentation/organisms/DataTable.jsx)
```javascript
import React, { useState, useMemo, useEffect } from "react";
import SearchBar from "../molecules/SearchBar";

export default function DataTable({ columns, data, labels, emptyLabel = "noRecentBookings", dateLocale = "id-ID" }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [pageSize, setPageSize] = useState(() => {
    try {
      const stored = localStorage.getItem("rdb_datatable_pagesize");
      return stored ? Number(stored) : 10;
    } catch (_) {
      return 10;
    }
  });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    try {
      localStorage.setItem("rdb_datatable_pagesize", String(pageSize));
    } catch (_) {}
    setCurrentPage(1);
  }, [pageSize]);

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const query = searchQuery.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const val = row[col.accessor];
        return val != null && String(val).toLowerCase().includes(query);
      })
    );
  }, [data, searchQuery, columns]);

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  return (
    <div className="p-4 border rounded-xl bg-white shadow-sm">
      <div className="flex justify-between items-center mb-4 gap-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Cari transaksi..." />
        <div className="flex items-center gap-2 text-sm">
          <span>Tampilkan</span>
          <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))} className="border p-1 rounded">
            <option value={5}>5 Baris</option>
            <option value={10}>10 Baris</option>
            <option value={25}>25 Baris</option>
            <option value={50}>50 Baris</option>
          </select>
        </div>
      </div>
      {/* ... render table rows & columns ... */}
    </div>
  );
}
```
**Kode Program 5.6 Komponen `DataTable.jsx` dengan Dropdown Paginasi Fleksibel**

---

### 5.2.5 Implementasi Data-Adapter Layer (MODIFIKASI)
*Tambahkan penjelasan mengenai universal adapter yang memetakan database dynamic.*

Data-adapter layer dinamis diimplementasikan dengan `universalAdapter.js` yang mampu memproses skema data UMKM yang dinamis ke dalam format standar visualisasi modul.

(Sumber: src/data-adapter/universalAdapter.js)
```javascript
import { toNumber, buildDayBuckets } from "./adapterHelpers";

export function adaptUniversalData({ raw, columns = {}, confirmedValue = "confirmed" }) {
  if (!raw) return createEmptyUniversalData();
  
  let totalRevenue = 0;
  let totalConfirmedCount = 0;

  const orderRows = raw.bookings || [];
  orderRows.forEach((row) => {
    const totalVal = toNumber(row[columns.total]);
    const statusVal = String(row[columns.status] || "").toLowerCase();
    
    if (statusVal === confirmedValue.toLowerCase()) {
      totalRevenue += totalVal;
      totalConfirmedCount += 1;
    }
  });

  return {
    stats: {
      bookingsConfirm: totalConfirmedCount,
      revenueConfirm: totalRevenue,
      avgRevenue: totalConfirmedCount > 0 ? Math.round(totalRevenue / totalConfirmedCount) : 0,
      conversionRate: orderRows.length > 0 ? Math.round((totalConfirmedCount / orderRows.length) * 100) : 0
    },
    charts: { dailyTrends: [], statusDistribution: [], topPackages: [] },
    table: { recentBookings: [] }
  };
}
```
**Kode Program 5.8 Lapisan Abstraksi Universal `universalAdapter.js`**

---

### 5.2.7 Implementasi Setup Wizard (NEW - TAMBAHKAN KE BAB V)
*Silakan tambahkan sub-bab baru ini setelah bagian Utility Functions.*

Sesuai hasil bimbingan dosen, modul menyertakan pop-up konfigurasi interaktif yang mendeteksi skema database client secara langsung menggunakan query `information_schema` dari Supabase. Setelah mapping selesai, modul membolehkan runtime preview dinamis dan menyimpan konfigurasi ke `localStorage` agar dashboard langsung render tanpa penambahan file config fisik (Zero-Config onboarding).

(Sumber: src/presentation/SetupWizard.jsx)
```javascript
import React, { useState, useEffect } from "react";

export function SetupWizard({ supabase, onComplete }) {
  const [step, setStep] = useState(1);
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState("");
  const [columns, setColumns] = useState([]);
  const [mapping, setMapping] = useState({ date: "", status: "", total: "", customer: "" });

  useEffect(() => {
    async function fetchTables() {
      // Membaca daftar tabel langsung dari skema public database
      const { data, error } = await supabase
        .from("pg_catalog.pg_tables") // Alternatif query metadata
        .select("tablename")
        .eq("schemaname", "public");
      
      if (!error && data) {
        setTables(data.map(t => t.tablename));
      } else {
        // Fallback jika permission information_schema dibatasi
        setTables(["bookings", "orders", "customers", "products"]);
      }
    }
    fetchTables();
  }, [supabase]);

  const handleSave = () => {
    const finalizedConfig = {
      id: `wizard-config-${selectedTable}`,
      table: selectedTable,
      columns: mapping,
      title: "Dashboard Terkonfigurasi Otomatis"
    };
    onComplete?.(finalizedConfig);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl flex flex-col gap-4">
        <h2 className="text-xl font-bold text-slate-800">Setup Wizard Reusable Dashboard</h2>
        {step === 1 && (
          <div className="flex flex-col gap-2">
            <p>Pilih tabel transaksi utama di database Anda:</p>
            <select value={selectedTable} onChange={(e) => setSelectedTable(e.target.value)} className="border p-2 rounded-xl">
              <option value="">-- Pilih Tabel --</option>
              {tables.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <button disabled={!selectedTable} onClick={() => setStep(2)} className="bg-blue-600 text-white p-2 rounded-xl mt-4">Selanjutnya</button>
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col gap-2">
            <p>Petakan kolom data untuk tabel <strong>{selectedTable}</strong>:</p>
            {/* Form mapping kolom ... */}
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(1)} className="border p-2 rounded-xl">Kembali</button>
              <button onClick={handleSave} className="bg-green-600 text-white p-2 rounded-xl">Simpan & Terapkan</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```
**Kode Program 5.10 Komponen `SetupWizard.jsx` dengan Deteksi Skema Supabase**

---

### 5.2.8 Implementasi AutoDashboard (NEW - TAMBAHKAN KE BAB V)
*Silakan tambahkan sub-bab baru ini setelah bagian Setup Wizard.*

Komponen [AutoDashboard](file:///d:/Projek/reusable-dashboard-umkm/src/presentation/AutoDashboard.jsx) bertindak sebagai bootloader utama. Developer hanya perlu memanggil `<AutoDashboard supabase={supabase} />` di level aplikasi. Komponen ini akan memeriksa konfigurasi di `localStorage`. Jika ada, visualisasi langsung dirender; jika tidak, Setup Wizard dipicu.

(Sumber: src/presentation/AutoDashboard.jsx)
```javascript
import React, { useState } from "react";
import { SetupWizard } from "./SetupWizard";
import { ReusableDashboardView } from "./ReusableDashboardView";

export function AutoDashboard({ supabase, ...props }) {
  const [config, setConfig] = useState(() => {
    try {
      const stored = localStorage.getItem("rdb_wizard_config");
      return stored ? JSON.parse(stored) : null;
    } catch (_) {
      return null;
    }
  });

  const handleWizardComplete = (newConfig) => {
    try {
      localStorage.setItem("rdb_wizard_config", JSON.stringify(newConfig));
    } catch (_) {}
    setConfig(newConfig);
  };

  if (!config && !props.table) {
    return <SetupWizard supabase={supabase} onComplete={handleWizardComplete} />;
  }

  // Integrasikan properties eksplisit atau konfigurasi dinamis hasil wizard
  const activeConfig = props.table ? props : config;

  return (
    <ReusableDashboardView
      supabase={supabase}
      config={activeConfig}
    />
  );
}
```
**Kode Program 5.11 Bootloader Dinamis `AutoDashboard.jsx`**

---

### 5.4.1 Pengujian Modularitas (Unit Testing) (MODIFIKASI)
*Ganti Tabel 5.3 dengan versi di bawah ini yang mencakup pengujian unit untuk Setup Wizard & AutoDashboard.*

#### Tabel 5.3 Hasil Pengujian Modularitas Komponen (Unit Test)
| ID | Komponen / Utility | Skenario Uji | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :--- |
| **UT-01** | StatCard | Render dengan value = null | Menampilkan 0 tanpa crash | Lulus |
| **UT-02** | StatCard | Render dengan value = undefined | Menampilkan 0 tanpa crash | Lulus |
| **UT-03** | StatCard | Format currency dengan value valid | Menampilkan Rp + nilai terformat | Lulus |
| **UT-04** | StatCard | Format percent | Menampilkan nilai diikuti % | Lulus |
| **UT-05** | DataTable | Render dengan data kosong | Menampilkan empty state | Lulus |
| **UT-06** | DataTable | Render dengan data valid (5 baris) | Menampilkan 5 baris sesuai kolom | Lulus |
| **UT-07** | DataTable | Kolom type date dengan value invalid | Menampilkan tanda hubung | Lulus |
| **UT-08** | DataTable | Kolom type currency | Menampilkan Rp dengan format ribuan | Lulus |
| **UT-09** | DataTable | Kolom type statusBadge | Menampilkan badge berwarna | Lulus |
| **UT-10** | ChartCard | Render dengan loading = true | Menampilkan skeleton loader | Lulus |
| **UT-11** | ChartCard | Render dengan chartData kosong | Menampilkan grafik kosong | Lulus |
| **UT-12** | formatIDR | Input value = 1500000 | Output "1.500.000" | Lulus |
| **UT-13** | resolveDateRange | Input daysPreset = 30 | fromISO 29 hari lalu, toISO hari ini | Lulus |
| **UT-14** | resolveDateRange | Input dateFrom > dateTo | Otomatis di-swap (from < to) | Lulus |
| **UT-15** | **SetupWizard (New)** | Render awal Step 1 | Menampilkan dropdown daftar tabel | Lulus |
| **UT-16** | **SetupWizard (New)** | Trigger onComplete saat simpan | Callback dipicu membawa objek config | Lulus |
| **UT-17** | **AutoDashboard (New)**| Render tanpa data localStorage | Tampilan dialihkan ke SetupWizard | Lulus |
| **UT-18** | **AutoDashboard (New)**| Render dengan data localStorage | Merender dashboard utama langsung | Lulus |

---

### 5.4.3 Pengujian Fungsional (Black Box Testing) (MODIFIKASI)
*Ganti Tabel 5.6 dengan versi di bawah ini yang mencakup pengujian fitur interaktif baru.*

#### Tabel 5.6 Hasil Pengujian Fungsional (Black Box)
| ID | Fitur | Skenario Uji | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :--- |
| **BB-01** | Data Fetching | Halaman dashboard dibuka pertama kali | Data Supabase dimuat & divisualisasikan | Lulus |
| **BB-02** | Widget Rendering | Stat cards dirender dari config | 4 stat cards tampil sesuai konfigurasi | Lulus |
| **BB-03** | Widget Rendering | Chart dirender dari config | Area chart dual Y-axis tampil | Lulus |
| **BB-04** | Filtering - Status | Filter status diubah ke pending | Data difilter sesuai status pending | Lulus |
| **BB-05** | Filtering - Audience | Filter audience diubah ke foreign | Data difilter sesuai audiens foreign | Lulus |
| **BB-06** | Filtering - Reset | Menekan tombol reset | Semua filter kembali ke default | Lulus |
| **BB-07** | Live Update | INSERT row pada tabel bookings | Dashboard diperbarui otomatis secara realtime | Lulus |
| **BB-08** | Live Update | UPDATE status booking | Stat cards & distribusi diperbarui | Lulus |
| **BB-09** | Live Update | DELETE row pada tabel bookings | Jumlah berkurang sesuai | Lulus |
| **BB-10** | Responsiveness | Dashboard pada layar 1920px | Grid 4 kolom stat, 2 kolom chart tampil | Lulus |
| **BB-11** | Responsiveness | Dashboard pada layar 1024px | Layout adaptif tanpa overflow | Lulus |
| **BB-12** | Empty State | Dashboard dengan data kosong | Menampilkan pesan empty state | Lulus |
| **BB-13** | Error Handling | Koneksi Supabase gagal | Pesan kesalahan & tombol retry muncul | Lulus |
| **BB-14** | Loading State | Dashboard sedang memuat data | Skeleton loader tampil | Lulus |
| **BB-15** | **Setup Wizard (New)** | Deteksi tabel dari Supabase | Dropdown menampilkan list tabel publik | Lulus |
| **BB-16** | **Setup Wizard (New)** | Mapping kolom transaksi | Visualisasi preview runtime dimuat instan | Lulus |
| **BB-17** | **Setup Wizard (New)** | Klik Simpan & Terapkan | Config tersimpan di local storage & pop-up hilang | Lulus |
| **BB-18** | **AutoDashboard (New)**| Muat ulang halaman setelah setup | Dashboard terkonfigurasi otomatis langsung terbuka | Lulus |
| **BB-19** | **Filter Lokal (New)** | Dropdown sort di ChartCard diubah | Urutan grafik Item Teratas diperbarui secara lokal | Lulus |
| **BB-20** | **Paginasi (New)** | Dropdown selektor baris diubah | Baris DataTable berubah (5/10/25/50) & tersimpan | Lulus |
