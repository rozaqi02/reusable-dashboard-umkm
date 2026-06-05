import React, { useState, useCallback } from "react";
import PropTypes from "prop-types";

const CURRENT_YEAR = new Date().getFullYear();
const MIN_YEAR = 2020;
const MAX_YEAR = CURRENT_YEAR + 1;
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function getYears() {
  const y = [];
  for (let i = MAX_YEAR; i >= MIN_YEAR; i--) y.push(i);
  return y;
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function parseDate(value) {
  if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split("-").map(Number);
    if (y >= MIN_YEAR && y <= MAX_YEAR && m >= 1 && m <= 12)
      return { year: y, month: m, day: d };
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

function fmt({ year, month, day }) {
  return `${year}-${String(month).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
}

function DatePicker({ value, onChange, disabled = false, label = "" }) {
  const p = parseDate(value);
  const years = getYears();
  const maxDay = getDaysInMonth(p.year, p.month);

  const handleChange = useCallback((field, val) => {
    const u = { ...p, [field]: Number(val) };
    const max = getDaysInMonth(u.year, u.month);
    if (u.day > max) u.day = max;
    onChange(fmt(u));
  }, [p, onChange]);

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
      {label ? <span className="rdb-caption rdb-label">{label}</span> : null}
      <div style={{ display:"flex", gap:4, alignItems:"center" }}>
        <select className="rdb-select" style={{ width:52 }} value={p.day}
          onChange={e => handleChange("day", e.target.value)} disabled={disabled}>
          {Array.from({ length: maxDay }, (_,i) => i+1).map(d => (
            <option key={d} value={d}>{String(d).padStart(2,"0")}</option>
          ))}
        </select>
        <select className="rdb-select" style={{ width:62 }} value={p.month}
          onChange={e => handleChange("month", e.target.value)} disabled={disabled}>
          {MONTHS.map((name, idx) => (
            <option key={idx+1} value={idx+1}>{name}</option>
          ))}
        </select>
        <select className="rdb-select" style={{ width:72 }} value={p.year}
          onChange={e => handleChange("year", e.target.value)} disabled={disabled}>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
    </div>
  );
}

export default function DateRangeFilter({
  dateFrom, dateTo, onRangeChange,
  disabled = false, labelFrom = "From", labelTo = "To", className = "",
}) {
  const handleFrom = useCallback(v => onRangeChange?.({ dateFrom: v, dateTo }), [dateTo, onRangeChange]);
  const handleTo   = useCallback(v => onRangeChange?.({ dateFrom, dateTo: v }), [dateFrom, onRangeChange]);

  return (
    <div className={["rdb-daterange", className].filter(Boolean).join(" ")}>
      <DatePicker value={dateFrom} onChange={handleFrom} disabled={disabled} label={labelFrom} />
      <DatePicker value={dateTo}   onChange={handleTo}   disabled={disabled} label={labelTo} />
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
