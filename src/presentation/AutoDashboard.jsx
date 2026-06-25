import React from "react";
import PropTypes from "prop-types";
import { useReusableDashboard } from "../hooks/useReusableDashboard.js";
import { ReusableDashboardView } from "./ReusableDashboardView.jsx";
import { SetupWizard } from "./SetupWizard.jsx";
import { createUniversalSource } from "../data-source/universalSupabaseSource.js";
import {
  adaptUniversalData,
  createEmptyUniversalData,
} from "../data-adapter/universalAdapter.js";
import { createUniversalWidgetConfig } from "../config/createUniversalWidgetConfig.js";


const DEFAULT_LABELS = {
  title: "Dashboard",
  refresh: "Muat ulang",
  liveUpdate: "Live",
  loadFailed: "Gagal memuat data dashboard.",
  retry: "Coba lagi",
  confirmedOnly: "Hanya berhasil",
  pendingOnly: "Hanya menunggu",
  allStatus: "Semua status",
  showPendingOverlay: "Tampilkan overlay menunggu",
  allAudience: "Semua segmen",
  audienceDomestic: "Domestik",
  audienceForeign: "Asing",
  customDate: "Custom",
  reset: "Reset",
  topSort: "Urutkan item",
  sortBookings: "Jumlah",
  sortRevenue: "Nilai",
  sortDesc: "Turun",
  sortAsc: "Naik",
  confirmedBookings: "Transaksi Berhasil",
  confirmedRevenue: "Pendapatan (Berhasil)",
  avgRevenue: "Rata-rata Nilai / Transaksi",
  conversionRate: "Tingkat Konversi",
  dailyTrends: "Tren Harian",
  statusDistribution: "Distribusi Status",
  audienceDistribution: "Distribusi Segmen",
  topPackages: "Item Teratas",
  recentBookings: "Transaksi Terbaru",
  date: "Tanggal",
  customer: "Pelanggan",
  package: "Item",
  audience: "Segmen",
  total: "Total",
  status: "Status",
  noRecentBookings: "Belum ada transaksi terbaru",
  unknownAudience: "Tidak diketahui",
};

function buildLabels(overrides = {}) {
  const labels = { ...DEFAULT_LABELS, ...overrides };

  labels.dayLabel =
    overrides.dayLabel || ((count) => (count ? `${count} hari` : "Custom"));

  labels.formatStatusLabel =
    overrides.formatStatusLabel ||
    ((status) => {
      const s = String(status || "pending");
      return s.charAt(0).toUpperCase() + s.slice(1);
    });

  labels.formatAudienceLabel =
    overrides.formatAudienceLabel ||
    ((value) => {
      if (value === "domestic") return labels.audienceDomestic;
      if (value === "foreign") return labels.audienceForeign;
      if (!value || value === "unknown") return labels.unknownAudience;
      return String(value);
    });

  return labels;
}


export function AutoDashboard({
  supabase,
  table,
  columns,
  confirmedValue = "confirmed",
  pendingValue = "pending",
  title = "Dashboard",
  labels: labelOverrides,
  languageCode = "id",
  dateLocale = "id-ID",
}) {
  const [wizardResult, setWizardResult] = React.useState(() => {
    try {
      const stored = localStorage.getItem("rdb_wizard_config");
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {}
    return null;
  });

  const [showWizardForce, setShowWizardForce] = React.useState(false);

  const activeTable = table || wizardResult?.table;
  const activeColumns = columns || wizardResult?.columns;
  const activeConfirmedValue = confirmedValue || wizardResult?.confirmedValue || "confirmed";
  const activePendingValue = pendingValue || wizardResult?.pendingValue || "pending";
  const activeTitle = title !== "Dashboard" ? title : (wizardResult?.title || title);

  const isConfigured = Boolean(supabase && activeTable && activeColumns?.date);
  const showWizard = showWizardForce || !isConfigured;

  const labels = React.useMemo(
    () => buildLabels({ ...labelOverrides, title: activeTitle }),
    [labelOverrides, activeTitle]
  );

  const widgetConfig = React.useMemo(
    () => createUniversalWidgetConfig(activeColumns || {}),
    [activeColumns]
  );

  const dataSource = React.useMemo(() => {
    if (!isConfigured) return null;
    return createUniversalSource(supabase, {
      table: activeTable,
      columns: activeColumns,
      confirmedValue: activeConfirmedValue,
      pendingValue: activePendingValue,
    });
  }, [isConfigured, supabase, activeTable, activeColumns, activeConfirmedValue, activePendingValue]);

  const adapter = React.useMemo(
    () => (args) =>
      adaptUniversalData({ ...args, options: { confirmedValue: activeConfirmedValue, pendingValue: activePendingValue } }),
    [activeConfirmedValue, activePendingValue]
  );

  const dashboard = useReusableDashboard({
    config: widgetConfig,
    dataSource: dataSource || { fetchDashboardSnapshot: null },
    adapter,
    createEmptyState: createEmptyUniversalData,
    languageCode,
    dateLocale,
    labels,
  });

  if (showWizard) {
    const issues = [];
    if (!supabase) issues.push("Prop 'supabase' belum diisi (Supabase client).");
    if (!activeTable) issues.push("Prop 'table' belum diisi (nama tabel sumber data).");
    if (!activeColumns?.date)
      issues.push("Prop 'columns.date' belum diisi (kolom timestamp).");

    return (
      <div className="rdb-view">
        <SetupWizard
          issues={issues}
          supabase={supabase}
          onDismiss={() => setShowWizardForce(false)}
          onComplete={(result) => {
            setWizardResult(result);
            try {
              localStorage.setItem("rdb_wizard_config", JSON.stringify(result));
            } catch (err) {}
            setShowWizardForce(false);
          }}
        />
      </div>
    );
  }

  return (
    <ReusableDashboardView
      config={widgetConfig}
      labels={labels}
      loading={dashboard.loading}
      error={dashboard.error}
      filters={dashboard.filters}
      onFilterChange={dashboard.updateFilter}
      onResetFilters={dashboard.resetFilters}
      onRefresh={dashboard.refresh}
      data={dashboard.data}
      dateLocale={dateLocale}
      liveUpdateEnabled={dashboard.liveUpdateEnabled}
      supabase={supabase}
      onReconfigure={() => setShowWizardForce(true)}
    />
  );
}

AutoDashboard.propTypes = {
  
  supabase: PropTypes.object,
  
  table: PropTypes.string,
  
  columns: PropTypes.shape({
    date: PropTypes.string,
    status: PropTypes.string,
    total: PropTypes.string,
    customer: PropTypes.string,
    item: PropTypes.string,
    audience: PropTypes.string,
  }),
  
  confirmedValue: PropTypes.string,
  
  pendingValue: PropTypes.string,
  
  title: PropTypes.string,
  
  labels: PropTypes.object,
  languageCode: PropTypes.string,
  dateLocale: PropTypes.string,
};
