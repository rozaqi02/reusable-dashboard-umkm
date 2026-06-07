

function ensureNoError(response, message) {
  if (response?.error) {
    const err = new Error(message);
    err.cause = response.error;
    throw err;
  }
}


export function createTokoSepatuSupabaseSource(supabase) {
  return {
    
    async fetchDashboardSnapshot({
      fromISO,
      toISO,
      audience,
      statusScope,
    }) {
      
      const ordersQuery = supabase
        .from("orders")
        .select(
          "id, created_at, total_amount, status, customer_id, order_items(product_id, qty, price_idr, subtotal)"
        )
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: true });

      
      const recentQuery = supabase
        .from("orders")
        .select(
          "id, created_at, total_amount, status, customers(name), order_items(product_id, qty, products(name))"
        )
        .gte("created_at", fromISO)
        .lte("created_at", toISO)
        .order("created_at", { ascending: false })
        .limit(50);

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
