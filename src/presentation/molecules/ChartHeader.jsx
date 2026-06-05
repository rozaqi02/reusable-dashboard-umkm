import React from "react";
import PropTypes from "prop-types";
import Icon from "../atoms/Icon.jsx";

export default function ChartHeader({ title, icon = "BarChart3", actions = null, className = "" }) {
  return (
    <div className={["rdb-chart-title-wrap", className].filter(Boolean).join(" ")}>
      <div className="rdb-chart-title">
        <Icon name={icon} size={18} />
        {title}
      </div>
      {actions}
    </div>
  );
}

ChartHeader.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.string,
  actions: PropTypes.node,
  className: PropTypes.string,
};
