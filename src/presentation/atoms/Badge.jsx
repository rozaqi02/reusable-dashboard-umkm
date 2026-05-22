import React from "react";
import PropTypes from "prop-types";

/**
 * Mapping status ke className warna.
 */
const STATUS_CLASSES = {
  confirmed: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200",
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200",
  default: "bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200",
  success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  info: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
};

/**
 * Badge — Atom label status berwarna untuk informasi kategorikal.
 *
 * @param {object} props
 * @param {string} [props.status="default"] - Status yang menentukan warna badge.
 * @param {string} [props.className=""] - ClassName tambahan.
 * @param {React.ReactNode} props.children - Label teks badge.
 */
export default function Badge({ status = "default", className = "", children, ...rest }) {
  const colorClass = STATUS_CLASSES[status] || STATUS_CLASSES.default;
  const classes = ["px-2 py-1 rounded-full text-xs font-medium", colorClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}

Badge.propTypes = {
  /** Status yang menentukan warna badge. */
  status: PropTypes.string,
  /** ClassName tambahan. */
  className: PropTypes.string,
  /** Label teks badge. */
  children: PropTypes.node.isRequired,
};
