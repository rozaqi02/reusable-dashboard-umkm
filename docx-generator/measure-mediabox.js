/**
 * measure-mediabox.js — Membaca MediaBox dari raw PDF untuk mengetahui
 * ukuran kertas (point). 1 inci = 72 pt = 2.54 cm.
 * A4 = 595 x 842 pt. Letter = 612 x 792 pt.
 */
const fs = require("fs");
const path = require("path");

const PT_PER_CM = 72 / 2.54;

function findMediaBoxes(file) {
  const buf = fs.readFileSync(path.join(__dirname, "..", "laporan", file));
  const text = buf.toString("latin1");
  const regex = /MediaBox\s*\[\s*([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)\s*\]/g;
  const boxes = new Set();
  let m;
  while ((m = regex.exec(text)) !== null) {
    const w = parseFloat(m[3]) - parseFloat(m[1]);
    const h = parseFloat(m[4]) - parseFloat(m[2]);
    boxes.add(`${w} x ${h}`);
  }
  console.log(`\n=== ${file} ===`);
  if (!boxes.size) {
    console.log("MediaBox tidak ditemukan (mungkin terkompresi).");
    return;
  }
  for (const b of boxes) {
    const [w, h] = b.split(" x ").map(Number);
    let jenis = "Custom";
    if (Math.abs(w - 595) < 3 && Math.abs(h - 842) < 3) jenis = "A4";
    else if (Math.abs(w - 612) < 3 && Math.abs(h - 792) < 3) jenis = "US Letter";
    console.log(
      `MediaBox: ${w} x ${h} pt  =  ${(w / PT_PER_CM).toFixed(2)} x ${(h / PT_PER_CM).toFixed(2)} cm  -> ${jenis}`
    );
  }
}

["Bab1-3.pdf", "Bab4.pdf", "Bab5.pdf", "Bab6.pdf"].forEach(findMediaBoxes);
