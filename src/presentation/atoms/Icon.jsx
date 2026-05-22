import React from "react";
import PropTypes from "prop-types";
import {
  BarChart3,
  Calendar,
  DollarSign,
  PieChart,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Users,
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  AlertCircle,
} from "lucide-react";

/**
 * Registry ikon yang tersedia di modul dashboard.
 * @type {Object.<string, React.ComponentType>}
 */
const ICON_REGISTRY = {
  BarChart3,
  Calendar,
  DollarSign,
  PieChart,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Users,
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  AlertCircle,
};

/**
 * Icon — Atom komponen ikon berbasis SVG menggunakan Lucide React.
 *
 * @param {object} props
 * @param {string} props.name - Nama ikon dari registry (misal: "TrendingUp").
 * @param {number} [props.size=20] - Ukuran ikon dalam piksel.
 * @param {string} [props.className=""] - ClassName tambahan.
 */
export default function Icon({ name, size = 20, className = "", ...rest }) {
  const IconComponent = ICON_REGISTRY[name] || BarChart3;

  return <IconComponent size={size} className={className} {...rest} />;
}

/**
 * Resolves an icon name to its Lucide React component.
 * Backward-compatible utility used internally.
 *
 * @param {string} name - Nama ikon.
 * @returns {React.ComponentType} Komponen ikon.
 */
export function resolveIcon(name) {
  return ICON_REGISTRY[name] || BarChart3;
}

Icon.propTypes = {
  /** Nama ikon dari registry Lucide React. */
  name: PropTypes.string.isRequired,
  /** Ukuran ikon dalam piksel. */
  size: PropTypes.number,
  /** ClassName tambahan. */
  className: PropTypes.string,
};
