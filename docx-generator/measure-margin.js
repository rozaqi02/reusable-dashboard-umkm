/**
 * measure-margin.js — Mengukur ukuran halaman dan margin (dalam cm) dari PDF
 * dengan menganalisis dimensi halaman dan kotak batas (bounding box) teks.
 * Tujuan: mengetahui margin asli Bab 1-3 agar bab lain bisa disamakan.
 */
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

const PT_PER_CM = 72 / 2.54; // 1 inci = 2.54 cm = 72 pt

async function measure(file, label) {
  const buf = fs.readFileSync(path.join(__dirname, "..", "laporan", file));
  const parser = new PDFParse({ data: buf });
  // getText mengembalikan info per halaman termasuk item posisi bila tersedia
  const result = await parser.getText();

  // Ambil dimensi halaman dari metadata pages bila ada
  const pages = result.pages || [];
  if (!pages.length) {
    console.log(`[${label}] Tidak ada data halaman terstruktur.`);
    return;
  }

  // Gunakan halaman tengah (lewati cover/judul) untuk margin konten normal
  const idx = Math.min(pages.length - 1, Math.floor(pages.length / 2));
  const page = pages[idx];

  const w = page.width || (page.viewport && page.viewport.width);
  const h = page.height || (page.viewport && page.viewport.height);

  // Kumpulkan posisi teks
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const items = page.items || page.textContent || [];
  for (const it of items) {
    const x = it.x ?? (it.transform ? it.transform[4] : undefined);
    const y = it.y ?? (it.transform ? it.transform[5] : undefined);
    const wItem = it.width || 0;
    if (typeof x === "number") {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x + wItem);
    }
    if (typeof y === "number") {
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  }

  console.log(`\n=== ${label} (${file}) — halaman #${idx + 1} dari ${pages.length} ===`);
  if (w && h) {
    console.log(`Ukuran halaman : ${(w / PT_PER_CM).toFixed(2)} x ${(h / PT_PER_CM).toFixed(2)} cm  (A4 = 21.0 x 29.7)`);
  } else {
    console.log("Ukuran halaman : tidak terbaca");
  }
  if (minX !== Infinity && w) {
    console.log(`Margin kiri    : ${(minX / PT_PER_CM).toFixed(2)} cm`);
    console.log(`Margin kanan   : ${((w - maxX) / PT_PER_CM).toFixed(2)} cm`);
    console.log(`Lebar konten   : ${((maxX - minX) / PT_PER_CM).toFixed(2)} cm`);
  } else {
    console.log("Posisi teks    : tidak tersedia pada API ini.");
  }
}

(async () => {
  await measure("Bab1-3.pdf", "BAB 1-3 (acuan benar)");
  await measure("Bab4.pdf", "BAB 4 (versi lama)");
  await measure("Bab5.pdf", "BAB 5 (versi lama)");
})().catch((e) => console.error("ERROR:", e.message));
