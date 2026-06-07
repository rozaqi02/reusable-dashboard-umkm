
export function createUniversalWidgetConfig(columns = {}, opts = {}) {
  const hasAudience = Boolean(columns.audience);
  const hasItem = Boolean(columns.item);
  const hasCustomer = Boolean(columns.customer);
  const hasTotal = Boolean(columns.total);

  const charts = [
    { id: "dailyTrends", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" },
    { id: "statusDistribution", type: "statusPie", label: "statusDistribution", icon: "PieChart" },
  ];
  if (hasAudience) {
    charts.push({
      id: "audienceDistribution",
      type: "audiencePie",
      label: "audienceDistribution",
      icon: "Users",
    });
  }
  if (hasItem) {
    charts.push({
      id: "topPackages",
      type: "topPackagesBar",
      label: "topPackages",
      icon: "TrendingUp",
    });
  }

  const tableColumns = [
    { id: "date", label: "date", accessor: "createdAt", type: "date" },
  ];
  if (hasCustomer) {
    tableColumns.push({ id: "customer", label: "customer", accessor: "customerName" });
  }
  if (hasItem) {
    tableColumns.push({ id: "package", label: "package", accessor: "packageName" });
  }
  if (hasAudience) {
    tableColumns.push({ id: "audience", label: "audience", accessor: "audienceLabel" });
  }
  if (hasTotal) {
    tableColumns.push({ id: "total", label: "total", accessor: "totalIDR", type: "currency" });
  }
  tableColumns.push({
    id: "status",
    label: "status",
    accessor: "statusLabel",
    type: "statusBadge",
    statusAccessor: "status",
  });

  return {
    id: opts.id || "universal.dashboard",
    defaultFilters: {
      statusScope: "confirmed",
      includePendingOverlay: false,
      audience: "",
      daysPreset: 30,
      sortPkgBy: "bookings",
      sortPkgDir: "desc",
    },
    widgets: {
      stats: [
        {
          id: "bookingsConfirm",
          label: "confirmedBookings",
          icon: "TrendingUp",
          valueKey: "bookingsConfirm",
          format: "number",
          accentColor: "blue",
        },
        {
          id: "revenueConfirm",
          label: "confirmedRevenue",
          icon: "DollarSign",
          valueKey: "revenueConfirm",
          format: "currency",
          accentColor: "green",
        },
        {
          id: "avgRevenue",
          label: "avgRevenue",
          icon: "Users",
          valueKey: "avgRevenue",
          format: "currency",
          accentColor: "violet",
        },
        {
          id: "conversionRate",
          label: "conversionRate",
          icon: "PieChart",
          valueKey: "conversionRate",
          format: "percent",
          accentColor: "orange",
        },
      ],
      charts,
      table: {
        id: "recentBookings",
        label: "recentBookings",
        icon: "Calendar",
        emptyLabel: "noRecentBookings",
        columns: tableColumns,
      },
    },
  };
}
