
export function createUniversalSource(supabase, { table, columns = {}, confirmedValue = "confirmed", pendingValue = "pending" } = {}) {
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

  
  const selectCols = Array.from(
    new Set(["id", ...Object.values(map).filter(Boolean)])
  ).join(", ");

  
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
        .limit(50);
      if (audience && map.audience) recentQuery.eq(map.audience, audience);
      let dbStatusScope = statusScope;
      if (statusScope === "confirmed") {
        dbStatusScope = confirmedValue;
      } else if (statusScope === "pending") {
        dbStatusScope = pendingValue;
      }

      if (dbStatusScope && dbStatusScope !== "all" && map.status) {
        recentQuery.eq(map.status, dbStatusScope);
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
