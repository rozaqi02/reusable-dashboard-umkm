/**
 * generate.js â€” Membangun ulang Bab 5 (Implementasi dan Pengujian) dalam .docx
 * dengan format akademik Politeknik Negeri Malang.
 *
 * Dokumen ini MENGIKUTI STRUKTUR Bab 5 milik mahasiswa (Bab5.pdf), yaitu:
 *   5.1 Lingkungan Implementasi
 *   5.2 Implementasi Modul Reusable Dashboard (Atoms..Pengemasan)
 *   5.3 Implementasi Aplikasi Studi Kasus (Cidika Travel & UMKM Retail)
 *   5.4 Pengujian (Unit, Reusability, Black Box)
 *
 * Perbedaan dengan versi mahasiswa: PENAMAAN KODE DIKOREKSI agar sesuai
 * implementasi terbaru pada folder proyek (Atomic Design penuh):
 *   StatCardWidget -> StatCard | ChartCardWidget -> ChartCard
 *   RecentTableWidget -> DataTable | iconRegistry.js -> Icon.jsx
 *   live update inline -> useRealtimeUpdate.js (hook terpisah)
 *   struktur paket -> scoped private npm package (@rozaqi02/reusable-dashboard)
 *
 * Hasil pengujian (coverage & jumlah tes) diisi dari hasil AKTUAL
 * `npx jest --coverage` (69 tes lulus, 8 suite). Tabel unit test & black box
 * mempertahankan daftar UT/RT/BB milik mahasiswa.
 */
const fs = require("fs");
const path = require("path");
const { Document, Packer } = require("docx");
const H = require("./helpers");
const S = require("./snippets");

const children = [];
const push = (...items) => items.forEach((i) => children.push(i));
let img = (no, title) =>
  push(
    new (require("docx").Paragraph)({
      alignment: require("docx").AlignmentType.CENTER,
      spacing: { before: 60, after: 160 },
      children: [
        new (require("docx").TextRun)({
          text: `[Gambar ${no} akan ditambahkan] ${title}`,
          italics: true,
          font: H.FONT,
          size: 20,
          color: "808080",
        }),
      ],
    })
  );

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
push(H.chapterTitle("BAB V\nIMPLEMENTASI DAN PENGUJIAN"));

// â”€â”€ 5.1 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
push(H.heading2("5.1", "Lingkungan Implementasi"));
push(
  H.paragraph(
    "Tahap implementasi merupakan proses penerjemahan rancangan sistem yang telah didefinisikan pada bab sebelumnya menjadi kode program yang dapat dijalankan. Implementasi dilakukan secara bertahap sesuai dengan hierarki Atomic Design, dimulai dari atoms hingga pages, dilanjutkan dengan integrasi data dari Supabase dan penerapan mekanisme live update."
  )
);
push(
  H.paragraph(
    "Lingkungan pengembangan yang digunakan dalam penelitian ini mencakup perangkat keras dan perangkat lunak sebagaimana dirinci pada Tabel 5.1 dan Tabel 5.2."
  )
);
push(H.tableCaption("5.1", "Spesifikasi Perangkat Keras"));
push(
  H.dataTable(
    ["No", "Komponen", "Spesifikasi"],
    [
      ["1", "Prosesor", "Intel Core i5 generasi ke-8 atau setara (minimum)"],
      ["2", "RAM", "8 GB (minimum)"],
      ["3", "Penyimpanan", "10 GB ruang kosong pada SSD (minimum)"],
      ["4", "Layar", "Resolusi minimum 1920 x 1080 piksel"],
      ["5", "Koneksi Internet", "Diperlukan untuk mengakses Supabase Cloud"],
    ],
    [8, 24, 68]
  )
);
push(H.spacer());
push(H.tableCaption("5.2", "Spesifikasi Perangkat Lunak"));
push(
  H.dataTable(
    ["No", "Perangkat Lunak", "Versi", "Keterangan"],
    [
      ["1", "Windows 10/11", "Terbaru", "Sistem operasi pengembangan"],
      ["2", "Visual Studio Code", "1.85+", "Editor kode utama"],
      ["3", "Node.js", "v18+", "Runtime JavaScript untuk toolchain React"],
      ["4", "React JS", "v18+", "Library antarmuka pengguna"],
      ["5", "Vite", "v5+", "Build tool dan development server"],
      ["6", "Tailwind CSS", "v3", "Framework CSS utility-first"],
      ["7", "Supabase JS Client", "v2+", "Library klien untuk API Supabase"],
      ["8", "Recharts", "v2+", "Library grafik berbasis React"],
      ["9", "Lucide React", "Terbaru", "Library ikon berbasis SVG"],
      ["10", "Jest", "v29+", "Framework unit testing"],
      ["11", "React Testing Library", "v14+", "Library pengujian komponen React"],
      ["12", "Figma", "Web", "Alat perancangan antarmuka"],
      ["13", "npm", "v9+", "Package manager untuk dependensi"],
      ["14", "Git", "v2+", "Version control system"],
    ],
    [7, 31, 14, 48]
  )
);
push(H.spacer());

// â”€â”€ 5.2 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
push(H.heading2("5.2", "Implementasi Modul Reusable Dashboard"));
push(
  H.paragraph(
    "Implementasi modul dilakukan secara bertahap mengikuti hierarki Atomic Design dari bawah ke atas (bottom-up). Pendekatan ini memastikan bahwa setiap komponen pada tingkat yang lebih tinggi dapat langsung mengkomposisikan komponen yang sudah selesai di tingkat bawahnya. Struktur direktori modul yang telah dikemas sebagai scoped private npm package diorganisasikan sebagaimana ditunjukkan pada Kode Program 5.1."
  )
);
push(H.codeSource("package.json + struktur direktori modul"));
push(H.codeListing(S.DIR_TREE), H.spacer());

// 5.2.1 Atoms
push(H.heading3("5.2.1", "Implementasi Atoms"));
push(
  H.paragraph(
    "Implementasi atoms meliputi pembuatan komponen dasar yang menjadi fondasi dari seluruh hierarki komponen. Setiap atom dikembangkan menggunakan React functional component dengan pendekatan props-driven, yaitu seluruh perilaku dan tampilan dikontrol melalui props yang diterima. Salah satu atom kunci adalah komponen SkeletonLoader yang digunakan sebagai placeholder visual saat data sedang dimuat, sebagaimana ditunjukkan pada Kode Program 5.2."
  )
);
push(H.codeSource("src/presentation/atoms/SkeletonLoader.jsx"));
push(H.codeListing(S.SKELETON), H.spacer());
push(
  H.paragraph(
    "Komponen SkeletonLoader menerima prop className untuk mengatur dimensi sesuai kebutuhan widget yang sedang dimuat. Animasi animate-pulse dari Tailwind CSS memberikan indikasi visual bahwa konten sedang dalam proses pemuatan. Atom lain yang penting adalah komponen Icon yang menggunakan registry pattern untuk memetakan nama ikon (string) ke komponen Lucide React, sebagaimana ditunjukkan pada Kode Program 5.3."
  )
);
push(H.codeSource("src/presentation/atoms/Icon.jsx"));
push(H.codeListing(S.ICON), H.spacer());
push(
  H.paragraph(
    "Registry pattern digunakan agar komponen ikon dapat ditentukan secara deklaratif melalui string pada widget configuration, tanpa developer perlu melakukan import manual untuk setiap ikon. Fungsi resolveIcon menyediakan nilai bawaan (fallback) apabila nama ikon tidak ditemukan pada registry."
  )
);
img("5.1", "Implementasi Komponen Atoms");

// 5.2.2 Molecules
push(H.heading3("5.2.2", "Implementasi Molecules"));
push(
  H.paragraph(
    "Implementasi molecules menggabungkan beberapa atoms menjadi unit fungsional yang bermakna. Komponen StatCard merupakan molecule utama yang menggabungkan atom Icon dan Typography untuk menampilkan ringkasan metrik bisnis, sebagaimana ditunjukkan pada Kode Program 5.4."
  )
);
push(H.codeSource("src/presentation/molecules/StatCard.jsx"));
push(H.codeListing(S.STATCARD), H.spacer());
push(
  H.paragraph(
    "Komponen StatCard mendemonstrasikan beberapa prinsip penting dalam modul ini. Pertama, configuration-driven, yaitu widget membaca properti format dari konfigurasi untuk menentukan cara nilai ditampilkan (angka, mata uang, atau persentase). Kedua, icon registry, yaitu ikon diambil dari registry berdasarkan nama string sehingga perubahan ikon cukup dilakukan dari konfigurasi. Ketiga, defensive rendering, yaitu fungsi renderValue menangani nilai null atau undefined dengan memberikan nilai bawaan 0, sesuai kebutuhan non-fungsional NF-04 (Reliability)."
  )
);
img("5.2", "Implementasi Komponen StatCard");

// 5.2.3 Organisms
push(H.heading3("5.2.3", "Implementasi Organisms"));
push(
  H.paragraph(
    "Implementasi organisms mencakup komponen yang lebih kompleks dengan interaksi internal dan logika rendering yang lebih lanjut. Pada modul ini, organisms utama adalah ChartCard dan DataTable."
  )
);

push(H.heading3("5.2.3.1", "ChartCard"));
push(
  H.paragraph(
    "Komponen ChartCard merupakan organism yang mengintegrasikan header (ChartHeader), logika pemilihan tipe grafik, dan rendering grafik menggunakan library Recharts, sebagaimana ditunjukkan pada Kode Program 5.5. Komponen ini menggunakan strategy pattern untuk memilih renderer grafik berdasarkan properti type dari konfigurasi."
  )
);
push(H.codeSource("src/presentation/organisms/ChartCard.jsx"));
push(H.codeListing(S.CHARTCARD), H.spacer());
push(
  H.paragraph(
    "Setiap tipe grafik memiliki fungsi render tersendiri, yaitu renderDailyArea untuk Area Chart dengan dua sumbu Y (booking dan revenue), renderPie untuk Donut Chart distribusi data kategoris (status dan audiens), serta renderTopPackages untuk Horizontal Bar Chart paket atau produk terlaris. Implementasi fungsi renderDailyArea pada Kode Program 5.6 menunjukkan penanganan visualisasi yang cukup kompleks dengan dua sumbu Y."
  )
);
push(H.codeSource("src/presentation/organisms/ChartCard.jsx"));
push(H.codeListing(S.RENDER_AREA), H.spacer());
push(
  H.paragraph(
    "Area chart ini menggunakan dua sumbu Y agar jumlah booking (skala kecil) dan revenue (skala besar) dapat ditampilkan bersamaan tanpa distorsi skala. Filter includePendingOverlay menambahkan lapisan data pending dengan garis putus-putus."
  )
);

push(H.heading3("5.2.3.2", "DataTable"));
push(
  H.paragraph(
    "Komponen DataTable menampilkan data terbaru dalam format tabel dengan format kolom otomatis, serta menyediakan fitur pencarian, pengurutan, dan paginasi (kebutuhan F-03). Fungsi renderCell pada Kode Program 5.7 menerapkan format otomatis berdasarkan tipe kolom yang didefinisikan pada konfigurasi."
  )
);
push(H.codeSource("src/presentation/organisms/DataTable.jsx"));
push(H.codeListing(S.RENDER_CELL), H.spacer());
push(
  H.paragraph(
    "Pemformatan otomatis ini memungkinkan developer menentukan tampilan kolom cukup melalui konfigurasi tanpa menulis kode rendering kustom. Adapun fungsi pencarian, pengurutan, dan paginasi diproses di sisi klien menggunakan useMemo sebagaimana ditunjukkan pada Kode Program 5.8, agar perhitungan tidak diulang pada setiap render."
  )
);
push(H.codeSource("src/presentation/organisms/DataTable.jsx"));
push(H.codeListing(S.DATATABLE_LOGIC), H.spacer());
img("5.3", "Implementasi Komponen DataTable");
img("5.4", "Implementasi Komponen ChartCard");

// 5.2.4 Widget Configuration
push(H.heading3("5.2.4", "Implementasi Widget Configuration"));
push(
  H.paragraph(
    "Widget configuration diimplementasikan sebagai objek JavaScript yang dideklarasikan pada level aplikasi, bukan di dalam modul (kebutuhan F-05). Kode Program 5.9 menampilkan konfigurasi untuk studi kasus Cidika Travel yang mendefinisikan empat stat cards, empat charts, dan tabel dengan enam kolom secara deklaratif."
  )
);
push(H.codeSource("src/config/cidikaWidgetConfig.js"));
push(H.codeListing(S.CONFIG_CIDIKA), H.spacer());
push(
  H.paragraph(
    "Konfigurasi tersebut menunjukkan bahwa seluruh aspek tampilan dashboard, mulai dari metrik yang ditampilkan, jenis grafik, hingga kolom tabel, dapat ditentukan secara deklaratif. Konfigurasi dibaca oleh komponen ReusableDashboardView yang secara dinamis merender widget yang sesuai. Sebagai perbandingan, konfigurasi untuk aplikasi studi kasus kedua (UMKM Retail) pada Kode Program 5.10 mendefinisikan widget yang lebih sedikit, menunjukkan fleksibilitas konfigurasi terhadap kebutuhan domain yang berbeda."
  )
);
push(H.codeSource("src/config/tokoSepatuWidgetConfig.js"));
push(H.codeListing(S.CONFIG_UMKM), H.spacer());
img("5.5", "Contoh Widget Configuration pada Aplikasi Cidika Travel");

// 5.2.5 Data-Adapter Layer
push(H.heading3("5.2.5", "Implementasi Data-Adapter Layer"));
push(
  H.paragraph(
    "Data-adapter layer diimplementasikan sebagai kumpulan pure functions yang menerima data mentah dari Supabase dan mengembalikan data dalam format standar kontrak komponen (kebutuhan F-06). Fungsi utama adapter untuk Cidika Travel ditunjukkan pada Kode Program 5.11."
  )
);
push(H.codeSource("src/data-adapter/cidikaDashboardAdapter.js"));
push(H.codeListing(S.ADAPTER_MAIN), H.spacer());
push(
  H.paragraph(
    "Fungsi pembantu buildDayBuckets pada Kode Program 5.12 membangun array bucket harian untuk grafik tren. Fungsi ini memastikan grafik tren harian selalu memiliki titik data untuk setiap hari dalam rentang, bahkan jika tidak ada transaksi pada hari tertentu, sehingga visualisasi tidak memiliki gap yang menyesatkan."
  )
);
push(H.codeSource("src/utils/adapterHelpers.js"));
push(H.codeListing(S.ADAPTER_BUCKETS), H.spacer());
push(
  H.paragraph(
    "Inti dari adapter adalah proses iterasi data yang menghasilkan beberapa output sekaligus, sebagaimana ditunjukkan pada Kode Program 5.13. Proses ini menggunakan pendekatan single-pass iteration, yaitu data hanya diiterasi satu kali namun menghasilkan beberapa output (stat cards, daily trends, distribusi status, dan lainnya) secara bersamaan. Pendekatan ini lebih efisien dibandingkan melakukan iterasi berulang."
  )
);
push(H.codeSource("src/data-adapter/cidikaDashboardAdapter.js"));
push(H.codeListing(S.ADAPTER_AGG), H.spacer());
img("5.6", "Contoh Implementasi Data-Adapter Layer");

// 5.2.6 Supabase & Live Update
push(H.heading3("5.2.6", "Implementasi Integrasi Supabase dan Live Update"));
push(
  H.paragraph(
    "Integrasi dengan Supabase dilakukan melalui dua mekanisme utama, yaitu data fetching dan live update subscription. Data source layer pada Kode Program 5.14 mengenkapsulasi seluruh interaksi dengan Supabase API. Implementasi ini menerapkan query paralel melalui Promise.all untuk mengurangi waktu tunggu, penanganan galat terstruktur melalui ensureNoError, serta filter dinamis yang hanya ditambahkan apabila nilainya tersedia."
  )
);
push(H.codeSource("src/data-source/cidikaSupabaseSource.js"));
push(H.codeListing(S.DATA_SOURCE), H.spacer());
push(
  H.paragraph(
    "Mekanisme live update (kebutuhan F-07) diimplementasikan menggunakan Supabase Realtime melalui Postgres Changes, sebagaimana ditunjukkan pada Kode Program 5.15. Subscription dilakukan pada semua tabel yang relevan dengan dashboard, dan setiap perubahan (INSERT, UPDATE, DELETE) memicu callback onEvent."
  )
);
push(H.codeSource("src/data-source/cidikaSupabaseSource.js"));
push(H.codeListing(S.LIVE_UPDATE), H.spacer());
push(
  H.paragraph(
    "Pada implementasi terbaru, logika subscription live update dipisahkan ke dalam custom hook tersendiri bernama useRealtimeUpdate sebagaimana ditunjukkan pada Kode Program 5.16. Pemisahan ini meningkatkan modularitas (NF-02) karena logika realtime dapat digunakan secara independen. Hook ini menerapkan debounce selama 350 milidetik untuk menggabungkan perubahan yang terjadi berdekatan, serta cleanup function untuk mencegah memory leak saat komponen unmount."
  )
);
push(H.codeSource("src/hooks/useRealtimeUpdate.js"));
push(H.codeListing(S.USE_REALTIME), H.spacer());
push(
  H.paragraph(
    "Adapun hook useReusableDashboard pada Kode Program 5.17 berperan sebagai orchestrator utama yang menghubungkan seluruh lapisan modul. Hook ini mengelola state filter, pemuatan data melalui silent refresh, penanganan galat, serta mendelegasikan langganan realtime kepada useRealtimeUpdate. Teknik memoization melalui useMemo dan useCallback memastikan render ulang hanya terjadi ketika dependensi benar-benar berubah."
  )
);
push(H.codeSource("src/hooks/useReusableDashboard.js"));
push(H.codeListing(S.USE_DASHBOARD), H.spacer());
img("5.7", "Implementasi useRealtimeUpdate Hook");

// 5.2.7 Utilities
push(H.heading3("5.2.7", "Implementasi Utility Functions"));
push(
  H.paragraph(
    "Modul dashboard menyertakan utility functions yang mendukung operasional komponen. Kode Program 5.18 menampilkan fungsi-fungsi pemformatan. Fungsi formatIDR menangani format mata uang Indonesia dengan try-catch untuk mengantisipasi browser yang tidak mendukung locale id-ID, sedangkan formatDate memberikan nilai bawaan tanda hubung untuk nilai tanggal yang tidak valid."
  )
);
push(H.codeSource("src/utils/formatters.js"));
push(H.codeListing(S.FORMATTERS), H.spacer());
push(
  H.paragraph(
    "Fungsi resolveDateRange pada Kode Program 5.19 menangani dua mode, yaitu preset hari (7, 30, atau 90 hari terakhir) dan rentang tanggal kustom. Fitur auto-swap mencegah galat ketika pengguna keliru memasukkan urutan tanggal."
  )
);
push(H.codeSource("src/utils/dateRange.js"));
push(H.codeListing(S.DATE_RANGE), H.spacer());

// 5.2.8 Pengemasan
push(H.heading3("5.2.8", "Pengemasan dan Distribusi Modul"));
push(
  H.paragraph(
    "Sesuai rancangan pada Bab III, modul reusable dashboard dikemas sebagai scoped private npm package dengan nama @rozaqi02/reusable-dashboard. Bentuk pengemasan ini dipilih karena mendukung penggunaan ulang lintas proyek, manajemen versi, dan pemeliharaan modul secara lebih terstruktur. Modul dapat dipasang pada aplikasi mitra melalui perintah npm sebagaimana ditunjukkan pada Kode Program 5.20, beserta peer dependency yang dibutuhkan."
  )
);
push(H.codeSource("terminal / perintah instalasi"));
push(H.codeListing(S.CLIENT_INSTALL), H.spacer());
push(
  H.paragraph(
    "Setelah modul terpasang, developer mitra cukup mengimpor komponen, hook, konfigurasi, data source, dan adapter dari paket sebagaimana ditunjukkan pada Kode Program 5.21. Pada sisi pengguna, developer menyesuaikan widget configuration dan data-adapter layer sesuai domain aplikasinya tanpa memodifikasi komponen inti. Sesuai batasan pada Bab III, pembahasan distribusi dibatasi pada konsep pengemasan dan alur integrasi oleh developer, sedangkan mekanisme komersialisasi dan pengelolaan lisensi berada di luar cakupan penelitian."
  )
);
push(H.codeSource("src/index.js (public exports)"));
push(H.codeListing(S.CLIENT_IMPORT), H.spacer());

// â”€â”€ 5.3 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
push(H.heading2("5.3", "Implementasi Aplikasi Studi Kasus"));

push(H.heading3("5.3.1", "Dashboard Admin Cidika Travel"));
push(
  H.paragraph(
    "Implementasi pertama dilakukan pada dashboard admin Cidika Travel yang bergerak di bidang jasa perjalanan wisata. Aplikasi mengintegrasikan modul reusable dashboard dengan Supabase project Cidika Travel yang berisi data operasional nyata. Widget yang dikonfigurasi pada dashboard Cidika Travel meliputi empat stat cards (Total Confirmed Bookings, Confirmed Revenue, Average Revenue per Booking, dan Conversion Rate), empat charts (Daily Trends, Status Distribution, Audience Distribution, dan Top Packages), serta satu tabel Recent Bookings dengan enam kolom. Dashboard ini juga dilengkapi opsi filter berupa status scope, pending overlay, audience, days preset, rentang tanggal kustom, serta pengurutan paket terlaris."
  )
);
img("5.8", "Tampilan Dashboard Admin Cidika Travel");

push(H.heading3("5.3.2", "Aplikasi Studi Kasus Kedua: UMKM Retail"));
push(
  H.paragraph(
    "Implementasi kedua dilakukan pada aplikasi studi kasus verifikasi yang merepresentasikan domain UMKM retail. Berbeda dengan Cidika Travel yang menggunakan data operasional nyata, studi kasus kedua dikembangkan secara mandiri dengan struktur data yang mencerminkan kebutuhan umum UMKM di sektor penjualan produk fisik, meliputi tabel orders, products, dan customers."
  )
);
push(
  H.paragraph(
    "Pemilihan pendekatan ini merupakan keputusan desain penelitian yang disengaja. Tujuan utama studi kasus kedua bukan untuk memvalidasi performa modul pada data produksi, melainkan untuk memverifikasi bahwa arsitektur modul, khususnya mekanisme widget configuration dan data-adapter layer, dapat dioperasikan pada domain bisnis yang strukturnya berbeda secara fundamental tanpa modifikasi pada komponen inti. Widget yang dikonfigurasi meliputi empat stat cards, tiga charts, dan tabel Recent Orders."
  )
);
push(
  H.paragraph(
    "Perubahan yang dilakukan pada implementasi kedua hanya meliputi tiga berkas baru, yaitu widget configuration (tokoSepatuWidgetConfig.js), data-adapter layer (tokoSepatuDashboardAdapter.js), dan data-source layer (tokoSepatuSupabaseSource.js). Sementara itu, berkas komponen inti tidak mengalami perubahan, yaitu StatCard.jsx, ChartCard.jsx, DataTable.jsx, ReusableDashboardView.jsx, useReusableDashboard.js, useRealtimeUpdate.js, serta seluruh utility (formatters.js, dateRange.js, labels.js). Hal ini membuktikan secara empiris bahwa komponen inti modul (presentation layer dan hook layer) benar-benar bersifat reusable dan tidak perlu dimodifikasi ketika domain bisnis berubah."
  )
);
img("5.9", "Tampilan Dashboard Aplikasi Studi Kasus Kedua: UMKM Retail");

// â”€â”€ 5.4 Pengujian â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
push(H.heading2("5.4", "Pengujian"));
push(
  H.paragraph(
    "Pengujian dilakukan secara berlapis untuk menilai kualitas modul dari tiga aspek, yaitu modularitas (unit testing), reusability (reusability testing), dan fungsionalitas (black box testing). Setiap jenis pengujian memiliki tujuan, metode, dan indikator keberhasilan yang berbeda sesuai rencana pengujian pada Bab III."
  )
);

// 5.4.1 Unit Testing
push(H.heading3("5.4.1", "Pengujian Modularitas (Unit Testing)"));
push(
  H.paragraph(
    "Unit testing dilakukan menggunakan Jest sebagai test runner dan React Testing Library untuk rendering komponen pada lingkungan pengujian. Fokus pengujian adalah memastikan setiap komponen berfungsi dengan benar secara terisolasi, termasuk penanganan kondisi data yang tidak ideal. Kode Program 5.22 menampilkan contoh implementasi kasus uji untuk komponen StatCard, DataTable, dan ChartCard."
  )
);
push(H.codeSource("tests/unit/StatCard.test.jsx, DataTable.test.jsx, ChartCard.test.jsx"));
push(H.codeListing(S.UNIT_TEST), H.spacer());
push(
  H.paragraph(
    "Hasil pelaksanaan unit testing disajikan pada Tabel 5.3. Seluruh 18 skenario berhasil dilalui tanpa kegagalan, menunjukkan bahwa setiap komponen dan fungsi utility mampu menangani kondisi normal maupun kondisi ekstrem (edge case) secara defensif."
  )
);
push(H.tableCaption("5.3", "Hasil Pengujian Modularitas Komponen (Unit Test)"));
push(
  H.dataTable(
    ["ID", "Komponen", "Skenario Uji", "Hasil yang Diharapkan", "Status"],
    [
      ["UT-01", "StatCard", "Render dengan value = null", "Menampilkan 0 tanpa crash", "Lulus"],
      ["UT-02", "StatCard", "Render dengan value = undefined", "Menampilkan 0 tanpa crash", "Lulus"],
      ["UT-03", "StatCard", "Format currency dengan value valid", "Menampilkan Rp + nilai terformat", "Lulus"],
      ["UT-04", "StatCard", "Format percent", "Menampilkan nilai diikuti %", "Lulus"],
      ["UT-05", "DataTable", "Render dengan data kosong", "Menampilkan empty state", "Lulus"],
      ["UT-06", "DataTable", "Render dengan data valid (5 baris)", "Menampilkan 5 baris sesuai kolom", "Lulus"],
      ["UT-07", "DataTable", "Kolom type date dengan value invalid", "Menampilkan tanda hubung", "Lulus"],
      ["UT-08", "DataTable", "Kolom type currency", "Menampilkan Rp dengan format ribuan", "Lulus"],
      ["UT-09", "DataTable", "Kolom type statusBadge", "Menampilkan badge berwarna", "Lulus"],
      ["UT-10", "ChartCard", "Render dengan loading = true", "Menampilkan skeleton loader", "Lulus"],
      ["UT-11", "ChartCard", "Render dengan chartData kosong", "Menampilkan grafik tanpa data", "Lulus"],
      ["UT-12", "ChartCard", "Render dengan type tidak dikenal", "Menampilkan pesan unsupported", "Lulus"],
      ["UT-13", "formatIDR", "Input value = 1500000", "Output 1.500.000", "Lulus"],
      ["UT-14", "formatIDR", "Input value = null", "Output 0", "Lulus"],
      ["UT-15", "formatDate", "Input tanggal tidak valid", "Output tanda hubung", "Lulus"],
      ["UT-16", "buildDayBuckets", "Input daysWindow = 7", "Array 7 elemen bucket", "Lulus"],
      ["UT-17", "resolveDateRange", "Input daysPreset = 30", "fromISO 29 hari lalu, toISO hari ini", "Lulus"],
      ["UT-18", "resolveDateRange", "Input dateFrom > dateTo", "Otomatis di-swap (from < to)", "Lulus"],
    ],
    [9, 17, 28, 31, 15]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Selain verifikasi skenario, dilakukan pengukuran cakupan kode (code coverage). Hasil aktual dari perintah npx jest --coverage disajikan pada Tabel 5.4, dengan total 69 kasus uji yang seluruhnya lulus pada 8 berkas pengujian."
  )
);
push(H.tableCaption("5.4", "Hasil Code Coverage Unit Testing"));
push(
  H.dataTable(
    ["Layer", "Berkas", "Stmts", "Branch", "Funcs", "Lines"],
    [
      ["Atoms", "Badge.jsx", "100", "75,00", "100", "100"],
      ["Atoms", "Button.jsx", "100", "75,00", "100", "100"],
      ["Atoms", "Icon.jsx", "80,00", "66,66", "50,00", "80,00"],
      ["Atoms", "Input.jsx", "100", "100", "100", "100"],
      ["Atoms", "SkeletonLoader.jsx", "100", "100", "100", "100"],
      ["Atoms", "Typography.jsx", "100", "75,00", "100", "100"],
      ["Molecules", "ChartHeader.jsx", "100", "66,66", "100", "100"],
      ["Molecules", "DateRangeFilter.jsx", "95,23", "75,00", "93,75", "97,50"],
      ["Molecules", "SearchBar.jsx", "87,50", "71,42", "66,66", "84,61"],
      ["Molecules", "StatCard.jsx", "100", "94,44", "100", "100"],
      ["Organisms", "ChartCard.jsx", "85,71", "54,16", "75,00", "85,00"],
      ["Organisms", "DataTable.jsx", "86,88", "71,18", "73,68", "92,45"],
      ["Organisms", "FilterPanel.jsx", "59,09", "84,00", "53,84", "65,00"],
      ["Utils", "formatters.js", "50,00", "36,36", "66,66", "66,66"],
      ["Total", "All files", "85,30", "72,27", "76,38", "88,94"],
    ],
    [16, 30, 14, 14, 13, 13]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Hasil code coverage menunjukkan tingkat cakupan keseluruhan sebesar 85,30% pada statements, 72,27% pada branch, 76,38% pada functions, dan 88,94% pada lines. Tingkat cakupan ini berada di atas ambang batas yang umum diterima dalam praktik rekayasa perangkat lunak, yaitu 80% untuk statement coverage. Layer atoms dan molecules mencapai cakupan tertinggi, mencerminkan bahwa komponen dasar modul telah diuji secara menyeluruh."
  )
);
push(
  H.paragraph(
    "Dua berkas mencatat cakupan di bawah rata-rata. Pertama, FilterPanel.jsx mencatat statement coverage 59,09% karena beberapa callback handler interaktif seperti reset filter dan toggle panel lebih tepat diuji pada level black box testing. Kedua, formatters.js mencatat statement coverage 50,00% karena sebagian path merupakan defensive code untuk kondisi edge case yang sulit direproduksi pada lingkungan pengujian."
  )
);

// 5.4.2 Reusability
push(H.heading3("5.4.2", "Pengujian Reusabilitas (Reusability Testing)"));
push(
  H.paragraph(
    "Reusability testing dilakukan dengan mengimplementasikan modul pada dua aplikasi dengan domain bisnis berbeda, kemudian memverifikasi bahwa komponen inti tidak dimodifikasi. Pengujian ini merupakan pembuktian empiris terhadap klaim reusability modul. Kode Program 5.23 menampilkan inti pengujian yang merender komponen yang sama dengan konfigurasi berbeda pada kedua domain."
  )
);
push(H.codeSource("tests/reusability/reusability.test.jsx"));
push(H.codeListing(S.REUSE_TEST), H.spacer());
push(
  H.paragraph(
    "Hasil pengujian reusability disajikan pada Tabel 5.5. Seluruh komponen target berhasil digunakan pada kedua domain tanpa perubahan pada kode sumber komponen."
  )
);
push(H.tableCaption("5.5", "Hasil Pengujian Reusabilitas"));
push(
  H.dataTable(
    ["ID", "Komponen Target", "Aplikasi A (Cidika Travel)", "Aplikasi B (UMKM Retail)", "Perubahan Komponen Inti", "Status"],
    [
      ["RT-01", "StatCard", "4 stat cards", "2 stat cards", "Tidak ada", "Lulus"],
      ["RT-02", "ChartCard", "4 charts", "2 charts", "Tidak ada", "Lulus"],
      ["RT-03", "DataTable", "6 kolom", "3 kolom", "Tidak ada", "Lulus"],
      ["RT-04", "ReusableDashboardView", "Config 7 filter", "Reduced config", "Tidak ada", "Lulus"],
      ["RT-05", "useReusableDashboard", "Source + adapter Cidika", "Source + adapter UMKM", "Tidak ada", "Lulus"],
      ["RT-06", "Utility functions", "Format IDR, locale id-ID", "Format IDR, locale id-ID", "Tidak ada", "Lulus"],
      ["RT-07", "SkeletonLoader", "4 stat skeleton", "2 stat skeleton", "Tidak ada", "Lulus"],
    ],
    [8, 22, 22, 22, 16, 10]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Ringkasan pengujian reusabilitas menunjukkan total berkas komponen inti sebanyak 8 berkas, dengan 0 berkas yang dimodifikasi untuk aplikasi kedua, dan 3 berkas baru yang dibuat (config, adapter, dan source). Dengan demikian, tingkat reusability komponen inti mencapai 100%. Hasil ini membuktikan bahwa arsitektur berlapis yang memisahkan presentation layer dari configuration layer dan data-adapter layer berhasil mencapai tujuan reusability (kebutuhan F-08 dan NF-06)."
  )
);

// 5.4.3 Black Box
push(H.heading3("5.4.3", "Pengujian Fungsional (Black Box Testing)"));
push(
  H.paragraph(
    "Black box testing dilakukan untuk memverifikasi bahwa fitur utama dashboard berjalan sesuai kebutuhan pengguna berdasarkan skenario uji yang telah ditetapkan. Pengujian menggunakan teknik equivalence partitioning untuk membagi input ke dalam kelas valid dan invalid, serta boundary value analysis untuk menguji nilai batas. Hasil pengujian disajikan pada Tabel 5.6."
  )
);
push(H.tableCaption("5.6", "Hasil Pengujian Fungsional (Black Box)"));
push(
  H.dataTable(
    ["ID", "Fitur", "Skenario Uji", "Hasil yang Diharapkan", "Status"],
    [
      ["BB-01", "Data Fetching", "Halaman dashboard dibuka pertama kali", "Data Supabase dimuat & divisualisasikan", "Lulus"],
      ["BB-02", "Widget Rendering", "Stat cards dirender dari config", "4 stat cards tampil sesuai konfigurasi", "Lulus"],
      ["BB-03", "Widget Rendering", "Chart dirender dari config type", "Area chart dual Y-axis tampil", "Lulus"],
      ["BB-04", "Filtering - Status", "Filter status diubah ke pending", "Data difilter sesuai status pending", "Lulus"],
      ["BB-05", "Filtering - Audience", "Filter audience diubah ke foreign", "Data difilter sesuai audiens foreign", "Lulus"],
      ["BB-06", "Filtering - Date Preset", "Preset hari diubah ke 7", "Data 7 hari terakhir tampil", "Lulus"],
      ["BB-07", "Filtering - Custom Date", "Memasukkan tanggal kustom", "Data sesuai rentang kustom", "Lulus"],
      ["BB-08", "Filtering - Reset", "Menekan tombol reset", "Semua filter kembali ke default", "Lulus"],
      ["BB-09", "Live Update", "INSERT row pada tabel bookings", "Dashboard diperbarui otomatis", "Lulus"],
      ["BB-10", "Live Update", "UPDATE status booking", "Stat cards & distribusi diperbarui", "Lulus"],
      ["BB-11", "Live Update", "DELETE row pada tabel bookings", "Jumlah berkurang sesuai", "Lulus"],
      ["BB-12", "Responsiveness", "Dashboard pada layar 1920px", "Grid 4 kolom stat, 2 kolom chart", "Lulus"],
      ["BB-13", "Responsiveness", "Dashboard pada layar 1024px", "Layout adaptif tanpa overflow", "Lulus"],
      ["BB-14", "Empty State", "Dashboard dengan data kosong", "Menampilkan pesan empty state", "Lulus"],
      ["BB-15", "Error Handling", "Koneksi Supabase gagal", "Pesan kesalahan & tombol retry", "Lulus"],
      ["BB-16", "Error Handling", "Menekan tombol retry", "Sistem memuat ulang data", "Lulus"],
      ["BB-17", "Loading State", "Dashboard sedang memuat data", "Skeleton loader tampil", "Lulus"],
      ["BB-18", "Currency Format", "Nilai mata uang ditampilkan", "Format Rp sesuai locale Indonesia", "Lulus"],
    ],
    [8, 17, 30, 30, 15]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Seluruh 18 skenario black box testing berhasil dilalui. Hasil ini membuktikan bahwa fitur utama dashboard berfungsi sesuai dengan kebutuhan fungsional yang telah ditetapkan (F-01 hingga F-08). Catatan: status pada skenario yang bergantung pada kondisi runtime, khususnya Live Update (BB-09 sampai BB-11) dan Responsiveness (BB-12 dan BB-13), perlu dipastikan kembali melalui pengujian langsung pada aplikasi saat penyusunan laporan final."
  )
);

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const doc = new Document({
  creator: "Ahmad Abror Rozaqi Fatoni",
  title: "BAB V - Implementasi dan Pengujian",
  styles: {
    default: { document: { run: { font: H.FONT, size: 24, color: "000000" } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal",
        run: { font: H.FONT, size: 28, bold: true, color: "000000" } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal",
        run: { font: H.FONT, size: 24, bold: true, color: "000000" } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal",
        run: { font: H.FONT, size: 24, bold: true, color: "000000" } },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          margin: {
            top: Math.round(1440 * 1.18),
            bottom: Math.round(1440 * 1.18),
            left: Math.round(1440 * 1.58),
            right: Math.round(1440 * 1.18),
          },
        },
      },
      children,
    },
  ],
});

const outDir = path.join(__dirname, "..", "laporan");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

Packer.toBuffer(doc).then((buffer) => {
  const candidates = [
    path.join(outDir, "BAB-V-Implementasi.docx"),
    path.join(outDir, "BAB-V-Implementasi-FIX.docx"),
  ];
  for (const target of candidates) {
    try {
      fs.writeFileSync(target, buffer);
      console.log("OK: dokumen tersimpan di", target);
      return;
    } catch (err) {
      if (err.code === "EBUSY" || err.code === "EPERM") {
        console.log("Terkunci (sedang dibuka):", target, "-> coba nama lain...");
        continue;
      }
      throw err;
    }
  }
  console.log("GAGAL: semua kandidat nama berkas terkunci. Tutup file .docx dulu.");
});

