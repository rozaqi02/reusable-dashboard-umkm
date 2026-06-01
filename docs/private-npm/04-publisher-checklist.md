# Publisher Checklist (Private npm)

## A. Setup Awal

1. Buat repository baru, disarankan: `reusable-dashboard-umkm`.
2. Gunakan nama package scoped:
   - `@rozaqi02/reusable-dashboard` (direkomendasikan).
3. Pastikan `package.json` berisi:
   - `publishConfig.access = "restricted"`.
   - `files` hanya `dist` dan dokumen penting.

## B. Build Dan Rilis

1. Build library:
```bash
npm run build
```
2. Naikkan versi:
```bash
npm run release:patch
```
3. Publish private package:
```bash
npm publish --access restricted
```

## C. Manajemen Akses Buyer

1. Tambahkan buyer ke organisasi/team npm.
2. Berikan hak baca package.
3. Kirim dokumentasi `Buyer Integration Guide`.

## D. Good Practice Untuk Skripsi

1. Simpan changelog per rilis.
2. Cantumkan tabel kompatibilitas versi.
3. Sertakan 2 contoh implementasi:
   - Cidika Travel.
   - Dummy UMKM non-travel.
