import React from "react";
import PropTypes from "prop-types";

/**
 * Button — Atom komponen tombol aksi.
 * Mendukung varian primary, secondary, dan ghost.
 *
 * @param {object} props
 * @param {"primary"|"secondary"|"ghost"} [props.variant="primary"] - Varian visual tombol.
 * @param {"sm"|"md"|"lg"} [props.size="md"] - Ukuran tombol.
 * @param {boolean} [props.disabled=false] - Apakah tombol non-aktif.
 * @param {string} [props.className=""] - ClassName tambahan dari consumer.
 * @param {Function} [props.onClick] - Callback saat tombol diklik.
 * @param {React.ReactNode} props.children - Konten tombol.
 */
export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  onClick,
  children,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary:
      "border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 focus:ring-slate-400",
    ghost:
      "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:ring-slate-400",
  };

  const sizes = {
    sm: "px-2.5 py-1 text-xs gap-1",
    md: "px-3 py-1.5 text-sm gap-1.5",
    lg: "px-4 py-2 text-base gap-2",
  };

  const classes = [base, variants[variant] || variants.primary, sizes[size] || sizes.md, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  /** Varian visual tombol. */
  variant: PropTypes.oneOf(["primary", "secondary", "ghost"]),
  /** Ukuran tombol. */
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  /** Apakah tombol non-aktif. */
  disabled: PropTypes.bool,
  /** ClassName tambahan dari consumer. */
  className: PropTypes.string,
  /** Callback saat tombol diklik. */
  onClick: PropTypes.func,
  /** Konten tombol. */
  children: PropTypes.node.isRequired,
};
