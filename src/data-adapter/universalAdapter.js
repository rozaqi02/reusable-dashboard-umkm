/**
 * universalAdapter — Adapter generik untuk SEMUA domain transaksional.
 *
 * Mengubah data kanonik dari universalSupabaseSource menjadi struktur
 * { stats, charts, table } yang dipahami ReusableDashboardView.
 *
 * Data kanonik per baris (lihat universalSupabaseSource.normalize):
 *   { id, created_at, status, total_idr, item, customer_name, audience }
 *
 * Konsep status:
 *   - confirmedValue : nilai status yang dihitung sebagai "berhasil" (mis. "confirmed", "paid", "selesai").
 *   - pendingValue   : nilai status yang dihitung sebagai "menunggu" (mis. "pending", "unpaid").
 * Keduanya dibandingkan case-insensitive.
 */

import { toNumber, buildDayBuckets, sortMapEntries } from "../utils/adapterHelpers.js";

export function createEmptyUniversalData() {
  return {
    stats: {
      bookingsConfirm: 0,
      bookingsPending: 0,
      revenueConfirm: 0,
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

export function adaptUniversalData({
  raw,
  filters = {},
  range,
  dateLocale = "id-ID",
  labels = {},
  options = {},
}) {
  if (!raw) return createEmptyUniversalData();

  const confirmedValue = String(options.confirmedValue || "confirmed").toLowerCase();
  const pendingValue = String(options.pendingValue || "pending").toLowerCase();

  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(dailyBuckets.map((bucket) => [bucket.dateKey, bucket]));

  const statusMap = new Map();
  const audienceMap = new Map();
  const itemCountMap = new Map();
  const itemRevenueMap = new Map();

  let bookingsConfirm = 0;
  let bookingsPending = 0;
  let revenueConfirm = 0;

  const safeStatusLabel =
    typeof labels.formatStatusLabel === "function"
      ? labels.formatStatusLabel
      : (s) => String(s);
  const safeAudienceLabel =
    typeof labels.formatAudienceLabel === "function"
      ? labels.formatAudienceLabel
      : (a) => String(a);

  (raw.bookings || []).forEach((row) => {
    const dayKey = String(row.created_at || "").slice(0, 10);
    const status = String(row.status || pendingValue).toLowerCase();
    const total = toNumber(row.total_idr);
    const audience = row.audience || "unknown";
    const item = row.item || "-";

    statusMap.set(status, (statusMap.get(status) || 0) + 1);
    audienceMap.set(audience, (audienceMap.get(audience) || 0) + 1);

    const bucket = dayLookup.get(dayKey);
    if (bucket) {
      if (status === confirmedValue) {
        bucket.count += 1;
        bucket.revenue += total;
      }
      if (status === pendingValue) {
        bucket.pendingCount += 1;
      }
    }

    if (status === confirmedValue) {
      bookingsConfirm += 1;
      revenueConfirm += total;
      itemCountMap.set(item, (itemCountMap.get(item) || 0) + 1);
      itemRevenueMap.set(item, (itemRevenueMap.get(item) || 0) + total);
    } else if (status === pendingValue) {
      bookingsPending += 1;
    }
  });

  const statusDistribution = sortMapEntries(statusMap, "desc").map(
    ([status, count]) => ({
      status,
      label: safeStatusLabel(status),
      count,
    })
  );

  const audienceDistribution = sortMapEntries(audienceMap, "desc").map(
    ([audience, count]) => ({
      audience,
      label: safeAudienceLabel(audience),
      count,
    })
  );

  const metricMap =
    filters.sortPkgBy === "revenue" ? itemRevenueMap : itemCountMap;

  const topPackages = sortMapEntries(metricMap, filters.sortPkgDir || "desc")
    .slice(0, 5)
    .map(([item, value]) => ({
      packageId: item,
      name: item,
      value: toNumber(value),
    }));

  const recentBookings = (raw.recent || []).map((row) => {
    const status = String(row.status || pendingValue).toLowerCase();
    return {
      id: row.id,
      createdAt: row.created_at,
      customerName: row.customer_name || "-",
      packageName: row.item || "-",
      audienceLabel: safeAudienceLabel(row.audience),
      totalIDR: toNumber(row.total_idr),
      status,
      statusLabel: safeStatusLabel(status),
    };
  });

  const avgRevenue =
    bookingsConfirm > 0 ? Math.round(revenueConfirm / bookingsConfirm) : 0;
  const conversionRate =
    bookingsConfirm + bookingsPending > 0
      ? Math.round((bookingsConfirm / (bookingsConfirm + bookingsPending)) * 100)
      : 0;

  return {
    stats: {
      bookingsConfirm,
      bookingsPending,
      revenueConfirm,
      avgRevenue,
      conversionRate,
    },
    charts: {
      dailyTrends: dailyBuckets,
      statusDistribution,
      audienceDistribution,
      topPackages,
    },
    table: {
      recentBookings,
    },
  };
}
