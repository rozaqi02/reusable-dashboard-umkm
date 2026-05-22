/**
 * Reusability Testing — RT-01, RT-02, RT-03
 * Membuktikan bahwa komponen inti modul dapat digunakan pada dua
 * aplikasi dengan domain berbeda tanpa mengubah kode komponen.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import StatCard from "../../src/presentation/molecules/StatCard.jsx";
import DataTable from "../../src/presentation/organisms/DataTable.jsx";
import ChartCard from "../../src/presentation/organisms/ChartCard.jsx";

// Mock recharts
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

// ─── Konfigurasi Aplikasi A: Cidika Travel ────────────────────────────────
const APP_A_STAT_CONFIG = {
  label: "Total Booking",
  icon: "TrendingUp",
  format: "number",
};

const APP_A_TABLE_COLUMNS = [
  { id: "date", label: "Date", accessor: "createdAt", type: "date" },
  { id: "customer", label: "Customer", accessor: "customerName" },
  { id: "total", label: "Total", accessor: "totalIDR", type: "currency" },
];

const APP_A_TABLE_DATA = [
  { id: "b1", createdAt: "2026-01-15", customerName: "Budi", totalIDR: 500000 },
  { id: "b2", createdAt: "2026-01-16", customerName: "Siti", totalIDR: 750000 },
];

// ─── Konfigurasi Aplikasi B: Dummy UMKM (Toko Online) ─────────────────────
const APP_B_STAT_CONFIG = {
  label: "Total Order",
  icon: "DollarSign",
  format: "number",
};

const APP_B_TABLE_COLUMNS = [
  { id: "date", label: "Tanggal", accessor: "orderDate", type: "date" },
  { id: "product", label: "Produk", accessor: "productName" },
  { id: "qty", label: "Qty", accessor: "quantity" },
  { id: "total", label: "Subtotal", accessor: "subtotal", type: "currency" },
];

const APP_B_TABLE_DATA = [
  { id: "o1", orderDate: "2026-01-20", productName: "Kopi Arabica 250g", quantity: 2, subtotal: 120000 },
  { id: "o2", orderDate: "2026-01-21", productName: "Teh Hijau 100g", quantity: 5, subtotal: 75000 },
];

// ─── Tests ─────────────────────────────────────────────────────────────────
describe("RT-01: StatCard — Reusability pada domain berbeda", () => {
  test("Aplikasi A: menampilkan total booking Cidika Travel", () => {
    render(
      <StatCard
        label={APP_A_STAT_CONFIG.label}
        value={42}
        icon={APP_A_STAT_CONFIG.icon}
        format={APP_A_STAT_CONFIG.format}
      />
    );
    expect(screen.getByText("Total Booking")).toBeTruthy();
    expect(screen.getByText("42")).toBeTruthy();
  });

  test("Aplikasi B: menampilkan total order UMKM — tanpa ubah komponen", () => {
    render(
      <StatCard
        label={APP_B_STAT_CONFIG.label}
        value={128}
        icon={APP_B_STAT_CONFIG.icon}
        format={APP_B_STAT_CONFIG.format}
      />
    );
    expect(screen.getByText("Total Order")).toBeTruthy();
    expect(screen.getByText("128")).toBeTruthy();
  });
});

describe("RT-02: ChartCard — Reusability pada domain berbeda", () => {
  const chartLabels = {
    dailyTrends: "Daily Trends",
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

  test("Aplikasi A: tren booking harian Cidika Travel", () => {
    const { container } = render(
      <ChartCard
        widget={{ id: "trendA", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" }}
        labels={chartLabels}
        loading={false}
        filters={{ includePendingOverlay: false, sortPkgBy: "bookings" }}
        chartData={emptyChartData}
      />
    );
    expect(container).toBeTruthy();
  });

  test("Aplikasi B: tren pendapatan UMKM — tanpa ubah komponen", () => {
    const { container } = render(
      <ChartCard
        widget={{ id: "trendB", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" }}
        labels={{ ...chartLabels, dailyTrends: "Tren Pendapatan" }}
        loading={false}
        filters={{ includePendingOverlay: false, sortPkgBy: "revenue" }}
        chartData={emptyChartData}
      />
    );
    expect(container).toBeTruthy();
    expect(screen.getByText("Tren Pendapatan")).toBeTruthy();
  });
});

describe("RT-03: DataTable — Reusability pada domain berbeda", () => {
  test("Aplikasi A: recent bookings Cidika Travel", () => {
    render(
      <DataTable
        columns={APP_A_TABLE_COLUMNS}
        data={APP_A_TABLE_DATA}
        labels={{ Date: "Date", Customer: "Customer", Total: "Total" }}
      />
    );
    expect(screen.getByText("Budi")).toBeTruthy();
    expect(screen.getByText("Siti")).toBeTruthy();
  });

  test("Aplikasi B: recent orders UMKM — perubahan hanya pada columns dan data", () => {
    render(
      <DataTable
        columns={APP_B_TABLE_COLUMNS}
        data={APP_B_TABLE_DATA}
        labels={{ Tanggal: "Tanggal", Produk: "Produk", Qty: "Qty", Subtotal: "Subtotal" }}
      />
    );
    expect(screen.getByText("Kopi Arabica 250g")).toBeTruthy();
    expect(screen.getByText("Teh Hijau 100g")).toBeTruthy();
  });
});
