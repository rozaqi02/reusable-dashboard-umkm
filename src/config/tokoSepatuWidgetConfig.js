
export const tokoSepatuWidgetConfig = {
  id: "toko.sepatu.dashboard",
  defaultFilters: {
    statusScope: "all",
    includePendingOverlay: false,
    audience: "",
    daysPreset: 30,
    sortPkgBy: "revenue",
    sortPkgDir: "desc",
  },
  widgets: {
    stats: [
      {
        id: "totalOrders",
        label: "confirmedBookings",
        icon: "TrendingUp",
        valueKey: "bookingsConfirm",
        format: "number",
        accentColor: "sky",
      },
      {
        id: "totalRevenue",
        label: "confirmedRevenue",
        icon: "DollarSign",
        valueKey: "revenueConfirm",
        format: "currency",
        accentColor: "green",
      },
      {
        id: "avgOrderValue",
        label: "avgRevenue",
        icon: "BarChart3",
        valueKey: "avgRevenue",
        format: "currency",
        accentColor: "violet",
      },
      {
        id: "totalProducts",
        label: "totalProducts",
        icon: "PieChart",
        valueKey: "packages",
        format: "number",
        accentColor: "orange",
      },
    ],
    charts: [
      {
        id: "dailyOrderTrends",
        type: "dailyArea",
        label: "dailyTrends",
        icon: "BarChart3",
      },
      {
        id: "orderStatusDistribution",
        type: "statusPie",
        label: "statusDistribution",
        icon: "PieChart",
      },
      {
        id: "topProducts",
        type: "topPackagesBar",
        label: "topPackages",
        icon: "TrendingUp",
      },
    ],
    table: {
      id: "recentOrders",
      label: "recentBookings",
      icon: "Calendar",
      emptyLabel: "noRecentBookings",
      columns: [
        { id: "date", label: "date", accessor: "createdAt", type: "date" },
        { id: "customer", label: "customer", accessor: "customerName" },
        { id: "product", label: "package", accessor: "packageName" },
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
