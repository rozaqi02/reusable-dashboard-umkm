-- ============================================================================
-- SCHEMA SUPABASE: TOKO SEPATU ONLINE (Studi Kasus Dummy UMKM Non-Travel)
-- ============================================================================
-- Jalankan SQL ini di Supabase SQL Editor untuk membuat tabel-tabel
-- yang dibutuhkan oleh dashboard dummy toko sepatu.
-- ============================================================================

-- Tabel pelanggan
CREATE TABLE public.customers (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  city text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT customers_pkey PRIMARY KEY (id)
);

-- Tabel produk (sepatu)
CREATE TABLE public.products (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL DEFAULT 'Generic',
  category text NOT NULL DEFAULT 'sneakers',
  price_idr integer NOT NULL,
  stock integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  image_url text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT products_pkey PRIMARY KEY (id)
);

-- Tabel pesanan
CREATE TABLE public.orders (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  order_code text NOT NULL DEFAULT ('ORD-' || to_char(now(), 'YYYYMMDD') || '-' || substr(gen_random_uuid()::text, 1, 4)),
  customer_id uuid NOT NULL,
  total_amount integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  payment_method text DEFAULT 'transfer',
  shipping_address text,
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT orders_pkey PRIMARY KEY (id),
  CONSTRAINT orders_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES public.customers(id)
);

-- Tabel detail item pesanan
CREATE TABLE public.order_items (
  id bigint GENERATED ALWAYS AS IDENTITY,
  order_id uuid NOT NULL,
  product_id uuid NOT NULL,
  size text NOT NULL DEFAULT '42',
  qty integer NOT NULL DEFAULT 1,
  price_idr integer NOT NULL,
  subtotal integer NOT NULL,
  CONSTRAINT order_items_pkey PRIMARY KEY (id),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id),
  CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);

-- ============================================================================
-- AKTIFKAN REALTIME (jalankan setelah tabel dibuat)
-- ============================================================================
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
ALTER PUBLICATION supabase_realtime ADD TABLE public.customers;

-- ============================================================================
-- DATA SEED (contoh data untuk testing)
-- ============================================================================

-- Pelanggan
INSERT INTO public.customers (name, email, phone, city) VALUES
  ('Budi Santoso', 'budi@email.com', '081234567890', 'Jakarta'),
  ('Siti Rahayu', 'siti@email.com', '082345678901', 'Bandung'),
  ('Andi Pratama', 'andi@email.com', '083456789012', 'Surabaya'),
  ('Dewi Lestari', 'dewi@email.com', '084567890123', 'Malang'),
  ('Rizky Firmansyah', 'rizky@email.com', '085678901234', 'Yogyakarta');

-- Produk (sepatu)
INSERT INTO public.products (name, brand, category, price_idr, stock) VALUES
  ('Air Max 90', 'Nike', 'sneakers', 1899000, 25),
  ('Ultraboost 22', 'Adidas', 'running', 2499000, 18),
  ('Old Skool', 'Vans', 'casual', 899000, 40),
  ('Chuck Taylor', 'Converse', 'casual', 699000, 55),
  ('Gel-Kayano 30', 'Asics', 'running', 2199000, 12),
  ('Suede Classic', 'Puma', 'sneakers', 1299000, 30),
  ('574 Core', 'New Balance', 'sneakers', 1499000, 22),
  ('Club C 85', 'Reebok', 'casual', 999000, 35);

-- Pesanan (contoh data 30 hari terakhir)
DO $$
DECLARE
  cust_ids uuid[];
  prod_ids uuid[];
  prod_prices int[];
  statuses text[] := ARRAY['confirmed', 'confirmed', 'confirmed', 'pending', 'pending', 'cancelled'];
  i int;
  rand_cust int;
  rand_prod int;
  rand_status text;
  rand_qty int;
  order_uuid uuid;
  order_total int;
  rand_days int;
BEGIN
  SELECT array_agg(id) INTO cust_ids FROM public.customers;
  SELECT array_agg(id), array_agg(price_idr) INTO prod_ids, prod_prices FROM public.products;

  FOR i IN 1..40 LOOP
    rand_cust := 1 + floor(random() * array_length(cust_ids, 1))::int;
    rand_prod := 1 + floor(random() * array_length(prod_ids, 1))::int;
    rand_status := statuses[1 + floor(random() * array_length(statuses, 1))::int];
    rand_qty := 1 + floor(random() * 3)::int;
    rand_days := floor(random() * 30)::int;
    order_total := prod_prices[rand_prod] * rand_qty;

    INSERT INTO public.orders (customer_id, total_amount, status, created_at)
    VALUES (cust_ids[rand_cust], order_total, rand_status, now() - (rand_days || ' days')::interval)
    RETURNING id INTO order_uuid;

    INSERT INTO public.order_items (order_id, product_id, qty, price_idr, subtotal)
    VALUES (order_uuid, prod_ids[rand_prod], rand_qty, prod_prices[rand_prod], order_total);
  END LOOP;
END $$;
