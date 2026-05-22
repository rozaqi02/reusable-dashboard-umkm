export const cidikaWidgetConfig = {
  id: "cidika.travel.dashboard",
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
      },
      {
        id: "revenueConfirm",
        label: "confirmedRevenue",
        icon: "DollarSign",
        valueKey: "revenueConfirm",
        format: "currency",
      },
      {
        id: "avgRevenue",
        label: "avgRevenue",
        icon: "Users",
        valueKey: "avgRevenue",
        format: "currency",
      },
      {
        id: "conversionRate",
        label: "conversionRate",
        icon: "PieChart",
        valueKey: "conversionRate",
        format: "percent",
      },
    ],
    charts: [
      {
        id: "dailyTrends",
        type: "dailyArea",
        label: "dailyTrends",
        icon: "BarChart3",
      },
      {
        id: "statusDistribution",
        type: "statusPie",
        label: "statusDistribution",
        icon: "PieChart",
      },
      {
        id: "audienceDistribution",
        type: "audiencePie",
        label: "audienceDistribution",
        icon: "Users",
      },
      {
        id: "topPackages",
        type: "topPackagesBar",
        label: "topPackages",
        icon: "TrendingUp",
      },
    ],
    table: {
      id: "recentBookings",
      label: "recentBookings",
      icon: "Calendar",
      emptyLabel: "noRecentBookings",
      columns: [
        { id: "date", label: "date", accessor: "createdAt", type: "date" },
        { id: "customer", label: "customer", accessor: "customerName" },
        { id: "package", label: "package", accessor: "packageName" },
        { id: "audience", label: "audience", accessor: "audienceLabel" },
        { id: "total", label: "total", accessor: "totalIDR", type: "currency" },
        {
          id: "status",
          label: "status",
          accessor: "statusLabel",
          type: "statusBadge",
          statusAccessor: "status",
        },
      ],
    },
  },
};
