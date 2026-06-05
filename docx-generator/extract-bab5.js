/**
 * extract-bab5.js — Mengekstrak teks dari Bab5.pdf (laporan akhir versi mahasiswa)
 * agar dapat dibaca dan dijadikan acuan penyusunan ulang Bab 5.
 */
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

const pdfPath = path.join(__dirname, "..", "laporan", "Bab5.pdf");
const outPath = path.join(__dirname, "bab5-text.txt");

(async () => {
  const buffer = fs.readFileSync(pdfPath);
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  fs.writeFileSync(outPath, result.text, "utf8");
  console.log("OK: teks tersimpan di", outPath);
  console.log("OK: panjang teks =", result.text.length, "karakter");
})().catch((err) => console.error("ERROR:", err.message));
