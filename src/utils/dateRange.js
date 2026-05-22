function startOfDayISO(date) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value.toISOString();
}

function endOfDayISO(date) {
  const value = new Date(date);
  value.setHours(23, 59, 59, 999);
  return value.toISOString();
}

export function formatYYYYMMDD(date) {
  const value = new Date(date);
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createDefaultFilters(base = {}) {
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() - 29);

  return {
    statusScope: "confirmed",
    includePendingOverlay: false,
    audience: "",
    daysPreset: 30,
    dateFrom: formatYYYYMMDD(fromDate),
    dateTo: formatYYYYMMDD(new Date()),
    sortPkgBy: "bookings",
    sortPkgDir: "desc",
    ...base,
  };
}

/** Tahun minimum yang diizinkan untuk input tanggal kustom. */
const MIN_YEAR = 2000;
/** Batas maksimum rentang hari untuk mencegah loop tak terhingga (5 tahun). */
const MAX_DAYS_WINDOW = 365 * 5;

/**
 * Memvalidasi apakah tanggal masuk akal (tahun >= MIN_YEAR dan <= tahun sekarang + 1).
 * @param {Date} date
 * @returns {boolean}
 */
function isReasonableDate(date) {
  if (!date || Number.isNaN(date.getTime())) return false;
  const year = date.getFullYear();
  return year >= MIN_YEAR && year <= new Date().getFullYear() + 1;
}

export function resolveDateRange({ daysPreset, dateFrom, dateTo }) {
  if (Number(daysPreset) > 0) {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - (Number(daysPreset) - 1));
    const toDate = new Date();
    return {
      fromISO: startOfDayISO(fromDate),
      toISO: endOfDayISO(toDate),
      daysWindow: Number(daysPreset),
    };
  }

  const fallbackFrom = new Date(Date.now() - 29 * 24 * 60 * 60 * 1000);
  const fallbackTo = new Date();

  let from = dateFrom ? new Date(dateFrom) : fallbackFrom;
  let to = dateTo ? new Date(dateTo) : fallbackTo;

  // Jika tanggal tidak masuk akal (misal tahun 0202), gunakan fallback
  if (!isReasonableDate(from)) from = fallbackFrom;
  if (!isReasonableDate(to)) to = fallbackTo;

  if (from.getTime() > to.getTime()) {
    const swap = from;
    from = to;
    to = swap;
  }

  const fromISO = startOfDayISO(from);
  const toISO = endOfDayISO(to);
  const diffMs = new Date(toISO).getTime() - new Date(fromISO).getTime();
  // Cap daysWindow agar tidak pernah melebihi MAX_DAYS_WINDOW
  const daysWindow = Math.min(
    MAX_DAYS_WINDOW,
    Math.max(1, Math.round(diffMs / 86400000) + 1)
  );

  return { fromISO, toISO, daysWindow };
}
