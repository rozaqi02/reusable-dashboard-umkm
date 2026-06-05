import React from "react";
import PropTypes from "prop-types";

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
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {label ? <label className="rdb-label">{label}</label> : null}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={["rdb-input", className].filter(Boolean).join(" ")}
        {...rest}
      />
    </div>
  );
}

Input.propTypes = {
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  label: PropTypes.string,
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
