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

/**
 * Default labels — versi bahasa Indonesia yang lengkap, termasuk fungsi
 * dayLabel / formatStatusLabel / formatAudienceLabel yang WAJIB ada agar
 * FilterPanel & chart tidak crash. Client dapat menimpa sebagian via prop `labels`.
 */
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

/**
 * AutoDashboard — Komponen plug-and-play untuk domain transaksional.
 *
 * Client cukup memberi tahu nama tabel & pemetaan kolom; seluruh data source,
 * adapter, dan widget config dirakit otomatis di dalam komponen ini. Tidak perlu
 * menulis file konfigurasi terpisah.
 *
 * Cocok untuk data transaksional yang memiliki: waktu + status + (opsional) nilai uang.
 * Mencakup mayoritas UMKM: travel, retail, laundry, klinik, restoran, rental, kursus, bengkel.
 *
 * @example
 * <AutoDashboard
 *   supabase={supabase}
 *   table="bookings"
 *   columns={{ date: "created_at", status: "status", total: "total_idr", customer: "customer_name", item: "package_id" }}
 *   confirmedValue="confirmed"
 *   title="Dashboard Cidika"
 * />
 */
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
  // Jika konfigurasi minimum belum lengkap → tampilkan wizard panduan.
  const isConfigured = Boolean(supabase && table && columns?.date);

  const labels = React.useMemo(
    () => buildLabels({ ...labelOverrides, title }),
    [labelOverrides, title]
  );

  const widgetConfig = React.useMemo(
    () => createUniversalWidgetConfig(columns || {}),
    [columns]
  );

  const dataSource = React.useMemo(() => {
    if (!isConfigured) return null;
    return createUniversalSource(supabase, { table, columns });
  }, [isConfigured, supabase, table, columns]);

  const adapter = React.useMemo(
    () => (args) =>
      adaptUniversalData({ ...args, options: { confirmedValue, pendingValue } }),
    [confirmedValue, pendingValue]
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

  // Belum dikonfigurasi → tampilkan wizard agar client tahu apa yang kurang.
  if (!isConfigured) {
    const issues = [];
    if (!supabase) issues.push("Prop 'supabase' belum diisi (Supabase client).");
    if (!table) issues.push("Prop 'table' belum diisi (nama tabel sumber data).");
    if (!columns?.date)
      issues.push("Prop 'columns.date' belum diisi (kolom timestamp).");
    return (
      <div className="rdb-view">
        <SetupWizard issues={issues} supabase={supabase} onDismiss={() => {}} />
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
    />
  );
}

AutoDashboard.propTypes = {
  /** Supabase client instance (WAJIB). */
  supabase: PropTypes.object,
  /** Nama tabel sumber data (WAJIB), mis. "bookings" / "orders". */
  table: PropTypes.string,
  /** Pemetaan kolom: { date, status, total, customer, item, audience }. date WAJIB. */
  columns: PropTypes.shape({
    date: PropTypes.string,
    status: PropTypes.string,
    total: PropTypes.string,
    customer: PropTypes.string,
    item: PropTypes.string,
    audience: PropTypes.string,
  }),
  /** Nilai status yang dihitung "berhasil" (default "confirmed"). */
  confirmedValue: PropTypes.string,
  /** Nilai status yang dihitung "menunggu" (default "pending"). */
  pendingValue: PropTypes.string,
  /** Judul dashboard. */
  title: PropTypes.string,
  /** Override sebagian/seluruh label UI. */
  labels: PropTypes.object,
  languageCode: PropTypes.string,
  dateLocale: PropTypes.string,
};
