

import { shortId } from "../utils/formatters.js";
import { toNumber, buildDayBuckets, sortMapEntries } from "../utils/adapterHelpers.js";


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


export function adaptTokoSepatuData({ raw, filters, range, dateLocale, labels }) {
  if (!raw) return createEmptyTokoSepatuData();

  const orders = raw.bookings || [];
  const recent = raw.recent || [];

  
  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(dailyBuckets.map((b) => [b.dateKey, b]));

  const statusMap = new Map();
  const productCountMap = new Map();
  const productRevenueMap = new Map();

  let ordersConfirm = 0;
  let ordersPending = 0;
  let revenueConfirm = 0;

  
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

  
  const statusDistribution = sortMapEntries(statusMap, "desc").map(
    ([status, count]) => ({
      status,
      label: labels?.formatStatusLabel ? labels.formatStatusLabel(status) : status,
      count,
    })
  );

  
  const metricMap =
    filters.sortPkgBy === "revenue" ? productRevenueMap : productCountMap;

  const topPackages = sortMapEntries(metricMap, filters.sortPkgDir || "desc")
    .slice(0, 5)
    .map(([productId, value]) => ({
      packageId: productId,
      name: productNameMap.get(productId) || shortId(productId, 6),
      value: toNumber(value),
    }));

  
  const recentBookings = recent.map((row) => {
    const status = String(row.status || "pending").toLowerCase();
    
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
