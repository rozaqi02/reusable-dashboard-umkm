import React from "react";
import PropTypes from "prop-types";

const VARIANT_CLASS = {
  h1:         "rdb-h1",
  h2:         "rdb-h2",
  h3:         "rdb-h3",
  subheading: "rdb-subheading",
  body:       "rdb-body",
  caption:    "rdb-caption",
  metric:     "rdb-metric",
};

const VARIANT_TAG = {
  h1: "h1", h2: "h2", h3: "h3",
  subheading: "p", body: "p", caption: "span", metric: "span",
};

export default function Typography({ variant = "body", className = "", children, ...rest }) {
  const Tag = VARIANT_TAG[variant] || "p";
  const cls = [VARIANT_CLASS[variant] || "rdb-body", className].filter(Boolean).join(" ");
  return <Tag className={cls} {...rest}>{children}</Tag>;
}

Typography.propTypes = {
  variant: PropTypes.oneOf(["h1","h2","h3","subheading","body","caption","metric"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
