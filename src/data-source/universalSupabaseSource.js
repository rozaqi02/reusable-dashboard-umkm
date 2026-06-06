/**
 * universalSupabaseSource — Data source generik untuk SEMUA domain transaksional.
 *
 * Berbeda dengan source preset (cidika / tokoSepatu) yang menulis nama kolom
 * secara hard-code, source ini menerima "column mapping" sebagai objek runtime.
 * Artinya client tidak perlu menulis file data source baru — cukup memberi tahu
 * nama tabel & nama kolom yang dipakai di database mereka.
 *
 * Kontrak keluaran tetap sama dengan source lain agar kompatibel dengan
 * useReusableDashboard:
 *   { bookings, recent, packageLocales, staticCounts }
 *
 * Setiap baris dinormalisasi ke bentuk kanonik sehingga adapter universal
 * tidak perlu tahu nama kolom asli:
 *   { id, created_at, status, total_idr, item, customer_name, audience }
 *
 * @param {object} supabase - Supabase client instance.
 * @param {object} options
 * @param {string}  options.table - Nama tabel sumber (mis. "bookings", "orders").
 * @param {object}  options.columns - Pemetaan kolom:
 *   - date     {string}  WAJIB. Kolom timestamp (mis. "created_at").
 *   - status   {string}  Opsional. Kolom status (mis. "status").
 *   - total    {string}  Opsional. Kolom nilai uang (mis. "total_idr").
 *   - customer {string}  Opsional. Kolom nama pelanggan.
 *   - item     {string}  Opsional. Kolom nama produk/paket/layanan.
 *   - audience {string}  Opsional. Kolom segmen audiens.
 */
export function createUniversalSource(supabase, { table, columns = {} } = {}) {
  if (!supabase) {
    throw new Error("createUniversalSource: prop 'supabase' wajib diisi.");
  }
  if (!table) {
    throw new Error("createUniversalSource: opsi 'table' wajib diisi.");
  }
  if (!columns.date) {
    throw new Error(
      "createUniversalSource: columns.date wajib diisi (kolom timestamp)."
    );
  }

  const map = {
    date: columns.date,
    status: columns.status || null,
    total: columns.total || null,
    customer: columns.customer || null,
    item: columns.item || null,
    audience: columns.audience || null,
  };

  // Daftar kolom unik yang perlu di-select dari database
  const selectCols = Array.from(
    new Set(["id", ...Object.values(map).filter(Boolean)])
  ).join(", ");

  // Mengubah satu baris database menjadi bentuk kanonik
  const normalize = (row) => ({
    id: row.id ?? row[map.date],
    created_at: row[map.date],
    status: map.status ? row[map.status] : "confirmed",
    total_idr: map.total ? row[map.total] : 0,
    item: map.item ? row[map.item] : null,
    customer_name: map.customer ? row[map.customer] : null,
    audience: map.audience ? row[map.audience] : "unknown",
  });

  return {
    async fetchDashboardSnapshot({ fromISO, toISO, audience, statusScope }) {
      const baseQuery = () =>
        supabase
          .from(table)
          .select(selectCols)
          .gte(map.date, fromISO)
          .lte(map.date, toISO);

      const bookingsQuery = baseQuery().order(map.date, { ascending: true });
      if (audience && map.audience) bookingsQuery.eq(map.audience, audience);

      const recentQuery = baseQuery()
        .order(map.date, { ascending: false })
        .limit(10);
      if (audience && map.audience) recentQuery.eq(map.audience, audience);
      if (statusScope && statusScope !== "all" && map.status) {
        recentQuery.eq(map.status, statusScope);
      }

      const [bookingsRes, recentRes] = await Promise.all([
        bookingsQuery,
        recentQuery,
      ]);

      if (bookingsRes?.error) {
        const err = new Error(
          `Gagal membaca tabel "${table}". Periksa nama tabel/kolom & RLS policy.`
        );
        err.cause = bookingsRes.error;
        throw err;
      }

      const bookings = (bookingsRes.data || []).map(normalize);
      const recent = (recentRes.error ? [] : recentRes.data || []).map(
        normalize
      );

      return {
        bookings,
        recent,
        packageLocales: [],
        staticCounts: {},
      };
    },

    subscribeLiveUpdate(onEvent) {
      const channel = supabase
        .channel(`reusable-dashboard-universal-${table}`)
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table },
          onEvent
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    },
  };
}
