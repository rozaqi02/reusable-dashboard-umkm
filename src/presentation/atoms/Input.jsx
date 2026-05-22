import React from "react";
import PropTypes from "prop-types";

/**
 * Input — Atom field masukan teks dengan validasi dan label.
 *
 * @param {object} props
 * @param {string} [props.type="text"] - Tipe input (text, date, search, number).
 * @param {string} [props.value] - Nilai input.
 * @param {Function} [props.onChange] - Callback saat nilai berubah.
 * @param {string} [props.placeholder] - Placeholder teks.
 * @param {string} [props.label] - Label di atas input.
 * @param {boolean} [props.disabled=false] - Apakah input non-aktif.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function Input({
  type = "text",
  value,
  onChange,
  placeholder,
  label,
  disabled = false,
  className = "",
  ...rest
}) {
  const inputClasses = [
    "px-3 py-2 rounded-2xl border border-slate-300 dark:border-slate-600",
    "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100",
    "text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1">
      {label ? (
        <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </label>
      ) : null}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={inputClasses}
        {...rest}
      />
    </div>
  );
}

Input.propTypes = {
  /** Tipe input. */
  type: PropTypes.string,
  /** Nilai input. */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Callback saat nilai berubah. */
  onChange: PropTypes.func,
  /** Placeholder teks. */
  placeholder: PropTypes.string,
  /** Label di atas input. */
  label: PropTypes.string,
  /** Apakah input non-aktif. */
  disabled: PropTypes.bool,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
