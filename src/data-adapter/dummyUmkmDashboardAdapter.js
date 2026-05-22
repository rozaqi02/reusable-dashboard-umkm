/**
 * dummyUmkmDashboardAdapter — Data-adapter layer untuk studi kasus
 * aplikasi dummy UMKM non-travel (penjualan produk).
 *
 * Adapter ini membuktikan bahwa modul reusable dashboard dapat digunakan
 * pada domain bisnis yang berbeda dari Cidika Travel hanya dengan
 * mengganti adapter, tanpa mengubah komponen inti.
 *
 * Struktur data Supabase dummy UMKM yang diharapkan:
 * - Tabel `orders`   : id, created_at, total_amount, status, customer_name, product_id
 * - Tabel `products` : id, name
 * - Tabel `customers`: id, name
 */

function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function buildDayBuckets(daysWindow, fromISO, dateLocale) {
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
 * Membuat state kosong yang sesuai dengan kontrak data dummy UMKM.
 * Dipanggil oleh useReusableDashboard sebagai initial state dan saat error.
 *
 * @returns {object} Empty dashboard data object.
 */
export function createEmptyDummyUmkmData() {
  return {
    stats: {
      bookingsConfirm: 0,
      revenueConfirm: 0,
      totalProducts: 0,
      totalCustomers: 0,
    },
    charts: {
      dailyTrends: [],
      statusDistribution: [],
      audienceDistribution: [],
      topPackages: [],
    },
    table: {
      recentBookings: [],
    },
  };
}

/**
 * Memetakan data mentah dari Supabase dummy UMKM ke format standar widget.
 *
 * Format `raw` yang diharapkan dari dataSource:
 * ```
 * {
 *   bookings: Array<{ id, created_at, total_amount, status, customer_name, product_id }>,
 *   recent:   Array<{ id, created_at, customer_name, total_amount, status, product_id }>,
 *   staticCounts: { packages: number, sections: number }  // opsional
 * }
 * ```
 *
 * @param {object} params
 * @param {object} params.raw        - Data mentah dari dataSource.
 * @param {object} params.filters    - State filter aktif.
 * @param {object} params.range      - Rentang tanggal { fromISO, toISO, daysWindow }.
 * @param {string} params.dateLocale - Locale untuk format tanggal (misal: "id-ID").
 * @param {object} [params.labels]   - Label i18n (opsional, untuk format status).
 * @returns {object} Objek data standar { stats, charts, table }.
 */
export function adaptDummyUmkmData({ raw, filters, range, dateLocale, labels }) {
  if (!raw) return createEmptyDummyUmkmData();

  const orders = raw.bookings || [];
  const recent = raw.recent || [];

  // Bangun bucket harian untuk chart tren
  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(dailyBuckets.map((b) => [b.dateKey, b]));

  const statusMap = new Map();
  let totalOrders = 0;
  let totalRevenue = 0;

  orders.forEach((row) => {
    const dayKey = String(row.created_at || "").slice(0, 10);
    const status = String(row.status || "pending").toLowerCase();
    const amount = toNumber(row.total_amount);

    statusMap.set(status, (statusMap.get(status) || 0) + 1);

    const bucket = dayLookup.get(dayKey);
    if (bucket) {
      if (status === "confirmed") {
        bucket.count += 1;
        bucket.revenue += amount;
      }
      if (status === "pending") {
        bucket.pendingCount += 1;
      }
    }

    if (status === "confirmed") {
      totalOrders += 1;
      totalRevenue += amount;
    }
  });

  // Distribusi status untuk pie chart
  const statusDistribution = Array.from(statusMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([status, count]) => ({
      status,
      label: labels?.formatStatusLabel ? labels.formatStatusLabel(status) : status,
      count,
    }));

  // Tabel recent orders — field mapping ke kontrak standar
  const recentBookings = recent.map((row) => {
    const status = String(row.status || "pending").toLowerCase();
    return {
      id: row.id,
      createdAt: row.created_at,
      customerName: row.customer_name || "-",
      packageName: row.product_name || row.product_id || "-",
      totalIDR: toNumber(row.total_amount),
      status,
      statusLabel: labels?.formatStatusLabel ? labels.formatStatusLabel(status) : status,
    };
  });

  return {
    stats: {
      bookingsConfirm: totalOrders,
      revenueConfirm: totalRevenue,
      totalProducts: toNumber(raw.staticCounts?.packages),
      totalCustomers: toNumber(raw.staticCounts?.sections),
    },
    charts: {
      dailyTrends: dailyBuckets,
      statusDistribution,
      audienceDistribution: [],
      topPackages: [],
    },
    table: {
      recentBookings,
    },
  };
}
