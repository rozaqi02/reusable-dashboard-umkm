/**
 * corrections.js — Membangun dokumen .docx "Catatan Koreksi Konsistensi
 * Laporan Skripsi" yang merangkum seluruh perbedaan antara isi laporan
 * (Bab 1-7 + Lampiran) dengan kode aktual pada folder proyek.
 *
 * Sumber pembanding: hasil pembacaan kode aktual src/ (per 2026).
 * Tujuan: memudahkan mahasiswa memperbaiki laporan di Google Docs.
 */
const fs = require("fs");
const path = require("path");
const { Document, Packer, AlignmentType, TextRun, Paragraph } = require("docx");
const H = require("./helpers");

const children = [];
const push = (...items) => items.forEach((i) => children.push(i));

// bullet sederhana
function bullet(text, level = 0) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 320, after: 80 },
    indent: { left: 567 + level * 567, hanging: 283 },
    children: [new TextRun({ text: `•  ${text}`, font: H.FONT, size: 22, color: "000000" })],
  });
}

function note(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 320, after: 120 },
    shading: { type: "clear", fill: "FFF3CD", color: "auto" },
    border: {
      top: { style: "single", size: 4, color: "E0A800" },
      bottom: { style: "single", size: 4, color: "E0A800" },
      left: { style: "single", size: 4, color: "E0A800" },
      right: { style: "single", size: 4, color: "E0A800" },
    },
    children: [new TextRun({ text, font: H.FONT, size: 22, color: "000000", bold: false })],
  });
}

// ════════════════════════════════════════════════════════════════════════
push(H.chapterTitle("CATATAN KOREKSI KONSISTENSI\nLAPORAN SKRIPSI vs KODE AKTUAL"));
push(
  H.paragraph(
    "Dokumen ini merangkum perbedaan antara isi laporan skripsi (Bab 1 sampai Bab 7, Daftar Pustaka, dan Lampiran) dengan kode sumber aktual pada folder proyek. Tujuannya adalah membantu penyelarasan laporan agar konsisten dengan implementasi terakhir. Setiap koreksi disertai lokasi (bab/subbab), kondisi pada laporan saat ini, dan usulan perbaikan.",
    { firstLineIndent: true }
  )
);
push(
  note(
    "PRIORITAS UTAMA: Penamaan komponen pada Bab 4, Bab 6, dan Lampiran masih menggunakan istilah lama (StatCardWidget, ChartCardWidget, RecentTableWidget, iconRegistry) yang sudah TIDAK SESUAI dengan kode aktual. Penamaan ini harus diselaraskan agar dosen tidak menemukan inkonsistensi antara laporan dan kode."
  )
);

// ── Ringkasan Penamaan ──────────────────────────────────────────────────
push(H.heading2("1", "Ringkasan Perubahan Penamaan (Berlaku Lintas Bab)"));
push(
  H.paragraph(
    "Tabel berikut adalah pemetaan istilah lama (yang tertulis di laporan) ke nama aktual pada kode. Lakukan find-and-replace pada seluruh dokumen Google Docs."
  )
);
push(H.tableCaption("1", "Pemetaan Penamaan Lama ke Nama Aktual"));
push(
  H.dataTable(
    ["Istilah di Laporan (lama)", "Nama Aktual di Kode", "Lokasi/Layer"],
    [
      ["StatCardWidget", "StatCard", "Molecules"],
      ["ChartCardWidget", "ChartCard", "Organisms"],
      ["RecentTableWidget", "DataTable", "Organisms"],
      ["iconRegistry.js", "Icon.jsx (berisi fungsi resolveIcon)", "Atoms"],
      ["Skeleton (inline)", "SkeletonLoader.jsx", "Atoms"],
      ["folder presentation/widgets/", "presentation/atoms, molecules, organisms", "Struktur"],
      ["1 hook (useReusableDashboard)", "2 hook (+ useRealtimeUpdate)", "Hooks"],
      ["modules/reusable-dashboard/ (lokal)", "@rozaqi02/reusable-dashboard (npm)", "Pengemasan"],
    ],
    [34, 38, 28]
  )
);
push(H.spacer());

// ── Struktur Aktual ─────────────────────────────────────────────────────
push(H.heading2("2", "Struktur Komponen Aktual (Acuan yang Benar)"));
push(
  H.paragraph(
    "Hasil pemeriksaan folder src/ menunjukkan struktur dan jumlah file aktual sebagaimana Tabel 2. Angka ini menggantikan klaim jumlah file pada laporan (khususnya Tabel 6.1 yang menyebut 13 file)."
  )
);
push(H.tableCaption("2", "Struktur dan Jumlah File Aktual pada Folder src/"));
push(
  H.dataTable(
    ["Layer / Kategori", "Jumlah", "Daftar File"],
    [
      ["Atoms", "6", "Badge, Button, Icon, Input, SkeletonLoader, Typography"],
      ["Molecules", "4", "ChartHeader, DateRangeFilter, SearchBar, StatCard"],
      ["Organisms", "5", "ChartCard, DataTable, FilterPanel, SidebarNavigation, TopbarHeader"],
      ["Templates", "1", "DashboardLayout"],
      ["Page", "1", "ReusableDashboardView"],
      ["Hooks", "2", "useReusableDashboard, useRealtimeUpdate"],
      ["Config", "3", "cidika, dummyUmkm, tokoSepatu WidgetConfig"],
      ["Data Adapter", "3", "cidika, dummyUmkm, tokoSepatu Adapter"],
      ["Data Source", "2", "cidikaSupabaseSource, tokoSepatuSupabaseSource"],
      ["Utils", "4", "adapterHelpers, dateRange, formatters, labels"],
    ],
    [26, 12, 62]
  )
);
push(H.spacer());
push(
  note(
    "Catatan: Studi kasus kedua di kode tersedia dalam DUA varian — dummyUmkm (generik) dan tokoSepatu (retail sepatu). Laporan menyebut studi kasus kedua sebagai \"UMKM Retail\". Pastikan konsisten: jika di laporan memakai dummyUmkmWidgetConfig, sebut sebagai UMKM Retail generik; jika memakai tokoSepatu, sebut retail toko sepatu. Jangan campur aduk."
  )
);

// ── BAB I-III ────────────────────────────────────────────────────────────
push(H.heading2("3", "Bab I, II, dan III (Pendahuluan, Landasan Teori, Metodologi)"));
push(
  H.paragraph(
    "Secara umum Bab I sampai III TIDAK bermasalah karena membahas konsep, bukan nama file kode. Hanya ada beberapa hal kecil yang perlu diperhatikan."
  )
);
push(bullet("Bab I-III konsisten menyebut stat card, chart card, data table, dan dashboard layout sebagai komponen inti. Ini sudah benar secara konsep dan tidak perlu diubah."));
push(bullet("Istilah \"Aplikasi Studi Kasus Kedua: UMKM Retail\" dipakai konsisten. Pertahankan istilah ini di seluruh bab."));
push(bullet("Bab II (2.3.3) menyebut useState, useEffect, useContext. Pada kode aktual yang dominan adalah useState, useEffect, useMemo, dan useCallback. Pertimbangkan menambahkan useMemo dan useCallback agar selaras dengan implementasi hook."));
push(bullet("Bab II (2.4) Atomic Design lima tingkat sudah benar dan sesuai struktur kode."));

// ── BAB IV ──────────────────────────────────────────────────────────────
push(H.heading2("4", "Bab IV (Analisis dan Perancangan Sistem)"));
push(H.heading3("4.1", "Yang Sudah Benar"));
push(bullet("Kebutuhan fungsional F-01 sampai F-08 (Tabel 4.1) sudah sesuai dengan implementasi."));
push(bullet("Kebutuhan non-fungsional NF-01 sampai NF-06 (Tabel 4.2) sudah sesuai."));
push(bullet("Arsitektur 4 lapisan (Presentation, Configuration, Data-Adapter, Data Source) sudah benar dan konsisten dengan kode."));
push(bullet("Kontrak data StatCard, ChartCard, DataTable (4.2.4) sudah sesuai dengan output adapter aktual (stats, charts, table)."));
push(bullet("Perancangan basis data dua studi kasus (bookings/packages vs orders/products) sudah sesuai."));

push(H.heading3("4.2", "Yang Perlu Dikoreksi"));
push(bullet("Subbab 4.2.2.1 (Atoms): tabel komponen atoms belum diberi nomor (tertulis \"Tabel …..\"). Beri nomor, misalnya Tabel 4.3."));
push(bullet("Tabel atoms mencantumkan \"Select\" sebagai atom. Pada kode aktual TIDAK ADA file Select.jsx terpisah; dropdown diimplementasikan inline pada ReusableDashboardView. Pilihan: (a) hapus baris Select, atau (b) tetap cantumkan sebagai rancangan namun beri catatan bahwa implementasinya menyatu di view."));
push(bullet("Subbab 4.2.2.2 (Molecules): tabel belum bernomor. Daftar molecule aktual: ChartHeader, DateRangeFilter, SearchBar, StatCard (4 buah). Laporan menyebut \"FilterSelect\" yang tidak ada sebagai file terpisah — sesuaikan."));
push(bullet("Subbab 4.2.2.3 (Organisms): tabel belum bernomor. Organisms aktual ada 5: ChartCard, DataTable, FilterPanel, SidebarNavigation, TopbarHeader. Laporan menyebut \"StatCardGrid\" sebagai organism; pada kode, grid stat ditangani di ReusableDashboardView, bukan file organism tersendiri. Sesuaikan atau beri catatan."));
push(bullet("Semua tabel pada 4.2.2 yang masih bertuliskan \"Tabel …\" harus diberi nomor urut yang benar (Tabel 4.3, 4.4, 4.5, dst.) dan dimasukkan ke Daftar Tabel."));
push(bullet("Subbab 4.2.6 penomoran subbab keliru: setelah 4.2.6 muncul \"4.2.1 Perspektif Admin\" dan \"4.2.2 Perspektif Developer\". Seharusnya 4.2.6.1 dan 4.2.6.2 (atau 4.2.6 dan 4.2.7). Perbaiki penomoran."));

// ── BAB V ───────────────────────────────────────────────────────────────
push(H.heading2("5", "Bab V (Implementasi dan Pengujian)"));
push(
  note(
    "Bab V sudah diperbaiki dan dibuat ulang dalam berkas BAB-V-Implementasi.docx (folder laporan). Versi tersebut sudah memakai penamaan aktual (StatCard, ChartCard, DataTable, useRealtimeUpdate), kode diambil langsung dari src/, tabel sudah diperbaiki agar tidak rusak di Google Docs, dan data coverage memakai hasil npx jest aktual (85,30% stmts, 88,94% lines, 69 tes lulus)."
  )
);
push(bullet("Pastikan istilah pada Bab V (StatCard, ChartCard, DataTable) konsisten dengan Bab IV dan Bab VI setelah Bab IV dan VI dikoreksi."));
push(bullet("Daftar UT-01..UT-18, RT-01..RT-07, BB-01..BB-18 pada Bab V sudah sesuai dengan rencana di Bab III dan analisis di Bab VI."));

// ── BAB VI ──────────────────────────────────────────────────────────────
push(H.heading2("6", "Bab VI (Hasil dan Pembahasan)"));
push(H.heading3("6.1", "Yang Perlu Dikoreksi (Penting)"));
push(bullet("Tabel 6.1 (Artefak Modul): menyebut 5 komponen presentasi dengan nama StatCardWidget, ChartCardWidget, RecentTableWidget, ReusableDashboardView, iconRegistry, serta total 13 file. Ini TIDAK sesuai kode aktual. Gantilah dengan struktur aktual: 6 atoms + 4 molecules + 5 organisms + 1 template + 1 page + 2 hooks + 4 utils + 3 config + 3 adapter + 2 source. Lihat Tabel 2 dokumen ini untuk rincian."));
push(bullet("Tabel 6.2 (Analisis Modularitas): contoh komponen masih StatCardWidget dan ChartCardWidget/RecentTableWidget. Ganti menjadi StatCard (molecule), ChartCard dan DataTable (organisms)."));
push(bullet("Subbab 6.2.2 (Analisis Reusability): rasio \"13 file, 9 di-reuse (69%), 3 baru (23%), 1 tidak diperlukan (8%)\" berbasis angka 13 file yang sudah tidak akurat. Hitung ulang berdasarkan struktur aktual, ATAU jelaskan bahwa metrik dihitung pada subset komponen inti (presentation + hooks). Yang penting: klaim \"0 modifikasi pada komponen inti\" tetap valid dan dapat dipertahankan."));
push(bullet("Subbab 6.4.1 (Tabel 6.4 Ringkasan): total 43 skenario (18 unit + 7 reusability + 18 black box). Ini konsisten dengan Bab V. Pertahankan, namun catatan: jumlah unit test pada test suite aktual lebih banyak (69 kasus jest). Bedakan antara \"skenario uji yang dilaporkan\" (18) dan \"jumlah test case otomatis\" (69) agar tidak membingungkan penguji."));
push(bullet("Tabel 6.3 (Performa Live Update): angka latensi 0,7-1,5 detik dan waktu muat 1,5-2,5 detik adalah hasil pengukuran. Pastikan angka ini benar-benar diukur (lewat DevTools Network) dan bukan estimasi, karena dosen menekankan metrik riil."));

push(H.heading3("6.2", "Yang Sudah Bagus"));
push(bullet("Subbab 6.2.3 (Perbandingan dengan penelitian terdahulu) bagus dan relevan dengan Daftar Pustaka."));
push(bullet("Subbab 6.2.4 (Open/Closed Principle) tepat dan memperkuat argumen reusability."));
push(bullet("Subbab 6.4.5 (Threats to Validity) dan 6.5 (Keterbatasan) sangat baik — menunjukkan kejujuran ilmiah, termasuk pengakuan bias peneliti dan keterbatasan domain."));

// ── BAB VII ─────────────────────────────────────────────────────────────
push(H.heading2("7", "Bab VII (Kesimpulan dan Saran)"));
push(bullet("Kesimpulan poin 1-4 konsisten dengan hasil. Penyebutan \"100% reusability komponen inti\" dan \"43 skenario\" selaras dengan Bab VI."));
push(bullet("Kesimpulan poin 2 menyebut \"9 file komponen inti\". Setelah Tabel 6.1 dikoreksi, sesuaikan angka ini agar konsisten (komponen inti = presentation layer + hook layer, bukan 9)."));
push(bullet("Saran sudah baik dan actionable (multi-backend via TypeScript interface, mobile, jenis grafik baru, domain lain, Storybook/CI-CD/npm publik, evaluasi developer experience, aksesibilitas WCAG)."));
push(bullet("Saran poin 5 menyebut publikasi ke npm publik. Konsisten dengan rencana pengemasan scoped private npm package di Bab III. Tidak masalah."));

// ── Daftar Pustaka ───────────────────────────────────────────────────────
push(H.heading2("8", "Daftar Pustaka"));
push(bullet("Format APA sudah konsisten dan rapi. Tidak ada koreksi penamaan kode di sini."));
push(bullet("Pastikan SEMUA sumber yang disitasi di Bab I-VI muncul di Daftar Pustaka, dan sebaliknya. Sitasi yang terlihat: BPS 2024, Pratamansyah 2024, Eberhard 2023, Hjelle 2024, Nafiisa 2022, Aripradono & Venessa 2023, Kurniawan 2024, El-Halawany 2024, Frost 2016, Yazdankhah 2025, React n.d. a-d, Supabase n.d. a-b, Azizah 2024, Rafif 2025, Yuwono & Anggraeni 2023. Semua sudah ada di Daftar Pustaka."));
push(bullet("Aripradono & Venessa: di proposal tertulis volume 1(2) hal 90-107, di Daftar Pustaka final tertulis 2(1) hal 90-107. Pastikan satu versi yang benar (cek artikel aslinya)."));

// ── Lampiran ─────────────────────────────────────────────────────────────
push(H.heading2("9", "Lampiran (Source Code)"));
push(
  note(
    "PENTING: Lampiran A memuat source code dengan nama file LAMA (ReusableDashboardView mengimpor iconRegistry.js, StatCardWidget.jsx, ChartCardWidget.jsx, RecentTableWidget.jsx). Ini akan langsung terlihat tidak konsisten jika dosen membandingkan dengan repository. Ganti listing lampiran dengan source code aktual dari folder src/."
  )
);
push(bullet("Lampiran A.1 ReusableDashboardView.jsx: perbarui baris import menjadi Icon.jsx (resolveIcon), StatCard.jsx, ChartCard.jsx, DataTable.jsx sesuai struktur aktual."));
push(bullet("Fungsi Skeleton inline pada lampiran sebaiknya diganti referensi ke komponen SkeletonLoader.jsx (atoms) agar konsisten."));
push(bullet("Jika lampiran dimaksudkan memuat seluruh komponen inti, sertakan minimal: Button, Badge, Typography, Icon, SkeletonLoader (atoms); StatCard, ChartHeader, SearchBar, DateRangeFilter (molecules); DataTable, ChartCard, FilterPanel (organisms); useReusableDashboard, useRealtimeUpdate (hooks); serta utils."));

// ── Penutup ──────────────────────────────────────────────────────────────
push(H.heading2("10", "Urutan Pengerjaan yang Disarankan"));
push(bullet("Langkah 1: Lakukan find-and-replace penamaan (Tabel 1) di seluruh dokumen Google Docs.", 0));
push(bullet("Langkah 2: Perbaiki Tabel 6.1 dan 6.2 dengan struktur aktual (Tabel 2 dokumen ini).", 0));
push(bullet("Langkah 3: Sesuaikan angka rasio reusability di 6.2.2 dan kesimpulan 7.1 poin 2.", 0));
push(bullet("Langkah 4: Beri nomor tabel yang masih kosong di Bab IV dan perbaiki penomoran subbab 4.2.6.", 0));
push(bullet("Langkah 5: Ganti listing Lampiran dengan source code aktual dari src/.", 0));
push(bullet("Langkah 6: Pastikan angka performa (Tabel 6.3) benar-benar hasil pengukuran, bukan estimasi.", 0));

// ════════════════════════════════════════════════════════════════════════
const doc = new Document({
  creator: "Ahmad Abror Rozaqi Fatoni",
  title: "Catatan Koreksi Konsistensi Laporan",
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
        page: { margin: { top: 1700, bottom: 1700, left: 2270, right: 1700 } },
      },
      children,
    },
  ],
});

const outDir = path.join(__dirname, "..", "laporan");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
Packer.toBuffer(doc).then((buffer) => {
  const target = path.join(outDir, "CATATAN-KOREKSI-Laporan.docx");
  try {
    fs.writeFileSync(target, buffer);
    console.log("OK:", target);
  } catch (e) {
    const alt = path.join(outDir, "CATATAN-KOREKSI-Laporan-baru.docx");
    fs.writeFileSync(alt, buffer);
    console.log("Terkunci, disimpan sebagai:", alt);
  }
});
