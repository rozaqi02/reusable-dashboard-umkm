import React from "react";
import PropTypes from "prop-types";
import "./dashboard.css";
import Icon from "./atoms/Icon.jsx";
import SkeletonLoader from "./atoms/SkeletonLoader.jsx";
import Button from "./atoms/Button.jsx";
import Badge from "./atoms/Badge.jsx";
import StatCard from "./molecules/StatCard.jsx";
import FilterPanel from "./organisms/FilterPanel.jsx";
import ChartCard from "./organisms/ChartCard.jsx";
import DataTable from "./organisms/DataTable.jsx";
import { SetupWizard } from "./SetupWizard.jsx";
import { validateDashboardConfig } from "../config/createDashboardConfig.js";

/**
 * ReusableDashboardView — Komponen halaman (Page) dashboard utama.
 *
 * Fitur tambahan (revisi dosen — Opsi B):
 * - Secara otomatis mendeteksi apakah konfigurasi sudah valid.
 * - Jika belum valid, menampilkan SetupWizard (pop-up panduan interaktif).
 * - Developer dapat menutup wizard untuk lanjut tanpa konfigurasi.
 * - Prop `supabase` opsional: mengaktifkan fitur baca tabel langsung di wizard.
 * - Prop `dashboardConfig` opsional: jika diisi (hasil createDashboardConfig),
 *   validasi dilakukan otomatis.
 *
 * @param {object} props
 * @param {object}   props.config            - Konfigurasi widget dashboard.
 * @param {object}   props.labels            - Objek label i18n.
 * @param {boolean}  props.loading           - Status loading data.
 * @param {string}   [props.error]           - Pesan error jika ada.
 * @param {object}   [props.filters]         - State filter dashboard.
 * @param {Function} props.onFilterChange    - Callback perubahan filter.
 * @param {Function} props.onResetFilters    - Callback reset filter.
 * @param {Function} props.onRefresh         - Callback refresh data.
 * @param {object}   [props.data]            - Data dashboard.
 * @param {string}   [props.dateLocale]      - Locale untuk format tanggal.
 * @param {boolean}  [props.liveUpdateEnabled] - Apakah live update aktif.
 * @param {object}   [props.supabase]        - Supabase client (aktifkan fitur baca tabel di wizard).
 * @param {object}   [props.dashboardConfig] - Hasil createDashboardConfig() untuk validasi otomatis.
 */
export function ReusableDashboardView({
  config, labels, loading, error, filters,
  onFilterChange, onResetFilters, onRefresh,
  data, dateLocale, liveUpdateEnabled,
  supabase, dashboardConfig,
}) {
  // ── Deteksi apakah setup wizard perlu ditampilkan ──────────────────
  // Validasi dilakukan berdasarkan dashboardConfig (jika ada) atau
  // pengecekan manual pada prop config & labels.
  const [wizardDismissed, setWizardDismissed] = React.useState(false);

  const configIssues = React.useMemo(() => {
    if (wizardDismissed) return [];

    // Jika developer menyertakan dashboardConfig (dari createDashboardConfig),
    // gunakan validator bawaan factory
    if (dashboardConfig) {
      const { issues } = validateDashboardConfig(dashboardConfig);
      return issues;
    }

    // Fallback: validasi manual pada prop langsung
    const issues = [];
    if (!config)                              issues.push("Prop 'config' (widgetConfig) belum diisi.");
    if (!config?.widgets?.stats?.length)      issues.push("widgetConfig.widgets.stats kosong. Tambahkan minimal 1 stat card.");
    if (!config?.widgets?.charts?.length)     issues.push("widgetConfig.widgets.charts kosong. Tambahkan minimal 1 chart.");
    if (!config?.widgets?.table?.columns?.length) issues.push("widgetConfig.widgets.table.columns kosong.");
    if (!labels)                              issues.push("Prop 'labels' belum diisi.");
    if (!labels?.title)                       issues.push("labels.title belum diisi.");
    if (!labels?.formatStatusLabel)           issues.push("labels.formatStatusLabel (function) belum diisi.");
    return issues;
  }, [config, labels, dashboardConfig, wizardDismissed]);

  const showWizard = !wizardDismissed && configIssues.length > 0;

  // ── Guard: jika config benar-benar null, render wizard saja ────────
  if (!config || !config.widgets) {
    return (
      <div className="rdb-view">
        <SetupWizard
          issues={["Prop 'config' (widgetConfig) belum diisi atau tidak valid."]}
          onDismiss={() => setWizardDismissed(true)}
          supabase={supabase}
        />
      </div>
    );
  }

  return (
    <div className="rdb-view">
      {/* Setup Wizard (muncul saat konfigurasi belum lengkap) */}
      {showWizard && (
        <SetupWizard
          issues={configIssues}
          onDismiss={() => setWizardDismissed(true)}
          supabase={supabase}
        />
      )}

      <div className="rdb-view-container">

        {/* Header + Filter */}
        <div className="rdb-header-panel">
          <div className="rdb-header-top">
            <div className="rdb-header-title-group">
              <span className="rdb-h1">{labels?.title ?? "Dashboard"}</span>
              {liveUpdateEnabled ? (
                <Badge status="success">{labels?.liveUpdate ?? "Live"}</Badge>
              ) : null}
            </div>
            <Button variant="secondary" size="sm" onClick={() => onRefresh()} title={labels?.refresh ?? "Refresh"}>
              <Icon name="RotateCcw" size={16} />
            </Button>
          </div>

          {error ? (
            <div className="rdb-error-banner">
              <span>{error}</span>
              <Button variant="secondary" size="sm" onClick={() => onRefresh()}>
                {labels?.retry ?? "Retry"}
              </Button>
            </div>
          ) : null}

          <FilterPanel filters={filters} labels={labels}
            onFilterChange={onFilterChange} onResetFilters={onResetFilters} />
        </div>

        {/* Stat Cards */}
        <div className="rdb-stats-grid">
          {loading
            ? Array.from({ length: config.widgets.stats.length || 4 }).map((_, i) => (
                <SkeletonLoader key={i} style={{ height: 112 }} />
              ))
            : config.widgets.stats.map(widget => (
                <StatCard key={widget.id}
                  label={labels?.[widget.label] ?? widget.label}
                  value={data?.stats?.[widget.valueKey] ?? 0}
                  icon={widget.icon}
                  format={widget.format}
                  accentColor={widget.accentColor}
                />
              ))}
        </div>

        {/* Chart Cards */}
        <div className="rdb-charts-grid">
          {config.widgets.charts.map(widget => (
            <ChartCard key={widget.id} widget={widget} labels={labels ?? {}}
              loading={loading} filters={filters ?? {}} chartData={data?.charts ?? {}} />
          ))}
        </div>

        {/* Data Table */}
        <div className="rdb-card" style={{ padding: 16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}
            className="rdb-h3">
            <Icon name={config.widgets.table.icon ?? "Calendar"} size={18} />
            {labels?.[config.widgets.table.label] ?? config.widgets.table.label}
          </div>
          {loading ? (
            <SkeletonLoader style={{ height: 192 }} />
          ) : (
            <DataTable
              columns={config.widgets.table.columns}
              data={data?.table?.recentBookings ?? []}
              labels={labels ?? {}}
              dateLocale={dateLocale ?? "id-ID"}
              emptyLabel={labels?.[config.widgets.table.emptyLabel] ?? config.widgets.table.emptyLabel}
              searchable={true}
              sortable={true}
              pageSize={10}
            />
          )}
        </div>

      </div>
    </div>
  );
}

ReusableDashboardView.propTypes = {
  config: PropTypes.object.isRequired,
  labels: PropTypes.object.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
  filters: PropTypes.object,
  onFilterChange: PropTypes.func.isRequired,
  onResetFilters: PropTypes.func.isRequired,
  onRefresh: PropTypes.func.isRequired,
  data: PropTypes.object,
  dateLocale: PropTypes.string,
  liveUpdateEnabled: PropTypes.bool,
  /** Supabase client — aktifkan fitur baca tabel di wizard */
  supabase: PropTypes.object,
  /** Hasil createDashboardConfig() — untuk validasi otomatis wizard */
  dashboardConfig: PropTypes.object,
};
