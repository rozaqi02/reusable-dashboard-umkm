/**
 * Contoh integrasi modul reusable dashboard pada aplikasi Cidika Travel.
 *
 * File ini menunjukkan bagaimana consumer menggunakan modul dengan:
 * 1. Widget configuration (cidikaWidgetConfig)
 * 2. Data source (createSupabaseSource)
 * 3. Data adapter (adaptDashboardData)
 * 4. Hook orchestration (useReusableDashboard)
 * 5. Presentation (ReusableDashboardView)
 */
import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { createClient } from "@supabase/supabase-js";
import {
  ReusableDashboardView,
  cidikaWidgetConfig,
  createSupabaseSource,
  adaptDashboardData,
  createEmptyDashboardData,
  createDashboardLabels,
  useReusableDashboard,
} from "@rozaqi02/reusable-dashboard";

// Inisialisasi Supabase client
const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// Buat data source dari Supabase
const source = createSupabaseSource(supabase);

/**
 * Halaman Dashboard Admin Cidika Travel.
 * Menggunakan cidikaWidgetConfig yang menampilkan:
 * - 4 stat cards: Confirmed Bookings, Revenue, Avg Revenue, Conversion Rate
 * - 4 charts: Daily Trends, Status Distribution, Audience Distribution, Top Packages
 * - 1 tabel: Recent Bookings
 */
export default function AdminDashboard() {
  const { t, i18n } = useTranslation();
  const languageCode = (i18n.language || "id").slice(0, 2);
  const dateLocale = languageCode === "id" ? "id-ID" : "en-US";
  const labels = useMemo(() => createDashboardLabels(t), [t]);

  const state = useReusableDashboard({
    config: cidikaWidgetConfig,
    dataSource: source,
    adapter: adaptDashboardData,
    createEmptyState: createEmptyDashboardData,
    languageCode,
    dateLocale,
    labels,
  });

  return (
    <ReusableDashboardView
      config={cidikaWidgetConfig}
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
