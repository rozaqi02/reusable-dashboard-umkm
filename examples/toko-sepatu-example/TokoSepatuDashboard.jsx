/**
 * Contoh integrasi modul reusable dashboard pada aplikasi Toko Sepatu Online.
 *
 * File ini menunjukkan bahwa modul yang sama (komponen inti tidak diubah)
 * dapat digunakan pada domain bisnis yang berbeda (retail sepatu)
 * hanya dengan menyediakan:
 * 1. Widget configuration baru (tokoSepatuWidgetConfig)
 * 2. Data source baru (createTokoSepatuSupabaseSource)
 * 3. Data adapter baru (adaptTokoSepatuData)
 *
 * Komponen inti yang di-reuse tanpa modifikasi:
 * - ReusableDashboardView
 * - useReusableDashboard
 * - StatCard, ChartCard, DataTable, FilterPanel
 * - Semua utility functions (formatters, dateRange, labels)
 */
import React, { useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  ReusableDashboardView,
  useReusableDashboard,
  createDashboardLabels,
} from "@rozaqi02/reusable-dashboard";

// Import konfigurasi khusus toko sepatu
import { tokoSepatuWidgetConfig } from "@rozaqi02/reusable-dashboard/config/tokoSepatuWidgetConfig";
import {
  adaptTokoSepatuData,
  createEmptyTokoSepatuData,
} from "@rozaqi02/reusable-dashboard/data-adapter/tokoSepatuDashboardAdapter";
import { createTokoSepatuSupabaseSource } from "@rozaqi02/reusable-dashboard/data-source/tokoSepatuSupabaseSource";

// Inisialisasi Supabase client (project terpisah dari Cidika Travel)
const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// Buat data source
const source = createTokoSepatuSupabaseSource(supabase);

/**
 * Label khusus untuk Toko Sepatu (override beberapa label default).
 * Menunjukkan bahwa label bisa disesuaikan tanpa mengubah komponen.
 */
function createTokoSepatuLabels() {
  return {
    title: "Dashboard Toko Sepatu",
    refresh: "Refresh",
    liveUpdate: "Live update",
    loadFailed: "Gagal memuat data dashboard.",
    retry: "Coba Lagi",
    confirmedOnly: "Confirmed only",
    pendingOnly: "Pending only",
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

/**
 * Halaman Dashboard Admin Toko Sepatu Online.
 * Menggunakan tokoSepatuWidgetConfig yang menampilkan:
 * - 4 stat cards: Total Pesanan, Total Pendapatan, Rata-rata/Pesanan, Total Produk
 * - 3 charts: Tren Harian, Distribusi Status, Produk Terlaris
 * - 1 tabel: Pesanan Terbaru
 */
export default function TokoSepatuDashboard() {
  const labels = useMemo(() => createTokoSepatuLabels(), []);
  const dateLocale = "id-ID";

  const state = useReusableDashboard({
    config: tokoSepatuWidgetConfig,
    dataSource: source,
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
      loading={state.loading}
      error={state.error}
      filters={state.filters}
      onFilterChange={state.updateFilter}
      onResetFilters={state.resetFilters}
      onRefresh={state.refresh}
      data={state.data}
      dateLocale={dateLocale}
      liveUpdateEnabled={state.liveUpdateEnabled}
    />
  );
}
