import React from "react";
import PropTypes from "prop-types";
import Button from "../atoms/Button.jsx";
import DateRangeFilter from "../molecules/DateRangeFilter.jsx";

const STATUS_OPTIONS  = ["confirmed", "pending", "all"];
const AUDIENCE_OPTIONS = ["", "domestic", "foreign"];
const DAY_PRESETS     = [7, 30, 90, 0];
const SORT_BY_OPTIONS = ["bookings", "revenue"];
const SORT_DIR_OPTIONS = ["desc", "asc"];

export default function FilterPanel({ filters, labels, onFilterChange, onResetFilters, className = "" }) {
  return (
    <div className={["rdb-filter-panel", className].filter(Boolean).join(" ")}>
      {/* Row 1 */}
      <div className="rdb-filter-row">
        <select className="rdb-select" value={filters.statusScope}
          onChange={e => onFilterChange("statusScope", e.target.value)}>
          {STATUS_OPTIONS.map(s => (
            <option key={s} value={s}>
              {s === "confirmed" ? labels.confirmedOnly : s === "pending" ? labels.pendingOnly : labels.allStatus}
            </option>
          ))}
        </select>

        <label className="rdb-filter-overlay-label">
          <input type="checkbox" checked={filters.includePendingOverlay}
            onChange={e => onFilterChange("includePendingOverlay", e.target.checked)} />
          <span className="rdb-body">{labels.showPendingOverlay}</span>
        </label>

        <select className="rdb-select" value={filters.audience}
          onChange={e => onFilterChange("audience", e.target.value)}>
          {AUDIENCE_OPTIONS.map(a => (
            <option key={a || "all"} value={a}>
              {a === "domestic" ? labels.audienceDomestic : a === "foreign" ? labels.audienceForeign : labels.allAudience}
            </option>
          ))}
        </select>

        <select className="rdb-select" value={String(filters.daysPreset)}
          onChange={e => onFilterChange("daysPreset", Number(e.target.value))}>
          {DAY_PRESETS.map(d => (
            <option key={String(d)} value={String(d)}>
              {d === 0 ? labels.customDate : labels.dayLabel(d)}
            </option>
          ))}
        </select>

        <DateRangeFilter
          dateFrom={filters.dateFrom || ""}
          dateTo={filters.dateTo || ""}
          onRangeChange={({ dateFrom, dateTo }) => {
            if (dateFrom !== filters.dateFrom) onFilterChange("dateFrom", dateFrom);
            if (dateTo !== filters.dateTo)     onFilterChange("dateTo", dateTo);
          }}
          disabled={filters.daysPreset !== 0}
          className="rdb-filter-date"
        />
      </div>

      {/* Row 2 */}
      <div className="rdb-filter-actions">
        <Button variant="secondary" size="sm" onClick={onResetFilters}>{labels.reset}</Button>
        <div className="rdb-filter-sort">
          <span className="rdb-caption">{labels.topSort}:</span>
          <select className="rdb-select" style={{ width: "auto" }} value={filters.sortPkgBy}
            onChange={e => onFilterChange("sortPkgBy", e.target.value)}>
            {SORT_BY_OPTIONS.map(s => (
              <option key={s} value={s}>{s === "bookings" ? labels.sortBookings : labels.sortRevenue}</option>
            ))}
          </select>
          <select className="rdb-select" style={{ width: "auto" }} value={filters.sortPkgDir}
            onChange={e => onFilterChange("sortPkgDir", e.target.value)}>
            {SORT_DIR_OPTIONS.map(d => (
              <option key={d} value={d}>{d === "desc" ? labels.sortDesc : labels.sortAsc}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

FilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  labels: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onResetFilters: PropTypes.func.isRequired,
  className: PropTypes.string,
};
