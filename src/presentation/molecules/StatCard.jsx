import React from "react";
import PropTypes from "prop-types";
import Icon from "../atoms/Icon.jsx";
import { formatIDR } from "../../utils/formatters.js";

function renderValue(format, value) {
  if (format === "currency") return `Rp ${formatIDR(value)}`;
  if (format === "percent")  return `${Number(value) || 0}%`;
  return String(Number(value) || 0);
}

export default function StatCard({
  label,
  value,
  icon = "TrendingUp",
  format = "number",
  trend = null,
  accentColor = "blue",
  className = "",
}) {
  return (
    <div className={["rdb-card rdb-statcard", `rdb-accent-${accentColor}`, className].filter(Boolean).join(" ")}>
      <div className="rdb-statcard-header">
        <div className="rdb-statcard-label-group">
          <div className="rdb-statcard-icon">
            <Icon name={icon} size={16} />
          </div>
          <span className="rdb-statcard-label">{label}</span>
        </div>
        {trend ? (
          <Icon
            name={trend === "up" ? "TrendingUp" : "TrendingDown"}
            size={16}
            style={{ color: trend === "up" ? "#10b981" : "#ef4444" }}
          />
        ) : null}
      </div>
      <div className="rdb-statcard-value">{renderValue(format, value)}</div>
    </div>
  );
}

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  icon: PropTypes.string,
  format: PropTypes.oneOf(["number", "currency", "percent"]),
  trend: PropTypes.oneOf(["up", "down", null]),
  accentColor: PropTypes.string,
  className: PropTypes.string,
};
