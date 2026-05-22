import {
  BarChart3,
  Calendar,
  DollarSign,
  PieChart,
  RotateCcw,
  TrendingUp,
  Users,
} from "lucide-react";

const ICONS = {
  BarChart3,
  Calendar,
  DollarSign,
  PieChart,
  RotateCcw,
  TrendingUp,
  Users,
};

export function resolveIcon(name) {
  return ICONS[name] || BarChart3;
}
