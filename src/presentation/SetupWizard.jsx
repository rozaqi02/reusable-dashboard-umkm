import React, { useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import "./dashboard.css";

// ─── Konstanta kolom standar preset ──────────────────────────────────
const PRESET_SIGNATURES = {
  cidika: {
    name: "Cidika Travel",
    tables: ["bookings", "packages", "package_locales"],
  },
  tokoSepatu: {
    name: "Toko Sepatu / E-Commerce",
    tables: ["orders", "products", "customers"],
  },
};

function detectPreset(tables) {
  if (!tables || tables.length === 0) return null;
  const tSet = new Set(tables);
  if (PRESET_SIGNATURES.cidika.tables.every(t => tSet.has(t))) return "cidika";
  if (PRESET_SIGNATURES.tokoSepatu.tables.every(t => tSet.has(t))) return "tokoSepatu";
  return null;
}

// ─── Code Generator ───────────────────────────────────────────────────
// Menerima mapping yang dipilih user dan menghasilkan kode siap pakai
function generateCode(mapping) {
  const {
    tableName,
    colDate, colStatus, colTotal, colCustomer, colItem,
    dashTitle, confirmedValue, pendingValue,
  } = mapping;

  const safeTitle  = dashTitle    || "Dashboard";
  const confirmed  = confirmedValue || "confirmed";
  const pending    = pendingValue   || "pending";
  const safeCustomer = colCustomer || "customer_name";
  const safeItem     = colItem     || "-";
  const colTotalFull = colTotal    || "total";

  const dataSource = `// src/datasources/myDashboardSource.js
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard
// Tabel: ${tableName}

export function createMyDashboardSource(supabase) {
  return {
    async fetchDashboardSnapshot({ fromISO, toISO, statusScope }) {
      const allQuery = supabase
        .from("${tableName}")
        .select("id, ${colDate}, ${colStatus}, ${colTotalFull}${colCustomer !== "customer_name" ? `, ${colCustomer}` : ", customer_name"}${colItem !== "-" ? `, ${colItem}` : ""}")
        .gte("${colDate}", fromISO)
        .lte("${colDate}", toISO)
        .order("${colDate}", { ascending: true });

      const recentQuery = supabase
        .from("${tableName}")
        .select("id, ${colDate}, ${colStatus}, ${colTotalFull}${colCustomer !== "customer_name" ? `, ${colCustomer}` : ", customer_name"}${colItem !== "-" ? `, ${colItem}` : ""}")
        .gte("${colDate}", fromISO)
        .lte("${colDate}", toISO)
        .order("${colDate}", { ascending: false })
        .limit(10);

      if (statusScope && statusScope !== "all") {
        recentQuery.eq("${colStatus}", statusScope);
      }

      const [allRes, recentRes] = await Promise.all([allQuery, recentQuery]);

      return {
        bookings: allRes.data   || [],  // semua transaksi (untuk chart & stats)
        recent:   recentRes.data || [], // 10 terbaru (untuk tabel)
        packageLocales: [],
        staticCounts: { packages: 0, sections: 0 },
      };
    },

    subscribeLiveUpdate(onEvent) {
      const ch = supabase
        .channel("rdb-dashboard-live")
        .on("postgres_changes", { event: "*", schema: "public", table: "${tableName}" }, onEvent)
        .subscribe();
      return () => supabase.removeChannel(ch);
    },
  };
}`;

  const adapter = `// src/adapters/myDashboardAdapter.js
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard
// Mapping kolom: status="${colStatus}", total="${colTotalFull}", tanggal="${colDate}"

import { toNumber, buildDayBuckets } from "@rozaqi02/reusable-dashboard";

export function createEmptyMyDashboardData() {
  return {
    stats:  { bookingsConfirm: 0, revenueConfirm: 0 },
    charts: { dailyTrends: [], statusDistribution: [],
              audienceDistribution: [], topPackages: [] },
    table:  { recentBookings: [] },
  };
}

export function adaptMyDashboardData({ raw, range, dateLocale, labels }) {
  if (!raw) return createEmptyMyDashboardData();

  const buckets   = buildDayBuckets(range.daysWindow, range.fromISO, dateLocale);
  const dayMap    = new Map(buckets.map(b => [b.dateKey, b]));
  const statusMap = new Map();
  let confirmed = 0, revenue = 0;

  (raw.bookings || []).forEach(row => {
    const status = String(row["${colStatus}"] || "pending").toLowerCase();
    const amount = toNumber(row["${colTotalFull}"]);
    const dayKey = String(row["${colDate}"] || "").slice(0, 10);

    statusMap.set(status, (statusMap.get(status) || 0) + 1);
    const bucket = dayMap.get(dayKey);
    if (bucket) {
      if (status === "${confirmed}") { bucket.count++; bucket.revenue += amount; }
      if (status === "${pending}")   { bucket.pendingCount++; }
    }
    if (status === "${confirmed}") { confirmed++; revenue += amount; }
  });

  const avgRevenue     = confirmed > 0 ? Math.round(revenue / confirmed) : 0;
  const totalTx        = (raw.bookings || []).length;
  const conversionRate = totalTx > 0 ? Math.round((confirmed / totalTx) * 100) : 0;

  return {
    stats: {
      bookingsConfirm: confirmed,
      revenueConfirm:  revenue,
      avgRevenue,
      conversionRate,
    },
    charts: {
      dailyTrends: buckets,
      statusDistribution: Array.from(statusMap.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([status, count]) => ({
          status, count,
          label: labels?.formatStatusLabel?.(status) || status,
        })),
      audienceDistribution: [],
      topPackages: [],
    },
    table: {
      recentBookings: (raw.recent || []).map(row => ({
        id:           row.id,
        createdAt:    row["${colDate}"],
        customerName: row["${colCustomer}"] || "-",
        packageName:  ${colItem !== "-" ? `row["${colItem}"] || "-"` : '"-"'},
        audienceLabel: "-",
        totalIDR:     toNumber(row["${colTotalFull}"]),
        status:       String(row["${colStatus}"] || "pending").toLowerCase(),
        statusLabel:  labels?.formatStatusLabel?.(row["${colStatus}"]) || row["${colStatus}"],
      })),
    },
  };
}`;

  const widgetConfig = `// src/config/myDashboardConfig.js
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard

export const myDashboardConfig = {
  id: "my.custom.dashboard",
  defaultFilters: {
    statusScope: "${confirmed}",
    daysPreset: 30,
    sortPkgBy: "bookings",
    sortPkgDir: "desc",
  },
  widgets: {
    stats: [
      { id: "orders",     label: "confirmedBookings", icon: "TrendingUp",
        valueKey: "bookingsConfirm", format: "number",   accentColor: "blue" },
      { id: "revenue",    label: "confirmedRevenue",  icon: "DollarSign",
        valueKey: "revenueConfirm",  format: "currency", accentColor: "green" },
      { id: "avg",        label: "avgRevenue",         icon: "Users",
        valueKey: "avgRevenue",       format: "currency", accentColor: "violet" },
      { id: "conversion", label: "conversionRate",     icon: "PieChart",
        valueKey: "conversionRate",   format: "percent",  accentColor: "orange" },
    ],
    charts: [
      { id: "trend",  type: "dailyArea", label: "dailyTrends",        icon: "BarChart3" },
      { id: "status", type: "statusPie", label: "statusDistribution", icon: "PieChart" },
    ],
    table: {
      id: "recentTx", label: "recentBookings", icon: "Calendar",
      emptyLabel: "noRecentBookings",
      columns: [
        { id: "date",     label: "date",     accessor: "createdAt",  type: "date" },
        { id: "customer", label: "customer", accessor: "customerName" },${colItem !== "-" ? `
        { id: "item",     label: "package",  accessor: "packageName" },` : ""}
        { id: "total",    label: "total",    accessor: "totalIDR",   type: "currency" },
        { id: "status",   label: "status",   accessor: "statusLabel",
          type: "statusBadge", statusAccessor: "status" },
      ],
    },
  },
};`;

  const dashboard = `// src/pages/admin/Dashboard.jsx
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard
// Salin file ini ke halaman dashboard kamu.

import React from "react";
import { supabase } from "../../lib/supabaseClient.js";
import {
  ReusableDashboardView,
  useReusableDashboard,
  createDashboardConfig,
} from "@rozaqi02/reusable-dashboard";

// Import 3 file yang digenerate wizard
import { myDashboardConfig }    from "./myDashboardConfig";
import { createMyDashboardSource } from "./myDashboardSource";
import { adaptMyDashboardData, createEmptyMyDashboardData } from "./myDashboardAdapter";

// Data source — dibuat sekali di luar komponen
const source = createMyDashboardSource(supabase);

// Label UI — sesuaikan teks dengan bahasa/konteks bisnis kamu
const labels = {
  title: "${safeTitle}",
  refresh: "Refresh",
  liveUpdate: "Live update",
  loadFailed: "Gagal memuat data.",
  retry: "Coba Lagi",
  confirmedOnly: "Selesai",
  pendingOnly: "Proses",
  allStatus: "Semua Status",
  showPendingOverlay: "Tampilkan pending",
  reset: "Reset",
  confirmedBookings: "Total Transaksi",
  confirmedRevenue: "Total Pendapatan",
  avgRevenue: "Rata-rata / Transaksi",
  conversionRate: "Conversion Rate",
  dailyTrends: "Tren Harian",
  statusDistribution: "Distribusi Status",
  recentBookings: "Transaksi Terbaru",
  noRecentBookings: "Belum ada transaksi",
  date: "Tanggal",
  customer: "Pelanggan",
  package: "Item",
  total: "Total",
  status: "Status",
  bookingsMetric: "Transaksi",
  revenueMetric: "Pendapatan",
  confirmedBookingMetric: "Transaksi (Selesai)",
  confirmedRevenueMetric: "Pendapatan (Selesai)",
  dayLabel: n => n + " hari",
  formatStatusLabel: s =>
    ({ "${confirmed}": "Selesai", "${pending}": "Proses" })[s] || (s || "-"),
  formatAudienceLabel: v => v || "-",
};

// Kemas semua jadi 1 objek
const dashboardConfig = createDashboardConfig({
  widgetConfig: myDashboardConfig,
  dataSource:   source,
  adapter:      adaptMyDashboardData,
  createEmptyState: createEmptyMyDashboardData,
  languageCode: "id",
  dateLocale:   "id-ID",
  labels,
});

export default function Dashboard() {
  const state = useReusableDashboard({ ...dashboardConfig, labels });
  return (
    <ReusableDashboardView
      config={dashboardConfig.config}
      labels={labels}
      loading={state.loading}
      error={state.error}
      filters={state.filters}
      onFilterChange={state.updateFilter}
      onResetFilters={state.resetFilters}
      onRefresh={state.refresh}
      data={state.data}
      dateLocale={dashboardConfig.dateLocale}
      liveUpdateEnabled={state.liveUpdateEnabled}
      supabase={supabase}
      dashboardConfig={dashboardConfig}
    />
  );
}`;

  return { dataSource, adapter, widgetConfig, dashboard };
}

// ─── Komponen utama ───────────────────────────────────────────────────
export function SetupWizard({ issues = [], onDismiss, supabase }) {
  const [dismissed, setDismissed] = useState(false);
  const [step, setStep]           = useState(0);

  // Deteksi otomatis
  const [detecting, setDetecting]       = useState(true);
  const [tables, setTables]             = useState([]);
  const [columns, setColumns]           = useState({}); // { tableName: [col1, col2, ...] }
  const [supabaseOk, setSupabaseOk]     = useState(false);
  const [detectionDone, setDetectionDone] = useState(false);

  // Pertanyaan awal
  const [userHasDashboard, setUserHasDashboard] = useState(null);

  // Column mapping state
  const [selectedTable,  setSelectedTable]  = useState("");
  const [colDate,        setColDate]        = useState("");
  const [colStatus,      setColStatus]      = useState("");
  const [colTotal,       setColTotal]       = useState("");
  const [colCustomer,    setColCustomer]    = useState("");
  const [colItem,        setColItem]        = useState("");
  const [confirmedVal,   setConfirmedVal]   = useState("confirmed");
  const [pendingVal,     setPendingVal]     = useState("pending");
  const [dashTitle,      setDashTitle]      = useState("Dashboard");
  const [loadingColumns, setLoadingColumns] = useState(false);

  // Generated code
  const [generatedCode, setGeneratedCode] = useState(null);
  const [activeCodeTab, setActiveCodeTab] = useState("dataSource");
  const [copied, setCopied]               = useState("");

  // ── Deteksi Supabase & tabel saat mount ──────────────────────────
  useEffect(() => {
    if (!supabase) {
      setDetecting(false);
      setDetectionDone(true);
      return;
    }
    (async () => {
      try {
        // Strategi 1: coba RPC get_tables (jika sudah dibuat user)
        const { data: rpcData, error: rpcErr } = await supabase.rpc("rdb_get_tables");
        if (!rpcErr && Array.isArray(rpcData)) {
          setTables(rpcData.map(r => typeof r === "string" ? r : (r.table_name || r.name || r)));
          setSupabaseOk(true);
        } else {
          // Strategi 2: coba information_schema via PostgREST
          const { data: schemaData, error: schemaErr } = await supabase
            .from("information_schema.tables")
            .select("table_name")
            .eq("table_schema", "public")
            .eq("table_type", "BASE TABLE")
            .order("table_name");
          if (!schemaErr && schemaData) {
            setTables(schemaData.map(r => r.table_name));
            setSupabaseOk(true);
          } else {
            // Strategi 3: Supabase tersambung tapi tidak bisa baca schema
            // Cek koneksi saja dengan ping table yang tidak ada
            const { error: pingErr } = await supabase
              .from("_rdb_ping_").select("*").limit(1);
            // Kode 42P01 = table does not exist = koneksi OK tapi tabel tidak ada
            // PGRST116 = same thing via PostgREST
            const connected = !pingErr
              || pingErr.code === "42P01"
              || pingErr.code === "PGRST116"
              || (pingErr.message || "").includes("does not exist");
            setSupabaseOk(connected);
            // Tabel harus diisi manual
            setTables([]);
          }
        }
      } catch {
        setSupabaseOk(false);
      } finally {
        setDetecting(false);
        setDetectionDone(true);
      }
    })();
  }, [supabase]);

  // ── Baca kolom saat tabel dipilih ────────────────────────────────
  const loadColumns = useCallback(async (tbl) => {
    if (!supabase || !tbl || columns[tbl]) return;
    setLoadingColumns(true);
    try {
      // Strategi 1: RPC rdb_get_columns
      const { data: rpcCols, error: rpcErr } = await supabase
        .rpc("rdb_get_columns", { p_table: tbl });
      if (!rpcErr && Array.isArray(rpcCols)) {
        const colObjs = rpcCols.map(c =>
          typeof c === "string"
            ? { column_name: c, data_type: "unknown" }
            : { column_name: c.column_name || c.name || c, data_type: c.data_type || "unknown" }
        );
        setColumns(prev => ({ ...prev, [tbl]: colObjs }));
        autoDetectCols(colObjs);
        return;
      }

      // Strategi 2: information_schema.columns
      const { data: schemaCols, error: schemaErr } = await supabase
        .from("information_schema.columns")
        .select("column_name, data_type")
        .eq("table_schema", "public")
        .eq("table_name", tbl)
        .order("ordinal_position");
      if (!schemaErr && schemaCols) {
        setColumns(prev => ({ ...prev, [tbl]: schemaCols }));
        autoDetectCols(schemaCols);
        return;
      }

      // Strategi 3: ambil 1 baris dan baca key-nya
      const { data: sampleRow, error: sampleErr } = await supabase
        .from(tbl).select("*").limit(1);
      if (!sampleErr && sampleRow && sampleRow.length > 0) {
        const colObjs = Object.keys(sampleRow[0]).map(k => ({
          column_name: k,
          data_type: typeof sampleRow[0][k],
        }));
        setColumns(prev => ({ ...prev, [tbl]: colObjs }));
        autoDetectCols(colObjs);
        return;
      }

      // Strategi 4: tabel ada tapi kosong — ambil kolom dari error meta
      // Tidak ada cara lain tanpa RPC — beri tahu user
      setColumns(prev => ({ ...prev, [tbl]: [] }));
    } catch {
      setColumns(prev => ({ ...prev, [tbl]: [] }));
    } finally {
      setLoadingColumns(false);
    }
  }, [supabase, columns]);

  function autoDetectCols(colObjs) {
    const find = (candidates) =>
      colObjs.find(c => candidates.includes(c.column_name.toLowerCase()))?.column_name || "";
    setColDate(find(["created_at","tanggal","date","transaction_date","order_date","waktu"]));
    setColStatus(find(["status","state","kondisi","order_status","payment_status"]));
    setColTotal(find(["total","total_idr","total_amount","total_price","harga_total","amount","nominal","harga","biaya"]));
    setColCustomer(find(["customer_name","nama_pelanggan","nama","name","client_name","buyer_name","pelanggan"]));
    setColItem(find(["service_type","item_name","product_name","package_name","layanan","produk","nama_layanan","jenis","nama_produk"]));
  }

  // ── Copy to clipboard ─────────────────────────────────────────────
  function copyCode(text, label) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    });
  }

  function handleDismiss() {
    setDismissed(true);
    if (onDismiss) onDismiss();
  }

  // ── Generate kode ─────────────────────────────────────────────────
  function handleGenerate() {
    if (!selectedTable || !colDate || !colStatus || !colTotal) return;
    const code = generateCode({
      tableName: selectedTable,
      colDate, colStatus, colTotal,
      colCustomer: colCustomer || "customer_name",
      colItem:     colItem     || "-",
      dashTitle, confirmedValue: confirmedVal, pendingValue: pendingVal,
    });
    setGeneratedCode(code);
    setStep(3);
  }

  if (dismissed) return null;

  const detectedPreset = detectPreset(tables);
  const tableColumns   = selectedTable ? (columns[selectedTable] || []) : [];
  const colNames       = tableColumns.map(c => c.column_name);

  // Validasi mapping lengkap
  const mappingValid = selectedTable && colDate && colStatus && colTotal;

  // ── Step labels ────────────────────────────────────────────────────
  const stepLabels = ["Deteksi", "Pilih Tabel", "Mapping Kolom", "Kode Siap Pakai"];

  return (
    <div className="rdb-wizard-overlay" role="dialog" aria-modal="true"
      aria-label="Setup Wizard @rozaqi02/reusable-dashboard">
      <div className="rdb-wizard-modal">

        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="rdb-wizard-header">
          <div className="rdb-wizard-header-title">
            <span className="rdb-wizard-logo">🛠️</span>
            <div>
              <div className="rdb-h2" style={{ margin: 0 }}>Setup Dashboard</div>
              <div className="rdb-caption">
                {detecting
                  ? "Mendeteksi kondisi project…"
                  : supabaseOk
                    ? `Supabase tersambung · ${tables.length} tabel ditemukan`
                    : "Panduan konfigurasi @rozaqi02/reusable-dashboard"}
              </div>
            </div>
          </div>
          <button type="button" className="rdb-wizard-close"
            onClick={handleDismiss} title="Tutup">✕</button>
        </div>

        {/* ── Step Nav ───────────────────────────────────────────── */}
        <div className="rdb-wizard-steps">
          {stepLabels.map((label, i) => (
            <button key={i} type="button"
              className={`rdb-wizard-step-btn ${step === i ? "rdb-wizard-step-active" : ""}`}
              onClick={() => { if (i < step || (i === step + 1 && step < 2)) setStep(i); }}>
              <span>{step > i ? "✅" : i + 1}.</span>
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* ── Body ───────────────────────────────────────────────── */}
        <div className="rdb-wizard-body">
          <div className="rdb-wizard-section">

            {/* ══════════════════════════════════════════════════════
                STEP 0 — DETEKSI OTOMATIS
            ══════════════════════════════════════════════════════ */}
            {step === 0 && (
              <>
                {issues.length > 0 && (
                  <div className="rdb-wizard-issues" style={{ marginBottom: 12 }}>
                    <div className="rdb-caption" style={{ fontWeight: 600, marginBottom: 6 }}>
                      Konfigurasi belum lengkap:
                    </div>
                    {issues.map((iss, i) => (
                      <div key={i} className="rdb-wizard-issue-item">
                        <span>❌</span><span className="rdb-body">{iss}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rdb-wizard-flow" style={{ marginBottom: 12 }}>
                  <div className="rdb-caption" style={{ fontWeight: 600, marginBottom: 10 }}>
                    🔍 Hasil deteksi otomatis:
                  </div>
                  {detecting ? (
                    <div className="rdb-body" style={{ color: "var(--rdb-text-muted)" }}>
                      Mendeteksi…
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div className="rdb-wizard-issue-item">
                        <span>{supabaseOk ? "✅" : "❌"}</span>
                        <span className="rdb-body">
                          Supabase {supabaseOk ? "tersambung" : "tidak tersambung — pastikan supabaseClient.js sudah dikonfigurasi dan prop supabase dikirim ke ReusableDashboardView"}
                        </span>
                      </div>
                      {supabaseOk && (
                        <div className="rdb-wizard-issue-item">
                          <span>{tables.length > 0 ? "✅" : "⚠️"}</span>
                          <span className="rdb-body">
                            {tables.length > 0
                              ? `${tables.length} tabel public ditemukan`
                              : "Daftar tabel tidak bisa dibaca otomatis (RLS aktif) — kamu bisa ketik nama tabel di step berikutnya"}
                          </span>
                        </div>
                      )}
                      {supabaseOk && tables.length > 0 && detectedPreset && (
                        <div className="rdb-wizard-issue-item">
                          <span>✅</span>
                          <span className="rdb-body">
                            Tabel cocok dengan preset <strong>{PRESET_SIGNATURES[detectedPreset].name}</strong>
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {!supabaseOk && detectionDone && (
                  <div className="rdb-wizard-alert" style={{ marginBottom: 12 }}>
                    <span className="rdb-wizard-alert-icon">ℹ️</span>
                    <div>
                      <div className="rdb-body" style={{ fontWeight: 600 }}>Aktifkan koneksi Supabase</div>
                      <div className="rdb-caption" style={{ marginTop: 4 }}>
                        Tambahkan prop ke ReusableDashboardView:{" "}
                        <code className="rdb-wizard-code-inline">supabase={"{supabase}"}</code>
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                  <button type="button" className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    onClick={handleDismiss}>Lanjutkan tanpa wizard</button>
                  {supabaseOk && (
                    <button type="button" className="rdb-btn rdb-btn-primary rdb-btn-sm"
                      onClick={() => setStep(1)}>
                      Lanjut → Pilih Tabel
                    </button>
                  )}
                </div>
              </>
            )}

            {/* ══════════════════════════════════════════════════════
                STEP 1 — PILIH TABEL
            ══════════════════════════════════════════════════════ */}
            {step === 1 && (
              <>
                <div className="rdb-wizard-step-title">
                  <span className="rdb-wizard-step-num">2</span>
                  <span className="rdb-h3" style={{ margin: 0 }}>Pilih Tabel Transaksi</span>
                </div>
                <div className="rdb-body" style={{ color: "var(--rdb-text-muted)", marginBottom: 16 }}>
                  Pilih tabel yang berisi data transaksi bisnis kamu.
                </div>

                {/* Tabel terbaca otomatis */}
                {tables.length > 0 && (
                  <>
                    <div className="rdb-caption" style={{ fontWeight: 600, marginBottom: 8 }}>
                      Tabel yang ditemukan:
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
                      {tables.map(tbl => (
                        <button key={tbl} type="button"
                          onClick={() => {
                            setSelectedTable(tbl);
                            loadColumns(tbl);
                          }}
                          className={`rdb-btn rdb-btn-sm ${selectedTable === tbl ? "rdb-btn-primary" : "rdb-btn-secondary"}`}
                          style={{ justifyContent: "flex-start", fontFamily: "monospace" }}>
                          {selectedTable === tbl ? "✅ " : "○ "}{tbl}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {/* Input manual jika tabel tidak terbaca otomatis */}
                {tables.length === 0 && (
                  <div style={{ marginBottom: 16 }}>
                    <div className="rdb-wizard-alert" style={{ marginBottom: 12 }}>
                      <span className="rdb-wizard-alert-icon">ℹ️</span>
                      <div>
                        <div className="rdb-body" style={{ fontWeight: 600 }}>
                          Daftar tabel tidak bisa terbaca otomatis
                        </div>
                        <div className="rdb-caption" style={{ marginTop: 4 }}>
                          Ini normal — Supabase memblokir akses ke <code>information_schema</code> via API publik.
                          Ketik nama tabel secara manual di bawah.
                        </div>
                      </div>
                    </div>
                    <label className="rdb-label">Nama tabel transaksi kamu</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input className="rdb-input" value={selectedTable}
                        onChange={e => setSelectedTable(e.target.value)}
                        placeholder="cth: orders, transaksi, bookings, penjualan"
                        style={{ maxWidth: 320 }} />
                      <button type="button"
                        className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                        disabled={!selectedTable || loadingColumns}
                        onClick={() => loadColumns(selectedTable)}>
                        {loadingColumns ? "Membaca…" : "Baca kolom"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Input manual tambahan meski tabel sudah terdeteksi */}
                {tables.length > 0 && !selectedTable && (
                  <div className="rdb-caption" style={{ color: "var(--rdb-text-muted)", marginBottom: 12 }}>
                    Atau ketik nama tabel secara manual:
                    <input className="rdb-input" style={{ marginTop: 6, maxWidth: 280 }}
                      placeholder="nama tabel lain"
                      onChange={e => {
                        setSelectedTable(e.target.value);
                        if (e.target.value) loadColumns(e.target.value);
                      }} />
                  </div>
                )}

                {selectedTable && (
                  <div className="rdb-wizard-tip" style={{ marginBottom: 12 }}>
                    Tabel <strong>{selectedTable}</strong> dipilih.
                    {loadingColumns
                      ? " Membaca kolom…"
                      : tableColumns.length > 0
                        ? ` ${tableColumns.length} kolom ditemukan — kolom sudah ter-auto-detect di step berikutnya.`
                        : tableColumns.length === 0 && !loadingColumns && columns[selectedTable] !== undefined
                          ? " Tabel kosong atau tidak ada kolom terbaca — kamu bisa ketik nama kolom manual di step berikutnya."
                          : ""}
                  </div>
                )}

                <div style={{ marginBottom: 12 }}>
                  <label className="rdb-label">Judul dashboard (opsional)</label>
                  <input className="rdb-input" value={dashTitle} style={{ maxWidth: 280 }}
                    onChange={e => setDashTitle(e.target.value)}
                    placeholder="cth: Dashboard Laundry Bersih" />
                </div>

                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                  <button type="button" className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    onClick={() => setStep(0)}>← Kembali</button>
                  <button type="button" className="rdb-btn rdb-btn-primary rdb-btn-sm"
                    disabled={!selectedTable || loadingColumns}
                    onClick={() => setStep(2)}>
                    Lanjut → Mapping Kolom
                  </button>
                </div>
              </>
            )}

            {/* ══════════════════════════════════════════════════════
                STEP 2 — MAPPING KOLOM
            ══════════════════════════════════════════════════════ */}
            {step === 2 && (
              <>
                <div className="rdb-wizard-step-title">
                  <span className="rdb-wizard-step-num">3</span>
                  <span className="rdb-h3" style={{ margin: 0 }}>
                    Mapping Kolom — Tabel: <code style={{ fontSize: "0.9rem" }}>{selectedTable}</code>
                  </span>
                </div>
                <div className="rdb-body" style={{ color: "var(--rdb-text-muted)", marginBottom: 16 }}>
                  Pilih kolom yang berperan sebagai masing-masing data.
                  Kolom sudah ter-deteksi otomatis — cukup verifikasi dan sesuaikan jika perlu.
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                  {/* Tanggal */}
                  <div>
                    <label className="rdb-label">
                      Kolom Tanggal <span style={{ color: "red" }}>*</span>
                    </label>
                    {colNames.length > 0 ? (
                      <select className="rdb-select" value={colDate}
                        onChange={e => setColDate(e.target.value)}>
                        <option value="">— pilih kolom —</option>
                        {colNames.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    ) : (
                      <input className="rdb-input" value={colDate}
                        onChange={e => setColDate(e.target.value)}
                        placeholder="cth: created_at" />
                    )}
                    <div className="rdb-caption" style={{ marginTop: 2 }}>Tipe timestamp/date</div>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="rdb-label">
                      Kolom Status <span style={{ color: "red" }}>*</span>
                    </label>
                    {colNames.length > 0 ? (
                      <select className="rdb-select" value={colStatus}
                        onChange={e => setColStatus(e.target.value)}>
                        <option value="">— pilih kolom —</option>
                        {colNames.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    ) : (
                      <input className="rdb-input" value={colStatus}
                        onChange={e => setColStatus(e.target.value)}
                        placeholder="cth: status" />
                    )}
                    <div className="rdb-caption" style={{ marginTop: 2 }}>Nilai selesai/pending</div>
                  </div>

                  {/* Total */}
                  <div>
                    <label className="rdb-label">
                      Kolom Total (uang) <span style={{ color: "red" }}>*</span>
                    </label>
                    {colNames.length > 0 ? (
                      <select className="rdb-select" value={colTotal}
                        onChange={e => setColTotal(e.target.value)}>
                        <option value="">— pilih kolom —</option>
                        {colNames.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    ) : (
                      <input className="rdb-input" value={colTotal}
                        onChange={e => setColTotal(e.target.value)}
                        placeholder="cth: total_amount" />
                    )}
                    <div className="rdb-caption" style={{ marginTop: 2 }}>Integer Rupiah</div>
                  </div>

                  {/* Customer */}
                  <div>
                    <label className="rdb-label">Kolom Nama Pelanggan</label>
                    {colNames.length > 0 ? (
                      <select className="rdb-select" value={colCustomer}
                        onChange={e => setColCustomer(e.target.value)}>
                        <option value="">— opsional —</option>
                        {colNames.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    ) : (
                      <input className="rdb-input" value={colCustomer}
                        onChange={e => setColCustomer(e.target.value)}
                        placeholder="cth: customer_name (opsional)" />
                    )}
                  </div>

                  {/* Item */}
                  <div>
                    <label className="rdb-label">Kolom Nama Item/Layanan</label>
                    {colNames.length > 0 ? (
                      <select className="rdb-select" value={colItem}
                        onChange={e => setColItem(e.target.value)}>
                        <option value="">— opsional —</option>
                        {colNames.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    ) : (
                      <input className="rdb-input" value={colItem}
                        onChange={e => setColItem(e.target.value)}
                        placeholder="cth: service_type (opsional)" />
                    )}
                  </div>
                </div>

                {/* Nilai status */}
                <div className="rdb-wizard-flow" style={{ marginBottom: 16 }}>
                  <div className="rdb-caption" style={{ fontWeight: 600, marginBottom: 8 }}>
                    Nilai status di tabel kamu:
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label className="rdb-label">Nilai "Selesai/Confirmed"</label>
                      <input className="rdb-input" value={confirmedVal}
                        onChange={e => setConfirmedVal(e.target.value)}
                        placeholder="cth: confirmed, selesai, lunas" />
                    </div>
                    <div>
                      <label className="rdb-label">Nilai "Pending/Proses"</label>
                      <input className="rdb-input" value={pendingVal}
                        onChange={e => setPendingVal(e.target.value)}
                        placeholder="cth: pending, proses, menunggu" />
                    </div>
                  </div>
                </div>

                {!mappingValid && (
                  <div className="rdb-error-banner" style={{ marginBottom: 12 }}>
                    Pilih minimal kolom Tanggal, Status, dan Total untuk generate kode.
                  </div>
                )}

                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                  <button type="button" className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    onClick={() => setStep(1)}>← Kembali</button>
                  <button type="button" className="rdb-btn rdb-btn-primary rdb-btn-sm"
                    disabled={!mappingValid}
                    onClick={handleGenerate}>
                    ✨ Generate Kode →
                  </button>
                </div>
              </>
            )}

            {/* ══════════════════════════════════════════════════════
                STEP 3 — KODE SIAP PAKAI
            ══════════════════════════════════════════════════════ */}
            {step === 3 && generatedCode && (
              <>
                <div className="rdb-wizard-step-title">
                  <span className="rdb-wizard-step-num">✅</span>
                  <span className="rdb-h3" style={{ margin: 0 }}>Kode Siap Pakai</span>
                </div>
                <div className="rdb-wizard-tip" style={{ marginBottom: 16 }}>
                  <strong>4 file sudah digenerate.</strong> Salin masing-masing ke project kamu.
                  Tidak perlu memahami logika di dalamnya — cukup save dan jalankan.
                </div>

                {/* Instruksi singkat */}
                <div className="rdb-wizard-issues" style={{ marginBottom: 16 }}>
                  {[
                    ["myDashboardSource.js", "src/datasources/", "File koneksi ke Supabase"],
                    ["myDashboardAdapter.js", "src/adapters/", "Transformasi data → format dashboard"],
                    ["myDashboardConfig.js", "src/config/ (atau langsung di Dashboard.jsx)", "Konfigurasi widget"],
                    ["Dashboard.jsx", "src/pages/admin/", "Ganti halaman dashboard lama"],
                  ].map(([file, path, desc], i) => (
                    <div key={i} className="rdb-wizard-issue-item">
                      <span style={{ color: "var(--rdb-blue-500)", fontWeight: 700 }}>{i + 1}.</span>
                      <span className="rdb-body">
                        Simpan <code className="rdb-wizard-code-inline">{file}</code> ke{" "}
                        <code className="rdb-wizard-code-inline">{path}</code> — {desc}
                      </span>
                    </div>
                  ))}
                  <div className="rdb-wizard-issue-item">
                    <span style={{ color: "var(--rdb-blue-500)", fontWeight: 700 }}>5.</span>
                    <span className="rdb-body">
                      Import CSS di <code className="rdb-wizard-code-inline">src/index.css</code>:{" "}
                      <code className="rdb-wizard-code-inline">
                        @import "../node_modules/@rozaqi02/reusable-dashboard/dist/index.css";
                      </code>
                    </span>
                  </div>
                </div>

                {/* Tab selector */}
                <div style={{ display: "flex", gap: 4, marginBottom: 8, flexWrap: "wrap" }}>
                  {[
                    ["dataSource", "myDashboardSource.js"],
                    ["adapter",    "myDashboardAdapter.js"],
                    ["widgetConfig","myDashboardConfig.js"],
                    ["dashboard",  "Dashboard.jsx"],
                  ].map(([key, label]) => (
                    <button key={key} type="button"
                      onClick={() => setActiveCodeTab(key)}
                      className={`rdb-btn rdb-btn-sm ${activeCodeTab === key ? "rdb-btn-primary" : "rdb-btn-secondary"}`}
                      style={{ fontFamily: "monospace", fontSize: "0.75rem" }}>
                      {label}
                    </button>
                  ))}
                </div>

                {/* Kode + tombol copy */}
                <div style={{ position: "relative" }}>
                  <button type="button"
                    onClick={() => copyCode(generatedCode[activeCodeTab], activeCodeTab)}
                    className="rdb-btn rdb-btn-sm rdb-btn-secondary"
                    style={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}>
                    {copied === activeCodeTab ? "✅ Disalin!" : "📋 Salin"}
                  </button>
                  <pre className="rdb-wizard-code" style={{ maxHeight: 320, overflow: "auto" }}>
                    {generatedCode[activeCodeTab]}
                  </pre>
                </div>

                <div className="rdb-wizard-tip" style={{ marginTop: 12 }}>
                  Setelah semua file tersimpan dan dev server direstart, wizard tidak akan muncul lagi.
                </div>

                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
                  <button type="button" className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    onClick={() => setStep(2)}>← Edit mapping</button>
                  <button type="button" className="rdb-btn rdb-btn-primary rdb-btn-sm"
                    onClick={handleDismiss}>
                    Tutup wizard ✓
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

SetupWizard.propTypes = {
  issues:    PropTypes.arrayOf(PropTypes.string),
  onDismiss: PropTypes.func,
  supabase:  PropTypes.object,
};
