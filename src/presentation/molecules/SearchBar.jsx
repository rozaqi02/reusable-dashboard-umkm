import React, { useState, useCallback } from "react";
import PropTypes from "prop-types";
import Input from "../atoms/Input.jsx";
import Icon from "../atoms/Icon.jsx";

/**
 * SearchBar — Molecule kombinasi Input dan Icon untuk pencarian data.
 *
 * @param {object} props
 * @param {string} [props.value=""] - Nilai pencarian saat ini.
 * @param {Function} [props.onChange] - Callback saat nilai input berubah.
 * @param {Function} [props.onSearch] - Callback saat pencarian disubmit (Enter).
 * @param {string} [props.placeholder="Search..."] - Placeholder teks.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function SearchBar({
  value: controlledValue,
  onChange,
  onSearch,
  placeholder = "Search...",
  className = "",
}) {
  const [internalValue, setInternalValue] = useState("");
  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : internalValue;

  const handleChange = useCallback(
    (event) => {
      const newValue = event.target.value;
      if (!isControlled) setInternalValue(newValue);
      if (onChange) onChange(newValue);
      if (onSearch) onSearch(newValue);
    },
    [isControlled, onChange, onSearch]
  );

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "Enter" && onSearch) {
        onSearch(currentValue);
      }
    },
    [currentValue, onSearch]
  );

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
        <Icon name="Search" size={16} className="text-slate-400" />
      </div>
      <Input
        type="search"
        value={currentValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="pl-9 w-full"
      />
    </div>
  );
}

SearchBar.propTypes = {
  /** Nilai pencarian saat ini (controlled). */
  value: PropTypes.string,
  /** Callback saat nilai input berubah. */
  onChange: PropTypes.func,
  /** Callback saat pencarian disubmit. */
  onSearch: PropTypes.func,
  /** Placeholder teks. */
  placeholder: PropTypes.string,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
