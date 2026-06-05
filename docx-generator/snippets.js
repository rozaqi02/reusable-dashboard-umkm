/**
 * snippets.js — Potongan kode RIIL (poin penting) yang disalin dari source
 * code aktual pada folder src/. Disusun mengikuti struktur Bab 5 laporan,
 * dengan penamaan komponen yang sudah dikoreksi agar sesuai implementasi
 * terbaru (Atomic Design penuh):
 *   - StatCardWidget  -> StatCard      (molecules)
 *   - ChartCardWidget -> ChartCard     (organisms)
 *   - RecentTableWidget -> DataTable   (organisms)
 *   - iconRegistry.js -> Icon.jsx      (atoms, berisi resolveIcon)
 *   - live update inline -> useRealtimeUpdate.js (dipisah dari hook utama)
 */

// ── 5.2.1 Atoms ────────────────────────────────────────────────────────────
const SKELETON = `export default function SkeletonLoader({ className = "" }) {
  return (
    <div
      className={\`animate-pulse bg-slate-200 dark:bg-slate-700 rounded-xl \${className}\`}
      role="status"
      aria-label="Loading..."
    />
  );
}`;

const ICON = `// Icon.jsx — registry pattern: nama string -> komponen Lucide React
const ICON_REGISTRY = {
  BarChart3, Calendar, DollarSign, PieChart, RotateCcw,
  TrendingUp, TrendingDown, Users, Search, /* ... */ AlertCircle,
};

export default function Icon({ name, size = 20, className = "", ...rest }) {
  const IconComponent = ICON_REGISTRY[name] || BarChart3;
  return <IconComponent size={size} className={className} {...rest} />;
}

export function resolveIcon(name) {
  return ICON_REGISTRY[name] || BarChart3;
}`;

// ── 5.2.2 Molecules ──────────────────────────────────────────────────────
const STATCARD = `// StatCard.jsx — molecule kartu metrik (gabungan Icon + Typography)
function renderValue(format, value) {
  if (format === "currency") return \`Rp \${formatIDR(value)}\`;
  if (format === "percent")  return \`\${Number(value) || 0}%\`;
  return String(Number(value) || 0);
}

export default function StatCard({ label, value, icon = "TrendingUp",
                                   format = "number", trend = null }) {
  return (
    <div className="card p-4 flex flex-col justify-between gap-2">
      <div className="flex items-center gap-2 text-slate-500">
        <Icon name={icon} size={20} />
        <Typography variant="subheading">{label}</Typography>
      </div>
      <Typography variant="metric">{renderValue(format, value)}</Typography>
    </div>
  );
}`;

// ── 5.2.3.1 Organisms — ChartCard ──────────────────────────────────────────
const CHARTCARD = `// ChartCard.jsx — strategy pattern memilih renderer berdasarkan type
export default function ChartCard({ widget, labels, loading, filters, chartData }) {
  const content = (() => {
    if (loading) return <SkeletonLoader className="h-64" />;
    if (widget.type === "dailyArea")
      return renderDailyArea(labels, filters, chartData.dailyTrends);
    if (widget.type === "statusPie")
      return renderPie(chartData.statusDistribution);
    if (widget.type === "audiencePie")
      return renderPie(chartData.audienceDistribution);
    if (widget.type === "topPackagesBar")
      return renderTopPackages(chartData.topPackages, labels, filters.sortPkgBy);
    return <div className="text-sm text-slate-500">Unsupported chart type.</div>;
  })();

  return (
    <div className="card p-4">
      <ChartHeader title={labels[widget.label] || widget.label} icon={widget.icon} />
      {content}
    </div>
  );
}`;

const RENDER_AREA = `// renderDailyArea — Area Chart dengan dual Y-axis (booking & revenue)
function renderDailyArea(labels, filters, dailyData = []) {
  return (
    <ResponsiveContainer width="100%" height={256}>
      <AreaChart data={dailyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip formatter={(value, name) =>
          name === "revenue"
            ? [\`Rp \${formatIDR(value)}\`, labels.revenueMetric]
            : [value, labels.bookingsMetric]} />
        <Legend />
        <Area yAxisId="left" type="monotone" dataKey="count"
              name={labels.confirmedBookingMetric}
              stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
        <Area yAxisId="right" type="monotone" dataKey="revenue"
              name={labels.confirmedRevenueMetric}
              stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.3} />
        {filters.includePendingOverlay ? (
          <Area yAxisId="left" type="monotone" dataKey="pendingCount"
                name={labels.pendingMetric} stroke="#ef4444"
                fill="#ef4444" fillOpacity={0.1} strokeDasharray="4 4" />
        ) : null}
      </AreaChart>
    </ResponsiveContainer>
  );
}`;

// ── 5.2.3.2 Organisms — DataTable ──────────────────────────────────────────
const RENDER_CELL = `// DataTable.jsx — renderCell: format otomatis berdasarkan tipe kolom
function renderCell(column, row, dateLocale) {
  const value = row[column.accessor];
  if (column.type === "date")     return formatDate(value, dateLocale);
  if (column.type === "currency") return \`Rp \${formatIDR(value)}\`;
  if (column.type === "statusBadge") {
    const status = row[column.statusAccessor] || "pending";
    return <Badge status={status}>{value}</Badge>;
  }
  return value || "-";
}`;

const DATATABLE_LOGIC = `// DataTable.jsx — pencarian, pengurutan, paginasi di sisi klien (useMemo)
const filteredData = useMemo(() => {
  if (!searchQuery.trim()) return data;
  const query = searchQuery.toLowerCase();
  return data.filter((row) =>
    columns.some((col) => {
      const value = row[col.accessor];
      return value != null && String(value).toLowerCase().includes(query);
    })
  );
}, [data, searchQuery, columns]);

const sortedData = useMemo(() => {
  if (!sortField) return filteredData;
  return [...filteredData].sort((a, b) => { /* ... bandingkan nilai ... */ });
}, [filteredData, sortField, sortDirection]);

const paginatedData = useMemo(() => {
  const start = (safePage - 1) * pageSize;
  return sortedData.slice(start, start + pageSize);
}, [sortedData, safePage, pageSize]);`;

// ── 5.2.4 Widget Configuration ─────────────────────────────────────────────
const CONFIG_CIDIKA = `export const cidikaWidgetConfig = {
  id: "cidika.travel.dashboard",
  defaultFilters: { statusScope: "confirmed", includePendingOverlay: false,
                    audience: "", daysPreset: 30,
                    sortPkgBy: "bookings", sortPkgDir: "desc" },
  widgets: {
    stats: [
      { id: "bookingsConfirm", label: "confirmedBookings", icon: "TrendingUp",
        valueKey: "bookingsConfirm", format: "number" },
      { id: "revenueConfirm", label: "confirmedRevenue", icon: "DollarSign",
        valueKey: "revenueConfirm", format: "currency" },
      { id: "avgRevenue", label: "avgRevenue", icon: "Users",
        valueKey: "avgRevenue", format: "currency" },
      { id: "conversionRate", label: "conversionRate", icon: "PieChart",
        valueKey: "conversionRate", format: "percent" },
    ],
    charts: [
      { id: "dailyTrends", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" },
      { id: "statusDistribution", type: "statusPie", label: "statusDistribution", icon: "PieChart" },
      { id: "audienceDistribution", type: "audiencePie", label: "audienceDistribution", icon: "Users" },
      { id: "topPackages", type: "topPackagesBar", label: "topPackages", icon: "TrendingUp" },
    ],
    table: { id: "recentBookings", label: "recentBookings", icon: "Calendar",
      emptyLabel: "noRecentBookings",
      columns: [
        { id: "date", label: "date", accessor: "createdAt", type: "date" },
        { id: "customer", label: "customer", accessor: "customerName" },
        { id: "package", label: "package", accessor: "packageName" },
        { id: "audience", label: "audience", accessor: "audienceLabel" },
        { id: "total", label: "total", accessor: "totalIDR", type: "currency" },
        { id: "status", label: "status", accessor: "statusLabel",
          type: "statusBadge", statusAccessor: "status" },
      ] },
  },
};`;

const CONFIG_UMKM = `// Konfigurasi Aplikasi B (UMKM Retail) — cukup 4 stat, 3 chart, 5 kolom,
// tanpa mengubah komponen inti (lihat tokoSepatuWidgetConfig.js)
export const tokoSepatuWidgetConfig = {
  id: "toko.sepatu.dashboard",
  defaultFilters: { statusScope: "all", daysPreset: 30,
                    sortPkgBy: "revenue", sortPkgDir: "desc" },
  widgets: {
    stats: [
      { id: "totalOrders",  label: "confirmedBookings", icon: "TrendingUp",
        valueKey: "bookingsConfirm", format: "number" },
      { id: "totalRevenue", label: "confirmedRevenue",  icon: "DollarSign",
        valueKey: "revenueConfirm",  format: "currency" },
      // ... avgOrderValue, totalProducts
    ],
    charts: [
      { id: "dailyOrderTrends", type: "dailyArea", label: "dailyTrends" },
      { id: "orderStatusDistribution", type: "statusPie", label: "statusDistribution" },
    ],
    table: { id: "recentOrders", label: "recentBookings",
      columns: [
        { id: "date", label: "date", accessor: "createdAt", type: "date" },
        { id: "customer", label: "customer", accessor: "customerName" },
        { id: "total", label: "total", accessor: "totalIDR", type: "currency" },
      ] },
  },
};`;

// ── 5.2.5 Data Adapter ─────────────────────────────────────────────────────
const ADAPTER_MAIN = `export function adaptCidikaDashboardData({ raw, filters, range,
                                            dateLocale, languageCode, labels }) {
  if (!raw) return createEmptyDashboardData();
  const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayLookup = new Map(dailyBuckets.map((b) => [b.dateKey, b]));
  // ... proses iterasi & agregasi data ...
  return {
    stats:  { bookingsConfirm, bookingsPending, revenueConfirm,
              packages, sections, avgRevenue, conversionRate },
    charts: { dailyTrends: dailyBuckets, statusDistribution,
              audienceDistribution, topPackages },
    table:  { recentBookings },
  };
}`;

const ADAPTER_BUCKETS = `function buildDayBuckets(daysWindow, fromISO, dateLocale) {
  const start = new Date(fromISO);
  return Array.from({ length: daysWindow }).map((_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return {
      dateKey: day.toISOString().slice(0, 10),
      label: day.toLocaleDateString(dateLocale, { day: "2-digit", month: "short" }),
      count: 0, revenue: 0, pendingCount: 0,
    };
  });
}`;

const ADAPTER_AGG = `// Single-pass iteration: satu kali loop menghasilkan banyak output
(raw.bookings || []).forEach((row) => {
  const dayKey = String(row.created_at || "").slice(0, 10);
  const status = String(row.status || "pending").toLowerCase();
  const total  = toNumber(row.total_idr);

  statusMap.set(status, (statusMap.get(status) || 0) + 1);

  const bucket = dayLookup.get(dayKey);
  if (bucket && status === "confirmed") {
    bucket.count += 1;
    bucket.revenue += total;
  }
  if (status === "confirmed") { bookingsConfirm += 1; revenueConfirm += total; }
  else if (status === "pending") { bookingsPending += 1; }
});`;

// ── 5.2.6 Data Source & Live Update ─────────────────────────────────────────
const DATA_SOURCE = `export function createCidikaSupabaseSource(supabase) {
  return {
    async fetchDashboardSnapshot({ fromISO, toISO, audience, statusScope }) {
      const bookingsQuery = supabase
        .from("bookings")
        .select("id, created_at, total_idr, status, package_id, audience, customer_name")
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: true });
      if (audience) bookingsQuery.eq("audience", audience);

      // Query paralel untuk efisiensi
      const [bookingsRes, recentRes, packagesRes, sectionsRes] =
        await Promise.all([ bookingsQuery, recentQuery, /* ...count queries */ ]);
      ensureNoError(bookingsRes, "Failed to load booking rows.");
      return { bookings, recent, packageLocales, staticCounts };
    },
    subscribeLiveUpdate, // didefinisikan terpisah (lihat Kode Program berikut)
  };
}`;

const LIVE_UPDATE = `// Supabase Realtime — subscribe perubahan pada tabel terkait
subscribeLiveUpdate(onEvent) {
  const channel = supabase
    .channel("reusable-dashboard-live")
    .on("postgres_changes",
        { event: "*", schema: "public", table: "bookings" }, onEvent)
    .on("postgres_changes",
        { event: "*", schema: "public", table: "packages" }, onEvent)
    .subscribe();
  return () => { supabase.removeChannel(channel); };
}`;

const USE_REALTIME = `// useRealtimeUpdate.js — subscription + debounce 350 ms (dipisah dari hook utama)
export function useRealtimeUpdate({ dataSource, onUpdate, debounceMs = 350 }) {
  const [liveUpdateEnabled, setLiveUpdateEnabled] = useState(false);
  useEffect(() => {
    if (!dataSource?.subscribeLiveUpdate) return undefined;
    let debounceId;
    setLiveUpdateEnabled(true);
    const unsubscribe = dataSource.subscribeLiveUpdate(() => {
      clearTimeout(debounceId);
      debounceId = setTimeout(() => { onUpdate?.(); }, debounceMs);
    });
    return () => {
      clearTimeout(debounceId);
      setLiveUpdateEnabled(false);
      unsubscribe?.();
    };
  }, [dataSource, debounceMs]);
  return { liveUpdateEnabled };
}`;

const USE_DASHBOARD = `export function useReusableDashboard({ config, dataSource, adapter,
    createEmptyState, languageCode, dateLocale, labels }) {
  const [filters, setFilters] = useState(() =>
    createDefaultFilters(config?.defaultFilters));
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");
  const [data, setData]       = useState(() => createEmptyState());

  const range = useMemo(() => resolveDateRange({
    daysPreset: filters.daysPreset, dateFrom: filters.dateFrom, dateTo: filters.dateTo,
  }), [filters.daysPreset, filters.dateFrom, filters.dateTo]);

  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (!silent) { setLoading(true); setError(""); }
    try {
      const raw = await dataSource.fetchDashboardSnapshot({
        fromISO: range.fromISO, toISO: range.toISO,
        audience: filters.audience, statusScope: filters.statusScope, languageCode });
      setData(adapter({ raw, filters, range, dateLocale, languageCode, labels }));
    } catch (e) {
      if (!silent) { setError(labels.loadFailed); setData(createEmptyState()); }
    } finally { if (!silent) setLoading(false); }
  }, [dataSource, range, filters, languageCode, adapter, dateLocale, labels, createEmptyState]);

  useEffect(() => { refresh(); }, [refresh]);

  // Live update kini didelegasikan ke hook khusus useRealtimeUpdate
  const { liveUpdateEnabled } = useRealtimeUpdate({
    dataSource, onUpdate: () => refresh({ silent: true }) });

  return { filters, updateFilter, resetFilters, loading, error,
           data, refresh, range, liveUpdateEnabled };
}`;

// ── 5.2.7 Utilities ──────────────────────────────────────────────────────
const FORMATTERS = `export function formatIDR(value) {
  try {
    return (Number(value) || 0).toLocaleString("id-ID");
  } catch (_error) {
    return String(value ?? 0);
  }
}

export function formatDate(value, locale) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString(locale);
}

export function shortId(value, length = 8) {
  if (!value) return "-";
  return String(value).slice(0, length);
}`;

const DATE_RANGE = `export function resolveDateRange({ daysPreset, dateFrom, dateTo }) {
  if (Number(daysPreset) > 0) {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - (Number(daysPreset) - 1));
    return { fromISO: startOfDayISO(fromDate),
             toISO: endOfDayISO(new Date()),
             daysWindow: Number(daysPreset) };
  }
  let from = dateFrom ? new Date(dateFrom) : fallbackFrom;
  let to   = dateTo   ? new Date(dateTo)   : fallbackTo;
  if (from.getTime() > to.getTime()) { const swap = from; from = to; to = swap; }
  return { fromISO, toISO, daysWindow };
}`;

// ── 5.2.8 Pengemasan & 5.3 Integrasi ────────────────────────────────────────
const DIR_TREE = `@rozaqi02/reusable-dashboard/        # scoped private npm package
├── src/
│   ├── config/                      # Widget configurations
│   │   ├── cidikaWidgetConfig.js
│   │   └── tokoSepatuWidgetConfig.js
│   ├── data-adapter/                # Data transformation (pure functions)
│   │   ├── cidikaDashboardAdapter.js
│   │   └── tokoSepatuDashboardAdapter.js
│   ├── data-source/                 # Supabase query layer
│   │   ├── cidikaSupabaseSource.js
│   │   └── tokoSepatuSupabaseSource.js
│   ├── hooks/                       # Custom React hooks
│   │   ├── useReusableDashboard.js
│   │   └── useRealtimeUpdate.js
│   ├── presentation/                # Komponen UI (Atomic Design)
│   │   ├── atoms/        (Button, Input, Icon, Typography, Badge, SkeletonLoader)
│   │   ├── molecules/    (StatCard, SearchBar, DateRangeFilter, ChartHeader)
│   │   ├── organisms/    (DataTable, ChartCard, FilterPanel, ...)
│   │   ├── templates/    (DashboardLayout)
│   │   └── ReusableDashboardView.jsx
│   ├── utils/                       # dateRange, formatters, labels, adapterHelpers
│   └── index.js                     # Barrel export publik modul
└── package.json`;

const CLIENT_INSTALL = `# Pasang modul (scoped private npm package) beserta peer dependency
npm install @rozaqi02/reusable-dashboard
npm install react react-dom recharts @supabase/supabase-js lucide-react prop-types`;

const CLIENT_IMPORT = `// Penggunaan modul pada aplikasi mitra — impor dari paket npm
import {
  ReusableDashboardView, useReusableDashboard, createDashboardLabels,
  cidikaWidgetConfig, createCidikaSupabaseSource,
  adaptCidikaDashboardData, createEmptyDashboardData,
} from "@rozaqi02/reusable-dashboard";`;

// ── 5.4 Pengujian ───────────────────────────────────────────────────────────
const UNIT_TEST = `// UT-01: StatCard aman saat value null / undefined
test("render nilai null tanpa crash", () => {
  render(<StatCard label="Metric" value={null} format="number" />);
  expect(screen.getByText("0")).toBeTruthy();
});

// UT-05: DataTable menampilkan empty state saat data kosong
test("data kosong -> empty state", () => {
  render(<DataTable columns={COLUMNS} data={[]} labels={LABELS}
                    emptyLabel="No data available" />);
  expect(screen.getByText("No data available")).toBeTruthy();
});

// UT-10/11: ChartCard menampilkan fallback saat dataset kosong / loading
test("dataset kosong tidak error", () => {
  const { container } = render(
    <ChartCard widget={{ id: "t", type: "dailyArea", label: "dailyTrends" }}
               labels={LABELS} loading={false} filters={FILTERS}
               chartData={{ dailyTrends: [], statusDistribution: [] }} />);
  expect(container).toBeTruthy();
});`;

const REUSE_TEST = `// RT-01: StatCard dipakai dua domain, hanya beda konfigurasi
test("Aplikasi A (Cidika Travel): Total Booking", () => {
  render(<StatCard label="Total Booking" value={42} format="number" />);
  expect(screen.getByText("Total Booking")).toBeTruthy();
});
test("Aplikasi B (UMKM Retail): Total Order — komponen sama", () => {
  render(<StatCard label="Total Order" value={128} format="number" />);
  expect(screen.getByText("Total Order")).toBeTruthy();
});

// RT-03: DataTable dipakai dua domain, beda kolom & data adapter
test("Aplikasi B: recent orders — perubahan hanya kolom & data", () => {
  render(<DataTable columns={APP_B_COLUMNS} data={APP_B_DATA} labels={L_B} />);
  expect(screen.getByText("Kopi Arabica 250g")).toBeTruthy();
});`;

module.exports = {
  SKELETON, ICON, STATCARD, CHARTCARD, RENDER_AREA, RENDER_CELL, DATATABLE_LOGIC,
  CONFIG_CIDIKA, CONFIG_UMKM, ADAPTER_MAIN, ADAPTER_BUCKETS, ADAPTER_AGG,
  DATA_SOURCE, LIVE_UPDATE, USE_REALTIME, USE_DASHBOARD, FORMATTERS, DATE_RANGE,
  DIR_TREE, CLIENT_INSTALL, CLIENT_IMPORT, UNIT_TEST, REUSE_TEST,
};
