
export function createDashboardConfig({
  widgetConfig,
  dataSource,
  adapter,
  createEmptyState,
  labels,
  languageCode = "id",
  dateLocale = "id-ID",
}) {
  
  const missing = [];
  if (!widgetConfig)    missing.push("widgetConfig");
  if (!dataSource)      missing.push("dataSource");
  if (!adapter)         missing.push("adapter");
  if (!createEmptyState) missing.push("createEmptyState");

  return {
    
    config: widgetConfig,
    dataSource,
    adapter,
    createEmptyState,
    languageCode,
    dateLocale,
    labels,

    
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
