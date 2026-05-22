export const dummyUmkmWidgetConfig = {
  id: "dummy.umkm.dashboard",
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
        id: "orders",
        label: "confirmedBookings",
        icon: "TrendingUp",
        valueKey: "bookingsConfirm",
        format: "number",
      },
      {
        id: "revenue",
        label: "confirmedRevenue",
        icon: "DollarSign",
        valueKey: "revenueConfirm",
        format: "currency",
      },
    ],
    charts: [
      {
        id: "revenueTrend",
        type: "dailyArea",
        label: "dailyTrends",
        icon: "BarChart3",
      },
      {
        id: "recentOrderStatus",
        type: "statusPie",
        label: "statusDistribution",
        icon: "PieChart",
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
        { id: "total", label: "total", accessor: "totalIDR", type: "currency" },
      ],
    },
  },
};
