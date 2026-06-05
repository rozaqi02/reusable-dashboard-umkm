/**
 * generate-bab4.js — Membangun ulang Bab IV (Analisis dan Perancangan Sistem)
 * dalam .docx dengan format akademik Politeknik Negeri Malang.
 *
 * MENGIKUTI STRUKTUR Bab IV milik mahasiswa, dengan KOREKSI:
 *  - Nama komponen aktual (StatCard, ChartCard, DataTable, dll.)
 *  - Daftar atoms/molecules/organisms sesuai file nyata di src/
 *  - Semua tabel diberi NOMOR (4.1 - 4.11), tidak ada lagi "Tabel ....."
 *  - Penomoran subbab Use Case diperbaiki (4.2.6.1 dan 4.2.6.2)
 */
const fs = require("fs");
const path = require("path");
const { Document, Packer, AlignmentType, TextRun, Paragraph } = require("docx");
const H = require("./helpers");

const children = [];
const push = (...items) => items.forEach((i) => children.push(i));

function img(no, title) {
  push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 60, after: 160 },
      children: [
        new TextRun({ text: `[Gambar ${no} akan ditambahkan] ${title}`,
          italics: true, font: H.FONT, size: 20, color: "808080" }),
      ],
    })
  );
}
function bullet(text, level = 0) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 360, after: 80 },
    indent: { left: 567 + level * 567, hanging: 283 },
    children: [new TextRun({ text: `•  ${text}`, font: H.FONT, size: 24, color: "000000" })],
  });
}
function numbered(n, text, level = 0) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 360, after: 80 },
    indent: { left: 567 + level * 567, hanging: 340 },
    children: [new TextRun({ text: `${n}.  ${text}`, font: H.FONT, size: 24, color: "000000" })],
  });
}
function codeBlock(code) {
  push(H.codeListing(code));
  push(H.spacer());
}

// ════════════════════════════════════════════════════════════════════════
push(H.chapterTitle("BAB IV\nANALISIS DAN PERANCANGAN SISTEM"));

// ── 4.1 ────────────────────────────────────────────────────────────────────
push(H.heading2("4.1", "Analisis Kebutuhan Sistem"));
push(
  H.paragraph(
    "Analisis kebutuhan sistem merupakan tahapan fundamental yang menentukan arah pengembangan modul reusable dashboard. Pada tahap ini dilakukan identifikasi kebutuhan berdasarkan tiga sumber utama, yaitu studi literatur mengenai praktik terbaik pengembangan dashboard, dokumentasi teknis React JS dan Supabase, serta analisis kebutuhan pada studi kasus implementasi yaitu dashboard admin Cidika Travel dan Aplikasi Studi Kasus Kedua (UMKM Retail). Proses analisis menghasilkan dua kategori kebutuhan yang saling melengkapi, yaitu kebutuhan fungsional dan kebutuhan non-fungsional."
  )
);

push(H.heading3("4.1.1", "Kebutuhan Fungsional"));
push(
  H.paragraph(
    "Kebutuhan fungsional menggambarkan fitur yang harus disediakan oleh modul reusable dashboard agar dapat memenuhi ekspektasi pengguna, baik developer sebagai pengguna modul maupun admin sebagai pengguna akhir dashboard. Berdasarkan hasil analisis, ditetapkan delapan kebutuhan fungsional utama sebagaimana ditampilkan pada Tabel 4.1."
  )
);
push(H.tableCaption("4.1", "Analisis Kebutuhan Fungsional"));
push(
  H.dataTable(
    ["Kode", "Kebutuhan Fungsional", "Deskripsi"],
    [
      ["F-01", "Visualisasi Stat Card", "Menampilkan ringkasan data penting dalam bentuk kartu statistik (total transaksi, total pendapatan, rata-rata transaksi, persentase konversi)."],
      ["F-02", "Visualisasi Grafik", "Menampilkan grafik (area, bar, pie/donut) untuk memvisualisasikan tren temporal, perbandingan kategori, dan distribusi proporsi data."],
      ["F-03", "Manajemen Tabel Data", "Menyediakan tabel data interaktif dengan kolom yang dapat dikonfigurasi, format nilai otomatis (tanggal, mata uang, status badge), serta penanganan data kosong."],
      ["F-04", "Filtering Data Dashboard", "Menyediakan filtering berdasarkan rentang tanggal (preset dan kustom), status transaksi, kategori audiens, serta opsi pengurutan data."],
      ["F-05", "Widget Configuration", "Developer dapat mendefinisikan widget melalui konfigurasi deklaratif berbasis objek JavaScript tanpa mengubah komponen inti."],
      ["F-06", "Data-Adapter Layer", "Menyediakan pemetaan data dari Supabase ke format standar widget. Adapter bersifat pure function sehingga mudah diuji dan diganti."],
      ["F-07", "Live Update", "Memperbarui tampilan secara otomatis ketika terjadi perubahan data melalui Supabase Realtime (Postgres Changes)."],
      ["F-08", "Reusability Lintas Aplikasi", "Dapat diintegrasikan pada minimal dua aplikasi admin berbeda domain tanpa mengubah komponen inti; penyesuaian hanya pada konfigurasi dan adapter."],
    ],
    [9, 26, 65]
  )
);
push(H.spacer());

push(H.heading3("4.1.2", "Kebutuhan Non-Fungsional"));
push(
  H.paragraph(
    "Kebutuhan non-fungsional menggambarkan parameter kualitas yang harus dipenuhi sistem di luar fungsionalitas langsung. Parameter ini penting untuk memastikan modul tidak hanya berfungsi dengan benar, tetapi juga memiliki kualitas memadai dari sisi performa, pemeliharaan, dan pengalaman pengguna. Tabel 4.2 menjabarkan enam parameter non-fungsional yang ditetapkan."
  )
);
push(H.tableCaption("4.2", "Analisis Kebutuhan Non-Fungsional"));
push(
  H.dataTable(
    ["Kode", "Parameter", "Deskripsi", "Indikator Keberhasilan"],
    [
      ["NF-01", "Performance", "Waktu muat dashboard utama tidak lebih dari 3 detik pada kondisi pengujian standar.", "Diukur melalui browser DevTools tab Network."],
      ["NF-02", "Modularity", "Struktur modul mengikuti Atomic Design agar komponen mudah dipelihara dan digunakan ulang.", "Setiap komponen dapat dirender independen tanpa dependensi level atas."],
      ["NF-03", "Responsiveness", "Antarmuka menyesuaikan tampilan pada layar laptop dan desktop (minimum 1024px).", "Layout tidak rusak pada resolusi 1024px."],
      ["NF-04", "Reliability", "Komponen menangani data kosong, null, undefined, atau format tidak valid tanpa crash.", "Komponen menampilkan empty state atau fallback yang informatif."],
      ["NF-05", "Maintainability", "Kode terstruktur, penamaan konsisten, dan terdokumentasi melalui komentar.", "Kode mudah dipahami tanpa penjelasan tambahan dari pembuat aslinya."],
      ["NF-06", "Reusability", "Komponen inti (presentation layer) tidak diubah saat diterapkan pada dua aplikasi berbeda.", "Tidak ada modifikasi pada file komponen inti saat implementasi aplikasi kedua."],
    ],
    [8, 18, 42, 32]
  )
);
push(H.spacer());

// ── 4.2 ────────────────────────────────────────────────────────────────────
push(H.heading2("4.2", "Perancangan Sistem"));
push(
  H.paragraph(
    "Perancangan sistem menerjemahkan hasil analisis kebutuhan ke dalam rancangan teknis yang menjadi acuan tahap implementasi. Perancangan dilakukan secara komprehensif mencakup arsitektur modul, struktur komponen berdasarkan Atomic Design, mekanisme widget configuration, kontrak data-adapter layer, perancangan basis data, skenario penggunaan (use case), dan antarmuka pengguna."
  )
);

push(H.heading3("4.2.1", "Arsitektur Sistem"));
push(
  H.paragraph(
    "Modul reusable dashboard dirancang dengan arsitektur berlapis (layered architecture) yang memisahkan tanggung jawab ke dalam empat lapisan utama. Pendekatan ini terinspirasi dari prinsip Separation of Concerns, di mana setiap lapisan bertanggung jawab atas satu aspek tertentu dan berkomunikasi melalui kontrak (interface) yang terdefinisi. Keempat lapisan tersebut adalah:"
  )
);
push(numbered(1, "Presentation Layer — Lapisan paling atas yang bertanggung jawab atas tampilan visual antarmuka. Berisi komponen React yang terklasifikasi berdasarkan Atomic Design (atoms, molecules, organisms, templates, dan pages). Komponen bersifat stateless terhadap sumber data spesifik dan menerima data melalui props."));
push(numbered(2, "Configuration Layer — Lapisan yang mendefinisikan struktur dan komposisi widget dashboard secara deklaratif. Developer menentukan jenis widget, label, ikon, sumber data, dan parameter visualisasi tanpa menyentuh presentation layer."));
push(numbered(3, "Data-Adapter Layer — Lapisan yang bertanggung jawab atas transformasi data mentah dari sumber data ke format standar yang dibutuhkan komponen widget. Adapter diimplementasikan sebagai pure function sehingga mudah diuji, diganti, dan disesuaikan untuk domain berbeda."));
push(numbered(4, "Data Source Layer — Lapisan paling bawah yang menangani komunikasi langsung dengan sumber data, dalam penelitian ini Supabase. Lapisan ini menyediakan fungsi untuk mengambil data (fetch) dan berlangganan perubahan data secara realtime (subscribe)."));
push(
  H.paragraph(
    "Alur data pada arsitektur ini mengalir secara satu arah (unidirectional): Data Source ke Data-Adapter ke Configuration ke Presentation ke User Interface. Alur kerja sistem secara detail adalah sebagai berikut: aplikasi menginisialisasi konfigurasi widget dan data source; hook useReusableDashboard mengelola state filter dan memicu pengambilan data; data source layer mengeksekusi query ke Supabase sesuai parameter filter; data mentah diteruskan ke data-adapter layer untuk ditransformasi; data yang telah diadaptasi disimpan pada state React; presentation layer merender widget berdasarkan konfigurasi dan data; Supabase Realtime mengirimkan notifikasi ketika terjadi perubahan data; dan hook memicu pengambilan ulang secara silent untuk memperbarui tampilan."
  )
);
push(
  H.paragraph(
    "Dengan pemisahan lapisan ini, perubahan domain bisnis cukup dilakukan pada configuration layer dan data-adapter layer tanpa mengubah satu pun komponen inti pada presentation layer. Hal ini menjadi fondasi utama dari klaim reusability modul pada penelitian ini."
  )
);
img("4.1", "Diagram Arsitektur Modul Reusable Dashboard");

// 4.2.2 Atomic Design
push(H.heading3("4.2.2", "Perancangan Arsitektur Atomic Design"));
push(
  H.paragraph(
    "Seluruh komponen UI pada modul diklasifikasikan ke dalam lima tingkat hierarki Atomic Design. Klasifikasi ini memastikan setiap komponen memiliki tanggung jawab yang jelas, tingkat abstraksi yang tepat, dan hubungan dependensi yang terstruktur. Setiap tingkat hierarki hanya bergantung pada tingkat di bawahnya, sehingga perubahan pada satu komponen tidak berdampak pada komponen lain di tingkat yang sama atau lebih tinggi."
  )
);

push(H.heading3("4.2.2.1", "Atoms"));
push(
  H.paragraph(
    "Atoms merupakan elemen UI paling dasar yang tidak dapat dipecah lebih lanjut. Dalam konteks modul ini, atoms merupakan building block fundamental yang akan dikomposisikan menjadi komponen yang lebih kompleks. Setiap atom dirancang untuk menerima props yang memungkinkan kustomisasi tampilan tanpa mengubah struktur internal. Komponen atoms yang dirancang dalam modul ini ditampilkan pada Tabel 4.3."
  )
);
push(H.tableCaption("4.3", "Daftar Komponen Atoms"));
push(
  H.dataTable(
    ["No", "Komponen", "Fungsi", "Props Utama"],
    [
      ["1", "Button", "Tombol aksi dengan varian tampilan", "variant, size, onClick, disabled, children"],
      ["2", "Input", "Field masukan teks", "type, value, onChange, placeholder, label, disabled"],
      ["3", "Icon", "Komponen ikon berbasis SVG (Lucide React) dengan registry pattern", "name, size, className"],
      ["4", "Typography", "Teks dengan hierarki tipografi", "variant (h1, h2, h3, subheading, body, caption, metric), children"],
      ["5", "Badge", "Label status berwarna", "status (confirmed, pending, cancelled, success, info), children"],
      ["6", "SkeletonLoader", "Placeholder animasi saat loading", "className (untuk dimensi)"],
    ],
    [6, 18, 40, 36]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Setiap atom dirancang dengan prinsip single responsibility, yaitu satu komponen menangani satu kepentingan visual saja. Atom tidak memiliki state internal yang kompleks dan sepenuhnya dikontrol melalui props dari komponen parent. Pilihan elemen dropdown (select) tidak dibuat sebagai atom tersendiri, melainkan diterapkan langsung pada panel filter karena kebutuhannya spesifik terhadap konteks filter dashboard."
  )
);

push(H.heading3("4.2.2.2", "Molecules"));
push(
  H.paragraph(
    "Molecules merupakan gabungan beberapa atoms yang membentuk unit fungsional sederhana namun bermakna. Sebuah molecule memiliki tanggung jawab yang lebih spesifik dibandingkan atom individual, namun belum sekompleks organism. Komponen molecules yang dirancang ditampilkan pada Tabel 4.4."
  )
);
push(H.tableCaption("4.4", "Daftar Komponen Molecules"));
push(
  H.dataTable(
    ["No", "Komponen", "Komposisi Atoms", "Fungsi"],
    [
      ["1", "SearchBar", "Input + Icon", "Pencarian data dengan ikon dan callback"],
      ["2", "DateRangeFilter", "Input (date) + Button", "Filter rentang tanggal dengan validasi"],
      ["3", "StatCard", "Typography + Icon", "Ringkasan metrik kunci bisnis dengan format otomatis"],
      ["4", "ChartHeader", "Typography + Icon", "Header kartu grafik dengan judul dan ikon"],
    ],
    [6, 22, 32, 40]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Rancangan molecule memperhatikan prinsip cohesion, yaitu elemen yang digabungkan memiliki fungsi yang saling terkait dan membentuk satu unit interaksi yang utuh bagi pengguna."
  )
);

push(H.heading3("4.2.2.3", "Organisms"));
push(
  H.paragraph(
    "Organisms merupakan komponen yang lebih kompleks, terdiri atas gabungan molecules dan atoms. Pada tingkat ini, komponen sudah merepresentasikan bagian fungsional yang dapat berdiri sendiri pada halaman dashboard. Komponen organisms yang dirancang ditampilkan pada Tabel 4.5."
  )
);
push(H.tableCaption("4.5", "Daftar Komponen Organisms"));
push(
  H.dataTable(
    ["No", "Komponen", "Komposisi", "Fungsi Utama"],
    [
      ["1", "DataTable", "SearchBar + Badge + Icon", "Tabel data interaktif dengan pencarian, pengurutan, paginasi, format otomatis, dan empty state"],
      ["2", "ChartCard", "ChartHeader + Recharts", "Kartu grafik yang mendukung area chart, bar chart, dan pie/donut chart"],
      ["3", "FilterPanel", "Input + Button", "Panel filter dashboard dengan reset dan beberapa parameter filter"],
      ["4", "SidebarNavigation", "Typography + Icon", "Navigasi sidebar dengan menu dan indikator aktif"],
      ["5", "TopbarHeader", "Typography + Button + Badge", "Header atas dengan judul, status live update, dan aksi refresh"],
    ],
    [6, 22, 30, 42]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Organism dirancang untuk dapat menerima data melalui props dan tidak bergantung pada sumber data spesifik. Hal ini memungkinkan organism yang sama digunakan dengan data dari domain bisnis yang berbeda. Penataan grid kartu statistik (stat card grid) tidak dibuat sebagai organism tersendiri, melainkan ditangani langsung pada page layer (ReusableDashboardView) menggunakan tata letak grid responsif."
  )
);

push(H.heading3("4.2.2.4", "Templates dan Pages"));
push(
  H.paragraph(
    "Templates merupakan susunan tata letak (layout) yang menempatkan komponen organisms ke dalam struktur halaman. Template mendefinisikan posisi setiap organism secara spasial tanpa mendefinisikan data konkret yang ditampilkan. Dashboard Layout Template merupakan template utama pada modul ini, yang terdiri atas:"
  )
);
push(bullet("Sidebar area (lebar tetap 240px) untuk SidebarNavigation."));
push(bullet("Main content area (lebar fleksibel) yang terdiri atas TopbarHeader di bagian atas, FilterPanel di bawah header, grid stat card (4 kolom pada desktop, 2 kolom pada tablet), grid ChartCard (2 kolom pada desktop, 1 kolom pada tablet), dan DataTable dengan lebar penuh."));
push(
  H.paragraph(
    "Pages merepresentasikan implementasi konkret dari template yang telah diisi dengan data nyata dari domain bisnis tertentu. Pada modul ini, komponen ReusableDashboardView berperan sebagai page yang merangkai seluruh organisms dan molecules. Setiap studi kasus (Cidika Travel dan UMKM Retail) menggunakan page yang sama tetapi dengan konfigurasi widget dan adapter yang berbeda."
  )
);
img("4.2", "Hierarki Komponen Atomic Design Modul Dashboard");

// 4.2.3 Widget Configuration
push(H.heading3("4.2.3", "Perancangan Widget Configuration"));
push(
  H.paragraph(
    "Widget configuration merupakan mekanisme inti yang memungkinkan modul digunakan pada domain bisnis berbeda tanpa mengubah komponen inti. Konfigurasi dirancang dalam format objek JavaScript yang bersifat deklaratif, yaitu developer cukup mendeskripsikan apa yang ingin ditampilkan, bukan bagaimana cara menampilkannya. Struktur widget configuration terdiri atas empat bagian utama. Bagian pertama adalah metadata dan default filters sebagaimana ditunjukkan berikut."
  )
);
codeBlock(`{
  id: "unique.dashboard.identifier",
  defaultFilters: {
    statusScope: "confirmed",  // filter status awal
    audience: "",              // filter audiens (kosong = semua)
    daysPreset: 30,            // preset rentang hari
    sortPkgBy: "bookings",     // kolom pengurutan
    sortPkgDir: "desc"         // arah pengurutan
  }
}`);
push(H.paragraph("Bagian kedua adalah konfigurasi stats widget. Setiap stat widget didefinisikan dengan properti id (identifier unik), label (key label untuk internasionalisasi), icon (nama ikon dari registry Lucide React), valueKey (key untuk mengambil nilai dari objek data hasil adapter), dan format (number, currency, atau percent). Bagian ketiga adalah konfigurasi charts widget dengan properti id, type (dailyArea, statusPie, audiencePie, topPackagesBar), label, dan icon. Bagian keempat adalah konfigurasi table widget yang mendefinisikan kolom melalui properti id, columns (array definisi kolom berisi id, label, accessor, dan type)."));
push(
  H.paragraph(
    "Dengan pendekatan deklaratif ini, developer tidak perlu menulis kode rendering baru untuk setiap dashboard. Cukup dengan mengubah objek konfigurasi, dashboard akan menampilkan widget yang sesuai dengan kebutuhan domain bisnis yang baru."
  )
);

// 4.2.4 Data Adapter
push(H.heading3("4.2.4", "Perancangan Data-Adapter Layer"));
push(
  H.paragraph(
    "Data-adapter layer dirancang sebagai lapisan abstraksi yang menjembatani perbedaan struktur data antara sumber data (Supabase) dan kontrak data yang dibutuhkan komponen widget. Perancangan ini mengikuti pola Adapter Pattern, di mana adapter menerjemahkan antarmuka satu sistem ke antarmuka yang diharapkan sistem lain. Kontrak data untuk StatCard didefinisikan sebagai berikut."
  )
);
codeBlock(`{
  bookingsConfirm: Number,  // jumlah transaksi terkonfirmasi
  revenueConfirm: Number,   // total pendapatan terkonfirmasi (IDR)
  avgRevenue: Number,       // rata-rata pendapatan per transaksi
  conversionRate: Number,   // persentase konversi (0-100)
  packages: Number,         // jumlah paket/produk
  sections: Number          // jumlah section/kategori
}`);
push(H.paragraph("Kontrak data untuk ChartCard mendefinisikan struktur data untuk setiap jenis grafik sebagaimana berikut."));
codeBlock(`{
  dailyTrends: [        // array bucket harian
    { label: String, count: Number, revenue: Number, pendingCount: Number }
  ],
  statusDistribution: [ // distribusi status
    { status: String, label: String, count: Number }
  ],
  audienceDistribution: [ // distribusi audiens
    { audience: String, label: String, count: Number }
  ],
  topPackages: [        // paket/produk terlaris
    { packageId: String, name: String, value: Number }
  ]
}`);
push(H.paragraph("Kontrak data untuk DataTable mendefinisikan struktur baris data terbaru sebagaimana berikut."));
codeBlock(`{
  recentBookings: [     // array data terbaru
    {
      id: String,
      createdAt: String,      // ISO date string
      customerName: String,
      packageName: String,
      audienceLabel: String,
      totalIDR: Number,
      status: String,
      statusLabel: String
    }
  ]
}`);
push(
  H.paragraph(
    "Setiap adapter diimplementasikan sebagai pure function yang menerima parameter input berupa data mentah (raw), konfigurasi filter (filters), rentang tanggal (range), locale, dan label. Adapter mengembalikan objek yang memenuhi kontrak data di atas. Sifat pure function memastikan bahwa adapter tidak memiliki side effect, selalu menghasilkan output yang sama untuk input yang sama, mudah diuji dengan unit test, dan mudah diganti tanpa memengaruhi komponen lain."
  )
);

// 4.2.5 Basis Data
push(H.heading3("4.2.5", "Perancangan Basis Data"));
push(
  H.paragraph(
    "Backend penelitian dibatasi pada Supabase sebagai platform Backend-as-a-Service berbasis PostgreSQL. Perancangan basis data disesuaikan dengan kebutuhan dua studi kasus yang memiliki domain bisnis berbeda untuk membuktikan reusability modul."
  )
);
push(H.heading3("4.2.5.1", "Studi Kasus 1: Cidika Travel"));
push(
  H.paragraph(
    "Basis data Cidika Travel dirancang untuk mendukung operasional bisnis travel yang meliputi pemesanan paket wisata, pengelolaan pelanggan, dan pengelolaan paket multi-bahasa. Tabel utama ditampilkan pada Tabel 4.6."
  )
);
push(H.tableCaption("4.6", "Struktur Tabel Basis Data Cidika Travel"));
push(
  H.dataTable(
    ["No", "Tabel", "Deskripsi", "Kolom Utama"],
    [
      ["1", "bookings", "Data pemesanan paket wisata", "id, created_at, total_idr, status, package_id, audience, customer_name"],
      ["2", "packages", "Data paket wisata", "id, slug, price, is_active"],
      ["3", "package_locales", "Terjemahan nama paket", "package_id, lang, title"],
      ["4", "page_sections", "Section halaman website", "id, page_id, type, order"],
    ],
    [6, 22, 32, 40]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Relasi antar tabel adalah bookings.package_id mengacu ke packages.id (many-to-one) dan package_locales.package_id mengacu ke packages.id (many-to-one)."
  )
);
push(H.heading3("4.2.5.2", "Studi Kasus 2: UMKM Retail Non-Travel"));
push(
  H.paragraph(
    "Basis data UMKM Retail dirancang untuk domain penjualan produk. Struktur data sengaja dibuat berbeda dari Cidika Travel untuk membuktikan bahwa modul dapat mengakomodasi perbedaan skema database melalui data-adapter layer. Tabel utama ditampilkan pada Tabel 4.7."
  )
);
push(H.tableCaption("4.7", "Struktur Tabel Basis Data UMKM Retail"));
push(
  H.dataTable(
    ["No", "Tabel", "Deskripsi", "Kolom Utama"],
    [
      ["1", "orders", "Data pesanan", "id, created_at, total_amount, status, customer_id"],
      ["2", "products", "Data produk", "id, name, price, category, stock"],
      ["3", "customers", "Data pelanggan", "id, name, email, phone"],
      ["4", "order_items", "Detail item pesanan", "id, order_id, product_id, quantity, subtotal"],
    ],
    [6, 22, 32, 40]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Relasi antar tabel adalah orders.customer_id mengacu ke customers.id (many-to-one), order_items.order_id mengacu ke orders.id (many-to-one), dan order_items.product_id mengacu ke products.id (many-to-one). Meskipun kedua studi kasus memiliki struktur data yang berbeda (travel dan retail), kedua aplikasi tetap dapat menggunakan modul dashboard yang sama karena perbedaan ditangani oleh data-adapter layer masing-masing."
  )
);
img("4.3", "Entity Relationship Diagram Studi Kasus Cidika Travel");

// 4.2.6 Use Case
push(H.heading3("4.2.6", "Perancangan Use Case"));
push(
  H.paragraph(
    "Perancangan skenario penggunaan mencakup dua perspektif yang berbeda berdasarkan kelompok pengguna yang telah diidentifikasi pada tahap analisis kebutuhan, yaitu perspektif admin sebagai pengguna akhir dashboard dan perspektif developer sebagai pengguna modul."
  )
);
push(H.heading3("4.2.6.1", "Perspektif Admin (Pengguna Akhir Dashboard)"));
push(H.tableCaption("4.8", "Skenario Penggunaan: Melihat Ringkasan Dashboard"));
push(
  H.dataTable(
    ["Aspek", "Deskripsi"],
    [
      ["Nama Use Case", "Melihat Ringkasan Dashboard (View Dashboard Overview)"],
      ["Aktor", "Admin"],
      ["Tujuan", "Melihat ringkasan performa bisnis melalui komponen dashboard"],
      ["Kondisi Awal", "Admin telah berhasil login ke aplikasi dashboard"],
      ["Alur Utama", "1. Admin membuka halaman dashboard. 2. Sistem membaca widget configuration. 3. Sistem mengambil data dari Supabase sesuai dataSource. 4. Sistem memetakan data ke format standar melalui data-adapter layer. 5. Sistem merender widget berupa stat card, grafik, dan tabel. 6. Dashboard memperbarui tampilan otomatis melalui live update."],
      ["Alur Alternatif", "Jika data gagal dimuat, sistem menampilkan pesan kesalahan dan tombol coba lagi (retry)."],
      ["Kondisi Akhir", "Dashboard menampilkan ringkasan data operasional terkini."],
    ],
    [22, 78]
  )
);
push(H.spacer());
push(H.tableCaption("4.9", "Skenario Penggunaan: Filtering Data Dashboard"));
push(
  H.dataTable(
    ["Aspek", "Deskripsi"],
    [
      ["Nama Use Case", "Filtering Data Dashboard"],
      ["Aktor", "Admin"],
      ["Tujuan", "Menyaring data dashboard berdasarkan parameter tertentu"],
      ["Kondisi Awal", "Dashboard telah menampilkan data default"],
      ["Alur Utama", "1. Admin memilih parameter filter (status, audiens, rentang tanggal). 2. Sistem memuat ulang data dari Supabase dengan parameter baru. 3. Data baru diadaptasi dan widget diperbarui. 4. Dashboard menampilkan data sesuai filter."],
      ["Alur Alternatif", "Admin menekan tombol reset untuk mengembalikan filter ke kondisi default."],
      ["Kondisi Akhir", "Dashboard menampilkan data sesuai filter yang dipilih."],
    ],
    [22, 78]
  )
);
push(H.spacer());
push(H.tableCaption("4.10", "Skenario Penggunaan: Melihat Live Update"));
push(
  H.dataTable(
    ["Aspek", "Deskripsi"],
    [
      ["Nama Use Case", "Melihat Live Update Dashboard"],
      ["Aktor", "Admin"],
      ["Tujuan", "Melihat data terbaru tanpa perlu memuat ulang halaman"],
      ["Kondisi Awal", "Dashboard aktif dan koneksi Supabase Realtime tersambung"],
      ["Alur Utama", "1. Terjadi perubahan data pada basis data (INSERT/UPDATE/DELETE). 2. Supabase Realtime mengirimkan notifikasi ke klien. 3. Sistem memicu pengambilan data ulang secara silent. 4. Data baru diadaptasi dan widget diperbarui tanpa loading indicator."],
      ["Alur Alternatif", "Jika koneksi realtime terputus, badge Live Update hilang dan admin dapat melakukan refresh manual."],
      ["Kondisi Akhir", "Dashboard selalu menampilkan data terkini."],
    ],
    [22, 78]
  )
);
push(H.spacer());
push(H.heading3("4.2.6.2", "Perspektif Developer (Pengguna Modul)"));
push(H.tableCaption("4.11", "Skenario Penggunaan: Mengintegrasikan Modul pada Aplikasi Baru"));
push(
  H.dataTable(
    ["Aspek", "Deskripsi"],
    [
      ["Nama Use Case", "Integrasi Modul Reusable Dashboard"],
      ["Aktor", "Developer"],
      ["Tujuan", "Menggunakan modul dashboard pada aplikasi admin baru"],
      ["Kondisi Awal", "Developer memiliki aplikasi React dan akses Supabase"],
      ["Alur Utama", "1. Developer menginstal modul dari npm registry. 2. Developer membuat widget configuration sesuai domain bisnis. 3. Developer membuat data-adapter layer untuk mapping data. 4. Developer membuat data-source layer untuk query Supabase. 5. Developer merender komponen ReusableDashboardView dengan konfigurasi."],
      ["Kondisi Akhir", "Dashboard berfungsi pada aplikasi baru tanpa modifikasi komponen inti modul."],
    ],
    [22, 78]
  )
);
push(H.spacer());
img("4.4", "Use Case Diagram Reusable Dashboard System");

// 4.2.7 Antarmuka
push(H.heading3("4.2.7", "Perancangan Antarmuka"));
push(
  H.paragraph(
    "Perancangan antarmuka dibuat menggunakan Figma dengan memperhatikan prinsip Gestalt (proximity, similarity, common region) dan konsistensi visual pada setiap elemen komponen. Antarmuka dashboard dirancang agar pengguna dapat langsung memahami informasi utama dalam satu pandangan (at-a-glance)."
  )
);
push(H.heading3("4.2.7.1", "Rancangan Halaman Dashboard Utama"));
push(H.paragraph("Tata letak halaman dashboard utama menggunakan struktur berikut:"));
push(numbered(1, "Header Area — Menampilkan judul dashboard, badge status live update, dan tombol refresh. Di bawahnya terdapat panel filter dengan dropdown status, checkbox pending overlay, dropdown audiens, preset hari, dan input tanggal kustom."));
push(numbered(2, "Stat Card Grid — Empat kartu statistik dalam satu baris (grid 4 kolom pada desktop, 2 kolom pada layar medium). Setiap kartu menampilkan label metrik, ikon, dan nilai utama dalam format besar."));
push(numbered(3, "Chart Area — Dua baris grafik dalam grid 2 kolom. Baris pertama berisi area chart tren harian dan pie chart distribusi status; baris kedua berisi pie chart distribusi audiens dan horizontal bar chart paket terlaris."));
push(numbered(4, "Data Table Area — Tabel data recent bookings dengan lebar penuh di bagian bawah, menampilkan kolom tanggal, nama pelanggan, nama paket, audiens, total (mata uang), dan status (badge berwarna)."));
push(H.paragraph("Prinsip desain yang diterapkan adalah proximity (stat cards dikelompokkan rapat dalam satu grid, grafik terkait diletakkan berdampingan), similarity (semua stat cards menggunakan gaya visual identik), dan common region (setiap widget ditempatkan dalam card dengan border dan shadow yang memisahkan secara visual)."));
push(H.heading3("4.2.7.2", "Rancangan Halaman Tabel Data"));
push(H.paragraph("Halaman tabel data menampilkan data operasional dalam format tabel dengan fitur header tabel berlatar kontras, baris data dengan efek hover untuk keterbacaan, format otomatis (tanggal sesuai locale, mata uang dengan prefiks Rp, status menggunakan badge berwarna), serta empty state ketika tidak ada data."));
img("4.5", "Rancangan Antarmuka Dashboard Utama");
img("4.6", "Rancangan Antarmuka Halaman Tabel Data");

// ════════════════════════════════════════════════════════════════════════
const doc = new Document({
  creator: "Ahmad Abror Rozaqi Fatoni",
  title: "BAB IV - Analisis dan Perancangan Sistem",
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
            top: Math.round(1440 * 1.18), bottom: Math.round(1440 * 1.18),
            left: Math.round(1440 * 1.58), right: Math.round(1440 * 1.18),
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
  const target = path.join(outDir, "BAB-IV-Analisis-Perancangan.docx");
  try { fs.writeFileSync(target, buffer); console.log("OK:", target); }
  catch (e) {
    const alt = path.join(outDir, "BAB-IV-Analisis-Perancangan-baru.docx");
    fs.writeFileSync(alt, buffer); console.log("Terkunci, disimpan:", alt);
  }
});
