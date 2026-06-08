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


const COLORS = [
  "#0ea5e9",
  "#a78bfa",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#22d3ee",
];


export default function ChartCard({
  widget,
  labels,
  loading,
  filters = {},
  chartData,
  onFilterChange,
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

  const actions = widget.type === "topPackagesBar" && onFilterChange ? (
    <div className="rdb-filter-sort" style={{ display: "flex", gap: 4, alignItems: "center" }}>
      <select className="rdb-select rdb-select-sm" style={{ width: "auto" }} value={filters.sortPkgBy || "bookings"}
        onChange={e => onFilterChange("sortPkgBy", e.target.value)}>
        <option value="bookings">{labels.sortBookings}</option>
        <option value="revenue">{labels.sortRevenue}</option>
      </select>
      <select className="rdb-select rdb-select-sm" style={{ width: "auto" }} value={filters.sortPkgDir || "desc"}
        onChange={e => onFilterChange("sortPkgDir", e.target.value)}>
        <option value="desc">{labels.sortDesc}</option>
        <option value="asc">{labels.sortAsc}</option>
      </select>
    </div>
  ) : null;

  return (
    <div className={`rdb-card rdb-chart-card ${className}`}>
      <ChartHeader
        title={labels[widget.label] || widget.label}
        icon={widget.icon}
        actions={actions}
      />
      {content}
    </div>
  );
}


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
  
  widget: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    icon: PropTypes.string,
  }).isRequired,
  
  labels: PropTypes.object.isRequired,
  
  loading: PropTypes.bool,
  
  filters: PropTypes.object,
  
  chartData: PropTypes.object,
  onFilterChange: PropTypes.func,
  className: PropTypes.string,
};
