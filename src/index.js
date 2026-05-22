// ──────────────────────────────────────────────────────────────────────────────
// Config
// ──────────────────────────────────────────────────────────────────────────────
export { cidikaWidgetConfig } from "./config/cidikaWidgetConfig.js";
export { dummyUmkmWidgetConfig } from "./config/dummyUmkmWidgetConfig.js";
export { tokoSepatuWidgetConfig } from "./config/tokoSepatuWidgetConfig.js";

// ──────────────────────────────────────────────────────────────────────────────
// Data Adapter
// ──────────────────────────────────────────────────────────────────────────────
export {
  adaptCidikaDashboardData,
  createEmptyDashboardData,
} from "./data-adapter/cidikaDashboardAdapter.js";
export {
  adaptDummyUmkmData,
  createEmptyDummyUmkmData,
} from "./data-adapter/dummyUmkmDashboardAdapter.js";
export {
  adaptTokoSepatuData,
  createEmptyTokoSepatuData,
} from "./data-adapter/tokoSepatuDashboardAdapter.js";

// ──────────────────────────────────────────────────────────────────────────────
// Data Source
// ──────────────────────────────────────────────────────────────────────────────
export { createCidikaSupabaseSource } from "./data-source/cidikaSupabaseSource.js";
export { createTokoSepatuSupabaseSource } from "./data-source/tokoSepatuSupabaseSource.js";

// ──────────────────────────────────────────────────────────────────────────────
// Hook
// ──────────────────────────────────────────────────────────────────────────────
export { useReusableDashboard } from "./hooks/useReusableDashboard.js";
export { useRealtimeUpdate } from "./hooks/useRealtimeUpdate.js";

// ──────────────────────────────────────────────────────────────────────────────
// Presentation — Atoms
// ──────────────────────────────────────────────────────────────────────────────
export { default as Button } from "./presentation/atoms/Button.jsx";
export { default as Input } from "./presentation/atoms/Input.jsx";
export { default as Icon, resolveIcon } from "./presentation/atoms/Icon.jsx";
export { default as Typography } from "./presentation/atoms/Typography.jsx";
export { default as Badge } from "./presentation/atoms/Badge.jsx";
export { default as SkeletonLoader } from "./presentation/atoms/SkeletonLoader.jsx";

// ──────────────────────────────────────────────────────────────────────────────
// Presentation — Molecules
// ──────────────────────────────────────────────────────────────────────────────
export { default as StatCard } from "./presentation/molecules/StatCard.jsx";
export { default as SearchBar } from "./presentation/molecules/SearchBar.jsx";
export { default as DateRangeFilter } from "./presentation/molecules/DateRangeFilter.jsx";
export { default as ChartHeader } from "./presentation/molecules/ChartHeader.jsx";

// ──────────────────────────────────────────────────────────────────────────────
// Presentation — Organisms
// ──────────────────────────────────────────────────────────────────────────────
export { default as DataTable } from "./presentation/organisms/DataTable.jsx";
export { default as ChartCard } from "./presentation/organisms/ChartCard.jsx";
export { default as FilterPanel } from "./presentation/organisms/FilterPanel.jsx";
export { default as SidebarNavigation } from "./presentation/organisms/SidebarNavigation.jsx";
export { default as TopbarHeader } from "./presentation/organisms/TopbarHeader.jsx";

// ──────────────────────────────────────────────────────────────────────────────
// Presentation — Templates
// ──────────────────────────────────────────────────────────────────────────────
export { default as DashboardLayout } from "./presentation/templates/DashboardLayout.jsx";

// ──────────────────────────────────────────────────────────────────────────────
// Presentation — Page-Level View
// ──────────────────────────────────────────────────────────────────────────────
export { ReusableDashboardView } from "./presentation/ReusableDashboardView.jsx";

// ──────────────────────────────────────────────────────────────────────────────
// Utils
// ──────────────────────────────────────────────────────────────────────────────
export { createDashboardLabels } from "./utils/labels.js";
export {
  createDefaultFilters,
  formatYYYYMMDD,
  resolveDateRange,
} from "./utils/dateRange.js";
export { formatDate, formatIDR, shortId } from "./utils/formatters.js";

// ──────────────────────────────────────────────────────────────────────────────
// Backward-compatible aliases for consumer API.
// ──────────────────────────────────────────────────────────────────────────────
export { createCidikaSupabaseSource as createSupabaseSource } from "./data-source/cidikaSupabaseSource.js";
export { adaptCidikaDashboardData as adaptDashboardData } from "./data-adapter/cidikaDashboardAdapter.js";

// Legacy widget exports (deprecated, prefer Atomic Design components)
export { default as StatCardWidget } from "./presentation/molecules/StatCard.jsx";
export { default as ChartCardWidget } from "./presentation/organisms/ChartCard.jsx";
export { default as RecentTableWidget } from "./presentation/organisms/DataTable.jsx";
