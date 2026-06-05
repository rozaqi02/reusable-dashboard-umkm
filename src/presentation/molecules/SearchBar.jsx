import React, { useState, useCallback } from "react";
import PropTypes from "prop-types";
import Icon from "../atoms/Icon.jsx";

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

  const handleChange = useCallback((event) => {
    const v = event.target.value;
    if (!isControlled) setInternalValue(v);
    if (onChange) onChange(v);
    if (onSearch) onSearch(v);
  }, [isControlled, onChange, onSearch]);

  const handleKeyDown = useCallback((event) => {
    if (event.key === "Enter" && onSearch) onSearch(currentValue);
  }, [currentValue, onSearch]);

  return (
    <div className={["rdb-searchbar", className].filter(Boolean).join(" ")}>
      <div className="rdb-searchbar-icon">
        <Icon name="Search" size={16} />
      </div>
      <input
        type="search"
        value={currentValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="rdb-input rdb-searchbar-input"
        style={{ width: "100%" }}
      />
    </div>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func,
  onSearch: PropTypes.func,
  placeholder: PropTypes.string,
  className: PropTypes.string,
};
