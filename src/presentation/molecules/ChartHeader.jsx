import React from "react";
import PropTypes from "prop-types";
import Icon from "../atoms/Icon.jsx";
import Typography from "../atoms/Typography.jsx";

/**
 * ChartHeader — Molecule kombinasi Typography dan Icon untuk header grafik.
 *
 * @param {object} props
 * @param {string} props.title - Judul grafik.
 * @param {string} [props.icon="BarChart3"] - Nama ikon header.
 * @param {React.ReactNode} [props.actions] - Elemen aksi tambahan di sisi kanan.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function ChartHeader({
  title,
  icon = "BarChart3",
  actions = null,
  className = "",
}) {
  return (
    <div className={`flex items-center justify-between mb-2 ${className}`}>
      <Typography variant="h3" className="flex items-center gap-2">
        <Icon name={icon} size={18} />
        {title}
      </Typography>
      {actions}
    </div>
  );
}

ChartHeader.propTypes = {
  /** Judul grafik. */
  title: PropTypes.string.isRequired,
  /** Nama ikon header. */
  icon: PropTypes.string,
  /** Elemen aksi tambahan di sisi kanan. */
  actions: PropTypes.node,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
