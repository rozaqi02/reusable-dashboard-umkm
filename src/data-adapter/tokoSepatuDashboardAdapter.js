/**
 * tokoSepatuDashboardAdapter — Data-adapter layer untuk studi kasus
 * Toko Sepatu Online (domain retail/e-commerce).
 *
 * Adapter ini membuktikan bahwa modul reusable dashboard dapat digunakan
 * pada domain bisnis yang berbeda dari Cidika Travel hanya dengan
 * mengganti adapter, tanpa mengubah komponen inti.
 *
 * Struktur data Supabase Toko Sepatu yang diharapkan:
 * - Tabel `orders`      : id, created_at, total_amount, status, customer_id
 * - Tabel `products`    : id, name, brand, category, price_idr, stock
 * - Tabel `customers`   : id, name, email, phone, city
 * - Tabel `order_items` : id, order_id, product_id, qty, price_idr, subtotal
 */

import { shortId } from "../utils/formatters.js";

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

function sortMapEntries(map, direction) {
  return Array.from(map.entries()).sort((a, b) =>
    direction === "asc" ? a[1] - b[1] : b[1] - a[1]
  );
}

/**
 * Membuat state kosong yang sesuai dengan kontrak data toko sepatu.
 * @returns {object} Empty dashboard data object.
 */
export function createEmptyTokoSepatuData() {
  return {
    stats: {
      bookingsConfirm: 0,
      bookingsPending: 0,
      revenueConfirm: 0,
      packages: 0,
      sections: 0,
      avgRevenue: 0,
      conversionRate: 0,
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
 * Memetakan data mentah dari Supabase Toko Sepatu ke format standar widget.
 *
 * @param {object} params
 * @param {object} params.raw        - Data mentah dari dataSource.
 * @param {object} params.filters    - State filter aktif.
 * @param {object} params.range      - Rentang tanggal { fromISO, toISO, daysWindow }.
 * @param {string} params.dateLocale - Locale untuk format tanggal.
 * @param {object} [params.labels]   - Label i18n.
 * @returns {object} Objek data standar { stats, charts, table }.
 */
export function adaptTokoSepatuData({ raw, filters, range, dateLocale, labels }) {
  if (!raw) return createEmptyTokoSepatuData();

  const orders = raw.bookings || [];
  const recent = raw.recent || [];

  // Bangun bucket harian untuk chart tren
  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(dailyBuckets.map((b) => [b.dateKey, b]));

  const statusMap = new Map();
  const productCountMap = new Map();
  const productRevenueMap = new Map();

  let ordersConfirm = 0;
  let ordersPending = 0;
  let revenueConfirm = 0;

  // Buat lookup nama produk
  const productNameMap = new Map();
  (raw.products || []).forEach((p) => {
    productNameMap.set(p.id, p.name);
  });

  orders.forEach((row) => {
    const dayKey = String(row.created_at || "").slice(0, 10);
    const status = String(row.status || "pending").toLowerCase();
    const total = toNumber(row.total_amount);

    statusMap.set(status, (statusMap.get(status) || 0) + 1);

    const bucket = dayLookup.get(dayKey);
    if (bucket) {
      if (status === "confirmed") {
        bucket.count += 1;
        bucket.revenue += total;
      }
      if (status === "pending") {
        bucket.pendingCount += 1;
      }
    }

    if (status === "confirmed") {
      ordersConfirm += 1;
      revenueConfirm += total;

      // Hitung produk terlaris dari order_items
      const items = row.order_items || [];
      items.forEach((item) => {
        const pid = item.product_id;
        productCountMap.set(pid, (productCountMap.get(pid) || 0) + toNumber(item.qty));
        productRevenueMap.set(pid, (productRevenueMap.get(pid) || 0) + toNumber(item.subtotal));
      });
    } else if (status === "pending") {
      ordersPending += 1;
    }
  });

  // Distribusi status
  const statusDistribution = sortMapEntries(statusMap, "desc").map(
    ([status, count]) => ({
      status,
      label: labels?.formatStatusLabel ? labels.formatStatusLabel(status) : status,
      count,
    })
  );

  // Top products
  const metricMap =
    filters.sortPkgBy === "revenue" ? productRevenueMap : productCountMap;

  const topPackages = sortMapEntries(metricMap, filters.sortPkgDir || "desc")
    .slice(0, 5)
    .map(([productId, value]) => ({
      packageId: productId,
      name: productNameMap.get(productId) || shortId(productId, 6),
      value: toNumber(value),
    }));

  // Tabel recent orders
  const recentBookings = recent.map((row) => {
    const status = String(row.status || "pending").toLowerCase();
    // Ambil nama produk dari item pertama atau dari join
    const productName =
      row.product_name ||
      (row.order_items && row.order_items[0]
        ? productNameMap.get(row.order_items[0].product_id)
        : null) ||
      "-";

    return {
      id: row.id,
      createdAt: row.created_at,
      customerName: row.customer_name || "-",
      packageName: productName,
      totalIDR: toNumber(row.total_amount),
      status,
      statusLabel: labels?.formatStatusLabel ? labels.formatStatusLabel(status) : status,
    };
  });

  const avgRevenue =
    ordersConfirm > 0 ? Math.round(revenueConfirm / ordersConfirm) : 0;
  const conversionRate =
    ordersConfirm + ordersPending > 0
      ? Math.round((ordersConfirm / (ordersConfirm + ordersPending)) * 100)
      : 0;

  return {
    stats: {
      bookingsConfirm: ordersConfirm,
      bookingsPending: ordersPending,
      revenueConfirm,
      packages: toNumber(raw.staticCounts?.products),
      sections: toNumber(raw.staticCounts?.customers),
      avgRevenue,
      conversionRate,
    },
    charts: {
      dailyTrends: dailyBuckets,
      statusDistribution,
      audienceDistribution: [],
      topPackages,
    },
    table: {
      recentBookings,
    },
  };
}
