/**
 * Contoh integrasi modul reusable dashboard pada aplikasi UMKM non-travel.
 *
 * Contoh ini menunjukkan bahwa modul dapat digunakan ulang pada domain
 * bisnis yang berbeda (penjualan produk) dengan perubahan hanya pada:
 * 1. Widget configuration (dummyUmkmWidgetConfig)
 * 2. Data source (custom Supabase source — fungsi query tabel orders)
 * 3. Data adapter (adaptDummyUmkmData dari modul)
 *
 * Komponen inti modul TIDAK diubah.
 */
import React, { useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  ReusableDashboardView,
  dummyUmkmWidgetConfig,
  adaptDummyUmkmData,
  createEmptyDummyUmkmData,
  useReusableDashboard,
} from "@rozaqi02/reusable-dashboard";

// ─── Supabase Client ───────────────────────────────────────────────────────
const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// ─── Custom Data Source (berbeda dari Cidika Travel) ───────────────────────
// Data source ini adalah satu-satunya yang perlu dibuat per klien baru.
// Isinya adalah fungsi query ke tabel Supabase klien yang relevan.
function createDummyUmkmSource(supabaseClient) {
  return {
    async fetchDashboardSnapshot({ fromISO, toISO }) {
      const [ordersRes, recentRes] = await Promise.all([
        supabaseClient
          .from("orders")
          .select("id, created_at, total_amount, status, product_id, customer_name")
          .gte("created_at", fromISO)
          .lte("created_at", toISO)
          .order("created_at", { ascending: true }),
        supabaseClient
          .from("orders")
          .select("id, created_at, customer_name, total_amount, status, product_id")
          .order("created_at", { ascending: false })
          .limit(10),
      ]);

      return {
        bookings: ordersRes.data || [],
        recent: recentRes.data || [],
        packageLocales: [],
        staticCounts: { packages: 0, sections: 0 },
      };
    },
  };
}


// ─── Custom Labels (tanpa i18n, bahasa Indonesia) ──────────────────────────
function createSimpleLabels() {
  const labels = {
    title: "Dashboard UMKM",
    refresh: "Refresh",
    liveUpdate: "Live",
    loadFailed: "Gagal memuat data.",
    retry: "Coba Lagi",
    confirmedOnly: "Selesai",
    pendingOnly: "Menunggu",
    allStatus: "Semua Status",
    showPendingOverlay: "Tampilkan pending",
    allAudience: "Semua",
    audienceDomestic: "Lokal",
    audienceForeign: "Asing",
    customDate: "Kustom",
    reset: "Reset",
    topSort: "Urutkan",
    sortBookings: "Order",
    sortRevenue: "Pendapatan",
    sortDesc: "Tertinggi",
    sortAsc: "Terendah",
    confirmedBookings: "Total Order Selesai",
    confirmedRevenue: "Total Pendapatan",
    dailyTrends: "Tren Harian",
    statusDistribution: "Distribusi Status",
    recentBookings: "Order Terbaru",
    noRecentBookings: "Belum ada order",
    date: "Tanggal",
    customer: "Pelanggan",
    total: "Total",
    status: "Status",
  };

  labels.dayLabel = (count) => `${count} hari`;
  labels.formatStatusLabel = (s) => s;
  labels.formatAudienceLabel = (a) => a;

  return labels;
}

const source = createDummyUmkmSource(supabase);

/**
 * Halaman Dashboard UMKM Non-Travel.
 * Menggunakan dummyUmkmWidgetConfig yang menampilkan:
 * - 2 stat cards: Total Order, Total Pendapatan
 * - 2 charts: Tren harian, Distribusi status
 * - 1 tabel: Order terbaru
 */
export default function DummyUmkmDashboard() {
  const labels = useMemo(() => createSimpleLabels(), []);

  const state = useReusableDashboard({
    config: dummyUmkmWidgetConfig,
    dataSource: source,
    adapter: adaptDummyUmkmData,
    createEmptyState: createEmptyDummyUmkmData,
    languageCode: "id",
    dateLocale: "id-ID",
    labels,
  });

  return (
    <ReusableDashboardView
      config={dummyUmkmWidgetConfig}
      labels={labels}
      loading={state.loading}
      error={state.error}
      filters={state.filters}
      onFilterChange={state.updateFilter}
      onResetFilters={state.resetFilters}
      onRefresh={state.refresh}
      data={state.data}
      dateLocale="id-ID"
      liveUpdateEnabled={state.liveUpdateEnabled}
    />
  );
}
