/**
 * tokoSepatuSupabaseSource — Data-source layer untuk studi kasus
 * Toko Sepatu Online.
 *
 * Mengimplementasikan kontrak yang sama dengan cidikaSupabaseSource:
 * - fetchDashboardSnapshot({ fromISO, toISO, statusScope })
 * - subscribeLiveUpdate(onEvent)
 *
 * Tabel yang diquery: orders, order_items, products, customers
 */

function ensureNoError(response, message) {
  if (response?.error) {
    const err = new Error(message);
    err.cause = response.error;
    throw err;
  }
}

/**
 * Membuat data source untuk Toko Sepatu Online.
 *
 * @param {object} supabase - Instance Supabase client.
 * @returns {object} Objek data source { fetchDashboardSnapshot, subscribeLiveUpdate }.
 */
export function createTokoSepatuSupabaseSource(supabase) {
  return {
    /**
     * Mengambil snapshot data dashboard dari Supabase.
     */
    async fetchDashboardSnapshot({
      fromISO,
      toISO,
      audience,
      statusScope,
    }) {
      // Query semua orders dalam rentang waktu (dengan order_items untuk top products)
      const ordersQuery = supabase
        .from("orders")
        .select(
          "id, created_at, total_amount, status, customer_id, order_items(product_id, qty, price_idr, subtotal)"
        )
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: true });

      // Query recent orders (10 terbaru) dengan nama customer
      const recentQuery = supabase
        .from("orders")
        .select(
          "id, created_at, total_amount, status, customers(name), order_items(product_id, qty, products(name))"
        )
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: false })
        .limit(10);

      if (statusScope && statusScope !== "all") {
        recentQuery.eq("status", statusScope);
      }

      const [ordersRes, recentRes, productsRes, customersRes] =
        await Promise.all([
          ordersQuery,
          recentQuery,
          supabase
            .from("products")
            .select("id, name, brand, category, price_idr"),
          supabase
            .from("customers")
            .select("*", { count: "exact", head: true }),
        ]);

      ensureNoError(ordersRes, "Failed to load orders.");
      ensureNoError(recentRes, "Failed to load recent orders.");

      const orders = ordersRes.data || [];
      const recentRaw = recentRes.data || [];
      const products = productsRes.data || [];

      // Map recent orders ke format yang adapter harapkan
      const recent = recentRaw.map((row) => ({
        id: row.id,
        created_at: row.created_at,
        total_amount: row.total_amount,
        status: row.status,
        customer_name: row.customers?.name || "-",
        product_name:
          row.order_items?.[0]?.products?.name || "-",
        order_items: row.order_items,
      }));

      return {
        bookings: orders,
        recent,
        products,
        packageLocales: [],
        staticCounts: {
          products: products.length,
          customers: customersRes.error ? 0 : customersRes.count || 0,
        },
      };
    },

    /**
     * Subscribe ke perubahan realtime pada tabel orders dan products.
     */
    subscribeLiveUpdate(onEvent) {
      const channel = supabase
        .channel("toko-sepatu-dashboard-live")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "orders" },
          onEvent
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "products" },
          onEvent
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "order_items" },
          onEvent
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    },
  };
}
