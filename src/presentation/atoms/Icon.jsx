import React from "react";
import PropTypes from "prop-types";
import {
  BarChart3,
  Calendar,
  DollarSign,
  PieChart,
  RotateCcw,
  Settings,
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


const ICON_REGISTRY = {
  BarChart3,
  Calendar,
  DollarSign,
  PieChart,
  RotateCcw,
  Settings,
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


export default function Icon({ name, size = 20, className = "", ...rest }) {
  const IconComponent = ICON_REGISTRY[name] || BarChart3;

  return <IconComponent size={size} className={className} {...rest} />;
}


export function resolveIcon(name) {
  return ICON_REGISTRY[name] || BarChart3;
}

Icon.propTypes = {
  
  name: PropTypes.string.isRequired,
  
  size: PropTypes.number,
  
  className: PropTypes.string,
};
