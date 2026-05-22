import React from "react";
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
import { formatIDR } from "../../utils/formatters.js";
import { resolveIcon } from "../iconRegistry.js";

const COLORS = [
  "#0ea5e9",
  "#a78bfa",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#22d3ee",
];

function TooltipCurrency({ valueLabel, value }) {
  return [`Rp ${formatIDR(value)}`, valueLabel];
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
              ? TooltipCurrency({ valueLabel: labels.revenueMetric, value })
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
            <Cell key={`${index}-${data[index].label}`} fill={COLORS[index % COLORS.length]} />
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
          name={sortPkgBy === "revenue" ? labels.revenueMetric : labels.bookingsMetric}
          fill="#10b981"
          radius={[4, 4, 4, 4]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function ChartCardWidget({
  widget,
  labels,
  loading,
  filters,
  chartData,
  skeleton,
}) {
  const Icon = resolveIcon(widget.icon);

  const content = (() => {
    if (loading) return skeleton;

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

    return <div className="text-sm text-slate-500">Unsupported chart type.</div>;
  })();

  return (
    <div className="card p-4">
      <h2 className="font-semibold mb-2 flex items-center gap-2">
        <Icon size={18} /> {labels[widget.label] || widget.label}
      </h2>
      {content}
    </div>
  );
}
