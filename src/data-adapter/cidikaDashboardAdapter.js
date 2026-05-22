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

function createPackageTitleResolver(packageLocales, languageCode) {
  const byPackage = new Map();

  packageLocales.forEach((row) => {
    if (!row.package_id) return;
    const current = byPackage.get(row.package_id) || {};
    byPackage.set(row.package_id, {
      ...current,
      [row.lang]: row.title,
    });
  });

  return (packageId) => {
    if (!packageId) return "-";
    const labels = byPackage.get(packageId);
    if (!labels) return shortId(packageId, 6);
    return (
      labels[languageCode] ||
      labels.en ||
      labels.id ||
      Object.values(labels).find(Boolean) ||
      shortId(packageId, 6)
    );
  };
}

function sortMapEntries(map, direction) {
  return Array.from(map.entries()).sort((a, b) =>
    direction === "asc" ? a[1] - b[1] : b[1] - a[1]
  );
}

export function createEmptyDashboardData() {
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

export function adaptCidikaDashboardData({
  raw,
  filters,
  range,
  dateLocale,
  languageCode,
  labels,
}) {
  if (!raw) return createEmptyDashboardData();

  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(
    dailyBuckets.map((bucket) => [bucket.dateKey, bucket])
  );

  const statusMap = new Map();
  const audienceMap = new Map();
  const packageCountMap = new Map();
  const packageRevenueMap = new Map();
  const getPackageTitle = createPackageTitleResolver(
    raw.packageLocales || [],
    languageCode
  );

  let bookingsConfirm = 0;
  let bookingsPending = 0;
  let revenueConfirm = 0;

  (raw.bookings || []).forEach((row) => {
    const dayKey = String(row.created_at || "").slice(0, 10);
    const status = String(row.status || "pending").toLowerCase();
    const total = toNumber(row.total_idr);
    const audience = row.audience || "unknown";

    statusMap.set(status, (statusMap.get(status) || 0) + 1);
    audienceMap.set(audience, (audienceMap.get(audience) || 0) + 1);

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
      bookingsConfirm += 1;
      revenueConfirm += total;
      packageCountMap.set(
        row.package_id,
        (packageCountMap.get(row.package_id) || 0) + 1
      );
      packageRevenueMap.set(
        row.package_id,
        (packageRevenueMap.get(row.package_id) || 0) + total
      );
    } else if (status === "pending") {
      bookingsPending += 1;
    }
  });

  const statusDistribution = sortMapEntries(statusMap, "desc").map(
    ([status, count]) => ({
      status,
      label: labels.formatStatusLabel(status),
      count,
    })
  );

  const audienceDistribution = sortMapEntries(audienceMap, "desc").map(
    ([audience, count]) => ({
      audience,
      label: labels.formatAudienceLabel(audience),
      count,
    })
  );

  const metricMap =
    filters.sortPkgBy === "revenue" ? packageRevenueMap : packageCountMap;

  const topPackages = sortMapEntries(metricMap, filters.sortPkgDir)
    .slice(0, 5)
    .map(([packageId, value]) => ({
      packageId,
      name: getPackageTitle(packageId),
      value: toNumber(value),
    }));

  const recentBookings = (raw.recent || []).map((row) => {
    const status = String(row.status || "pending").toLowerCase();
    return {
      id: row.id,
      createdAt: row.created_at,
      customerName: row.customer_name || "-",
      packageName: getPackageTitle(row.package_id),
      audienceLabel: labels.formatAudienceLabel(row.audience),
      totalIDR: toNumber(row.total_idr),
      status,
      statusLabel: labels.formatStatusLabel(status),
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
      packages: toNumber(raw.staticCounts?.packages),
      sections: toNumber(raw.staticCounts?.sections),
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
