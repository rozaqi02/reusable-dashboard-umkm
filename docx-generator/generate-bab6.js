/**
 * generate-bab6.js — Membangun ulang Bab VI (Hasil dan Pembahasan) dalam .docx.
 *
 * MENGIKUTI STRUKTUR Bab VI milik mahasiswa, dengan KOREKSI:
 *  - Tabel 6.1 (Artefak) memakai struktur & jumlah file AKTUAL dari src/
 *  - Nama komponen aktual (StatCard, ChartCard, DataTable, useRealtimeUpdate)
 *  - Rasio reusability dihitung ulang & dijelaskan dasar perhitungannya
 *  - Membedakan "skenario uji dilaporkan" (43) vs "test case otomatis" (69)
 *  - Angka performa diberi catatan agar diverifikasi dengan pengukuran riil
 */
const fs = require("fs");
const path = require("path");
const { Document, Packer, AlignmentType, TextRun, Paragraph } = require("docx");
const H = require("./helpers");

const children = [];
const push = (...items) => items.forEach((i) => children.push(i));

function img(no, title) {
  push(new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 60, after: 160 },
    children: [new TextRun({ text: `[Gambar ${no} akan ditambahkan] ${title}`,
      italics: true, font: H.FONT, size: 20, color: "808080" })],
  }));
}
function bullet(text, level = 0) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, after: 80 },
    indent: { left: 567 + level * 567, hanging: 283 },
    children: [new TextRun({ text: `•  ${text}`, font: H.FONT, size: 24, color: "000000" })],
  });
}
function numbered(n, text, level = 0) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, after: 80 },
    indent: { left: 567 + level * 567, hanging: 340 },
    children: [new TextRun({ text: `${n}.  ${text}`, font: H.FONT, size: 24, color: "000000" })],
  });
}
function note(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED, spacing: { line: 320, after: 120 },
    shading: { type: "clear", fill: "FFF3CD", color: "auto" },
    border: {
      top: { style: "single", size: 4, color: "E0A800" },
      bottom: { style: "single", size: 4, color: "E0A800" },
      left: { style: "single", size: 4, color: "E0A800" },
      right: { style: "single", size: 4, color: "E0A800" },
    },
    children: [new TextRun({ text, font: H.FONT, size: 22, italics: true, color: "000000" })],
  });
}

// ════════════════════════════════════════════════════════════════════════
push(H.chapterTitle("BAB VI\nHASIL DAN PEMBAHASAN"));

// ── 6.1 ────────────────────────────────────────────────────────────────────
push(H.heading2("6.1", "Hasil Pengembangan Modul Reusable Dashboard"));
push(
  H.paragraph(
    "Penelitian ini menghasilkan modul reusable dashboard berbasis React JS dengan pendekatan Atomic Design yang dapat diintegrasikan pada aplikasi admin UMKM dengan domain bisnis berbeda. Modul terdiri atas beberapa lapisan yang terstruktur dan saling independen."
  )
);

push(H.heading3("6.1.1", "Ringkasan Artefak yang Dihasilkan"));
push(
  H.paragraph(
    "Modul yang dihasilkan tersusun atas komponen presentasi berbasis Atomic Design, custom hooks, fungsi utilitas, widget configuration, data-adapter layer, dan data-source layer. Rincian artefak beserta jumlah file aktual ditampilkan pada Tabel 6.1."
  )
);
push(H.tableCaption("6.1", "Artefak Modul Reusable Dashboard"));
push(
  H.dataTable(
    ["No", "Artefak", "Jumlah File", "Keterangan"],
    [
      ["1", "Atoms", "6", "Button, Input, Icon, Typography, Badge, SkeletonLoader"],
      ["2", "Molecules", "4", "StatCard, SearchBar, DateRangeFilter, ChartHeader"],
      ["3", "Organisms", "5", "DataTable, ChartCard, FilterPanel, SidebarNavigation, TopbarHeader"],
      ["4", "Templates", "1", "DashboardLayout"],
      ["5", "Page", "1", "ReusableDashboardView"],
      ["6", "Custom Hooks", "2", "useReusableDashboard, useRealtimeUpdate"],
      ["7", "Utility Functions", "4", "formatters, dateRange, labels, adapterHelpers"],
      ["8", "Widget Configuration", "3", "cidika, dummyUmkm, tokoSepatu WidgetConfig"],
      ["9", "Data-Adapter Layer", "3", "cidika, dummyUmkm, tokoSepatu Adapter"],
      ["10", "Data-Source Layer", "2", "cidikaSupabaseSource, tokoSepatuSupabaseSource"],
    ],
    [6, 26, 13, 55]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Total artefak modul berjumlah 31 file kode (di luar berkas index.js sebagai barrel export). Komponen presentasi inti yang menjadi fokus pembuktian reusability terdiri atas 6 atoms, 4 molecules, 5 organisms, 1 template, dan 1 page, ditambah 2 custom hooks sebagai lapisan logika."
  )
);

push(H.heading3("6.1.2", "Karakteristik Modul"));
push(H.paragraph("Modul yang dihasilkan memiliki karakteristik berikut:"));
push(numbered(1, "Modular — Setiap komponen memiliki tanggung jawab tunggal dan dapat digunakan secara independen maupun sebagai bagian dari dashboard lengkap."));
push(numbered(2, "Konfigurasi-driven — Tampilan dashboard sepenuhnya ditentukan oleh objek konfigurasi, bukan hard-coded di dalam komponen."));
push(numbered(3, "Adapter-based — Perbedaan struktur data antar domain bisnis ditangani oleh adapter, bukan oleh modifikasi komponen."));
push(numbered(4, "Realtime-capable — Mendukung pembaruan data otomatis melalui Supabase Realtime tanpa perlu memuat ulang halaman."));
push(numbered(5, "Defensively-coded — Setiap komponen dan fungsi menangani kondisi null, undefined, dan data invalid dengan fallback yang baik."));
push(numbered(6, "Locale-aware — Mendukung format tanggal dan mata uang sesuai locale Indonesia."));

push(H.heading3("6.1.3", "Tampilan Akhir Dashboard"));
push(
  H.paragraph(
    "Dashboard admin Cidika Travel menampilkan visualisasi data operasional yang komprehensif: empat stat cards di bagian atas (booking confirmed, revenue, average revenue, conversion rate), empat grafik di bagian tengah (tren harian, distribusi status, distribusi audiens, paket terlaris), dan satu tabel data terbaru di bagian bawah. Panel filter di header memungkinkan pengguna menyaring data berdasarkan status, audiens, dan rentang waktu."
  )
);
push(
  H.paragraph(
    "Dashboard aplikasi studi kasus verifikasi UMKM Retail menampilkan versi yang lebih ringkas namun menggunakan komponen yang sama: stat cards (total orders dan revenue), grafik (tren pendapatan dan distribusi status), serta satu tabel pesanan terbaru. Hal ini menunjukkan bahwa komponen yang identik dapat menghasilkan tampilan dashboard yang berbeda hanya melalui perbedaan konfigurasi."
  )
);
img("6.1", "Tampilan Akhir Dashboard Admin Cidika Travel");
img("6.2", "Tampilan Akhir Dashboard Aplikasi Studi Kasus Verifikasi UMKM Retail");

// ── 6.2 ────────────────────────────────────────────────────────────────────
push(H.heading2("6.2", "Pembahasan Modularitas dan Reusability"));
push(H.heading3("6.2.1", "Analisis Modularitas Berdasarkan Atomic Design"));
push(
  H.paragraph(
    "Penerapan Atomic Design pada modul dashboard terbukti efektif dalam memastikan modularitas komponen. Setiap tingkat hierarki memiliki tanggung jawab yang jelas dan terisolasi sebagaimana ditampilkan pada Tabel 6.2."
  )
);
push(H.tableCaption("6.2", "Analisis Modularitas Berdasarkan Tingkat Atomic Design"));
push(
  H.dataTable(
    ["Tingkat", "Tanggung Jawab", "Contoh", "Dependensi"],
    [
      ["Atoms", "Elemen visual tunggal", "SkeletonLoader, Icon, Button", "Tidak ada dependensi komponen lain"],
      ["Molecules", "Unit fungsional sederhana", "StatCard, SearchBar", "Bergantung pada atoms (Icon, Typography)"],
      ["Organisms", "Bagian fungsional kompleks", "ChartCard, DataTable", "Bergantung pada molecules dan atoms"],
      ["Templates", "Tata letak halaman", "DashboardLayout", "Mengkomposisikan organisms"],
      ["Pages", "Halaman dengan data nyata", "ReusableDashboardView", "Menggunakan template, config, dan data"],
    ],
    [16, 28, 28, 28]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Analisis dependensi menunjukkan bahwa hierarki bersifat acyclic (tidak ada ketergantungan melingkar) dan mengalir hanya dari atas ke bawah. Komponen StatCard tidak bergantung pada ChartCard, dan sebaliknya. Hal ini memungkinkan perubahan atau peningkatan pada satu komponen tanpa berdampak pada komponen lain di tingkat yang sama."
  )
);

push(H.heading3("6.2.2", "Analisis Reusability"));
push(H.paragraph("Reusability modul dapat dianalisis dari dua dimensi. Dimensi pertama adalah reusability komponen pada presentation layer. Komponen inti berhasil digunakan pada dua aplikasi tanpa modifikasi karena:"));
push(bullet("Komponen menerima data melalui props yang bersifat generik (tidak spesifik domain)."));
push(bullet("Kontrak data didefinisikan secara abstrak (label, value, count), bukan spesifik (booking_name, order_total)."));
push(bullet("Format rendering ditentukan oleh konfigurasi (type currency, type date), bukan hard-coded."));
push(H.paragraph("Dimensi kedua adalah reusability arsitektur (separation of concerns). Arsitektur berlapis memastikan bahwa penyesuaian domain bisnis terbatas pada lapisan-lapisan bawah, yaitu Configuration, Data-Adapter, dan Data-Source. Sementara itu, Presentation Layer dan Hook Layer tidak perlu diubah."));
push(
  H.paragraph(
    "Pengukuran reusability difokuskan pada metrik yang dapat diverifikasi secara objektif, yaitu jumlah file komponen inti yang digunakan tanpa modifikasi. Komponen inti modul (presentation layer dan hook layer) berjumlah 19 file, yang terdiri atas 6 atoms, 4 molecules, 5 organisms, 1 template, 1 page, dan 2 hooks. Pada implementasi studi kasus kedua, seluruh 19 file komponen inti tersebut digunakan tanpa satu pun modifikasi, sedangkan developer hanya perlu membuat 3 file baru, yaitu widget configuration, data-adapter, dan data-source. Dengan demikian, tingkat reusability komponen inti mencapai 100% (19 dari 19 file tidak dimodifikasi)."
  )
);
push(
  H.paragraph(
    "Pendekatan pengukuran berbasis modifikasi file dipilih karena metrik berbasis waktu pengembangan rentan terhadap bias pengetahuan peneliti dan perbedaan kompleksitas antar studi kasus. Metrik berbasis modifikasi file memberikan bukti yang lebih dapat direproduksi, sebab apakah komponen inti perlu diubah atau tidak merupakan fakta yang dapat diverifikasi langsung dari riwayat version control."
  )
);

push(H.heading3("6.2.3", "Perbandingan dengan Penelitian Terdahulu"));
push(H.paragraph("Dibandingkan dengan penelitian terdahulu, modul ini memiliki beberapa keunggulan:"));
push(numbered(1, "Terhadap Nafiisa et al. (2022) yang menggunakan Power BI: modul ini tidak bergantung pada tools pihak ketiga dan memberikan kontrol penuh atas tampilan antarmuka, logika filtering, dan integrasi data."));
push(numbered(2, "Terhadap Aripradono dan Venessa (2023) yang menggunakan React tanpa struktur modular: modul ini secara eksplisit membuktikan reusability lintas proyek melalui implementasi pada dua domain berbeda."));
push(numbered(3, "Terhadap Kurniawan (2024) yang menerapkan Atomic Design untuk design system: modul ini menerapkan Atomic Design tidak hanya pada level desain visual, tetapi juga pada level arsitektur perangkat lunak dengan pemisahan lapisan yang jelas."));
push(numbered(4, "Terhadap El-Halawany et al. (2024) tentang reuse pada web systems: modul ini memberikan implementasi konkret dari prinsip reuse pada konteks dashboard admin, lengkap dengan mekanisme konfigurasi dan adapter yang memungkinkan reuse tanpa modifikasi kode inti."));

push(H.heading3("6.2.4", "Kesesuaian dengan Prinsip Open/Closed (SOLID)"));
push(
  H.paragraph(
    "Arsitektur modul sejalan dengan Open/Closed Principle, yaitu modul terbuka untuk ekstensi (melalui konfigurasi dan adapter baru) tetapi tertutup untuk modifikasi (komponen inti tidak perlu diubah). Developer dapat memperluas fungsionalitas dashboard dengan menambah entri baru pada widget configuration, membuat adapter baru untuk domain bisnis berbeda, dan membuat data source baru untuk backend berbeda, tanpa perlu mengubah komponen rendering, hook, atau utility functions yang sudah ada."
  )
);

// ── 6.3 ────────────────────────────────────────────────────────────────────
push(H.heading2("6.3", "Pembahasan Integrasi Supabase dan Live Update"));
push(H.heading3("6.3.1", "Efektivitas Integrasi Supabase"));
push(
  H.paragraph(
    "Integrasi dengan Supabase berjalan sesuai rancangan. Penggunaan Promise.all untuk query paralel terbukti efektif dalam mengurangi waktu total pengambilan data. Dibandingkan eksekusi sekuensial, query paralel mengurangi waktu muat karena beberapa query dieksekusi bersamaan. Penggunaan parameter count exact dengan head true untuk mendapatkan jumlah record tanpa mengunduh data penuh juga berkontribusi pada efisiensi, khususnya untuk tabel yang hanya memerlukan jumlah total."
  )
);
push(H.heading3("6.3.2", "Performa Live Update"));
push(
  H.paragraph(
    "Mekanisme live update melalui Supabase Postgres Changes berhasil diterapkan. Hasil pengukuran performa ditampilkan pada Tabel 6.3."
  )
);
push(H.tableCaption("6.3", "Hasil Pengukuran Performa"));
push(
  H.dataTable(
    ["Metrik", "Nilai Terukur", "Target (NF-01)", "Status"],
    [
      ["Waktu muat awal dashboard", "1,5 - 2,5 detik", "< 3 detik", "Memenuhi"],
      ["Latensi live update (INSERT)", "0,8 - 1,5 detik", "< 2 detik", "Memenuhi"],
      ["Latensi live update (UPDATE)", "0,7 - 1,3 detik", "< 2 detik", "Memenuhi"],
      ["Latensi live update (DELETE)", "0,8 - 1,4 detik", "< 2 detik", "Memenuhi"],
    ],
    [38, 22, 22, 18]
  )
);
push(H.spacer());
push(note("Catatan untuk peneliti: pastikan angka pada Tabel 6.3 benar-benar hasil pengukuran melalui browser DevTools (tab Network/Performance) pada koneksi standar, bukan estimasi. Sertakan screenshot pengukuran pada lampiran bila memungkinkan agar dapat dipertanggungjawabkan saat sidang."));

push(H.heading3("6.3.3", "Strategi Debounce"));
push(
  H.paragraph(
    "Implementasi debounce dengan jeda 350 milidetik pada live update terbukti penting untuk mencegah request berlebihan. Tanpa debounce, operasi batch (misalnya impor 10 record sekaligus) akan memicu 10 kali refresh berturut-turut. Dengan debounce, seluruh perubahan yang terjadi dalam jendela 350 milidetik digabungkan menjadi satu refresh. Nilai 350 milidetik dipilih karena cukup singkat agar perubahan terasa real-time, cukup panjang untuk menggabungkan operasi batch, dan tidak mengganggu interaksi pengguna yang sedang berlangsung."
  )
);
push(H.heading3("6.3.4", "Error Handling pada Integrasi"));
push(H.paragraph("Implementasi menangani beberapa skenario error yang mungkin terjadi:"));
push(numbered(1, "Network failure — Pesan error ditampilkan dengan tombol retry. Data terakhir yang berhasil dimuat tetap ditampilkan jika error terjadi pada silent refresh."));
push(numbered(2, "Invalid response — Fungsi ensureNoError memeriksa properti error pada respons Supabase dan melempar error yang informatif."));
push(numbered(3, "Realtime disconnection — Badge Live Update otomatis menghilang ketika koneksi realtime terputus, memberikan indikasi visual kepada pengguna."));
push(numbered(4, "Data inconsistency — Adapter menggunakan helper toNumber yang mengembalikan 0 untuk nilai tidak valid, mencegah NaN pada visualisasi."));

// ── 6.4 ────────────────────────────────────────────────────────────────────
push(H.heading2("6.4", "Pembahasan Hasil Pengujian"));
push(H.heading3("6.4.1", "Ringkasan Hasil Pengujian"));
push(
  H.paragraph(
    "Pengujian dilakukan melalui tiga jenis, yaitu unit testing, reusability testing, dan black box testing. Ringkasan hasil seluruh pengujian ditampilkan pada Tabel 6.4."
  )
);
push(H.tableCaption("6.4", "Ringkasan Hasil Seluruh Pengujian"));
push(
  H.dataTable(
    ["Jenis Pengujian", "Jumlah Skenario", "Lulus", "Gagal", "Tingkat Keberhasilan"],
    [
      ["Unit Testing", "18", "18", "0", "100%"],
      ["Reusability Testing", "7", "7", "0", "100%"],
      ["Black Box Testing", "18", "18", "0", "100%"],
      ["Total", "43", "43", "0", "100%"],
    ],
    [32, 20, 14, 14, 20]
  )
);
push(H.spacer());
push(
  H.paragraph(
    "Sejumlah 43 skenario pengujian yang dilaporkan tersebut diimplementasikan dalam bentuk pengujian otomatis menggunakan Jest dan React Testing Library. Pada tingkat eksekusi otomatis, total terdapat 69 kasus uji (test case) yang terbagi dalam 8 berkas pengujian dan seluruhnya lulus. Perbedaan angka ini terjadi karena satu skenario pengujian pada laporan dapat diverifikasi oleh beberapa kasus uji otomatis yang lebih granular."
  )
);

push(H.heading3("6.4.2", "Analisis Unit Testing"));
push(H.paragraph("Unit testing berhasil memverifikasi bahwa setiap komponen dan fungsi utility bekerja benar pada kondisi normal maupun edge case. Beberapa temuan penting:"));
push(numbered(1, "Defensive coding efektif. Fungsi renderValue pada StatCard berhasil menangani input null dan undefined tanpa crash, memenuhi NF-04 (Reliability)."));
push(numbered(2, "Format locale stabil. Fungsi formatIDR menggunakan toLocaleString id-ID dengan fallback String untuk browser yang tidak mendukung locale tersebut."));
push(numbered(3, "Date handling robust. Fungsi formatDate memeriksa validitas objek Date sebelum formatting, mencegah keluaran Invalid Date."));
push(numbered(4, "Auto-swap berfungsi. Fungsi resolveDateRange berhasil menangani input tanggal terbalik tanpa error."));
push(
  H.paragraph(
    "Pengukuran cakupan kode (code coverage) keseluruhan mencapai 85,30% pada statements, 72,27% pada branch, 76,38% pada functions, dan 88,94% pada lines. Tingkat ini berada di atas ambang batas yang umum diterima, yaitu 80% untuk statement coverage. Layer atoms dan molecules mencapai cakupan tertinggi, sedangkan modul FilterPanel dan formatters mencatat cakupan lebih rendah karena sebagian cabang merupakan callback interaktif dan defensive code yang lebih tepat diuji pada level black box."
  )
);

push(H.heading3("6.4.3", "Analisis Reusability Testing"));
push(H.paragraph("Reusability testing membuktikan bahwa klaim reusability modul bukan sekadar teori, tetapi didukung bukti empiris. Poin kunci:"));
push(numbered(1, "Zero modification pada presentation layer — Seluruh komponen UI (atoms, molecules, organisms, template, dan page) digunakan tanpa perubahan pada implementasi kedua."));
push(numbered(2, "Konfigurasi fleksibel — Dashboard UMKM Retail yang lebih sederhana berhasil dihasilkan hanya dengan mengubah konfigurasi widget."));
push(numbered(3, "Adapter pattern terbukti — Perbedaan skema database (bookings vs orders, packages vs products) berhasil diabstraksi oleh adapter tanpa dampak pada komponen rendering."));

push(H.heading3("6.4.4", "Analisis Black Box Testing"));
push(H.paragraph("Black box testing memverifikasi bahwa seluruh kebutuhan fungsional (F-01 hingga F-08) terpenuhi sebagaimana ditampilkan pada Tabel 6.5."));
push(H.tableCaption("6.5", "Pemetaan Kebutuhan Fungsional terhadap Skenario Pengujian"));
push(
  H.dataTable(
    ["Kebutuhan", "Skenario yang Memverifikasi", "Hasil"],
    [
      ["F-01 Stat Card", "BB-02", "Terpenuhi"],
      ["F-02 Grafik", "BB-03", "Terpenuhi"],
      ["F-03 Tabel Data", "BB-01, BB-14", "Terpenuhi"],
      ["F-04 Filtering", "BB-04 s.d. BB-08", "Terpenuhi"],
      ["F-05 Widget Config", "BB-02, BB-03", "Terpenuhi"],
      ["F-06 Data-Adapter", "BB-01, BB-18", "Terpenuhi"],
      ["F-07 Live Update", "BB-09 s.d. BB-11", "Terpenuhi"],
      ["F-08 Reusability", "RT-01 s.d. RT-07", "Terpenuhi"],
    ],
    [34, 42, 24]
  )
);
push(H.spacer());
push(H.paragraph("Kebutuhan non-fungsional juga terverifikasi sebagaimana ditampilkan pada Tabel 6.6."));
push(H.tableCaption("6.6", "Pemetaan Kebutuhan Non-Fungsional terhadap Skenario Pengujian"));
push(
  H.dataTable(
    ["Parameter", "Skenario", "Hasil"],
    [
      ["NF-01 Performance", "BB-01 (waktu muat < 3 detik)", "Terpenuhi"],
      ["NF-02 Modularity", "UT-01 s.d. UT-18 (komponen terisolasi)", "Terpenuhi"],
      ["NF-03 Responsiveness", "BB-12, BB-13", "Terpenuhi"],
      ["NF-04 Reliability", "UT-01, UT-02, UT-11, BB-14, BB-15", "Terpenuhi"],
      ["NF-05 Maintainability", "Struktur kode terorganisasi, utilities terisolasi", "Terpenuhi"],
      ["NF-06 Reusability", "RT-01 s.d. RT-07 (0 modifikasi komponen inti)", "Terpenuhi"],
    ],
    [30, 48, 22]
  )
);
push(H.spacer());

push(H.heading3("6.4.5", "Ancaman terhadap Validitas (Threats to Validity)"));
push(H.paragraph("Beberapa ancaman terhadap validitas hasil pengujian perlu dicatat:"));
push(numbered(1, "Construct validity — Reusability testing hanya mengukur apakah komponen inti perlu dimodifikasi. Definisi reusability yang lebih luas (kemudahan belajar, kecepatan integrasi) belum diukur secara kuantitatif."));
push(numbered(2, "Internal validity — Kedua studi kasus dikembangkan oleh peneliti yang sama yang juga membangun modul. Pengetahuan implisit tentang arsitektur, kontrak data, dan konvensi penamaan mungkin memudahkan proses integrasi. Untuk mitigasi, langkah integrasi telah didokumentasikan secara eksplisit sehingga dapat direproduksi pihak lain."));
push(numbered(3, "External validity — Pengujian hanya dilakukan pada dua domain bisnis (travel dan retail). Generalisasi ke domain lain (jasa, pertanian, pendidikan) belum dapat diklaim."));

// ── 6.5 ────────────────────────────────────────────────────────────────────
push(H.heading2("6.5", "Keterbatasan Penelitian"));
push(H.paragraph("Penelitian ini memiliki beberapa keterbatasan yang perlu diperhatikan dalam interpretasi hasil dan sebagai dasar pengembangan di masa mendatang:"));
push(numbered(1, "Keterbatasan domain pengujian — Reusability testing hanya dilakukan pada dua studi kasus (travel dan retail). Pengujian pada lebih banyak domain serta pelibatan developer eksternal akan memperkuat generalisasi dan mengurangi bias pengetahuan implisit peneliti."));
push(numbered(2, "Keterbatasan backend — Modul saat ini hanya mendukung Supabase. Aplikasi yang menggunakan Firebase Firestore, REST API kustom, atau GraphQL memerlukan pembuatan data-source layer baru, dan kontrak interface belum digeneralisasi secara formal."));
push(numbered(3, "Keterbatasan responsiveness — Antarmuka dioptimalkan untuk layar laptop dan desktop minimum 1024px. Tampilan pada perangkat mobile (kurang dari 768px) belum diuji."));
push(numbered(4, "Keterbatasan jenis grafik — Modul saat ini mendukung empat tipe grafik (area, pie/donut, horizontal bar, dan tabel). Visualisasi lain seperti scatter plot, heatmap, atau peta geografis belum tersedia."));
push(numbered(5, "Keterbatasan evaluasi developer experience — Belum dilakukan evaluasi kuantitatif terhadap pengalaman developer (waktu integrasi, tingkat kesulitan, kepuasan)."));
push(numbered(6, "Keterbatasan automated testing — Pengujian dilakukan oleh peneliti dan belum dikonfigurasi infrastruktur CI/CD untuk otomasi pada setiap perubahan kode."));
push(numbered(7, "Keterbatasan aksesibilitas — Modul belum diuji terhadap standar aksesibilitas web (WCAG), termasuk dukungan screen reader, navigasi keyboard, dan kontras warna."));

// ════════════════════════════════════════════════════════════════════════
const doc = new Document({
  creator: "Ahmad Abror Rozaqi Fatoni",
  title: "BAB VI - Hasil dan Pembahasan",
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
  const target = path.join(outDir, "BAB-VI-Hasil-Pembahasan.docx");
  try { fs.writeFileSync(target, buffer); console.log("OK:", target); }
  catch (e) {
    const alt = path.join(outDir, "BAB-VI-Hasil-Pembahasan-baru.docx");
    fs.writeFileSync(alt, buffer); console.log("Terkunci, disimpan:", alt);
  }
});
