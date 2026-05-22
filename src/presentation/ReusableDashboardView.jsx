import React from "react";
import PropTypes from "prop-types";
import { resolveIcon } from "./atoms/Icon.jsx";
import SkeletonLoader from "./atoms/SkeletonLoader.jsx";
import Typography from "./atoms/Typography.jsx";
import Button from "./atoms/Button.jsx";
import Badge from "./atoms/Badge.jsx";
import StatCard from "./molecules/StatCard.jsx";
import FilterPanel from "./organisms/FilterPanel.jsx";
import ChartCard from "./organisms/ChartCard.jsx";
import DataTable from "./organisms/DataTable.jsx";

/**
 * ReusableDashboardView — Komponen halaman (Page) dashboard utama.
 * Mengintegrasikan semua komponen Atomic Design (atoms, molecules, organisms)
 * untuk merender dashboard lengkap berdasarkan konfigurasi widget.
 *
 * @param {object} props
 * @param {object} props.config - Konfigurasi widget dashboard.
 * @param {object} props.labels - Objek label i18n.
 * @param {boolean} props.loading - Status loading data.
 * @param {string} props.error - Pesan error jika ada.
 * @param {object} props.filters - State filter dashboard.
 * @param {Function} props.onFilterChange - Callback perubahan filter (field, value).
 * @param {Function} props.onResetFilters - Callback reset filter.
 * @param {Function} props.onRefresh - Callback refresh data.
 * @param {object} props.data - Data dashboard (stats, charts, table).
 * @param {string} props.dateLocale - Locale untuk format tanggal.
 * @param {boolean} props.liveUpdateEnabled - Apakah live update aktif.
 */
export function ReusableDashboardView({
  config,
  labels,
  loading,
  error,
  filters,
  onFilterChange,
  onResetFilters,
  onRefresh,
  data,
  dateLocale,
  liveUpdateEnabled,
}) {
  const RefreshIcon = resolveIcon("RotateCcw");

  return (
    <div className="container mt-3 space-y-4">
      {/* Header + Filter Panel */}
      <div>
        <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-md px-3 sm:px-4 py-2 glass shadow-smooth">
          <div className="flex flex-col gap-2">
            {/* Title Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <Typography variant="h1">{labels.title}</Typography>
                {liveUpdateEnabled ? (
                  <Badge status="success">{labels.liveUpdate}</Badge>
                ) : null}
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onRefresh()}
                title={labels.refresh}
              >
                <RefreshIcon size={16} />
              </Button>
            </div>

            {/* Error Banner */}
            {error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                <div className="flex items-center justify-between gap-3">
                  <span>{error}</span>
                  <Button variant="secondary" size="sm" onClick={() => onRefresh()}>
                    {labels.retry}
                  </Button>
                </div>
              </div>
            ) : null}

            {/* Filter Panel (Organism) */}
            <FilterPanel
              filters={filters}
              labels={labels}
              onFilterChange={onFilterChange}
              onResetFilters={onResetFilters}
            />
          </div>
        </div>
      </div>

      {/* Stat Cards (Molecules) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <SkeletonLoader key={`stat-skeleton-${index}`} className="h-28" />
            ))
          : config.widgets.stats.map((widget) => (
              <StatCard
                key={widget.id}
                label={labels[widget.label] || widget.label}
                value={data.stats[widget.valueKey]}
                icon={widget.icon}
                format={widget.format}
              />
            ))}
      </div>

      {/* Chart Cards (Organisms) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {config.widgets.charts.map((widget) => (
          <ChartCard
            key={widget.id}
            widget={widget}
            labels={labels}
            loading={loading}
            filters={filters}
            chartData={data.charts}
          />
        ))}
      </div>

      {/* Data Table (Organism) */}
      <div className="card p-4">
        <Typography variant="h3" className="flex items-center gap-2 mb-3">
          {(() => {
            const TableIcon = resolveIcon(config.widgets.table.icon);
            return <TableIcon size={18} />;
          })()}
          {labels[config.widgets.table.label] || config.widgets.table.label}
        </Typography>
        {loading ? (
          <SkeletonLoader className="h-48" />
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
  );
}

ReusableDashboardView.propTypes = {
  /** Konfigurasi widget dashboard. */
  config: PropTypes.object.isRequired,
  /** Objek label i18n. */
  labels: PropTypes.object.isRequired,
  /** Status loading data. */
  loading: PropTypes.bool,
  /** Pesan error jika ada. */
  error: PropTypes.string,
  /** State filter dashboard. */
  filters: PropTypes.object,
  /** Callback perubahan filter. */
  onFilterChange: PropTypes.func.isRequired,
  /** Callback reset filter. */
  onResetFilters: PropTypes.func.isRequired,
  /** Callback refresh data. */
  onRefresh: PropTypes.func.isRequired,
  /** Data dashboard. */
  data: PropTypes.object,
  /** Locale untuk format tanggal. */
  dateLocale: PropTypes.string,
  /** Apakah live update aktif. */
  liveUpdateEnabled: PropTypes.bool,
};
