/**
 * createDashboardConfig — Factory function untuk mengemas semua konfigurasi
 * dashboard dalam satu objek tunggal.
 *
 * Sebelum adanya factory ini, developer harus menyiapkan 3 file terpisah
 * (widgetConfig, adapter, dataSource) dan mengimpornya satu per satu ke hook.
 * Dengan factory ini cukup 1 objek yang diserahkan ke useReusableDashboard.
 *
 * @param {object} options
 * @param {object}   options.widgetConfig    - Konfigurasi widget deklaratif.
 * @param {object}   options.dataSource      - Objek data source (fetchDashboardSnapshot, subscribeLiveUpdate).
 * @param {Function} options.adapter         - Fungsi adapter pure function.
 * @param {Function} options.createEmptyState - Fungsi pembuat state kosong.
 * @param {object}   [options.labels]        - Objek label UI (opsional, bisa di-override di komponen).
 * @param {string}   [options.languageCode="id"] - Kode bahasa (id / en).
 * @param {string}   [options.dateLocale="id-ID"] - Locale format tanggal.
 *
 * @returns {object} Objek config terpadu yang siap dipakai useReusableDashboard.
 *
 * @example
 * // Sebelum (3 import terpisah):
 * const source = createCidikaSupabaseSource(supabase);
 * useReusableDashboard({ config: cidikaWidgetConfig, dataSource: source,
 *   adapter: adaptCidikaDashboardData, createEmptyState: createEmptyDashboardData, ... })
 *
 * // Sesudah (1 file config):
 * const dashboardConfig = createDashboardConfig({
 *   widgetConfig: cidikaWidgetConfig,
 *   dataSource: createCidikaSupabaseSource(supabase),
 *   adapter: adaptCidikaDashboardData,
 *   createEmptyState: createEmptyDashboardData,
 * });
 * useReusableDashboard(dashboardConfig)
 */
export function createDashboardConfig({
  widgetConfig,
  dataSource,
  adapter,
  createEmptyState,
  labels,
  languageCode = "id",
  dateLocale = "id-ID",
}) {
  // Validasi minimal — membantu developer yang lupa mengisi bagian penting
  const missing = [];
  if (!widgetConfig)    missing.push("widgetConfig");
  if (!dataSource)      missing.push("dataSource");
  if (!adapter)         missing.push("adapter");
  if (!createEmptyState) missing.push("createEmptyState");

  return {
    // Properti yang langsung dibaca useReusableDashboard
    config: widgetConfig,
    dataSource,
    adapter,
    createEmptyState,
    languageCode,
    dateLocale,
    labels,

    // Metadata untuk setup wizard & validasi
    _meta: {
      isValid: missing.length === 0,
      missing,
      hasDataSource: Boolean(dataSource?.fetchDashboardSnapshot),
      hasRealtimeSupport: Boolean(dataSource?.subscribeLiveUpdate),
      hasLabels: Boolean(labels),
      widgetCount: {
        stats: widgetConfig?.widgets?.stats?.length ?? 0,
        charts: widgetConfig?.widgets?.charts?.length ?? 0,
        tableColumns: widgetConfig?.widgets?.table?.columns?.length ?? 0,
      },
    },
  };
}

/**
 * Memvalidasi apakah sebuah dashboardConfig sudah lengkap dan siap dipakai.
 * Digunakan oleh SetupWizard untuk menentukan apakah perlu menampilkan panduan.
 *
 * @param {object} dashboardConfig - Hasil dari createDashboardConfig.
 * @returns {{ valid: boolean, issues: string[] }}
 */
export function validateDashboardConfig(dashboardConfig) {
  const issues = [];

  if (!dashboardConfig) {
    return { valid: false, issues: ["dashboardConfig tidak ditemukan. Pastikan sudah memanggil createDashboardConfig()."] };
  }

  const meta = dashboardConfig?._meta;

  if (!meta) {
    issues.push("Config tidak dibuat melalui createDashboardConfig(). Gunakan factory function ini untuk validasi otomatis.");
  } else {
    if (meta.missing.length > 0) {
      meta.missing.forEach(m => issues.push(`Properti wajib belum diisi: "${m}"`));
    }
    if (!meta.hasDataSource) {
      issues.push("dataSource.fetchDashboardSnapshot() tidak ditemukan. Pastikan sudah membuat data source yang benar.");
    }
  }

  if (!dashboardConfig.config?.widgets?.stats?.length) {
    issues.push("widgetConfig.widgets.stats kosong. Tambahkan minimal 1 stat card.");
  }
  if (!dashboardConfig.config?.widgets?.charts?.length) {
    issues.push("widgetConfig.widgets.charts kosong. Tambahkan minimal 1 chart.");
  }
  if (!dashboardConfig.config?.widgets?.table?.columns?.length) {
    issues.push("widgetConfig.widgets.table.columns kosong. Tambahkan minimal 1 kolom tabel.");
  }
  if (!dashboardConfig.labels) {
    issues.push("labels belum diisi. Sediakan objek labels agar teks UI tampil dengan benar.");
  }

  return { valid: issues.length === 0, issues };
}
