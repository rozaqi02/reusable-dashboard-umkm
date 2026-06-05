/**
 * extract-laporan.js — Mengekstrak teks dari file .docx laporan lengkap
 * menggunakan unzip + parse document.xml untuk mendapatkan teks bersih.
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const docxPath = path.join(__dirname, "..", "laporan",
  "Laporan Skripsi Ahmad Abror Rozaqi Fatoni.docx");
const tmpDir = path.join(__dirname, "_laporan_tmp");
const outPath = path.join(__dirname, "laporan-full-text.txt");

if (fs.existsSync(tmpDir)) fs.rmSync(tmpDir, { recursive: true, force: true });
fs.mkdirSync(tmpDir);

const zipCopy = path.join(tmpDir, "laporan.zip");
fs.copyFileSync(docxPath, zipCopy);
execSync(
  `powershell -NoProfile -Command "Expand-Archive -Path '${zipCopy}' -DestinationPath '${tmpDir}' -Force"`
);

const xml = fs.readFileSync(path.join(tmpDir, "word", "document.xml"), "utf8");

// Ekstrak teks dari tag <w:t>
const texts = [];
const regex = /<w:t[^>]*>([^<]*)<\/w:t>/g;
let m;
while ((m = regex.exec(xml)) !== null) {
  texts.push(m[1]);
}

// Gabungkan teks dengan mendeteksi paragraph break <w:p>
// Strategi sederhana: split by </w:p> baru gabung per paragraf
const paraRegex = /<w:p[ >].*?<\/w:p>/gs;
const paras = [];
let pm;
while ((pm = paraRegex.exec(xml)) !== null) {
  const tRegex = /<w:t[^>]*>([^<]*)<\/w:t>/g;
  const words = [];
  let tm;
  while ((tm = tRegex.exec(pm[0])) !== null) {
    if (tm[1].trim()) words.push(tm[1]);
  }
  if (words.length) paras.push(words.join(""));
}

const fullText = paras.join("\n");
fs.writeFileSync(outPath, fullText, "utf8");
console.log(`OK: ${paras.length} paragraf diekstrak`);
console.log(`OK: ${fullText.length} karakter`);
console.log(`OK: tersimpan di ${outPath}`);

fs.rmSync(tmpDir, { recursive: true, force: true });
