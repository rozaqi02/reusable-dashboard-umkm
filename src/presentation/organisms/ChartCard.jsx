import React from "react";
import PropTypes from "prop-types";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartHeader from "../molecules/ChartHeader.jsx";
import SkeletonLoader from "../atoms/SkeletonLoader.jsx";
import { formatIDR } from "../../utils/formatters.js";

/**
 * Palet warna default untuk grafik.
 * @type {string[]}
 */
const COLORS = [
  "#0ea5e9",
  "#a78bfa",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#22d3ee",
];

/**
 * ChartCard — Organism kartu grafik yang mengintegrasikan ChartHeader
 * dengan area visualisasi. Mendukung tipe grafik area, pie, dan bar.
 *
 * @param {object} props
 * @param {object} props.widget - Konfigurasi widget chart.
 * @param {object} props.labels - Objek label i18n.
 * @param {boolean} props.loading - Apakah sedang loading.
 * @param {object} props.filters - State filter dashboard.
 * @param {object} props.chartData - Data untuk semua jenis chart.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function ChartCard({
  widget,
  labels,
  loading,
  filters,
  chartData,
  className = "",
}) {
  const content = (() => {
    if (loading) return <SkeletonLoader style={{ height: 256 }} />;

    if (widget.type === "dailyArea") {
      return renderDailyArea(labels, filters, chartData.dailyTrends);
    }
    if (widget.type === "statusPie") {
      return renderPie(chartData.statusDistribution);
    }
    if (widget.type === "audiencePie") {
      return renderPie(chartData.audienceDistribution);
    }
    if (widget.type === "topPackagesBar") {
      return renderTopPackages(chartData.topPackages, labels, filters.sortPkgBy);
    }

    return <div className="rdb-muted">Unsupported chart type.</div>;
  })();

  return (
    <div className={`rdb-card rdb-chart-card ${className}`}>
      <ChartHeader
        title={labels[widget.label] || widget.label}
        icon={widget.icon}
      />
      {content}
    </div>
  );
}

/**
 * Merender grafik area harian (daily area chart).
 * @param {object} labels - Label i18n.
 * @param {object} filters - Filter dashboard.
 * @param {Array} dailyData - Data daily trends.
 * @returns {React.ReactElement} Komponen AreaChart.
 */
function renderDailyArea(labels, filters, dailyData = []) {
  return (
    <ResponsiveContainer width="100%" height={256}>
      <AreaChart data={dailyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip
          formatter={(value, name) =>
            name === "revenue"
              ? [`Rp ${formatIDR(value)}`, labels.revenueMetric]
              : [value, labels.bookingsMetric]
          }
        />
        <Legend />
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="count"
          name={labels.confirmedBookingMetric}
          stroke="#0ea5e9"
          fill="#0ea5e9"
          fillOpacity={0.3}
        />
        <Area
          yAxisId="right"
          type="monotone"
          dataKey="revenue"
          name={labels.confirmedRevenueMetric}
          stroke="#a78bfa"
          fill="#a78bfa"
          fillOpacity={0.3}
        />
        {filters.includePendingOverlay ? (
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="pendingCount"
            name={labels.pendingMetric}
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.1}
            strokeDasharray="4 4"
          />
        ) : null}
      </AreaChart>
    </ResponsiveContainer>
  );
}

/**
 * Merender diagram lingkaran (Pie/Donut Chart).
 * @param {Array} data - Data distribusi.
 * @returns {React.ReactElement} Komponen PieChart.
 */
function renderPie(data = []) {
  return (
    <ResponsiveContainer width="100%" height={256}>
      <PieChart>
        <Pie
          data={data}
          dataKey="count"
          nameKey="label"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
        >
          {data.map((_, index) => (
            <Cell
              key={`${index}-${data[index].label}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

/**
 * Merender grafik batang (Bar Chart) untuk paket teratas.
 * @param {Array} data - Data top packages.
 * @param {object} labels - Label i18n.
 * @param {string} sortPkgBy - Metrik pengurutan (bookings/revenue).
 * @returns {React.ReactElement} Komponen BarChart.
 */
function renderTopPackages(data = [], labels, sortPkgBy) {
  return (
    <ResponsiveContainer width="100%" height={256}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" allowDecimals={false} />
        <YAxis type="category" dataKey="name" width={120} />
        <Tooltip
          formatter={(value) =>
            sortPkgBy === "revenue"
              ? [`Rp ${formatIDR(value)}`, labels.revenueMetric]
              : [value, labels.bookingsMetric]
          }
        />
        <Bar
          dataKey="value"
          name={
            sortPkgBy === "revenue"
              ? labels.revenueMetric
              : labels.bookingsMetric
          }
          fill="#10b981"
          radius={[4, 4, 4, 4]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

ChartCard.propTypes = {
  /** Konfigurasi widget chart. */
  widget: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    icon: PropTypes.string,
  }).isRequired,
  /** Objek label i18n. */
  labels: PropTypes.object.isRequired,
  /** Apakah sedang loading. */
  loading: PropTypes.bool,
  /** State filter dashboard. */
  filters: PropTypes.object,
  /** Data untuk semua jenis chart. */
  chartData: PropTypes.object,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
