/**
 * extract-pdf.js — Mengekstrak teks dari PDF proposal skripsi
 * menggunakan API kelas PDFParse, lalu menyimpannya ke berkas teks.
 */
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

const pdfPath = path.join(
  __dirname,
  "..",
  "Proposal Skripsi Ahmad Abror Rozaqi Fatoni_sudah sempro (5).pdf"
);
const outPath = path.join(__dirname, "proposal-text.txt");

(async () => {
  const buffer = fs.readFileSync(pdfPath);
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  fs.writeFileSync(outPath, result.text, "utf8");
  console.log("OK: teks tersimpan di", outPath);
  console.log("OK: panjang teks =", result.text.length, "karakter");
})().catch((err) => {
  console.error("ERROR:", err.message);
});
