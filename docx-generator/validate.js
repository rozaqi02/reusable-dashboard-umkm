/**
 * validate.js — Memvalidasi bahwa file .docx hasil generate memiliki:
 * 1. Tabel dengan tblLayout fixed dan gridCol berlebar eksplisit (DXA),
 *    yang merupakan kunci agar tabel tidak menyempit di Google Docs.
 * 2. Jumlah tabel & paragraf yang masuk akal.
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const docxPath = process.argv[2] ||
  path.join(__dirname, "..", "laporan", "BAB-V-Implementasi-FIX.docx");

// .docx adalah arsip zip; document.xml ada di word/document.xml
// Gunakan modul 'docx' tidak menyediakan reader, jadi kita pakai unzip sederhana via PowerShell Expand-Archive
const tmpDir = path.join(__dirname, "_unzip_tmp");
if (fs.existsSync(tmpDir)) fs.rmSync(tmpDir, { recursive: true, force: true });
fs.mkdirSync(tmpDir);

const zipCopy = path.join(tmpDir, "doc.zip");
fs.copyFileSync(docxPath, zipCopy);
execSync(
  `powershell -NoProfile -Command "Expand-Archive -Path '${zipCopy}' -DestinationPath '${tmpDir}' -Force"`
);

const xml = fs.readFileSync(path.join(tmpDir, "word", "document.xml"), "utf8");

const tblCount = (xml.match(/<w:tbl>/g) || []).length;
const fixedLayout = (xml.match(/w:tblLayout w:type="fixed"/g) || []).length;
const gridCols = (xml.match(/<w:gridCol /g) || []).length;
const paraCount = (xml.match(/<w:p>/g) || []).length + (xml.match(/<w:p /g) || []).length;

console.log("=== Validasi", path.basename(docxPath), "===");
console.log("Jumlah tabel (<w:tbl>)        :", tblCount);
console.log("Tabel layout FIXED            :", fixedLayout);
console.log("Total kolom grid (<w:gridCol>):", gridCols);
console.log("Perkiraan jumlah paragraf     :", paraCount);
console.log(
  fixedLayout === tblCount && gridCols > 0
    ? "STATUS: OK — semua tabel fixed-layout & punya lebar kolom eksplisit."
    : "STATUS: PERIKSA — ada tabel tanpa fixed-layout/gridCol."
);

fs.rmSync(tmpDir, { recursive: true, force: true });
