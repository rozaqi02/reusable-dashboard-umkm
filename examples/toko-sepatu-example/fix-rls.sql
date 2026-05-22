-- ============================================================================
-- FIX RLS (Row Level Security) untuk Toko Sepatu Dashboard
-- Jalankan di Supabase SQL Editor (project toko sepatu)
-- ============================================================================
-- Masalah: data ada di database tapi tidak muncul di dashboard
-- Penyebab: RLS aktif tapi belum ada policy untuk anon key
-- Solusi: tambahkan policy SELECT untuk semua tabel yang diquery dashboard
-- ============================================================================

-- Aktifkan RLS (jika belum)
ALTER TABLE public.orders      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers   ENABLE ROW LEVEL SECURITY;

-- Hapus policy lama jika ada (agar tidak duplikat)
DROP POLICY IF EXISTS "allow_read_orders"      ON public.orders;
DROP POLICY IF EXISTS "allow_read_order_items" ON public.order_items;
DROP POLICY IF EXISTS "allow_read_products"    ON public.products;
DROP POLICY IF EXISTS "allow_read_customers"   ON public.customers;

-- Buat policy SELECT untuk anon dan authenticated
CREATE POLICY "allow_read_orders"
  ON public.orders FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "allow_read_order_items"
  ON public.order_items FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "allow_read_products"
  ON public.products FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "allow_read_customers"
  ON public.customers FOR SELECT
  TO anon, authenticated
  USING (true);
