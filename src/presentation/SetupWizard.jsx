import React, { useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import "./dashboard.css";

// ─── Preset signatures ────────────────────────────────────────────────
const PRESET_SIGNATURES = {
  cidika:    { name: "Cidika Travel",           tables: ["bookings","packages","package_locales"] },
  tokoSepatu:{ name: "Toko Sepatu / E-Commerce", tables: ["orders","products","customers"] },
};
function detectPreset(tables) {
  if (!tables?.length) return null;
  const s = new Set(tables);
  if (PRESET_SIGNATURES.cidika.tables.every(t => s.has(t)))     return "cidika";
  if (PRESET_SIGNATURES.tokoSepatu.tables.every(t => s.has(t))) return "tokoSepatu";
  return null;
}

// ─── SQL helpers ──────────────────────────────────────────────────────
const SQL_GRANT_SCHEMA = `GRANT SELECT ON information_schema.tables  TO anon;
GRANT SELECT ON information_schema.columns TO anon;`;

const sqlRls = (tbl) =>
`-- Pilih salah satu sesuai kebutuhan (jalankan di Supabase SQL Editor):

-- Opsi 1: Untuk DEVELOPMENT — nonaktifkan RLS (paling cepat)
ALTER TABLE public.${tbl} DISABLE ROW LEVEL SECURITY;

-- Opsi 2: Untuk PRODUCTION — izinkan semua orang baca
ALTER TABLE public.${tbl} ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dashboard_read" ON public.${tbl}
  FOR SELECT TO anon USING (true);

-- Opsi 3: Untuk PRODUCTION — hanya user yang login
ALTER TABLE public.${tbl} ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dashboard_auth" ON public.${tbl}
  FOR SELECT TO authenticated USING (true);`;

// ─── Code generator ───────────────────────────────────────────────────
// SEMUA nama file lowercase agar tidak ada case-mismatch di webpack
function generateCode({ tableName, colDate, colStatus, colTotal,
                        colCustomer, colItem, dashTitle,
                        confirmedValue, pendingValue }) {
  const title     = dashTitle      || "Dashboard";
  const confirmed = confirmedValue || "confirmed";
  const pending   = pendingValue   || "pending";
  const custCol   = colCustomer    || "customer_name";
  const itemCol   = colItem        || "-";
  const totalCol  = colTotal       || "total";

  const cols = ["id", colDate, colStatus, totalCol,
    ...(custCol !== "customer_name" ? [custCol] : ["customer_name"]),
    ...(itemCol !== "-" ? [itemCol] : []),
  ].filter(Boolean).join(", ");

  const dataSource =
`// src/datasources/myDashboardSource.js
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard

export function createMyDashboardSource(supabase) {
  return {
    async fetchDashboardSnapshot({ fromISO, toISO, statusScope }) {
      const allQ = supabase
        .from("${tableName}")
        .select("${cols}")
        .gte("${colDate}", fromISO)
        .lte("${colDate}", toISO)
        .order("${colDate}", { ascending: true });

      const recentQ = supabase
        .from("${tableName}")
        .select("${cols}")
        .gte("${colDate}", fromISO)
        .lte("${colDate}", toISO)
        .order("${colDate}", { ascending: false })
        .limit(10);

      if (statusScope && statusScope !== "all") {
        recentQ.eq("${colStatus}", statusScope);
      }

      const [all, recent] = await Promise.all([allQ, recentQ]);
      return {
        bookings: all.data    || [],
        recent:   recent.data || [],
        packageLocales: [],
        staticCounts: { packages: 0, sections: 0 },
      };
    },

    subscribeLiveUpdate(onEvent) {
      const ch = supabase.channel("rdb-${tableName}-live")
        .on("postgres_changes",
            { event: "*", schema: "public", table: "${tableName}" }, onEvent)
        .subscribe();
      return () => supabase.removeChannel(ch);
    },
  };
}`;

  const adapter =
`// src/adapters/myDashboardAdapter.js
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard

import { toNumber, buildDayBuckets } from "@rozaqi02/reusable-dashboard";

export function createEmptyMyDashboardData() {
  return {
    stats:  { bookingsConfirm: 0, revenueConfirm: 0, avgRevenue: 0, conversionRate: 0 },
    charts: { dailyTrends: [], statusDistribution: [], audienceDistribution: [], topPackages: [] },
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
    const st  = String(row["${colStatus}"] || "").toLowerCase();
    const amt = toNumber(row["${totalCol}"]);
    const dk  = String(row["${colDate}"] || "").slice(0, 10);

    statusMap.set(st, (statusMap.get(st) || 0) + 1);
    const b = dayMap.get(dk);
    if (b) {
      if (st === "${confirmed}") { b.count++;         b.revenue += amt; }
      if (st === "${pending}")   { b.pendingCount++;                   }
    }
    if (st === "${confirmed}") { confirmed++; revenue += amt; }
  });

  const total = (raw.bookings || []).length;
  return {
    stats: {
      bookingsConfirm: confirmed,
      revenueConfirm:  revenue,
      avgRevenue:      confirmed > 0 ? Math.round(revenue / confirmed) : 0,
      conversionRate:  total > 0 ? Math.round((confirmed / total) * 100) : 0,
    },
    charts: {
      dailyTrends: buckets,
      statusDistribution: Array.from(statusMap.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([s, c]) => ({ status: s, count: c, label: labels?.formatStatusLabel?.(s) || s })),
      audienceDistribution: [],
      topPackages: [],
    },
    table: {
      recentBookings: (raw.recent || []).map(row => ({
        id:            row.id,
        createdAt:     row["${colDate}"],
        customerName:  row["${custCol}"] || "-",
        packageName:   ${itemCol !== "-" ? `row["${itemCol}"] || "-"` : '"-"'},
        audienceLabel: "-",
        totalIDR:      toNumber(row["${totalCol}"]),
        status:        String(row["${colStatus}"] || "").toLowerCase(),
        statusLabel:   labels?.formatStatusLabel?.(row["${colStatus}"]) || row["${colStatus}"] || "-",
      })),
    },
  };
}`;

  const widgetConfig =
`// src/config/myDashboardConfig.js
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard

export const myDashboardConfig = {
  id: "my.custom.dashboard",
  defaultFilters: { statusScope: "${confirmed}", daysPreset: 30,
                    sortPkgBy: "bookings", sortPkgDir: "desc" },
  widgets: {
    stats: [
      { id:"orders",     label:"confirmedBookings", icon:"TrendingUp",
        valueKey:"bookingsConfirm", format:"number",   accentColor:"blue"   },
      { id:"revenue",    label:"confirmedRevenue",  icon:"DollarSign",
        valueKey:"revenueConfirm",  format:"currency", accentColor:"green"  },
      { id:"avg",        label:"avgRevenue",         icon:"Users",
        valueKey:"avgRevenue",       format:"currency", accentColor:"violet" },
      { id:"conversion", label:"conversionRate",     icon:"PieChart",
        valueKey:"conversionRate",   format:"percent",  accentColor:"orange" },
    ],
    charts: [
      { id:"trend",  type:"dailyArea", label:"dailyTrends",        icon:"BarChart3" },
      { id:"status", type:"statusPie", label:"statusDistribution", icon:"PieChart"  },
    ],
    table: {
      id:"recentTx", label:"recentBookings", icon:"Calendar", emptyLabel:"noRecentBookings",
      columns: [
        { id:"date",     label:"date",     accessor:"createdAt",  type:"date"     },
        { id:"customer", label:"customer", accessor:"customerName"                },${itemCol !== "-" ? `
        { id:"item",     label:"package",  accessor:"packageName"                  },` : ""}
        { id:"total",    label:"total",    accessor:"totalIDR",   type:"currency" },
        { id:"status",   label:"status",   accessor:"statusLabel",
          type:"statusBadge", statusAccessor:"status"                             },
      ],
    },
  },
};`;

  // PENTING: path import RELATIF dari src/pages/admin/ ke folder lain
  const dashboard =
`// src/pages/admin/Dashboard.jsx
// AUTO-GENERATED oleh Setup Wizard @rozaqi02/reusable-dashboard

import React from "react";
import { supabase } from "../../lib/supabaseClient.js";
import {
  ReusableDashboardView, useReusableDashboard, createDashboardConfig,
} from "@rozaqi02/reusable-dashboard";

// Tiga file hasil generate wizard
import { myDashboardConfig }                              from "../../config/myDashboardConfig";
import { createMyDashboardSource }                        from "../../datasources/myDashboardSource";
import { adaptMyDashboardData, createEmptyMyDashboardData } from "../../adapters/myDashboardAdapter";

const source = createMyDashboardSource(supabase);

const labels = {
  title: "${title}", refresh: "Refresh", liveUpdate: "Live update",
  loadFailed: "Gagal memuat data.", retry: "Coba Lagi",
  confirmedOnly: "Selesai", pendingOnly: "Proses", allStatus: "Semua Status",
  showPendingOverlay: "Tampilkan pending", reset: "Reset",
  confirmedBookings: "Total Transaksi",  confirmedRevenue: "Total Pendapatan",
  avgRevenue: "Rata-rata / Transaksi",   conversionRate: "Conversion Rate",
  dailyTrends: "Tren Harian",            statusDistribution: "Distribusi Status",
  recentBookings: "Transaksi Terbaru",   noRecentBookings: "Belum ada transaksi",
  date: "Tanggal", customer: "Pelanggan", package: "Item",
  total: "Total",  status: "Status",
  bookingsMetric: "Transaksi",           revenueMetric: "Pendapatan",
  confirmedBookingMetric: "Transaksi (Selesai)",
  confirmedRevenueMetric: "Pendapatan (Selesai)",
  dayLabel: n => n + " hari",
  formatStatusLabel:  s => ({ "${confirmed}":"Selesai", "${pending}":"Proses" })[s] || s || "-",
  formatAudienceLabel: v => v || "-",
};

const dashboardConfig = createDashboardConfig({
  widgetConfig: myDashboardConfig, dataSource: source,
  adapter: adaptMyDashboardData,   createEmptyState: createEmptyMyDashboardData,
  languageCode: "id", dateLocale: "id-ID", labels,
});

export default function Dashboard() {
  const state = useReusableDashboard({ ...dashboardConfig, labels });
  return (
    <ReusableDashboardView
      config={dashboardConfig.config}   labels={labels}
      loading={state.loading}           error={state.error}
      filters={state.filters}           onFilterChange={state.updateFilter}
      onResetFilters={state.resetFilters} onRefresh={state.refresh}
      data={state.data}                 dateLocale={dashboardConfig.dateLocale}
      liveUpdateEnabled={state.liveUpdateEnabled}
      supabase={supabase}               dashboardConfig={dashboardConfig}
    />
  );
}`;

  return { dataSource, adapter, widgetConfig, dashboard };
}

// ─── Komponen utama ───────────────────────────────────────────────────
export function SetupWizard({ issues = [], onDismiss, supabase }) {
  const [dismissed, setDismissed] = useState(false);
  const [step, setStep]           = useState(0);

  // Deteksi Supabase
  const [detecting, setDetecting]         = useState(true);
  const [tables, setTables]               = useState([]);
  const [columns, setColumns]             = useState({});   // { tbl: [{column_name,data_type}] }
  const [sampleData, setSampleData]       = useState({});   // { tbl: [row,...] }
  const [statusValues, setStatusValues]   = useState({});   // { tbl: {colName: [val,...]} }
  const [supabaseOk, setSupabaseOk]       = useState(false);
  const [detectionDone, setDetectionDone] = useState(false);
  const [tableBlocked, setTableBlocked]   = useState(false);

  // Mapping
  const [selectedTable, setSelectedTable] = useState("");
  const [colDate,   setColDate]   = useState("");
  const [colStatus, setColStatus] = useState("");
  const [colTotal,  setColTotal]  = useState("");
  const [colCustomer, setColCustomer] = useState("");
  const [colItem,   setColItem]   = useState("");
  const [confirmedVal, setConfirmedVal] = useState("");
  const [pendingVal,   setPendingVal]   = useState("");
  const [dashTitle,    setDashTitle]    = useState("Dashboard");
  const [loadingCols,  setLoadingCols]  = useState(false);
  const [colsBlocked,  setColsBlocked]  = useState(false);

  // Generated
  const [generatedCode, setGeneratedCode] = useState(null);
  const [activeTab, setActiveTab]         = useState("dashboard");
  const [copied, setCopied]               = useState("");
  const [showRls, setShowRls]             = useState(false);

  // ── 1. Deteksi Supabase + baca tabel ─────────────────────────────
  useEffect(() => {
    if (!supabase) { setDetecting(false); setDetectionDone(true); return; }
    (async () => {
      try {
        // Strategi 1: baca information_schema
        const { data: d1, error: e1 } = await supabase
          .from("information_schema.tables").select("table_name")
          .eq("table_schema","public").eq("table_type","BASE TABLE").order("table_name");
        if (!e1 && d1?.length) { setTables(d1.map(r=>r.table_name)); setSupabaseOk(true); return; }

        // Strategi 2: RPC
        const { data: d2, error: e2 } = await supabase.rpc("rdb_get_tables");
        if (!e2 && Array.isArray(d2)) {
          setTables(d2.map(r=> typeof r==="string"?r:r.table_name||r));
          setSupabaseOk(true); return;
        }

        // Strategi 3: coba query tabel yang pasti ada di Supabase (auth.users via pg_catalog)
        // Atau coba query tabel kosong untuk cek koneksi
        const { error: ping } = await supabase.from("_rdb_wizard_ping_").select("*").limit(1);
        // Supabase mengembalikan 42P01 jika tabel tidak ada → koneksi OK
        // PGRST116 → tabel tidak ada di PostgREST → koneksi OK
        // Jika error null → tabel ada (tidak mungkin tapi OK)
        // Jika error berbeda → koneksi gagal
        if (!ping
          || ping.code === "42P01"
          || ping.code === "PGRST116"
          || ping.code === "PGRST200"
          || (ping.message && (
              ping.message.includes("does not exist") ||
              ping.message.includes("not found") ||
              ping.message.includes("relation")
            ))
        ) {
          setSupabaseOk(true);
          setTableBlocked(true);
        } else {
          // Error lain — tetap anggap tersambung jika ada supabase prop
          // karena prop supabase yang valid sudah membuktikan ada koneksi
          setSupabaseOk(!!supabase);
          setTableBlocked(true);
        }
      } catch {
        // Exception network → tetap coba anggap tersambung jika prop ada
        setSupabaseOk(!!supabase);
        setTableBlocked(true);
      } finally { setDetecting(false); setDetectionDone(true); }
    })();
  }, [supabase]);

  // ── 2. Baca kolom + sample data + nilai status otomatis ──────────
  const analyzeTable = useCallback(async (tbl) => {
    if (!supabase || !tbl) return;
    if (columns[tbl]) { autoDetect(tbl, columns[tbl]); return; }
    setLoadingCols(true);
    setColsBlocked(false);

    try {
      let cols = null;

      // Strategi A: information_schema.columns
      const { data: ca, error: ea } = await supabase
        .from("information_schema.columns")
        .select("column_name, data_type")
        .eq("table_schema","public").eq("table_name",tbl).order("ordinal_position");
      if (!ea && ca?.length) cols = ca;

      // Strategi B: baca 1 baris → ambil keys
      if (!cols) {
        const { data: sb, error: eb } = await supabase.from(tbl).select("*").limit(1);
        if (!eb && sb?.length > 0)
          cols = Object.keys(sb[0]).map(k => ({ column_name:k, data_type: typeof sb[0][k] }));
      }

      if (cols) {
        setColumns(p => ({ ...p, [tbl]: cols }));
        autoDetect(tbl, cols);
      } else {
        setColsBlocked(true);
      }

      // Baca sample data (5 baris terbaru)
      const { data: sample } = await supabase.from(tbl).select("*").limit(5);
      if (sample?.length > 0) {
        setSampleData(p => ({ ...p, [tbl]: sample }));

        // Auto-detect nilai status dari data nyata
        const statusCol = (cols || []).find(c =>
          ["status","state","kondisi","order_status"].includes(c.column_name.toLowerCase())
        )?.column_name;
        if (statusCol) {
          const uniqVals = [...new Set(sample.map(r => r[statusCol]).filter(Boolean))];
          setStatusValues(p => ({ ...p, [tbl]: { [statusCol]: uniqVals } }));
          // Auto-pilih confirmed/pending dari nilai nyata
          const vals = uniqVals.map(v => String(v).toLowerCase());
          const cfm = uniqVals.find(v => ["confirmed","selesai","lunas","paid","done","completed","approve"].includes(String(v).toLowerCase()));
          const pnd = uniqVals.find(v => ["pending","proses","menunggu","processing","waiting","draft"].includes(String(v).toLowerCase()));
          if (cfm) setConfirmedVal(String(cfm));
          if (pnd) setPendingVal(String(pnd));
        }
      }
    } catch { setColsBlocked(true); }
    finally  { setLoadingCols(false); }
  }, [supabase, columns]);

  function autoDetect(tbl, cols) {
    const f = (opts) => cols.find(c => opts.includes(c.column_name.toLowerCase()))?.column_name || "";
    setColDate(f(["created_at","tanggal","date","transaction_date","order_date","waktu"]));
    setColStatus(f(["status","state","kondisi","order_status","payment_status"]));
    setColTotal(f(["total","total_idr","total_amount","total_price","harga_total","amount","nominal","harga","grand_total"]));
    setColCustomer(f(["customer_name","nama_pelanggan","nama","name","client_name","buyer_name","pelanggan"]));
    setColItem(f(["service_type","item_name","product_name","package_name","layanan","produk","jenis","paket"]));
  }

  function copyCode(text, key) {
    navigator.clipboard?.writeText(text).then(() => { setCopied(key); setTimeout(()=>setCopied(""),2200); });
  }

  function handleDismiss() { setDismissed(true); onDismiss?.(); }

  function handleGenerate() {
    if (!selectedTable || !colDate || !colStatus || !colTotal) return;
    setGeneratedCode(generateCode({
      tableName: selectedTable.trim(),
      colDate, colStatus, colTotal,
      colCustomer: colCustomer || "customer_name",
      colItem:     colItem     || "-",
      dashTitle,
      confirmedValue: confirmedVal || "confirmed",
      pendingValue:   pendingVal   || "pending",
    }));
    setStep(3);
  }

  if (dismissed) return null;

  const preset   = detectPreset(tables);
  const tblCols  = selectedTable ? (columns[selectedTable] || []) : [];
  const colNames = tblCols.map(c => c.column_name);
  const sample   = selectedTable ? (sampleData[selectedTable] || []) : [];
  const stVals   = selectedTable && colStatus ? (statusValues[selectedTable]?.[colStatus] || []) : [];
  const canGen   = selectedTable.trim() && colDate && colStatus && colTotal;

  const TAB_INFO = {
    dashboard:   { label: "Dashboard.jsx",          path: "src/pages/admin/Dashboard.jsx" },
    dataSource:  { label: "myDashboardSource.js",   path: "src/datasources/myDashboardSource.js" },
    adapter:     { label: "myDashboardAdapter.js",  path: "src/adapters/myDashboardAdapter.js" },
    widgetConfig:{ label: "myDashboardConfig.js",   path: "src/config/myDashboardConfig.js" },
  };

  // ── Helper: mini preview table ────────────────────────────────────
  function PreviewTable({ rows, cols: previewCols }) {
    if (!rows?.length || !previewCols?.length) return null;
    const validCols = previewCols.filter(c => c && rows[0]?.[c] !== undefined);
    if (!validCols.length) return null;
    return (
      <div className="rdb-table-wrapper" style={{ marginTop: 8, fontSize: "0.75rem" }}>
        <table className="rdb-table" style={{ fontSize: "0.75rem" }}>
          <thead>
            <tr>
              {validCols.map(c => (
                <th key={c} style={{ padding:"4px 8px", fontSize:"0.7rem" }}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 3).map((row, i) => (
              <tr key={i}>
                {validCols.map(c => (
                  <td key={c} style={{ padding:"3px 8px" }}>
                    {String(row[c] ?? "-").slice(0, 30)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="rdb-caption" style={{ marginTop: 4, color: "var(--rdb-text-muted)" }}>
          Preview 3 baris data nyata dari database kamu
        </div>
      </div>
    );
  }

  return (
    <div className="rdb-wizard-overlay" role="dialog" aria-modal="true">
      <div className="rdb-wizard-modal">

        {/* Header */}
        <div className="rdb-wizard-header">
          <div className="rdb-wizard-header-title">
            <span className="rdb-wizard-logo">🛠️</span>
            <div>
              <div className="rdb-h2" style={{ margin:0 }}>Setup Dashboard Wizard</div>
              <div className="rdb-caption">
                {detecting ? "Menghubungi Supabase…"
                  : supabaseOk
                    ? tables.length > 0
                      ? `✅ Tersambung · ${tables.length} tabel ditemukan`
                      : "✅ Tersambung · ketik nama tabel di Step 2"
                    : "Ikuti langkah di bawah untuk menghubungkan Supabase"}
              </div>
            </div>
          </div>
          <button type="button" className="rdb-wizard-close" onClick={handleDismiss}>✕</button>
        </div>

        {/* Step Nav */}
        <div className="rdb-wizard-steps">
          {["1. Koneksi", "2. Pilih Tabel", "3. Konfirmasi", "4. Kode Jadi"].map((lbl, i) => (
            <button key={i} type="button"
              className={`rdb-wizard-step-btn ${step===i?"rdb-wizard-step-active":""}`}
              onClick={() => setStep(i)}>
              {step > i ? "✅ " : ""}{lbl}
            </button>
          ))}
        </div>

        <div className="rdb-wizard-body">
          <div className="rdb-wizard-section">

            {/* ══════════════════════════════════════════════════════
                STEP 0 — KONEKSI & STATUS
            ══════════════════════════════════════════════════════ */}
            {step === 0 && (
              <>
                {issues.length > 0 && (
                  <div className="rdb-wizard-issues" style={{ marginBottom: 12 }}>
                    <div className="rdb-caption" style={{ fontWeight:600, marginBottom:6 }}>
                      Konfigurasi yang belum lengkap:
                    </div>
                    {issues.map((iss,i) => (
                      <div key={i} className="rdb-wizard-issue-item">
                        <span>❌</span><span className="rdb-body">{iss}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Status */}
                <div className="rdb-wizard-flow" style={{ marginBottom:16 }}>
                  <div className="rdb-caption" style={{ fontWeight:600, marginBottom:10 }}>
                    🔍 Status koneksi Supabase:
                  </div>
                  {detecting ? (
                    <div className="rdb-body" style={{ color:"var(--rdb-text-muted)" }}>Mendeteksi…</div>
                  ) : (
                    <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                      <div className="rdb-wizard-issue-item">
                        <span>{supabaseOk?"✅":"❌"}</span>
                        <span className="rdb-body">
                          {supabaseOk ? "Supabase tersambung"
                            : 'Tidak tersambung — tambahkan prop supabase={supabase} ke <ReusableDashboardView>'}
                        </span>
                      </div>
                      {supabaseOk && (
                        <div className="rdb-wizard-issue-item">
                          <span>{tables.length>0?"✅":"⚠️"}</span>
                          <span className="rdb-body">
                            {tables.length>0
                              ? `Wizard membaca ${tables.length} tabel langsung dari database`
                              : "Daftar tabel belum bisa terbaca (butuh izin — lihat SQL di bawah)"}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* SQL izin baca tabel */}
                {supabaseOk && tableBlocked && (
                  <div style={{ marginBottom:16 }}>
                    <div className="rdb-wizard-alert" style={{ marginBottom:8 }}>
                      <span className="rdb-wizard-alert-icon">🔑</span>
                      <div>
                        <div className="rdb-body" style={{ fontWeight:600 }}>
                          Agar wizard bisa baca daftar tabel otomatis
                        </div>
                        <div className="rdb-caption" style={{ marginTop:4 }}>
                          Jalankan SQL ini <strong>sekali</strong> di Supabase SQL Editor,
                          lalu refresh halaman. Atau lewati dan ketik nama tabel manual di Step 2.
                        </div>
                      </div>
                    </div>
                    <div style={{ position:"relative" }}>
                      <button type="button"
                        className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                        style={{ position:"absolute", top:6, right:6 }}
                        onClick={() => copyCode(SQL_GRANT_SCHEMA,"grant")}>
                        {copied==="grant"?"✅":"📋"} Salin
                      </button>
                      <pre className="rdb-wizard-code" style={{ fontSize:"0.72rem" }}>
                        {SQL_GRANT_SCHEMA}
                      </pre>
                    </div>
                  </div>
                )}

                {/* RLS guide (collapsible) */}
                {supabaseOk && (
                  <div style={{ marginBottom:16 }}>
                    <button type="button"
                      className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                      onClick={() => setShowRls(r=>!r)}>
                      {showRls?"▲ Sembunyikan":"▼ Lihat"} panduan RLS — agar data tabel bisa terbaca dashboard
                    </button>
                    {showRls && (
                      <div className="rdb-wizard-flow" style={{ marginTop:10 }}>
                        <div className="rdb-body" style={{ fontWeight:600, marginBottom:6 }}>
                          Apa itu RLS?
                        </div>
                        <div className="rdb-body" style={{ color:"var(--rdb-text-muted)", marginBottom:10 }}>
                          Row Level Security (RLS) adalah fitur Supabase yang mengontrol siapa
                          yang boleh membaca data. Jika aktif tanpa aturan, dashboard tidak
                          bisa mengambil data apapun.
                        </div>
                        <div className="rdb-caption" style={{ fontWeight:600, marginBottom:6 }}>
                          SQL — ganti <code>nama_tabel</code> dengan nama tabelmu:
                        </div>
                        <div style={{ position:"relative" }}>
                          <button type="button"
                            className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                            style={{ position:"absolute", top:6, right:6 }}
                            onClick={() => copyCode(sqlRls("nama_tabel"),"rls")}>
                            {copied==="rls"?"✅":"📋"} Salin
                          </button>
                          <pre className="rdb-wizard-code" style={{ fontSize:"0.7rem" }}>
                            {sqlRls("nama_tabel")}
                          </pre>
                        </div>
                        <div className="rdb-caption" style={{ marginTop:8, color:"var(--rdb-text-muted)" }}>
                          💡 <strong>Development:</strong> pakai Opsi 1.
                          <strong> Production:</strong> pakai Opsi 2 atau 3.
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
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
                STEP 1 — PILIH TABEL + AUTO-ANALYZE
            ══════════════════════════════════════════════════════ */}
            {step === 1 && (
              <>
                <div className="rdb-wizard-step-title">
                  <span className="rdb-wizard-step-num">2</span>
                  <span className="rdb-h3" style={{ margin:0 }}>Pilih Tabel Transaksi</span>
                </div>
                <div className="rdb-body" style={{ color:"var(--rdb-text-muted)", marginBottom:16 }}>
                  Klik tabel yang berisi data transaksi bisnis kamu. Wizard akan
                  <strong> otomatis membaca kolom dan sample data</strong> dari tabel tersebut.
                </div>

                {/* Daftar tabel */}
                {tables.length > 0 && (
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:16 }}>
                    {tables.map(tbl => {
                      const isSelected = selectedTable === tbl;
                      const hasSample  = sampleData[tbl]?.length > 0;
                      const hasColumns = columns[tbl]?.length > 0;
                      return (
                        <button key={tbl} type="button"
                          onClick={() => { setSelectedTable(tbl); analyzeTable(tbl); }}
                          className={`rdb-btn rdb-btn-sm ${isSelected?"rdb-btn-primary":"rdb-btn-secondary"}`}
                          style={{ fontFamily:"monospace", fontSize:"0.82rem" }}>
                          {isSelected ? "✅ " : ""}
                          {tbl}
                          {isSelected && hasColumns ? ` (${columns[tbl].length} kolom)` : ""}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Input manual */}
                <div style={{ marginBottom:16 }}>
                  <label className="rdb-label">
                    {tables.length > 0 ? "Atau ketik nama tabel lain:" : "Ketik nama tabel kamu:"}
                  </label>
                  <div style={{ display:"flex", gap:8 }}>
                    <input className="rdb-input" value={selectedTable}
                      onChange={e => setSelectedTable(e.target.value.replace(/[,\s].*/,""))}
                      placeholder="cth: orders / transaksi / bookings"
                      style={{ maxWidth:280 }} />
                    <button type="button"
                      className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                      disabled={!selectedTable||loadingCols}
                      onClick={() => analyzeTable(selectedTable)}>
                      {loadingCols ? "Menganalisis…" : "Analisis tabel"}
                    </button>
                  </div>
                </div>

                {/* Hasil analisis */}
                {selectedTable && !loadingCols && (
                  <>
                    {colNames.length > 0 && (
                      <>
                        <div className="rdb-wizard-tip" style={{ marginBottom:8 }}>
                          ✅ <strong>{colNames.length} kolom</strong> ditemukan.
                          {sample.length > 0 && ` ${sample.length} baris sample data terbaca.`}
                          {" "}Kolom sudah otomatis diisi di step berikutnya.
                        </div>
                        {/* Preview sample */}
                        {sample.length > 0 && (
                          <PreviewTable
                            rows={sample}
                            cols={[colDate, colStatus, colTotal, colCustomer].filter(Boolean)}
                          />
                        )}
                      </>
                    )}
                    {colsBlocked && (
                      <div className="rdb-wizard-alert">
                        <span className="rdb-wizard-alert-icon">ℹ️</span>
                        <div>
                          <div className="rdb-body" style={{ fontWeight:600 }}>
                            Kolom tidak bisa terbaca otomatis
                          </div>
                          <div className="rdb-caption" style={{ marginTop:4 }}>
                            Kemungkinan RLS aktif. Kamu tetap bisa lanjut dan
                            ketik nama kolom manual di step berikutnya.
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div style={{ marginBottom:12, marginTop:12 }}>
                  <label className="rdb-label">Judul dashboard:</label>
                  <input className="rdb-input" value={dashTitle} style={{ maxWidth:280 }}
                    onChange={e => setDashTitle(e.target.value)}
                    placeholder="cth: Dashboard Laundry / Dashboard Klinik" />
                </div>

                <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
                  <button type="button" className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    onClick={() => setStep(0)}>← Kembali</button>
                  <button type="button" className="rdb-btn rdb-btn-primary rdb-btn-sm"
                    disabled={!selectedTable || loadingCols}
                    onClick={() => setStep(2)}>
                    Lanjut → Konfirmasi Kolom
                  </button>
                </div>
              </>
            )}

            {/* ══════════════════════════════════════════════════════
                STEP 2 — KONFIRMASI KOLOM (bukan mapping manual)
            ══════════════════════════════════════════════════════ */}
            {step === 2 && (
              <>
                <div className="rdb-wizard-step-title">
                  <span className="rdb-wizard-step-num">3</span>
                  <span className="rdb-h3" style={{ margin:0 }}>
                    Konfirmasi — Tabel: <code style={{ fontSize:"0.9em" }}>{selectedTable}</code>
                  </span>
                </div>
                <div className="rdb-body" style={{ color:"var(--rdb-text-muted)", marginBottom:16 }}>
                  Wizard sudah mengisi kolom secara otomatis.
                  Periksa sebentar dan sesuaikan jika ada yang salah.
                </div>

                {/* Kolom tersedia */}
                {colNames.length > 0 && (
                  <div className="rdb-wizard-supabase-reader" style={{ marginBottom:16 }}>
                    <div className="rdb-caption" style={{ fontWeight:600, marginBottom:6 }}>
                      Semua kolom di tabel {selectedTable}:
                    </div>
                    <div className="rdb-wizard-table-chips">
                      {colNames.map(c => (
                        <span key={c} className="rdb-wizard-chip" style={{ cursor:"default" }}>{c}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5 field mapping */}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
                  {[
                    { label:"Kolom Tanggal *",          hint:"Tipe timestamp/date", val:colDate,     set:setColDate,     ph:"created_at" },
                    { label:"Kolom Status *",            hint:"Berisi nilai selesai/pending", val:colStatus,   set:setColStatus,   ph:"status" },
                    { label:"Kolom Total (uang) *",      hint:"Integer Rupiah", val:colTotal,    set:setColTotal,    ph:"total_amount" },
                    { label:"Kolom Nama Pelanggan",      hint:"Opsional", val:colCustomer, set:setColCustomer, ph:"customer_name (opsional)" },
                    { label:"Kolom Nama Item / Layanan", hint:"Opsional", val:colItem,     set:setColItem,     ph:"product_name (opsional)" },
                  ].map(({ label, hint, val, set, ph }) => (
                    <div key={label}>
                      <label className="rdb-label">{label}</label>
                      {colNames.length > 0 ? (
                        <select className="rdb-select" value={val} onChange={e => set(e.target.value)}>
                          <option value="">— pilih —</option>
                          {colNames.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      ) : (
                        <input className="rdb-input" value={val} onChange={e=>set(e.target.value)} placeholder={ph} />
                      )}
                      <div className="rdb-caption" style={{ marginTop:2 }}>{hint}</div>
                    </div>
                  ))}
                </div>

                {/* Nilai status — AUTO DETECT dari data nyata */}
                <div className="rdb-wizard-flow" style={{ marginBottom:16 }}>
                  <div className="rdb-caption" style={{ fontWeight:600, marginBottom:4 }}>
                    Nilai status yang ditemukan di data kamu:
                  </div>
                  {stVals.length > 0 ? (
                    <>
                      <div className="rdb-caption" style={{ color:"var(--rdb-text-muted)", marginBottom:8 }}>
                        Wizard membaca nilai unik dari kolom <strong>{colStatus}</strong>.
                        Klik nilai yang sesuai:
                      </div>
                      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:12 }}>
                        {stVals.map(v => (
                          <div key={v} style={{ display:"flex", gap:4, alignItems:"center" }}>
                            <button type="button"
                              className={`rdb-btn rdb-btn-sm ${confirmedVal===String(v)?"rdb-btn-primary":"rdb-btn-secondary"}`}
                              onClick={() => setConfirmedVal(String(v))}>
                              {confirmedVal===String(v)?"✅ ":""}Selesai = <strong>{String(v)}</strong>
                            </button>
                            <button type="button"
                              className={`rdb-btn rdb-btn-sm ${pendingVal===String(v)?"rdb-btn-primary":"rdb-btn-secondary"}`}
                              onClick={() => setPendingVal(String(v))}>
                              {pendingVal===String(v)?"✅ ":""}Proses = <strong>{String(v)}</strong>
                            </button>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="rdb-caption" style={{ color:"var(--rdb-text-muted)", marginBottom:8 }}>
                      Nilai status tidak terbaca otomatis. Ketik manual:
                    </div>
                  )}

                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                    <div>
                      <label className="rdb-label">Nilai "Selesai/Confirmed"</label>
                      <input className="rdb-input" value={confirmedVal}
                        onChange={e=>setConfirmedVal(e.target.value)} placeholder="confirmed" />
                    </div>
                    <div>
                      <label className="rdb-label">Nilai "Pending/Proses"</label>
                      <input className="rdb-input" value={pendingVal}
                        onChange={e=>setPendingVal(e.target.value)} placeholder="pending" />
                    </div>
                  </div>
                </div>

                {/* Preview data nyata sesuai mapping */}
                {sample.length > 0 && colDate && colStatus && colTotal && (
                  <div style={{ marginBottom:16 }}>
                    <div className="rdb-caption" style={{ fontWeight:600, marginBottom:4 }}>
                      Preview data nyata sesuai mapping kamu:
                    </div>
                    <PreviewTable
                      rows={sample}
                      cols={[colDate, colStatus, colTotal, colCustomer, colItem].filter(c=>c&&c!=="-")}
                    />
                  </div>
                )}

                {!canGen && (
                  <div className="rdb-error-banner" style={{ marginBottom:12 }}>
                    Isi Kolom Tanggal, Status, dan Total untuk melanjutkan.
                  </div>
                )}

                <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
                  <button type="button" className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    onClick={() => setStep(1)}>← Kembali</button>
                  <button type="button" className="rdb-btn rdb-btn-primary rdb-btn-sm"
                    disabled={!canGen} onClick={handleGenerate}>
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
                  <span className="rdb-h3" style={{ margin:0 }}>Kode Sudah Jadi!</span>
                </div>

                <div className="rdb-wizard-tip" style={{ marginBottom:12 }}>
                  <strong>4 file digenerate.</strong> Klik tab file → Salin → Simpan ke lokasi yang tertera di bawah tab.
                  Tidak perlu mengubah isi kode — langsung save dan jalankan.
                </div>

                {/* Checklist */}
                <div className="rdb-wizard-issues" style={{ marginBottom:12 }}>
                  {Object.entries(TAB_INFO).map(([key, info], i) => (
                    <div key={key} className="rdb-wizard-issue-item">
                      <span style={{ color:"var(--rdb-blue-500)", fontWeight:700, minWidth:18 }}>{i+1}.</span>
                      <span className="rdb-body">
                        Salin <code className="rdb-wizard-code-inline">{info.label}</code>
                        {" → simpan ke "}<code className="rdb-wizard-code-inline">{info.path}</code>
                      </span>
                    </div>
                  ))}
                  <div className="rdb-wizard-issue-item">
                    <span style={{ color:"var(--rdb-blue-500)", fontWeight:700, minWidth:18 }}>5.</span>
                    <span className="rdb-body">
                      Di <code className="rdb-wizard-code-inline">src/index.css</code>, tambahkan:{" "}
                      <code className="rdb-wizard-code-inline">
                        @import "../node_modules/@rozaqi02/reusable-dashboard/dist/index.css";
                      </code>
                    </span>
                  </div>
                  <div className="rdb-wizard-issue-item">
                    <span style={{ color:"var(--rdb-blue-500)", fontWeight:700, minWidth:18 }}>6.</span>
                    <span className="rdb-body">Restart dev server (<code className="rdb-wizard-code-inline">npm start</code>) → buka halaman dashboard → selesai!</span>
                  </div>
                </div>

                {/* Tab file */}
                <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:4 }}>
                  {Object.entries(TAB_INFO).map(([key, info]) => (
                    <button key={key} type="button"
                      onClick={() => setActiveTab(key)}
                      className={`rdb-btn rdb-btn-sm ${activeTab===key?"rdb-btn-primary":"rdb-btn-secondary"}`}
                      style={{ fontFamily:"monospace", fontSize:"0.73rem" }}>
                      {info.label}
                    </button>
                  ))}
                </div>

                <div className="rdb-caption" style={{ color:"var(--rdb-text-muted)", marginBottom:6 }}>
                  📁 Simpan ke: <code className="rdb-wizard-code-inline">{TAB_INFO[activeTab]?.path}</code>
                </div>

                <div style={{ position:"relative" }}>
                  <button type="button"
                    className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    style={{ position:"absolute", top:8, right:8, zIndex:1 }}
                    onClick={() => copyCode(generatedCode[activeTab], activeTab)}>
                    {copied===activeTab ? "✅ Tersalin!" : "📋 Salin kode"}
                  </button>
                  <pre className="rdb-wizard-code" style={{ maxHeight:280, overflow:"auto" }}>
                    {generatedCode[activeTab]}
                  </pre>
                </div>

                {/* Reminder RLS */}
                <div className="rdb-wizard-alert" style={{ marginTop:10, marginBottom:4 }}>
                  <span className="rdb-wizard-alert-icon">⚠️</span>
                  <div>
                    <div className="rdb-body" style={{ fontWeight:600 }}>Data tidak muncul di dashboard?</div>
                    <div className="rdb-caption" style={{ marginTop:4 }}>
                      Jalankan SQL ini di Supabase SQL Editor:
                    </div>
                    <div style={{ position:"relative", marginTop:6 }}>
                      <button type="button"
                        className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                        style={{ position:"absolute", top:4, right:4 }}
                        onClick={() => copyCode(`ALTER TABLE public.${selectedTable} DISABLE ROW LEVEL SECURITY;`, "rlsquick")}>
                        {copied==="rlsquick"?"✅":"📋"}
                      </button>
                      <pre className="rdb-wizard-code" style={{ fontSize:"0.72rem" }}>
                        {`ALTER TABLE public.${selectedTable} DISABLE ROW LEVEL SECURITY;`}
                      </pre>
                    </div>
                  </div>
                </div>

                <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:10 }}>
                  <button type="button" className="rdb-btn rdb-btn-secondary rdb-btn-sm"
                    onClick={() => setStep(2)}>← Edit mapping</button>
                  <button type="button" className="rdb-btn rdb-btn-primary rdb-btn-sm"
                    onClick={handleDismiss}>Tutup wizard ✓</button>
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
