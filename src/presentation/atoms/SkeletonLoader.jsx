import React from "react";
import PropTypes from "prop-types";

/**
 * SkeletonLoader — Atom placeholder animasi saat data sedang dimuat.
 * Menampilkan efek pulse untuk memberikan umpan balik visual kepada pengguna.
 *
 * @param {object} props
 * @param {string} [props.className=""] - ClassName tambahan untuk mengatur ukuran skeleton.
 */
export default function SkeletonLoader({ className = "" }) {
  return (
    <div
      className={`animate-pulse bg-slate-200 dark:bg-slate-700 rounded-xl ${className}`}
      role="status"
      aria-label="Loading..."
    />
  );
}

SkeletonLoader.propTypes = {
  /** ClassName tambahan untuk mengatur ukuran skeleton (misal: "h-28", "h-64"). */
  className: PropTypes.string,
};
