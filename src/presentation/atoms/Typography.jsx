import React from "react";
import PropTypes from "prop-types";

/**
 * Mapping varian ke elemen HTML dan className default.
 */
const VARIANT_MAP = {
  h1: { tag: "h1", className: "text-2xl sm:text-3xl font-bold" },
  h2: { tag: "h2", className: "text-xl sm:text-2xl font-bold" },
  h3: { tag: "h3", className: "text-lg font-semibold" },
  subheading: { tag: "p", className: "text-sm font-medium text-slate-500 dark:text-slate-400" },
  body: { tag: "p", className: "text-sm text-slate-700 dark:text-slate-300" },
  caption: { tag: "span", className: "text-xs text-slate-500 dark:text-slate-400" },
  metric: { tag: "span", className: "text-3xl font-bold text-slate-900 dark:text-slate-100" },
};

/**
 * Typography — Atom komponen teks dengan hierarki heading, subheading, dan body.
 *
 * @param {object} props
 * @param {"h1"|"h2"|"h3"|"subheading"|"body"|"caption"|"metric"} [props.variant="body"]
 *   Varian tipografi.
 * @param {string} [props.className=""] - ClassName tambahan.
 * @param {React.ReactNode} props.children - Konten teks.
 */
export default function Typography({
  variant = "body",
  className = "",
  children,
  ...rest
}) {
  const config = VARIANT_MAP[variant] || VARIANT_MAP.body;
  const Tag = config.tag;
  const classes = [config.className, className].filter(Boolean).join(" ");

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}

Typography.propTypes = {
  /** Varian tipografi. */
  variant: PropTypes.oneOf(["h1", "h2", "h3", "subheading", "body", "caption", "metric"]),
  /** ClassName tambahan. */
  className: PropTypes.string,
  /** Konten teks. */
  children: PropTypes.node.isRequired,
};
