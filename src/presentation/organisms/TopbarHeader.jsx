import React from "react";
import PropTypes from "prop-types";
import Typography from "../atoms/Typography.jsx";

/**
 * TopbarHeader — Organism header atas yang menampilkan judul halaman
 * dan aksi global (opsional).
 *
 * Dapat digunakan langsung sebagai header aplikasi atau dijadikan referensi
 * bagi consumer untuk membuat header kustom pada aplikasi mereka.
 *
 * @param {object}          props
 * @param {string}          props.title              - Judul halaman yang ditampilkan.
 * @param {React.ReactNode} [props.actions]          - Elemen aksi di sisi kanan (tombol, dsb.).
 * @param {React.ReactNode} [props.leading]          - Elemen di sisi kiri sebelum judul (misal: hamburger menu).
 * @param {string}          [props.className=""]     - ClassName tambahan.
 */
export default function TopbarHeader({
  title = "",
  actions = null,
  leading = null,
  className = "",
}) {
  return (
    <header
      className={`sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 ${className}`}
    >
      {/* Left: leading + title */}
      <div className="flex items-center gap-3">
        {leading}
        {title ? (
          <Typography variant="h2" className="truncate">
            {title}
          </Typography>
        ) : null}
      </div>

      {/* Right: global actions */}
      {actions ? (
        <div className="flex items-center gap-2">{actions}</div>
      ) : null}
    </header>
  );
}

TopbarHeader.propTypes = {
  /** Judul halaman yang ditampilkan. */
  title: PropTypes.string,
  /** Elemen aksi di sisi kanan (tombol, avatar, dsb.). */
  actions: PropTypes.node,
  /** Elemen di sisi kiri sebelum judul (misal: hamburger menu). */
  leading: PropTypes.node,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
