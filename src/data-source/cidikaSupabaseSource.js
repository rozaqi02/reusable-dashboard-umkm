function ensureNoError(response, message) {
  if (response?.error) {
    const err = new Error(message);
    err.cause = response.error;
    throw err;
  }
}

export function createCidikaSupabaseSource(supabase) {
  return {
    async fetchDashboardSnapshot({
      fromISO,
      toISO,
      audience,
      statusScope,
      languageCode,
    }) {
      const bookingsQuery = supabase
        .from("bookings")
        .select(
          "id, created_at, total_idr, status, package_id, audience, customer_name"
        )
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: true });

      if (audience) bookingsQuery.eq("audience", audience);

      const recentQuery = supabase
        .from("bookings")
        .select(
          "id, created_at, customer_name, total_idr, status, package_id, audience"
        )
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: false })
        .limit(50);

      if (audience) recentQuery.eq("audience", audience);
      if (statusScope && statusScope !== "all") {
        recentQuery.eq("status", statusScope);
      }

      const [bookingsRes, recentRes, packagesRes, sectionsRes] = await Promise.all(
        [
          bookingsQuery,
          recentQuery,
          supabase.from("packages").select("*", { count: "exact", head: true }),
          supabase
            .from("page_sections")
            .select("*", { count: "exact", head: true }),
        ]
      );

      ensureNoError(bookingsRes, "Failed to load booking rows.");
      ensureNoError(recentRes, "Failed to load recent rows.");

      const bookings = bookingsRes.data || [];
      const recent = recentRes.data || [];

      const packageIds = Array.from(
        new Set(
          [...bookings, ...recent]
            .map((row) => row.package_id)
            .filter((value) => Boolean(value))
        )
      );

      let packageLocales = [];
      if (packageIds.length > 0) {
        const localeRes = await supabase
          .from("package_locales")
          .select("package_id,title,lang")
          .in("package_id", packageIds)
          .in("lang", [languageCode, "en", "id"]);

        if (!localeRes.error) {
          packageLocales = localeRes.data || [];
        }
      }

      return {
        bookings,
        recent,
        packageLocales,
        staticCounts: {
          packages: packagesRes.error ? 0 : packagesRes.count || 0,
          sections: sectionsRes.error ? 0 : sectionsRes.count || 0,
        },
      };
    },

    subscribeLiveUpdate(onEvent) {
      const channel = supabase
        .channel("reusable-dashboard-live")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "bookings" },
          onEvent
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "packages" },
          onEvent
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "page_sections" },
          onEvent
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "package_locales" },
          onEvent
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    },
  };
}
