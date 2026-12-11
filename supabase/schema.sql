-- ============================================================================
-- BON ÉTAT — CLASSIC & VINTAGE
-- Full-Stack Supabase Schema, Storage Bucket, Atomic 1-of-1 RPC & Seed Data
-- Project URL: https://hvamjgtbbzjldupsocrw.supabase.co
-- ============================================================================

-- 1. Public Storage Bucket for Product Photos & Videos
INSERT INTO storage.buckets (id, name, public, allowed_mime_types)
VALUES (
  'bon-etat-products',
  'bon-etat-products',
  true,
  ARRAY['image/*', 'video/mp4', 'video/webm', 'video/quicktime']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  allowed_mime_types = ARRAY['image/*', 'video/mp4', 'video/webm', 'video/quicktime'];

DROP POLICY IF EXISTS "Public read bon-etat-products" ON storage.objects;
CREATE POLICY "Public read bon-etat-products"
ON storage.objects FOR SELECT
USING (bucket_id = 'bon-etat-products');

DROP POLICY IF EXISTS "Public insert bon-etat-products" ON storage.objects;
CREATE POLICY "Public insert bon-etat-products"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'bon-etat-products');

DROP POLICY IF EXISTS "Public update bon-etat-products" ON storage.objects;
CREATE POLICY "Public update bon-etat-products"
ON storage.objects FOR UPDATE
USING (bucket_id = 'bon-etat-products');

DROP POLICY IF EXISTS "Public delete bon-etat-products" ON storage.objects;
CREATE POLICY "Public delete bon-etat-products"
ON storage.objects FOR DELETE
USING (bucket_id = 'bon-etat-products');

-- 2. Products Table (1-of-1 Curated Inventory)
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL CHECK (category IN ('Clothes', 'Watches', 'Shoes', 'Packs')),
  size_condition text,
  clothes_size text,
  shoe_size text,
  description text,
  image_url text NOT NULL,
  gallery_urls text[] NOT NULL DEFAULT '{}',
  video_url text,
  selling_price numeric NOT NULL CHECK (selling_price >= 0),
  sourcing_cost numeric NOT NULL DEFAULT 0 CHECK (sourcing_cost >= 0),
  is_featured_3d boolean NOT NULL DEFAULT true,
  status text NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Orders Table (Cash on Delivery & Moroccan Fulfillment Workflow)
CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code text UNIQUE NOT NULL,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_title text NOT NULL,
  product_category text NOT NULL,
  product_image text,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_city text NOT NULL,
  customer_address text NOT NULL,
  selling_price numeric NOT NULL,
  delivery_fee numeric NOT NULL DEFAULT 25,
  total_price numeric NOT NULL,
  sourcing_cost numeric NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT '9ayda lintidar' CHECK (
    status IN ('9ayda lintidar', 'tama ljam3', 'tama taslim', 'malghi', 'mortaja3')
  ),
  admin_note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Order Code Sequence (BE-1042, BE-1043, ...)
CREATE SEQUENCE IF NOT EXISTS public.bon_etat_order_seq START 1042;

-- Enable Row Level Security & Storefront / Admin Policies
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read products" ON public.products;
CREATE POLICY "Allow public read products" ON public.products FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert products" ON public.products;
CREATE POLICY "Allow public insert products" ON public.products FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update products" ON public.products;
CREATE POLICY "Allow public update products" ON public.products FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete products" ON public.products;
CREATE POLICY "Allow public delete products" ON public.products FOR DELETE USING (true);

DROP POLICY IF EXISTS "Allow public read orders" ON public.orders;
CREATE POLICY "Allow public read orders" ON public.orders FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert orders" ON public.orders;
CREATE POLICY "Allow public insert orders" ON public.orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update orders" ON public.orders;
CREATE POLICY "Allow public update orders" ON public.orders FOR UPDATE USING (true);

-- 4. Atomic 1-of-1 COD Reservation RPC
CREATE OR REPLACE FUNCTION public.place_cod_order(
  p_product_id uuid,
  p_customer_name text,
  p_customer_phone text,
  p_customer_city text,
  p_customer_address text,
  p_delivery_fee numeric DEFAULT 25
)
RETURNS public.orders
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_product public.products%ROWTYPE;
  v_order_code text;
  v_fee numeric;
  v_order public.orders%ROWTYPE;
BEGIN
  -- Lock product row to prevent double-booking 1-of-1 stock
  SELECT * INTO v_product
  FROM public.products
  WHERE id = p_product_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Piece not found in archive.';
  END IF;

  IF v_product.status <> 'available' THEN
    RAISE EXCEPTION 'Sorry, this 1-of-1 piece was just reserved by another client.';
  END IF;

  UPDATE public.products
  SET status = 'reserved'
  WHERE id = p_product_id;

  v_order_code := 'BE-' || nextval('public.bon_etat_order_seq');
  v_fee := COALESCE(p_delivery_fee, 25);

  INSERT INTO public.orders (
    order_code,
    product_id,
    product_title,
    product_category,
    product_image,
    customer_name,
    customer_phone,
    customer_city,
    customer_address,
    selling_price,
    delivery_fee,
    total_price,
    sourcing_cost,
    status
  )
  VALUES (
    v_order_code,
    v_product.id,
    v_product.title,
    v_product.category,
    v_product.image_url,
    p_customer_name,
    p_customer_phone,
    p_customer_city,
    p_customer_address,
    v_product.selling_price,
    v_fee,
    v_product.selling_price + v_fee,
    COALESCE(v_product.sourcing_cost, 0),
    '9ayda lintidar'
  )
  RETURNING * INTO v_order;

  RETURN v_order;
END;
$$;

-- 5. Admin Order Status Sync RPC (keeps 1-of-1 product status synchronized)
CREATE OR REPLACE FUNCTION public.update_order_status_sync(
  p_order_id uuid,
  p_status text,
  p_admin_note text DEFAULT NULL
)
RETURNS public.orders
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_order public.orders%ROWTYPE;
  v_product_status text;
BEGIN
  UPDATE public.orders
  SET
    status = p_status,
    admin_note = COALESCE(p_admin_note, admin_note)
  WHERE id = p_order_id
  RETURNING * INTO v_order;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order not found.';
  END IF;

  IF v_order.product_id IS NOT NULL THEN
    IF p_status = 'tama taslim' THEN
      v_product_status := 'sold';
    ELSIF p_status IN ('malghi', 'mortaja3') THEN
      v_product_status := 'available';
    ELSE
      v_product_status := 'reserved';
    END IF;

    UPDATE public.products
    SET status = v_product_status
    WHERE id = v_order.product_id;
  END IF;

  RETURN v_order;
END;
$$;

-- 5b. Enable Supabase Realtime on products for live 1-of-1 vanishing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'products'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
  END IF;
EXCEPTION
  WHEN OTHERS THEN NULL;
END $$;

-- 6. Seed Initial 1-of-1 Editorial Pieces (only if products table is empty)
INSERT INTO public.products (
  title, category, size_condition, description, image_url, gallery_urls,
  selling_price, sourcing_cost, is_featured_3d, status
)
SELECT * FROM (
  VALUES
    (
      'Savile Windowpane Wool Suit',
      'Clothes',
      'Size M / EU 48 • 9.5/10',
      '100% Super 130s Italian worsted wool in charcoal ochre windowpane weave. Half-canvas chest construction, horn buttons, and full cupro Bemberg lining.',
      '/images/catalog/suit-windowpane.jpg',
      ARRAY['/images/catalog/suit-windowpane.jpg', '/images/catalog/trousers-flannel-charcoal.jpg'],
      2450, 1200, true, 'available'
    ),
    (
      'Monolith Chalk-Stripe Suit',
      'Clothes',
      'Size L / EU 52 • Archive 10/10',
      'Heavyweight 360g Huddersfield flannel with subtle chalk pinstripe. High-gorge peak lapels, working surgeon cuffs, and high-rise pleated drape.',
      '/images/catalog/suit-pinstripe.jpg',
      ARRAY['/images/catalog/suit-pinstripe.jpg', '/images/editorial/split-monochrome-chair.jpg'],
      2690, 1350, true, 'available'
    ),
    (
      'High-Waist Gurkha Wool Trousers',
      'Clothes',
      'Size M / W32 • 9.5/10',
      'Crisp tropical worsted heather gray wool featuring double forward pleats, side-adjuster buckle tabs, horn waist button, and 4cm tailored turn-up cuffs.',
      '/images/catalog/trousers-gurkha-gray.jpg',
      ARRAY['/images/catalog/trousers-gurkha-gray.jpg', '/images/catalog/trousers-flannel-charcoal.jpg'],
      790, 340, true, 'available'
    ),
    (
      'Bengal Stripe Club-Collar Shirt',
      'Clothes',
      'Size M / 40cm • Deadstock',
      'Two-fold 120/2 Egyptian cotton poplin with crisp contrast club collar, French double cuffs, mother-of-pearl buttons, and removable brass collar bar.',
      '/images/catalog/shirt-banker-club.jpg',
      ARRAY['/images/catalog/shirt-banker-club.jpg'],
      540, 210, true, 'available'
    ),
    (
      'Hand-Patinated Cognac Brogue Oxford',
      'Shoes',
      'EU 42 • 9.5/10',
      'Hand-burnished French box calfskin with traditional wingtip pinking, closed-lacing Oxford vamp, beveled waist, and Goodyear-welted oak-bark leather sole.',
      '/images/catalog/shoes-cognac-brogue-1.jpg',
      ARRAY['/images/catalog/shoes-cognac-brogue-1.jpg', '/images/catalog/shoes-cognac-brogue-2.jpg', '/images/catalog/shoes-cognac-brogue-3.jpg'],
      1490, 680, true, 'available'
    ),
    (
      'Obsidian Full-Brogue Wingtip',
      'Shoes',
      'EU 43 • 9/10',
      'Full-grain aniline black calfskin built on a sculpted Budapest-inspired last with oak-bark tanned JR leather soles and cedar-lined interior.',
      '/images/catalog/shoes-black-oxford-1.jpg',
      ARRAY['/images/catalog/shoes-black-oxford-1.jpg', '/images/catalog/shoes-black-oxford-2.jpg', '/images/catalog/shoes-black-oxford-3.jpg'],
      1390, 620, true, 'available'
    ),
    (
      'Noir Crocodile-Embossed Penny Loafer',
      'Shoes',
      'EU 41 • Unworn 10/10',
      'Gloss-finished calfskin paired with embossed alligator-grain vamp, braided saddle stitching, plum-dyed oak leather sole, and recessed brass toe plate.',
      '/images/catalog/shoes-croco-loafer-1.jpg',
      ARRAY['/images/catalog/shoes-croco-loafer-1.jpg', '/images/catalog/shoes-croco-loafer-2.jpg', '/images/catalog/shoes-croco-loafer-3.jpg', '/images/catalog/shoes-croco-loafer-4.jpg'],
      1250, 550, false, 'available'
    ),
    (
      'Ivory Merino & Camel Atelier Pack',
      'Packs',
      'Complete 3-Piece Outfit Pack • Size M',
      'Curated 1-of-1 ensemble pairing our 7-gauge Ivory Merino Half-Zip Knit, Camel Cavalry Twill Pleated Trousers, and Ivory Split-Toe Calfskin Derbies.',
      '/images/catalog/knit-camel-set.jpg',
      ARRAY['/images/catalog/knit-camel-set.jpg', '/images/catalog/shoes-white-derby.jpg'],
      2890, 1400, true, 'available'
    ),
    (
      'Gala Evening Tuxedo & Patent Pack',
      'Packs',
      'Complete 2-Piece Gala Pack • Size L / EU 42',
      'Complete black-tie pairing combining tailored charcoal evening trousers with mirror-gloss crimson-sole patent Derby dress shoes.',
      '/images/catalog/shoes-patent-evening-1.jpg',
      ARRAY['/images/catalog/shoes-patent-evening-1.jpg', '/images/catalog/shoes-patent-evening-2.jpg', '/images/catalog/trousers-flannel-charcoal.jpg'],
      2190, 980, false, 'available'
    ),
    (
      'Casablanca Heritage Dress Chronograph',
      'Watches',
      '38mm Mechanical • Calfskin Strap',
      '1970s Swiss mechanical dress chronograph with champagne sunburst dial, blued steel hands, and hand-stitched espresso calfskin strap.',
      '/images/catalog/watch-chronograph.svg',
      ARRAY['/images/catalog/watch-chronograph.svg', '/images/catalog/watch-tank.svg'],
      3250, 1750, true, 'available'
    ),
    (
      'Atelier Tank Automatic Dress Watch',
      'Watches',
      '34mm Tank • Black Alligator Strap',
      'Art-deco rectangular stainless steel case with ivory Roman numeral dial and automatic mechanical caliber.',
      '/images/catalog/watch-tank.svg',
      ARRAY['/images/catalog/watch-tank.svg'],
      2850, 1450, true, 'available'
    )
) AS seed_data(title, category, size_condition, description, image_url, gallery_urls, selling_price, sourcing_cost, is_featured_3d, status)
WHERE NOT EXISTS (SELECT 1 FROM public.products LIMIT 1);
