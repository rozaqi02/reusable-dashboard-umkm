/**
 * Unit Test — UT-03: ChartCard
 * Memverifikasi bahwa komponen ChartCard dapat dirender
 * dengan dataset kosong atau tidak valid tanpa error.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import ChartCard from "../../src/presentation/organisms/ChartCard.jsx";

// Mock recharts to avoid canvas issues in jsdom
jest.mock("recharts", () => ({
  ResponsiveContainer: ({ children }) => <div data-testid="responsive-container">{children}</div>,
  AreaChart: ({ children }) => <div data-testid="area-chart">{children}</div>,
  BarChart: ({ children }) => <div data-testid="bar-chart">{children}</div>,
  PieChart: ({ children }) => <div data-testid="pie-chart">{children}</div>,
  Area: () => <div data-testid="area" />,
  Bar: () => <div data-testid="bar" />,
  Pie: ({ children }) => <div data-testid="pie">{children}</div>,
  Cell: () => <div data-testid="cell" />,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
}));

const MOCK_LABELS = {
  dailyTrends: "Daily Trends",
  statusDistribution: "Status Distribution",
  revenueMetric: "Revenue",
  bookingsMetric: "Bookings",
  confirmedBookingMetric: "Bookings (Confirmed)",
  confirmedRevenueMetric: "Revenue (Confirmed)",
  pendingMetric: "Bookings (Pending)",
};

const MOCK_FILTERS = {
  includePendingOverlay: false,
  sortPkgBy: "bookings",
};

describe("UT-03: ChartCard", () => {
  test("render dengan dataset kosong — menampilkan fallback tanpa error", () => {
    const { container } = render(
      <ChartCard
        widget={{ id: "dailyTrends", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" }}
        labels={MOCK_LABELS}
        loading={false}
        filters={MOCK_FILTERS}
        chartData={{ dailyTrends: [], statusDistribution: [], audienceDistribution: [], topPackages: [] }}
      />
    );
    expect(container).toBeTruthy();
    expect(screen.getByText("Daily Trends")).toBeTruthy();
  });

  test("render statusPie dengan data kosong", () => {
    const { container } = render(
      <ChartCard
        widget={{ id: "statusPie", type: "statusPie", label: "statusDistribution", icon: "PieChart" }}
        labels={MOCK_LABELS}
        loading={false}
        filters={MOCK_FILTERS}
        chartData={{ dailyTrends: [], statusDistribution: [], audienceDistribution: [], topPackages: [] }}
      />
    );
    expect(container).toBeTruthy();
  });

  test("render topPackagesBar dengan data kosong", () => {
    const { container } = render(
      <ChartCard
        widget={{ id: "topPkg", type: "topPackagesBar", label: "dailyTrends", icon: "TrendingUp" }}
        labels={MOCK_LABELS}
        loading={false}
        filters={MOCK_FILTERS}
        chartData={{ dailyTrends: [], statusDistribution: [], audienceDistribution: [], topPackages: [] }}
      />
    );
    expect(container).toBeTruthy();
  });

  test("render loading state — menampilkan skeleton", () => {
    const { container } = render(
      <ChartCard
        widget={{ id: "test", type: "dailyArea", label: "dailyTrends", icon: "BarChart3" }}
        labels={MOCK_LABELS}
        loading={true}
        filters={MOCK_FILTERS}
        chartData={{ dailyTrends: [], statusDistribution: [], audienceDistribution: [], topPackages: [] }}
      />
    );
    expect(container.querySelector('[role="status"]')).toBeTruthy();
  });

  test("render tipe tidak dikenal — menampilkan pesan unsupported", () => {
    render(
      <ChartCard
        widget={{ id: "unknown", type: "unknownType", label: "dailyTrends", icon: "BarChart3" }}
        labels={MOCK_LABELS}
        loading={false}
        filters={MOCK_FILTERS}
        chartData={{ dailyTrends: [], statusDistribution: [], audienceDistribution: [], topPackages: [] }}
      />
    );
    expect(screen.getByText("Unsupported chart type.")).toBeTruthy();
  });
});
