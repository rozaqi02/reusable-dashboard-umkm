/**
 * Reusability Testing — RT-01 s.d. RT-07
 * Membuktikan bahwa komponen inti modul dapat digunakan pada tiga
 * aplikasi dengan domain berbeda (Cidika Travel, StepUp Shoes,
 * Laundry App) tanpa mengubah kode komponen.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import StatCard from "../../src/presentation/molecules/StatCard.jsx";
import ChartCard from "../../src/presentation/organisms/ChartCard.jsx";
import DataTable from "../../src/presentation/organisms/DataTable.jsx";
import FilterPanel from "../../src/presentation/organisms/FilterPanel.jsx";
import { SetupWizard } from "../../src/presentation/SetupWizard.jsx";

jest.mock("recharts", () => ({
  ResponsiveContainer: ({ children }) => <div>{children}</div>,
  AreaChart: ({ children }) => <div data-testid="area-chart">{children}</div>,
  BarChart: ({ children }) => <div>{children}</div>,
  PieChart: ({ children }) => <div>{children}</div>,
  Area: () => null,
  Bar: () => null,
  Pie: ({ children }) => <div>{children}</div>,
  Cell: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
}));

const chartLabels = {
  dailyTrends: "Daily Trends",
  statusDistribution: "Status Distribution",
  topPackages: "Top Items",
  revenueMetric: "Revenue",
  bookingsMetric: "Bookings",
  confirmedBookingMetric: "Confirmed",
  confirmedRevenueMetric: "Revenue",
  pendingMetric: "Pending",
};

const emptyChartData = {
  dailyTrends: [],
  statusDistribution: [],
  audienceDistribution: [],
  topPackages: [],
};

// ─── Domain A: Cidika Travel ─────────────────────────────────
const DOMAIN_A = {
  name: "Cidika Travel",
  stat: { label: "Total Booking", icon: "TrendingUp", format: "number" },
  chartLabel: "Tren Booking Harian",
  tableColumns: [
    { id: "date", label: "Tanggal", accessor: "createdAt", type: "date" },
    { id: "customer", label: "Pelanggan", accessor: "customerName" },
    { id: "total", label: "Total", accessor: "totalIDR", type: "currency" },
  ],
  tableData: [
    { id: "b1", createdAt: "2026-01-15", customerName: "Budi Santoso", totalIDR: 500000 },
    { id: "b2", createdAt: "2026-01-16", customerName: "Siti Rahayu", totalIDR: 750000 },
  ],
  filters: { statusScope: "confirmed", audience: "", daysPreset: 30, includePendingOverlay: false },
  filterLabels: {
    confirmedOnly: "Hanya Dikonfirmasi", pendingOnly: "Hanya Menunggu",
    allStatus: "Semua Status", showPendingOverlay: "Tampilkan overlay",
    allAudience: "Semua Segmen", audienceDomestic: "Domestik",
    audienceForeign: "Asing", customDate: "Custom", reset: "Reset",
    dayLabel: (n) => `${n} hari`,
  },
  wizardIssues: ["Prop 'config' (widgetConfig) belum diisi."],
};

// ─── Domain B: StepUp Shoes (Retail) ─────────────────────────
const DOMAIN_B = {
  name: "StepUp Shoes",
  stat: { label: "Total Order", icon: "DollarSign", format: "number" },
  chartLabel: "Tren Pesanan Harian",
  tableColumns: [
    { id: "date", label: "Tanggal", accessor: "createdAt", type: "date" },
    { id: "customer", label: "Pelanggan", accessor: "customerName" },
    { id: "product", label: "Produk", accessor: "productName" },
    { id: "total", label: "Total", accessor: "totalIDR", type: "currency" },
  ],
  tableData: [
    { id: "o1", createdAt: "2026-01-20", customerName: "Andi Pratama", productName: "Old Skool", totalIDR: 1798000 },
    { id: "o2", createdAt: "2026-01-21", customerName: "Dewi Lestari", productName: "Gel-Kayano 30", totalIDR: 6597000 },
  ],
  filters: { statusScope: "all", audience: "", daysPreset: 30, includePendingOverlay: false },
  filterLabels: {
    confirmedOnly: "Confirmed Only", pendingOnly: "Pending Only",
    allStatus: "All Status", showPendingOverlay: "Show pending",
    allAudience: "All Audience", audienceDomestic: "Domestic",
    audienceForeign: "Foreign", customDate: "Custom", reset: "Reset",
    dayLabel: (n) => `${n} days`,
  },
  wizardIssues: ["Prop 'table' belum diisi (nama tabel sumber data)."],
};

// ─── Domain C: Laundry App ───────────────────────────────────
const DOMAIN_C = {
  name: "Laundry App",
  stat: { label: "Total Pesanan", icon: "ShoppingBag", format: "number" },
  chartLabel: "Tren Cucian Harian",
  tableColumns: [
    { id: "date", label: "Tanggal", accessor: "createdAt", type: "date" },
    { id: "customer", label: "Pelanggan", accessor: "customerName" },
    { id: "service", label: "Layanan", accessor: "serviceName" },
    { id: "total", label: "Total", accessor: "totalIDR", type: "currency" },
  ],
  tableData: [
    { id: "l1", createdAt: "2026-01-22", customerName: "Pak Joko", serviceName: "Cuci Kering", totalIDR: 15000 },
    { id: "l2", createdAt: "2026-01-23", customerName: "Bu Nita", serviceName: "Cuci Setrika", totalIDR: 25000 },
  ],
  filters: { statusScope: "confirmed", audience: "", daysPreset: 7, includePendingOverlay: false },
  filterLabels: {
    confirmedOnly: "Selesai Only", pendingOnly: "Proses Only",
    allStatus: "Semua Status", showPendingOverlay: "Tampilkan proses",
    allAudience: "Semua", audienceDomestic: "Domestik",
    audienceForeign: "Asing", customDate: "Custom", reset: "Reset",
    dayLabel: (n) => `${n} hari`,
  },
  wizardIssues: ["Prop 'columns.date' belum diisi (kolom timestamp)."],
};

const DOMAINS = [DOMAIN_A, DOMAIN_B, DOMAIN_C];
const noop = () => {};

// ─── RT-01: StatCard ─────────────────────────────────────────
describe("RT-01: StatCard — Reusability pada 3 domain berbeda", () => {
  DOMAINS.forEach((d) => {
    test(`${d.name}: menampilkan "${d.stat.label}"`, () => {
      render(<StatCard label={d.stat.label} value={42} icon={d.stat.icon} format={d.stat.format} />);
      expect(screen.getByText(d.stat.label)).toBeTruthy();
      expect(screen.getByText("42")).toBeTruthy();
    });
  });
});

// ─── RT-02: ChartCard (dailyArea) ────────────────────────────
describe("RT-02: ChartCard (dailyArea) — Reusability pada 3 domain berbeda", () => {
  DOMAINS.forEach((d) => {
    test(`${d.name}: tren harian "${d.chartLabel}"`, () => {
      const { container } = render(
        <ChartCard
          widget={{ id: "trend", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" }}
          labels={{ ...chartLabels, dailyTrends: d.chartLabel }}
          loading={false}
          filters={{ includePendingOverlay: false, sortPkgBy: "bookings" }}
          chartData={emptyChartData}
        />
      );
      expect(container).toBeTruthy();
      expect(screen.getByText(d.chartLabel)).toBeTruthy();
    });
  });
});

// ─── RT-03: ChartCard (statusPie) ────────────────────────────
describe("RT-03: ChartCard (statusPie) — Reusability pada 3 domain berbeda", () => {
  DOMAINS.forEach((d) => {
    test(`${d.name}: distribusi status`, () => {
      const { container } = render(
        <ChartCard
          widget={{ id: "status", type: "statusPie", label: "statusDistribution", icon: "PieChart" }}
          labels={{ ...chartLabels, statusDistribution: `Status ${d.name}` }}
          loading={false}
          filters={{ includePendingOverlay: false, sortPkgBy: "bookings" }}
          chartData={emptyChartData}
        />
      );
      expect(container).toBeTruthy();
    });
  });
});

// ─── RT-04: ChartCard (topPackagesBar) ───────────────────────
describe("RT-04: ChartCard (topPackagesBar) — Reusability pada 3 domain berbeda", () => {
  DOMAINS.forEach((d) => {
    test(`${d.name}: item teratas`, () => {
      const { container } = render(
        <ChartCard
          widget={{ id: "top", type: "topPackagesBar", label: "topPackages", icon: "TrendingUp" }}
          labels={{ ...chartLabels, topPackages: `Teratas ${d.name}` }}
          loading={false}
          filters={{ includePendingOverlay: false, sortPkgBy: "bookings" }}
          chartData={emptyChartData}
        />
      );
      expect(container).toBeTruthy();
    });
  });
});

// ─── RT-05: DataTable ────────────────────────────────────────
describe("RT-05: DataTable — Reusability pada 3 domain berbeda", () => {
  DOMAINS.forEach((d) => {
    test(`${d.name}: tabel data dengan kolom domain-specific`, () => {
      const { container } = render(<DataTable columns={d.tableColumns} data={d.tableData} labels={{}} />);
      expect(container).toBeTruthy();
      expect(screen.getByText(d.tableData[0].customerName)).toBeTruthy();
    });
  });
});

// ─── RT-06: FilterPanel ──────────────────────────────────────
describe("RT-06: FilterPanel — Reusability pada 3 domain berbeda", () => {
  DOMAINS.forEach((d) => {
    test(`${d.name}: filter panel dengan label domain-specific`, () => {
      const { container } = render(
        <FilterPanel filters={d.filters} labels={d.filterLabels} onFilterChange={noop} onResetFilters={noop} />
      );
      expect(container).toBeTruthy();
      expect(screen.getByText(d.filterLabels.allStatus)).toBeTruthy();
    });
  });
});

// ─── RT-07: SetupWizard ──────────────────────────────────────
describe("RT-07: SetupWizard — Reusability pada 3 domain berbeda", () => {
  DOMAINS.forEach((d) => {
    test(`${d.name}: wizard menampilkan issues domain-specific`, () => {
      const { container } = render(<SetupWizard issues={d.wizardIssues} onDismiss={noop} />);
      expect(container).toBeTruthy();
      expect(screen.getByText(d.wizardIssues[0])).toBeTruthy();
    });
  });
});
