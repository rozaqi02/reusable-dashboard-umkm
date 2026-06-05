import React from "react";
import PropTypes from "prop-types";

export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  onClick,
  children,
  ...rest
}) {
  const classes = [
    "rdb-btn",
    `rdb-btn-${variant}`,
    `rdb-btn-${size}`,
    className,
  ].filter(Boolean).join(" ");

  return (
    <button type="button" className={classes} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary", "ghost"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  disabled: PropTypes.bool,
  className: PropTypes.string,
  onClick: PropTypes.func,
  children: PropTypes.node.isRequired,
};
