/**
 * adapterHelpers — Fungsi utilitas bersama yang digunakan oleh semua data-adapter.
 * Diekstrak dari adapter individu untuk menghindari duplikasi kode (prinsip DRY).
 */

/**
 * Mengkonversi nilai apapun ke angka yang valid.
 * Mengembalikan 0 jika nilai tidak valid atau bukan angka finite.
 *
 * @param {*} value - Nilai yang akan dikonversi.
 * @returns {number} Angka finite, atau 0 jika tidak valid.
 */
export function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Membangun array bucket harian untuk chart tren.
 * Setiap bucket berisi dateKey, label terformat, dan counter awal (0).
 *
 * @param {number} daysWindow - Jumlah hari dalam rentang.
 * @param {string} fromISO - Tanggal awal dalam format ISO.
 * @param {string} dateLocale - Locale untuk format tanggal (misal: "id-ID").
 * @returns {Array<{dateKey: string, label: string, count: number, revenue: number, pendingCount: number}>}
 */
export function buildDayBuckets(daysWindow, fromISO, dateLocale) {
  const start = new Date(fromISO);
  return Array.from({ length: daysWindow }).map((_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return {
      dateKey: day.toISOString().slice(0, 10),
      label: day.toLocaleDateString(dateLocale, {
        day: "2-digit",
        month: "short",
      }),
      count: 0,
      revenue: 0,
      pendingCount: 0,
    };
  });
}

/**
 * Mengurutkan entri Map berdasarkan nilai numerik.
 *
 * @param {Map} map - Map yang akan diurutkan.
 * @param {"asc"|"desc"} direction - Arah pengurutan.
 * @returns {Array<[string, number]>} Array entri terurut.
 */
export function sortMapEntries(map, direction) {
  return Array.from(map.entries()).sort((a, b) =>
    direction === "asc" ? a[1] - b[1] : b[1] - a[1]
  );
}
