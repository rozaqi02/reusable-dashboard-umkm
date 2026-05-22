/**
 * Dashboard Admin Toko Sepatu Online
 *
 * Halaman ini mengintegrasikan modul @rozaqi02/reusable-dashboard
 * dengan konfigurasi khusus untuk domain retail sepatu.
 *
 * Perubahan dari Cidika Travel:
 * - Widget config: tokoSepatuWidgetConfig (4 stats, 3 charts, 1 table)
 * - Data adapter: adaptTokoSepatuData (mapping orders → format standar)
 * - Data source: createTokoSepatuSupabaseSource (query tabel orders/products)
 *
 * Komponen inti yang TIDAK diubah:
 * - ReusableDashboardView
 * - useReusableDashboard
 * - StatCard, ChartCard, DataTable, FilterPanel
 * - formatters, dateRange utilities
 */
import React, { useMemo } from "react";
import { supabase } from "../lib/supabaseClient";
import {
  ReusableDashboardView,
  useReusableDashboard,
  tokoSepatuWidgetConfig,
  adaptTokoSepatuData,
  createEmptyTokoSepatuData,
  createTokoSepatuSupabaseSource,
} from "@rozaqi02/reusable-dashboard";

// Buat data source dari Supabase
const dashboardSource = createTokoSepatuSupabaseSource(supabase);

/**
 * Label dashboard dalam Bahasa Indonesia.
 * Disesuaikan untuk konteks toko sepatu (bukan travel).
 */
function createLabels() {
  return {
    title: "Dashboard Toko Sepatu",
    refresh: "Refresh",
    liveUpdate: "Live update",
    loadFailed: "Gagal memuat data dashboard.",
    retry: "Coba Lagi",
    confirmedOnly: "Confirmed",
    pendingOnly: "Pending",
    allStatus: "Semua status",
    showPendingOverlay: "Tampilkan pending",
    allAudience: "Semua",
    audienceDomestic: "Domestic",
    audienceForeign: "Foreign",
    customDate: "Kustom",
    reset: "Reset",
    topSort: "Top produk",
    sortBookings: "Qty Terjual",
    sortRevenue: "Revenue",
    sortDesc: "Desc",
    sortAsc: "Asc",
    confirmedBookings: "Total Pesanan",
    confirmedRevenue: "Total Pendapatan",
    avgRevenue: "Rata-rata / Pesanan",
    conversionRate: "Conversion Rate",
    totalProducts: "Total Produk",
    dailyTrends: "Tren Harian",
    statusDistribution: "Distribusi Status",
    audienceDistribution: "Distribusi Audiens",
    topPackages: "Produk Terlaris",
    recentBookings: "Pesanan Terbaru",
    date: "Tanggal",
    customer: "Pelanggan",
    package: "Produk",
    audience: "Audiens",
    total: "Total",
    status: "Status",
    noRecentBookings: "Belum ada pesanan",
    bookingsMetric: "Pesanan",
    revenueMetric: "Pendapatan",
    pendingMetric: "Pesanan (Pending)",
    confirmedBookingMetric: "Pesanan (Confirmed)",
    confirmedRevenueMetric: "Pendapatan (Confirmed)",
    unknownAudience: "Unknown",
    dayLabel: (count) => `${count} hari`,
    formatStatusLabel: (status) => {
      const map = {
        confirmed: "Confirmed",
        pending: "Pending",
        cancelled: "Cancelled",
        shipped: "Shipped",
        delivered: "Delivered",
      };
      return map[status] || status;
    },
    formatAudienceLabel: (value) => value || "Unknown",
  };
}

export default function Dashboard() {
  const labels = useMemo(() => createLabels(), []);
  const dateLocale = "id-ID";

  const {
    filters,
    updateFilter,
    resetFilters,
    loading,
    error,
    data,
    refresh,
    liveUpdateEnabled,
  } = useReusableDashboard({
    config: tokoSepatuWidgetConfig,
    dataSource: dashboardSource,
    adapter: adaptTokoSepatuData,
    createEmptyState: createEmptyTokoSepatuData,
    languageCode: "id",
    dateLocale,
    labels,
  });

  return (
    <ReusableDashboardView
      config={tokoSepatuWidgetConfig}
      labels={labels}
      loading={loading}
      error={error}
      filters={filters}
      onFilterChange={updateFilter}
      onResetFilters={resetFilters}
      onRefresh={refresh}
      data={data}
      dateLocale={dateLocale}
      liveUpdateEnabled={liveUpdateEnabled}
    />
  );
}
