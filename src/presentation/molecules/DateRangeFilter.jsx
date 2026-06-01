import React, { useState, useCallback } from "react";
import PropTypes from "prop-types";
import Typography from "../atoms/Typography.jsx";

/**
 * Rentang tahun yang diizinkan untuk picker.
 */
const CURRENT_YEAR = new Date().getFullYear();
const MIN_YEAR = 2020;
const MAX_YEAR = CURRENT_YEAR + 1;

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * Menghasilkan array tahun dari MIN_YEAR sampai MAX_YEAR.
 */
function getYears() {
  const years = [];
  for (let y = MAX_YEAR; y >= MIN_YEAR; y--) {
    years.push(y);
  }
  return years;
}

/**
 * Menghasilkan array hari (1–N) sesuai bulan dan tahun.
 */
function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

/**
 * Parse string "YYYY-MM-DD" ke { year, month, day }.
 * Fallback ke hari ini jika tidak valid.
 */
function parseDate(value) {
  if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split("-").map(Number);
    if (y >= MIN_YEAR && y <= MAX_YEAR && m >= 1 && m <= 12) {
      return { year: y, month: m, day: d };
    }
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

/**
 * Format { year, month, day } ke "YYYY-MM-DD".
 */
function formatDate({ year, month, day }) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/**
 * DatePicker — Komponen picker tanggal berbasis dropdown (year/month/day).
 * Menggantikan input type="date" native untuk mencegah crash akibat input tahun tidak valid.
 */
function DatePicker({ value, onChange, disabled = false, label = "" }) {
  const parsed = parseDate(value);
  const years = getYears();
  const maxDay = getDaysInMonth(parsed.year, parsed.month);

  const handleChange = useCallback(
    (field, newVal) => {
      const updated = { ...parsed, [field]: Number(newVal) };
      // Clamp day jika melebihi hari dalam bulan baru
      const maxD = getDaysInMonth(updated.year, updated.month);
      if (updated.day > maxD) updated.day = maxD;
      onChange(formatDate(updated));
    },
    [parsed, onChange]
  );

  const selectClass =
    "px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 " +
    "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 " +
    "text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 " +
    "disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="flex flex-col gap-1">
      {label ? (
        <Typography variant="caption" className="font-medium">
          {label}
        </Typography>
      ) : null}
      <div className="flex items-center gap-1">
        {/* Day */}
        <select
          className={selectClass}
          value={parsed.day}
          onChange={(e) => handleChange("day", e.target.value)}
          disabled={disabled}
          aria-label={`${label} day`}
        >
          {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
            <option key={d} value={d}>
              {String(d).padStart(2, "0")}
            </option>
          ))}
        </select>

        {/* Month */}
        <select
          className={selectClass}
          value={parsed.month}
          onChange={(e) => handleChange("month", e.target.value)}
          disabled={disabled}
          aria-label={`${label} month`}
        >
          {MONTHS.map((name, idx) => (
            <option key={idx + 1} value={idx + 1}>
              {name}
            </option>
          ))}
        </select>

        {/* Year */}
        <select
          className={selectClass}
          value={parsed.year}
          onChange={(e) => handleChange("year", e.target.value)}
          disabled={disabled}
          aria-label={`${label} year`}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

DatePicker.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  label: PropTypes.string,
};

/**
 * DateRangeFilter — Molecule dua DatePicker untuk filter rentang tanggal.
 * Menggunakan dropdown picker (bukan input type="date") untuk mencegah crash
 * akibat user mengetik tahun tidak valid secara parsial.
 *
 * @param {object} props
 * @param {string} props.dateFrom - Tanggal awal (format YYYY-MM-DD).
 * @param {string} props.dateTo - Tanggal akhir (format YYYY-MM-DD).
 * @param {Function} props.onRangeChange - Callback saat range berubah ({dateFrom, dateTo}).
 * @param {boolean} [props.disabled=false] - Apakah filter non-aktif.
 * @param {string} [props.labelFrom="From"] - Label picker tanggal awal.
 * @param {string} [props.labelTo="To"] - Label picker tanggal akhir.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function DateRangeFilter({
  dateFrom,
  dateTo,
  onRangeChange,
  disabled = false,
  labelFrom = "From",
  labelTo = "To",
  className = "",
}) {
  const handleFromChange = useCallback(
    (newDate) => onRangeChange?.({ dateFrom: newDate, dateTo }),
    [dateTo, onRangeChange]
  );

  const handleToChange = useCallback(
    (newDate) => onRangeChange?.({ dateFrom, dateTo: newDate }),
    [dateFrom, onRangeChange]
  );

  return (
    <div className={`flex flex-wrap items-end gap-3 ${className}`}>
      <DatePicker
        value={dateFrom}
        onChange={handleFromChange}
        disabled={disabled}
        label={labelFrom}
      />
      <DatePicker
        value={dateTo}
        onChange={handleToChange}
        disabled={disabled}
        label={labelTo}
      />
    </div>
  );
}

DateRangeFilter.propTypes = {
  dateFrom: PropTypes.string.isRequired,
  dateTo: PropTypes.string.isRequired,
  onRangeChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  labelFrom: PropTypes.string,
  labelTo: PropTypes.string,
  className: PropTypes.string,
};
