import React from "react";
import PropTypes from "prop-types";
import Icon from "../atoms/Icon.jsx";
import Typography from "../atoms/Typography.jsx";
import { formatIDR } from "../../utils/formatters.js";

/**
 * StatCard — Molecule kartu ringkasan metrik bisnis.
 * Kombinasi Typography, Icon, dan indikator trend.
 *
 * @param {object} props
 * @param {string} props.label - Label deskriptif metrik (misal: "Total Booking").
 * @param {number|string} props.value - Nilai metrik.
 * @param {string} [props.icon="TrendingUp"] - Nama ikon dari registry Lucide React.
 * @param {"number"|"currency"|"percent"} [props.format="number"] - Format tampilan nilai.
 * @param {"up"|"down"|null} [props.trend=null] - Arah tren opsional.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function StatCard({
  label,
  value,
  icon = "TrendingUp",
  format = "number",
  trend = null,
  className = "",
}) {
  const formattedValue = renderValue(format, value);

  return (
    <div className={`card p-4 flex flex-col justify-between gap-2 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Icon name={icon} size={20} />
          <Typography variant="subheading">{label}</Typography>
        </div>
        {trend ? (
          <Icon
            name={trend === "up" ? "TrendingUp" : "TrendingDown"}
            size={16}
            className={trend === "up" ? "text-emerald-500" : "text-red-500"}
          />
        ) : null}
      </div>
      <Typography variant="metric">{formattedValue}</Typography>
    </div>
  );
}

/**
 * Memformat nilai berdasarkan jenis format.
 * @param {"number"|"currency"|"percent"} format - Jenis format.
 * @param {number|string} value - Nilai mentah.
 * @returns {string} Nilai terformat.
 */
function renderValue(format, value) {
  if (format === "currency") return `Rp ${formatIDR(value)}`;
  if (format === "percent") return `${Number(value) || 0}%`;
  return String(Number(value) || 0);
}

StatCard.propTypes = {
  /** Label deskriptif metrik. */
  label: PropTypes.string.isRequired,
  /** Nilai metrik. */
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  /** Nama ikon dari registry Lucide React. */
  icon: PropTypes.string,
  /** Format tampilan nilai. */
  format: PropTypes.oneOf(["number", "currency", "percent"]),
  /** Arah tren opsional. */
  trend: PropTypes.oneOf(["up", "down", null]),
  /** ClassName tambahan. */
  className: PropTypes.string,
};
