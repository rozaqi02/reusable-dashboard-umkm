export function createDashboardLabels(t) {
  const labels = {
    title: t("admin.dashboard.title", { defaultValue: "Dashboard" }),
    refresh: t("admin.dashboard.refresh", { defaultValue: "Refresh" }),
    liveUpdate: t("admin.dashboard.liveUpdate", { defaultValue: "Live update" }),
    loadFailed: t("admin.dashboard.loadFailed", {
      defaultValue: "Failed to load dashboard data.",
    }),
    retry: t("admin.dashboard.retry", { defaultValue: "Retry" }),
    confirmedOnly: t("admin.dashboard.filters.confirmedOnly", {
      defaultValue: "Confirmed only",
    }),
    pendingOnly: t("admin.dashboard.filters.pendingOnly", {
      defaultValue: "Pending only",
    }),
    allStatus: t("admin.dashboard.filters.allStatus", {
      defaultValue: "All status",
    }),
    showPendingOverlay: t("admin.dashboard.filters.showPendingOverlay", {
      defaultValue: "Show pending overlay",
    }),
    allAudience: t("admin.dashboard.filters.allAudience", {
      defaultValue: "All audience",
    }),
    audienceDomestic: t("explore.domestic", { defaultValue: "Domestic" }),
    audienceForeign: t("explore.foreign", { defaultValue: "Foreign" }),
    customDate: t("admin.dashboard.filters.customDate", {
      defaultValue: "Custom",
    }),
    reset: t("admin.dashboard.filters.reset", { defaultValue: "Reset" }),
    topSort: t("admin.dashboard.filters.topSort", {
      defaultValue: "Top packages sort",
    }),
    sortBookings: t("admin.dashboard.filters.sortBookings", {
      defaultValue: "Bookings",
    }),
    sortRevenue: t("admin.dashboard.filters.sortRevenue", {
      defaultValue: "Revenue",
    }),
    sortDesc: t("admin.dashboard.filters.sortDesc", { defaultValue: "Desc" }),
    sortAsc: t("admin.dashboard.filters.sortAsc", { defaultValue: "Asc" }),
    confirmedBookings: t("admin.dashboard.cards.confirmedBookings", {
      defaultValue: "Confirmed Bookings",
    }),
    confirmedRevenue: t("admin.dashboard.cards.confirmedRevenue", {
      defaultValue: "Revenue (Confirmed)",
    }),
    avgRevenue: t("admin.dashboard.cards.avgRevenue", {
      defaultValue: "Avg Revenue / Booking",
    }),
    conversionRate: t("admin.dashboard.cards.conversionRate", {
      defaultValue: "Conversion Rate",
    }),
    totalProducts: t("admin.dashboard.cards.totalProducts", {
      defaultValue: "Total Products",
    }),
    totalCustomers: t("admin.dashboard.cards.totalCustomers", {
      defaultValue: "Total Customers",
    }),
    dailyTrends: t("admin.dashboard.sections.dailyTrends", {
      defaultValue: "Daily Trends",
    }),
    statusDistribution: t("admin.dashboard.sections.statusDistribution", {
      defaultValue: "Status Distribution",
    }),
    audienceDistribution: t("admin.dashboard.sections.audienceDistribution", {
      defaultValue: "Audience Distribution",
    }),
    topPackages: t("admin.dashboard.sections.topPackages", {
      defaultValue: "Top Packages",
    }),
    recentBookings: t("admin.dashboard.sections.recentBookings", {
      defaultValue: "Recent Bookings",
    }),
    date: t("admin.dashboard.table.date", { defaultValue: "Date" }),
    customer: t("admin.dashboard.table.customer", { defaultValue: "Customer" }),
    package: t("admin.dashboard.table.package", { defaultValue: "Package" }),
    audience: t("admin.dashboard.table.audience", { defaultValue: "Audience" }),
    total: t("admin.dashboard.table.total", { defaultValue: "Total" }),
    status: t("admin.dashboard.table.status", { defaultValue: "Status" }),
    noRecentBookings: t("admin.dashboard.emptyRecent", {
      defaultValue: "No recent bookings",
    }),
    bookingsMetric: t("admin.dashboard.metrics.bookings", {
      defaultValue: "Bookings",
    }),
    revenueMetric: t("admin.dashboard.metrics.revenue", {
      defaultValue: "Revenue",
    }),
    pendingMetric: t("admin.dashboard.metrics.pendingBookings", {
      defaultValue: "Bookings (Pending)",
    }),
    confirmedBookingMetric: t("admin.dashboard.metrics.confirmedBookings", {
      defaultValue: "Bookings (Confirmed)",
    }),
    confirmedRevenueMetric: t("admin.dashboard.metrics.confirmedRevenue", {
      defaultValue: "Revenue (Confirmed)",
    }),
    unknownAudience: t("admin.dashboard.filters.unknownAudience", {
      defaultValue: "Unknown",
    }),
  };

  labels.dayLabel = (count) =>
    t("admin.dashboard.filters.dayWindow", {
      count,
      defaultValue: "{{count}} days",
    });

  labels.formatStatusLabel = (status) => {
    const normalized = String(status || "pending").toLowerCase();
    const defaultValue =
      normalized.charAt(0).toUpperCase() + normalized.slice(1);

    return t(`admin.dashboard.status.${normalized}`, { defaultValue });
  };

  labels.formatAudienceLabel = (value) => {
    if (value === "domestic") return labels.audienceDomestic;
    if (value === "foreign") return labels.audienceForeign;
    return labels.unknownAudience;
  };

  return labels;
}
