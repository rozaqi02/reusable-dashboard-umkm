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
/**
 * StatCard — Molecule kartu ringkasan metrik bisnis.
 * Kombinasi Typography, Icon, indikator trend, dan warna aksen per kartu.
 */
export default function StatCard({
  label,
  value,
  icon = "TrendingUp",
  format = "number",
  trend = null,
  accentColor = "blue",
  className = "",
}) {
  const formattedValue = renderValue(format, value);

  // Palet warna aksen per kartu — berbeda tiap stat card
  const ACCENT = {
    blue:   { bg: "bg-blue-50 dark:bg-blue-900/20",   icon: "text-blue-600 dark:text-blue-400",   bar: "bg-blue-500",   border: "border-l-4 border-blue-400" },
    green:  { bg: "bg-emerald-50 dark:bg-emerald-900/20", icon: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500", border: "border-l-4 border-emerald-400" },
    violet: { bg: "bg-violet-50 dark:bg-violet-900/20", icon: "text-violet-600 dark:text-violet-400", bar: "bg-violet-500", border: "border-l-4 border-violet-400" },
    orange: { bg: "bg-orange-50 dark:bg-orange-900/20", icon: "text-orange-600 dark:text-orange-400", bar: "bg-orange-500", border: "border-l-4 border-orange-400" },
    sky:    { bg: "bg-sky-50 dark:bg-sky-900/20",     icon: "text-sky-600 dark:text-sky-400",     bar: "bg-sky-500",     border: "border-l-4 border-sky-400" },
    rose:   { bg: "bg-rose-50 dark:bg-rose-900/20",   icon: "text-rose-600 dark:text-rose-400",   bar: "bg-rose-500",   border: "border-l-4 border-rose-400" },
  };
  const accent = ACCENT[accentColor] || ACCENT.blue;

  return (
    <div className={`card p-4 flex flex-col justify-between gap-3 ${accent.border} ${className}`}>
      {/* Label + Icon */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${accent.bg} ${accent.icon} shrink-0`}>
            <Icon name={icon} size={16} />
          </div>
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
      {/* Nilai */}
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
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  icon: PropTypes.string,
  format: PropTypes.oneOf(["number", "currency", "percent"]),
  trend: PropTypes.oneOf(["up", "down", null]),
  /** Warna aksen: blue | green | violet | orange | sky | rose */
  accentColor: PropTypes.string,
  className: PropTypes.string,
};
