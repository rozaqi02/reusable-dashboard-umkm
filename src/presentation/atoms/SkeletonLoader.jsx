import React from "react";
import PropTypes from "prop-types";

export default function SkeletonLoader({ className = "", style = {} }) {
  return (
    <div
      className={["rdb-skeleton", className].filter(Boolean).join(" ")}
      style={{ minHeight: 20, ...style }}
      role="status"
      aria-label="Loading..."
    />
  );
}

SkeletonLoader.propTypes = {
  className: PropTypes.string,
  style: PropTypes.object,
};
