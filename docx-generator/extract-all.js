const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

const laporan = path.join(__dirname, "..", "laporan");
const files = ["Bab1-3.pdf", "Bab4.pdf", "Bab6.pdf", "Bab7.pdf", "DaftarPustaka.pdf", "Lampiran.pdf"];

(async () => {
  for (const f of files) {
    const buf = fs.readFileSync(path.join(laporan, f));
    const parser = new PDFParse({ data: buf });
    const result = await parser.getText();
    const outName = f.replace(".pdf", "-text.txt");
    fs.writeFileSync(path.join(__dirname, outName), result.text, "utf8");
    console.log(`OK: ${f} -> ${outName} (${result.text.length} karakter)`);
  }
})().catch(console.error);
