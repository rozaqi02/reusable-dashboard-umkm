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


export function ReusableDashboardView({
  config, labels, loading, error, filters,
  onFilterChange, onResetFilters, onRefresh,
  data, dateLocale, liveUpdateEnabled,
  supabase, dashboardConfig, onReconfigure,
}) {
  
  
  
  const [wizardDismissed, setWizardDismissed] = React.useState(false);
  const [pageSize, setPageSize] = React.useState(() => {
    try {
      const stored = localStorage.getItem("rdb_table_page_size");
      if (stored) {
        const val = parseInt(stored, 10);
        if ([5, 10, 25, 50].includes(val)) return val;
      }
    } catch (e) {}
    return 10;
  });

  const configIssues = React.useMemo(() => {
    if (wizardDismissed) return [];

    
    
    if (dashboardConfig) {
      const { issues } = validateDashboardConfig(dashboardConfig);
      return issues;
    }

    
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
      
      {showWizard && (
        <SetupWizard
          issues={configIssues}
          onDismiss={() => setWizardDismissed(true)}
          supabase={supabase}
        />
      )}

      <div className="rdb-view-container">

        
        <div className="rdb-header-panel">
          <div className="rdb-header-top">
            <div className="rdb-header-title-group">
              <span className="rdb-h1">{labels?.title ?? "Dashboard"}</span>
              {liveUpdateEnabled ? (
                <Badge status="success">{labels?.liveUpdate ?? "Live"}</Badge>
              ) : null}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {onReconfigure && (
                <Button variant="secondary" size="sm" onClick={onReconfigure} title="Buka Setup Wizard">
                  <Icon name="Settings" size={16} />
                  <span>Wizard</span>
                </Button>
              )}
              <Button variant="secondary" size="sm" onClick={() => onRefresh()} title={labels?.refresh ?? "Refresh"}>
                <Icon name="RotateCcw" size={16} />
              </Button>
            </div>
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
            onFilterChange={onFilterChange} onResetFilters={onResetFilters}
            showAudience={Boolean(
              config?.widgets?.charts?.some(c => c.type === "audiencePie") ||
              config?.widgets?.table?.columns?.some(c => c.id === "audience")
            )} />
        </div>

        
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

        
        <div className="rdb-charts-grid">
          {config.widgets.charts.map(widget => (
            <ChartCard key={widget.id} widget={widget} labels={labels ?? {}}
              loading={loading} filters={filters ?? {}} chartData={data?.charts ?? {}}
              onFilterChange={onFilterChange} />
          ))}
        </div>

        
        <div className="rdb-card" style={{ padding: 16 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12, marginBottom:12 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }} className="rdb-h3">
              <Icon name={config.widgets.table.icon ?? "Calendar"} size={18} />
              <span>{labels?.[config.widgets.table.label] ?? config.widgets.table.label}</span>
            </div>
            <div className="rdb-table-size-selector" style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <label htmlFor="rdb-pagesize-select" className="rdb-caption">
                {labels?.pageSizeLabel ?? "Tampilkan:"}
              </label>
              <select
                id="rdb-pagesize-select"
                className="rdb-select rdb-select-sm"
                value={pageSize}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setPageSize(val);
                  try {
                    localStorage.setItem("rdb_table_page_size", String(val));
                  } catch (err) {}
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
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
              pageSize={pageSize}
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
  
  supabase: PropTypes.object,
  
  dashboardConfig: PropTypes.object,
  onReconfigure: PropTypes.func,
};
