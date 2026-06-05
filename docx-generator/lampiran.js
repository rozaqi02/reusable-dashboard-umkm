/**
 * lampiran.js — Membangun Lampiran A (Source Code Komponen Inti) sebagai .docx
 * dengan source code AKTUAL dari folder src/, menggantikan listing lama
 * pada laporan yang masih memakai nama file usang (StatCardWidget,
 * ChartCardWidget, RecentTableWidget, iconRegistry).
 */
const fs = require("fs");
const path = require("path");
const { Document, Packer } = require("docx");
const H = require("./helpers");

const children = [];
const push = (...items) => items.forEach((i) => children.push(i));

/**
 * Membaca file sumber dan mengembalikan isinya sebagai string.
 * Tab dinormalisasi agar rapi pada listing.
 */
function readSrc(relPath) {
  const full = path.join(__dirname, "..", "src", relPath);
  return fs.readFileSync(full, "utf8").replace(/\r\n/g, "\n").trimEnd();
}

/** Menambahkan satu entri lampiran: sub-judul + keterangan sumber + listing. */
function entry(number, title, relPath, description) {
  push(H.heading3(number, title));
  if (description) push(H.paragraph(description));
  push(H.codeSource(`src/${relPath}`));
  push(H.codeListing(readSrc(relPath)));
  push(H.spacer());
}

// ════════════════════════════════════════════════════════════════════════
push(H.chapterTitle("LAMPIRAN A\nSOURCE CODE KOMPONEN INTI MODUL"));
push(
  H.paragraph(
    "Lampiran ini memuat source code aktual komponen inti modul reusable dashboard sebagaimana terdapat pada repository proyek. Kode disusun mengikuti hierarki Atomic Design (atoms, molecules, organisms), diikuti custom hooks, dan fungsi utilitas. Listing diambil langsung dari folder src/ sehingga konsisten dengan implementasi yang diuji pada Bab V.",
    { firstLineIndent: true }
  )
);

// ── A.1 Atoms ────────────────────────────────────────────────────────────
push(H.heading2("A.1", "Atoms"));
entry("A.1.1", "Button.jsx", "presentation/atoms/Button.jsx",
  "Komponen tombol aksi dengan varian primary, secondary, dan ghost.");
entry("A.1.2", "Badge.jsx", "presentation/atoms/Badge.jsx",
  "Komponen label status berwarna dengan pemetaan status ke kelas warna.");
entry("A.1.3", "Typography.jsx", "presentation/atoms/Typography.jsx",
  "Komponen teks dengan hierarki tipografi.");
entry("A.1.4", "Icon.jsx", "presentation/atoms/Icon.jsx",
  "Komponen ikon berbasis Lucide React dengan registry pattern dan fungsi resolveIcon.");
entry("A.1.5", "SkeletonLoader.jsx", "presentation/atoms/SkeletonLoader.jsx",
  "Komponen placeholder animasi saat data dimuat.");
entry("A.1.6", "Input.jsx", "presentation/atoms/Input.jsx",
  "Komponen field masukan teks dengan label opsional.");

// ── A.2 Molecules ────────────────────────────────────────────────────────
push(H.heading2("A.2", "Molecules"));
entry("A.2.1", "StatCard.jsx", "presentation/molecules/StatCard.jsx",
  "Kartu ringkasan metrik (kombinasi Icon dan Typography).");
entry("A.2.2", "SearchBar.jsx", "presentation/molecules/SearchBar.jsx",
  "Bilah pencarian (kombinasi Input dan Icon).");
entry("A.2.3", "ChartHeader.jsx", "presentation/molecules/ChartHeader.jsx",
  "Header kartu grafik (kombinasi Typography dan Icon).");

// ── A.3 Organisms ────────────────────────────────────────────────────────
push(H.heading2("A.3", "Organisms"));
entry("A.3.1", "DataTable.jsx", "presentation/organisms/DataTable.jsx",
  "Tabel data interaktif dengan pencarian, pengurutan, paginasi, dan format kolom otomatis.");
entry("A.3.2", "ChartCard.jsx", "presentation/organisms/ChartCard.jsx",
  "Kartu grafik dengan strategy pattern untuk area, pie, dan bar chart.");

// ── A.4 Page ─────────────────────────────────────────────────────────────
push(H.heading2("A.4", "Page Layer"));
entry("A.4.1", "ReusableDashboardView.jsx", "presentation/ReusableDashboardView.jsx",
  "Komponen halaman yang mengintegrasikan seluruh komponen Atomic Design menjadi dashboard lengkap.");

// ── A.5 Hooks ────────────────────────────────────────────────────────────
push(H.heading2("A.5", "Custom Hooks"));
entry("A.5.1", "useReusableDashboard.js", "hooks/useReusableDashboard.js",
  "Hook orchestrator yang mengelola state filter, pemuatan data, dan integrasi live update.");
entry("A.5.2", "useRealtimeUpdate.js", "hooks/useRealtimeUpdate.js",
  "Hook subscription Supabase Realtime dengan mekanisme debounce.");

// ── A.6 Utils ────────────────────────────────────────────────────────────
push(H.heading2("A.6", "Utility Functions"));
entry("A.6.1", "formatters.js", "utils/formatters.js",
  "Fungsi pemformatan mata uang, tanggal, dan pemendekan ID.");
entry("A.6.2", "dateRange.js", "utils/dateRange.js",
  "Fungsi pemrosesan rentang tanggal (preset dan kustom) dengan validasi.");

// ════════════════════════════════════════════════════════════════════════
const doc = new Document({
  creator: "Ahmad Abror Rozaqi Fatoni",
  title: "Lampiran A - Source Code Komponen Inti",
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
  const target = path.join(outDir, "LAMPIRAN-A-SourceCode.docx");
  try {
    fs.writeFileSync(target, buffer);
    console.log("OK:", target);
  } catch (e) {
    const alt = path.join(outDir, "LAMPIRAN-A-SourceCode-baru.docx");
    fs.writeFileSync(alt, buffer);
    console.log("Terkunci, disimpan sebagai:", alt);
  }
});
