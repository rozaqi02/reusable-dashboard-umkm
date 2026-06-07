

import { toNumber, buildDayBuckets } from "../utils/adapterHelpers.js";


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


export function adaptDummyUmkmData({ raw, filters, range, dateLocale, labels }) {
  if (!raw) return createEmptyDummyUmkmData();

  const orders = raw.bookings || [];
  const recent = raw.recent || [];

  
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

  
  const statusDistribution = Array.from(statusMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([status, count]) => ({
      status,
      label: labels?.formatStatusLabel ? labels.formatStatusLabel(status) : status,
      count,
    }));

  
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
