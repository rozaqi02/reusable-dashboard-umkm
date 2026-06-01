import React from "react";
import PropTypes from "prop-types";
import Button from "../atoms/Button.jsx";
import Input from "../atoms/Input.jsx";
import Typography from "../atoms/Typography.jsx";
import DateRangeFilter from "../molecules/DateRangeFilter.jsx";

/**
 * FilterPanel — Organism panel filter yang menggabungkan DateRangeFilter
 * dan komponen filter lainnya (status, audience, sorting).
 *
 * @param {object} props
 * @param {object} props.filters - State filter saat ini.
 * @param {object} props.labels - Objek label i18n.
 * @param {Function} props.onFilterChange - Callback saat filter berubah (field, value).
 * @param {Function} props.onResetFilters - Callback saat filter di-reset.
 * @param {string} [props.className=""] - ClassName tambahan.
 */

const STATUS_OPTIONS = ["confirmed", "pending", "all"];
const AUDIENCE_OPTIONS = ["", "domestic", "foreign"];
const DAY_PRESETS = [7, 30, 90, 0];
const SORT_BY_OPTIONS = ["bookings", "revenue"];
const SORT_DIR_OPTIONS = ["desc", "asc"];

export default function FilterPanel({
  filters,
  labels,
  onFilterChange,
  onResetFilters,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {/* Row 1: Status, Pending overlay, Audience, Day preset */}
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-2">
        {/* Status Scope */}
        <select
          className="px-3 py-2 rounded-2xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
          value={filters.statusScope}
          onChange={(event) => onFilterChange("statusScope", event.target.value)}
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status === "confirmed"
                ? labels.confirmedOnly
                : status === "pending"
                  ? labels.pendingOnly
                  : labels.allStatus}
            </option>
          ))}
        </select>

        {/* Pending Overlay */}
        <label className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-slate-300 dark:border-slate-600">
          <Input
            type="checkbox"
            checked={filters.includePendingOverlay}
            onChange={(event) =>
              onFilterChange("includePendingOverlay", event.target.checked)
            }
          />
          <Typography variant="body">{labels.showPendingOverlay}</Typography>
        </label>

        {/* Audience */}
        <select
          className="px-3 py-2 rounded-2xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
          value={filters.audience}
          onChange={(event) => onFilterChange("audience", event.target.value)}
        >
          {AUDIENCE_OPTIONS.map((audience) => (
            <option key={audience || "all"} value={audience}>
              {audience === "domestic"
                ? labels.audienceDomestic
                : audience === "foreign"
                  ? labels.audienceForeign
                  : labels.allAudience}
            </option>
          ))}
        </select>

        {/* Day Preset */}
        <select
          className="px-3 py-2 rounded-2xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
          value={String(filters.daysPreset)}
          onChange={(event) =>
            onFilterChange("daysPreset", Number(event.target.value))
          }
        >
          {DAY_PRESETS.map((days) => (
            <option key={String(days)} value={String(days)}>
              {days === 0 ? labels.customDate : labels.dayLabel(days)}
            </option>
          ))}
        </select>

        {/* Date Range Filter */}
        <DateRangeFilter
          dateFrom={filters.dateFrom || ""}
          dateTo={filters.dateTo || ""}
          onRangeChange={({ dateFrom, dateTo }) => {
            if (dateFrom !== filters.dateFrom) onFilterChange("dateFrom", dateFrom);
            if (dateTo !== filters.dateTo) onFilterChange("dateTo", dateTo);
          }}
          disabled={filters.daysPreset !== 0}
          className="lg:col-span-2"
        />
      </div>

      {/* Row 2: Reset + Sort controls */}
      <div className="flex items-center justify-between">
        <Button variant="secondary" size="sm" onClick={onResetFilters}>
          {labels.reset}
        </Button>
        <div className="flex items-center gap-2">
          <Typography variant="caption">{labels.topSort}:</Typography>
          <select
            className="px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
            value={filters.sortPkgBy}
            onChange={(event) =>
              onFilterChange("sortPkgBy", event.target.value)
            }
          >
            {SORT_BY_OPTIONS.map((sortBy) => (
              <option key={sortBy} value={sortBy}>
                {sortBy === "bookings"
                  ? labels.sortBookings
                  : labels.sortRevenue}
              </option>
            ))}
          </select>
          <select
            className="px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
            value={filters.sortPkgDir}
            onChange={(event) =>
              onFilterChange("sortPkgDir", event.target.value)
            }
          >
            {SORT_DIR_OPTIONS.map((direction) => (
              <option key={direction} value={direction}>
                {direction === "desc" ? labels.sortDesc : labels.sortAsc}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

FilterPanel.propTypes = {
  /** State filter saat ini. */
  filters: PropTypes.shape({
    statusScope: PropTypes.string,
    includePendingOverlay: PropTypes.bool,
    audience: PropTypes.string,
    daysPreset: PropTypes.number,
    dateFrom: PropTypes.string,
    dateTo: PropTypes.string,
    sortPkgBy: PropTypes.string,
    sortPkgDir: PropTypes.string,
  }).isRequired,
  /** Objek label i18n. */
  labels: PropTypes.object.isRequired,
  /** Callback saat filter berubah (field, value). */
  onFilterChange: PropTypes.func.isRequired,
  /** Callback saat filter di-reset. */
  onResetFilters: PropTypes.func.isRequired,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
