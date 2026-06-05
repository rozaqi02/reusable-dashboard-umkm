import React from "react";
import PropTypes from "prop-types";
import "./dashboard.css";
import Icon from "./atoms/Icon.jsx";
import SkeletonLoader from "./atoms/SkeletonLoader.jsx";
import Button from "./atoms/Button.jsx";
import Badge from "./atoms/Badge.jsx";
import StatCard from "./molecules/StatCard.jsx";
import FilterPanel from "./organisms/FilterPanel.jsx";
import ChartCard from "./organisms/ChartCard.jsx";
import DataTable from "./organisms/DataTable.jsx";

export function ReusableDashboardView({
  config, labels, loading, error, filters,
  onFilterChange, onResetFilters, onRefresh,
  data, dateLocale, liveUpdateEnabled,
}) {
  return (
    <div className="rdb-view">
      <div className="rdb-view-container">

        {/* Header + Filter */}
        <div className="rdb-header-panel">
          <div className="rdb-header-top">
            <div className="rdb-header-title-group">
              <span className="rdb-h1">{labels.title}</span>
              {liveUpdateEnabled ? (
                <Badge status="success">{labels.liveUpdate}</Badge>
              ) : null}
            </div>
            <Button variant="secondary" size="sm" onClick={() => onRefresh()} title={labels.refresh}>
              <Icon name="RotateCcw" size={16} />
            </Button>
          </div>

          {error ? (
            <div className="rdb-error-banner">
              <span>{error}</span>
              <Button variant="secondary" size="sm" onClick={() => onRefresh()}>{labels.retry}</Button>
            </div>
          ) : null}

          <FilterPanel filters={filters} labels={labels}
            onFilterChange={onFilterChange} onResetFilters={onResetFilters} />
        </div>

        {/* Stat Cards */}
        <div className="rdb-stats-grid">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <SkeletonLoader key={i} style={{ height: 112 }} />
              ))
            : config.widgets.stats.map(widget => (
                <StatCard key={widget.id}
                  label={labels[widget.label] || widget.label}
                  value={data.stats[widget.valueKey]}
                  icon={widget.icon}
                  format={widget.format}
                  accentColor={widget.accentColor}
                />
              ))}
        </div>

        {/* Chart Cards */}
        <div className="rdb-charts-grid">
          {config.widgets.charts.map(widget => (
            <ChartCard key={widget.id} widget={widget} labels={labels}
              loading={loading} filters={filters} chartData={data.charts} />
          ))}
        </div>

        {/* Data Table */}
        <div className="rdb-card" style={{ padding: 16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}
            className="rdb-h3">
            <Icon name={config.widgets.table.icon} size={18} />
            {labels[config.widgets.table.label] || config.widgets.table.label}
          </div>
          {loading ? (
            <SkeletonLoader style={{ height: 192 }} />
          ) : (
            <DataTable
              columns={config.widgets.table.columns}
              data={data.table.recentBookings}
              labels={labels}
              dateLocale={dateLocale}
              emptyLabel={labels[config.widgets.table.emptyLabel] || config.widgets.table.emptyLabel}
              searchable={true}
              sortable={true}
              pageSize={10}
            />
          )}
        </div>

      </div>
    </div>
  );
}

ReusableDashboardView.propTypes = {
  config: PropTypes.object.isRequired,
  labels: PropTypes.object.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
  filters: PropTypes.object,
  onFilterChange: PropTypes.func.isRequired,
  onResetFilters: PropTypes.func.isRequired,
  onRefresh: PropTypes.func.isRequired,
  data: PropTypes.object,
  dateLocale: PropTypes.string,
  liveUpdateEnabled: PropTypes.bool,
};
