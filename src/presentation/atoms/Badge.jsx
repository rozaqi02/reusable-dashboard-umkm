import React from "react";
import PropTypes from "prop-types";

const STATUS_CLASS = {
  confirmed: "rdb-badge-confirmed",
  pending:   "rdb-badge-pending",
  cancelled: "rdb-badge-cancelled",
  success:   "rdb-badge-success",
  info:      "rdb-badge-info",
  default:   "rdb-badge-default",
};

export default function Badge({ status = "default", className = "", children, ...rest }) {
  const statusClass = STATUS_CLASS[status] || STATUS_CLASS.default;
  return (
    <span className={["rdb-badge", statusClass, className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </span>
  );
}

Badge.propTypes = {
  status: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
