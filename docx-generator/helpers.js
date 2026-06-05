/**
 * helpers.js — Komponen pembentuk dokumen .docx dengan format akademik
 * Politeknik Negeri Malang (Times New Roman 12pt, justify, 1.5 spacing,
 * code listing berbingkai, penomoran Kode Program & Tabel).
 */
const {
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
  ShadingType,
  TableLayoutType,
} = require("docx");

const FONT = "Times New Roman";
const CODE_FONT = "Consolas";
const COLOR_TEXT = "000000";
const CODE_BG = "F2F2F2";
const BORDER_COLOR = "808080";

/**
 * Lebar area konten (twips). A4 = 21 cm; margin kiri 4 cm, kanan 3 cm.
 * Sisa = 14 cm. 1 cm ≈ 567 twips → 14 × 567 = 7938 twips.
 */
const CONTENT_WIDTH = 7938;

/** Judul Bab (Heading 1) — "BAB V IMPLEMENTASI" */
function chapterTitle(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 240 },
    children: [
      new TextRun({ text, bold: true, font: FONT, size: 28, color: COLOR_TEXT }),
    ],
  });
}

/** Sub-bab level 2 — "5.1 Lingkungan Implementasi" */
function heading2(number, text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    keepNext: true,
    children: [
      new TextRun({ text: `${number}\t${text}`, bold: true, font: FONT, size: 24, color: COLOR_TEXT }),
    ],
  });
}

/** Sub-bab level 3 — "5.2.1 Atoms" */
function heading3(number, text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 180, after: 100 },
    keepNext: true,
    children: [
      new TextRun({ text: `${number}\t${text}`, bold: true, font: FONT, size: 24, color: COLOR_TEXT }),
    ],
  });
}

/** Paragraf tubuh — justify, 1.5 spacing, TANPA indentasi baris pertama
 *  (indentasi diatur manual di Google Docs setelah import agar tidak konflik)
 */
function paragraph(text, { firstLineIndent = false } = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 360, after: 120 },
    indent: undefined, // tidak ada indentasi — diatur di Google Docs
    children: [new TextRun({ text, font: FONT, size: 24, color: COLOR_TEXT })],
  });
}

/**
 * Paragraf tubuh dengan campuran teks normal & tebal.
 * runs: array of { text, bold?, italics? }
 */
function richParagraph(runs, { firstLineIndent = false } = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 360, after: 120 },
    indent: undefined,
    children: runs.map(
      (r) =>
        new TextRun({
          text: r.text,
          bold: !!r.bold,
          italics: !!r.italics,
          font: FONT,
          size: 24,
          color: COLOR_TEXT,
        })
    ),
  });
}

/** Caption Kode Program (di atas listing) — "Kode Program 5.1 Judul"
 *  Dipertahankan agar tidak error saat dipanggil dari generate.js lama,
 *  tapi di generate.js baru fungsi ini tidak digunakan (kode inline saja).
 */
function codeCaption(number, title) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
    keepNext: true,
    children: [
      new TextRun({ text: `Kode Program ${number} `, bold: true, font: FONT, size: 22, color: COLOR_TEXT }),
      new TextRun({ text: title, font: FONT, size: 22, color: COLOR_TEXT }),
    ],
  });
}

/**
 * Keterangan kode inline (italic, rata kiri, sebelum listing).
 * Contoh: "(Sumber: src/presentation/atoms/Button.jsx)"
 * Ini menggantikan codeCaption agar format sesuai gaya Bab 5 mahasiswa
 * — kode langsung tanpa nomor caption terpisah.
 */
function codeSource(sourceFile) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 80, after: 40 },
    keepNext: true,
    children: [
      new TextRun({
        text: `(Sumber: ${sourceFile})`,
        italics: true,
        font: FONT,
        size: 20,
        color: "606060",
      }),
    ],
  });
}

/**
 * Listing kode berbingkai. Setiap baris jadi satu paragraf monospace
 * di dalam satu sel tabel 1x1 dengan border & shading abu-abu.
 */
function codeListing(code) {
  const lines = code.replace(/\t/g, "    ").split("\n");
  const codeParagraphs = lines.map(
    (line) =>
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { line: 240, after: 0 },
        children: [
          new TextRun({
            text: line.length ? line : " ",
            font: CODE_FONT,
            size: 18, // 9pt
            color: COLOR_TEXT,
          }),
        ],
      })
  );

  const cell = new TableCell({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    shading: { type: ShadingType.CLEAR, fill: CODE_BG, color: "auto" },
    children: codeParagraphs,
  });

  const border = { style: BorderStyle.SINGLE, size: 6, color: BORDER_COLOR };

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH],
    layout: TableLayoutType.FIXED,
    borders: {
      top: border,
      bottom: border,
      left: border,
      right: border,
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({ children: [cell] })],
  });
}

/** Spacer setelah listing supaya tidak menempel paragraf berikutnya */
function spacer() {
  return new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "" })] });
}

/** Caption Tabel (di atas tabel) — "Tabel 5.1 Judul" */
function tableCaption(number, title) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
    keepNext: true,
    children: [
      new TextRun({ text: `Tabel ${number} `, bold: true, font: FONT, size: 22, color: COLOR_TEXT }),
      new TextRun({ text: title, font: FONT, size: 22, color: COLOR_TEXT }),
    ],
  });
}

function cellText(text, { bold = false, align = AlignmentType.LEFT, size = 20, width } = {}) {
  return new TableCell({
    width: width ? { size: width, type: WidthType.DXA } : undefined,
    margins: { top: 40, bottom: 40, left: 80, right: 80 },
    children: [
      new Paragraph({
        alignment: align,
        spacing: { line: 240, after: 0 },
        children: [new TextRun({ text: String(text), bold, font: FONT, size, color: COLOR_TEXT })],
      }),
    ],
  });
}

/**
 * Membangun tabel data dengan layout FIXED dan lebar kolom eksplisit (DXA)
 * agar tidak menyempit/rusak saat dibuka di Google Docs.
 * headers: array of string
 * rows: array of array of string
 * widths: array of percentages (wajib, jumlah harus = 100)
 */
function dataTable(headers, rows, widths) {
  // Konversi persentase ke lebar absolut (twips) berdasarkan lebar konten.
  const pct = widths && widths.length === headers.length
    ? widths
    : headers.map(() => Math.round(100 / headers.length));
  const colWidths = pct.map((p) => Math.round((p / 100) * CONTENT_WIDTH));

  const border = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map(
      (h, i) =>
        new TableCell({
          width: { size: colWidths[i], type: WidthType.DXA },
          shading: { type: ShadingType.CLEAR, fill: "D9D9D9", color: "auto" },
          margins: { top: 40, bottom: 40, left: 80, right: 80 },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { line: 240, after: 0 },
              children: [new TextRun({ text: h, bold: true, font: FONT, size: 20, color: COLOR_TEXT })],
            }),
          ],
        })
    ),
  });

  const dataRows = rows.map(
    (cols) =>
      new TableRow({
        children: cols.map((c, i) =>
          cellText(c, {
            align: i === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
            width: colWidths[i],
          })
        ),
      })
  );

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: colWidths,
    layout: TableLayoutType.FIXED,
    borders: {
      top: border,
      bottom: border,
      left: border,
      right: border,
      insideHorizontal: border,
      insideVertical: border,
    },
    rows: [headerRow, ...dataRows],
  });
}

module.exports = {
  FONT,
  chapterTitle,
  heading2,
  heading3,
  paragraph,
  richParagraph,
  codeCaption,
  codeSource,
  codeListing,
  spacer,
  tableCaption,
  dataTable,
};
