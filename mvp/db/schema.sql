-- SKINSPACE — skema database produksi (PostgreSQL 15+, kompatibel Supabase).
-- Uang disimpan dalam rupiah bulat (BIGINT). Waktu dalam TIMESTAMPTZ.

CREATE TYPE product_category AS ENUM ('cleanser','toner','exfoliant','serum','moisturizer','sunscreen','lip','body');
CREATE TYPE price_status     AS ENUM ('indikatif','verifikasi','final');
CREATE TYPE fulfillment_mode AS ENUM ('stock','supplier','affiliate');
CREATE TYPE order_status     AS ENUM ('PENDING_PAYMENT','PAID','FORWARDED','PACKED','SHIPPED','DELIVERED','COMPLETED','CANCELLED','COMPLAINT');
CREATE TYPE payment_status   AS ENUM ('pending','settlement','expire','cancel','refund','failure');

-- ---------- Master data ----------
CREATE TABLE brands (
  id            TEXT PRIMARY KEY,                -- 'wardah'
  name          TEXT NOT NULL,
  parent_company TEXT NOT NULL DEFAULT 'ParagonCorp (PT Paragon Technology and Innovation)',
  status        TEXT NOT NULL DEFAULT 'aktif',  -- aktif | fase-2 | verifikasi
  tagline       TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE products (
  id                  TEXT PRIMARY KEY,          -- 'wrd-uv-aqua30'
  brand_id            TEXT NOT NULL REFERENCES brands(id),
  name                TEXT NOT NULL,
  category            product_category NOT NULL,
  routine_step        TEXT NOT NULL,             -- cleanse|tone|exfoliate|treat|moisturize|protect|lip|body
  function_text       TEXT NOT NULL,
  key_ingredients     TEXT[] NOT NULL DEFAULT '{}',
  ingredients_verified BOOLEAN NOT NULL DEFAULT FALSE,
  inci_full           TEXT,                      -- dari kemasan/situs resmi
  skin_types          TEXT[] NOT NULL DEFAULT '{}',
  concerns            TEXT[] NOT NULL DEFAULT '{}',
  usage_time          TEXT[] NOT NULL DEFAULT '{AM,PM}',
  gender              TEXT NOT NULL DEFAULT 'unisex',
  size_label          TEXT,
  bpom_number         TEXT,
  halal_cert_number   TEXT,
  price               BIGINT CHECK (price > 0),  -- harga jual
  price_status        price_status NOT NULL DEFAULT 'verifikasi',
  price_source        TEXT,
  source_url          TEXT NOT NULL,
  verified_at         TIMESTAMPTZ,
  fulfillment         fulfillment_mode NOT NULL DEFAULT 'affiliate',
  affiliate_url       TEXT,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- produk hanya bisa dijual bila harga sudah terverifikasi
  CONSTRAINT sellable_needs_price CHECK (fulfillment = 'affiliate' OR (price IS NOT NULL AND price_status <> 'verifikasi'))
);
CREATE INDEX products_brand_idx ON products(brand_id);
CREATE INDEX products_cat_idx ON products(category);
CREATE INDEX products_skin_gin ON products USING GIN (skin_types);
CREATE INDEX products_concern_gin ON products USING GIN (concerns);

CREATE TABLE bundles (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  target     TEXT,
  discount   NUMERIC(4,3) NOT NULL DEFAULT 0.10 CHECK (discount BETWEEN 0 AND 0.5),
  is_active  BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE bundle_items (
  bundle_id  TEXT REFERENCES bundles(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id),
  PRIMARY KEY (bundle_id, product_id)
);

-- ---------- Supplier & stok ----------
CREATE TABLE suppliers (
  id              BIGSERIAL PRIMARY KEY,
  name            TEXT NOT NULL,
  type            TEXT NOT NULL,                -- distributor | sub-distributor | toko | official-store-affiliate
  legal_docs_ok   BOOLEAN NOT NULL DEFAULT FALSE, -- NIB/NPWP/surat penunjukan diverifikasi
  official_invoice_ok BOOLEAN NOT NULL DEFAULT FALSE,
  dropship        BOOLEAN NOT NULL DEFAULT FALSE,
  moq_note        TEXT,
  lead_time_days  INT,
  return_policy   TEXT,
  contact_wa      TEXT,
  contact_email   TEXT,
  status          TEXT NOT NULL DEFAULT 'kandidat', -- kandidat | aktif | nonaktif
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE supplier_products (            -- price list & stok per supplier
  supplier_id   BIGINT REFERENCES suppliers(id),
  product_id    TEXT REFERENCES products(id),
  cost_price    BIGINT NOT NULL CHECK (cost_price > 0),
  stock_qty     INT NOT NULL DEFAULT 0,
  min_expiry    DATE,
  synced_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (supplier_id, product_id)
);

CREATE TABLE inventory (                    -- stok milik SKINSPACE
  product_id    TEXT PRIMARY KEY REFERENCES products(id),
  on_hand       INT NOT NULL DEFAULT 0 CHECK (on_hand >= 0),
  reserved      INT NOT NULL DEFAULT 0 CHECK (reserved >= 0),
  low_stock_threshold INT NOT NULL DEFAULT 5,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE stock_movements (
  id          BIGSERIAL PRIMARY KEY,
  product_id  TEXT NOT NULL REFERENCES products(id),
  qty_change  INT NOT NULL,
  reason      TEXT NOT NULL,                   -- purchase | sale | return | adjustment | damage
  ref_id      TEXT,
  batch_no    TEXT,
  expiry_date DATE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- Customer ----------
CREATE TABLE customers (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  email         TEXT UNIQUE,
  phone         TEXT,
  points        INT NOT NULL DEFAULT 0,
  tier          TEXT NOT NULL DEFAULT 'Starter',  -- Starter | Orbit | Galaxy
  marketing_consent BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE addresses (
  id           BIGSERIAL PRIMARY KEY,
  customer_id  UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  recipient    TEXT NOT NULL,
  phone        TEXT NOT NULL,
  address_line TEXT NOT NULL,
  city         TEXT NOT NULL,
  postal_code  TEXT,
  area_id      TEXT,                           -- id area dari agregator kurir
  is_default   BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE skin_profiles (                 -- data sensitif: simpan hanya dengan consent (UU PDP)
  id            BIGSERIAL PRIMARY KEY,
  customer_id   UUID REFERENCES customers(id) ON DELETE CASCADE,
  session_id    TEXT,                          -- untuk pengunjung anonim
  skin_type     TEXT NOT NULL,
  sensitive     BOOLEAN NOT NULL,
  concerns      TEXT[] NOT NULL,
  budget        BIGINT NOT NULL,
  routine_level TEXT NOT NULL,
  texture       TEXT,
  gender        TEXT,
  red_flags     TEXT[] NOT NULL DEFAULT '{}',
  consent_at    TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE recommendations (
  id             BIGSERIAL PRIMARY KEY,
  skin_profile_id BIGINT NOT NULL REFERENCES skin_profiles(id) ON DELETE CASCADE,
  engine_version TEXT NOT NULL,
  items          JSONB NOT NULL,               -- [{product_id, step, score, why[]}]
  total          BIGINT NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- Order, pembayaran, pengiriman ----------
CREATE TABLE vouchers (
  code        TEXT PRIMARY KEY,
  pct         NUMERIC(4,3) NOT NULL,
  max_amount  BIGINT,
  min_spend   BIGINT NOT NULL DEFAULT 0,
  valid_from  TIMESTAMPTZ, valid_to TIMESTAMPTZ,
  quota       INT, used INT NOT NULL DEFAULT 0
);

CREATE TABLE orders (
  id               TEXT PRIMARY KEY,            -- 'SKS-2612-XXXXX'
  customer_id      UUID REFERENCES customers(id),
  address_snapshot JSONB NOT NULL,
  status           order_status NOT NULL DEFAULT 'PENDING_PAYMENT',
  subtotal         BIGINT NOT NULL,
  bundle_discount  BIGINT NOT NULL DEFAULT 0,
  voucher_code     TEXT REFERENCES vouchers(code),
  voucher_discount BIGINT NOT NULL DEFAULT 0,
  shipping_fee     BIGINT NOT NULL,
  shipping_subsidy BIGINT NOT NULL DEFAULT 0,
  total            BIGINT NOT NULL,
  payment_fee      BIGINT NOT NULL DEFAULT 0,  -- ditanggung toko
  recommendation_id BIGINT REFERENCES recommendations(id), -- atribusi AI
  utm_source       TEXT, affiliate_code TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at          TIMESTAMPTZ, completed_at TIMESTAMPTZ
);
CREATE INDEX orders_status_idx ON orders(status, created_at DESC);

CREATE TABLE order_items (
  order_id    TEXT REFERENCES orders(id) ON DELETE CASCADE,
  product_id  TEXT REFERENCES products(id),
  name_snapshot TEXT NOT NULL,
  unit_price  BIGINT NOT NULL,
  unit_cost   BIGINT,                          -- HPP saat transaksi, untuk laporan laba
  qty         INT NOT NULL CHECK (qty > 0),
  supplier_id BIGINT REFERENCES suppliers(id),
  PRIMARY KEY (order_id, product_id)
);

CREATE TABLE order_status_history (
  id         BIGSERIAL PRIMARY KEY,
  order_id   TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  status     order_status NOT NULL,
  note       TEXT,
  actor      TEXT NOT NULL DEFAULT 'system',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payments (
  id             BIGSERIAL PRIMARY KEY,
  order_id       TEXT NOT NULL REFERENCES orders(id),
  gateway        TEXT NOT NULL,                -- midtrans | xendit
  gateway_ref    TEXT UNIQUE NOT NULL,         -- untuk idempotensi webhook
  method         TEXT NOT NULL,                -- qris | va_bca | gopay | ...
  amount         BIGINT NOT NULL,
  fee            BIGINT,
  status         payment_status NOT NULL,
  raw_payload    JSONB,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE supplier_orders (               -- penerusan pesanan ke supplier
  id           BIGSERIAL PRIMARY KEY,
  order_id     TEXT NOT NULL REFERENCES orders(id),
  supplier_id  BIGINT NOT NULL REFERENCES suppliers(id),
  status       TEXT NOT NULL DEFAULT 'sent',   -- sent | confirmed | packed | handed_to_courier | rejected
  sent_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  confirmed_at TIMESTAMPTZ,
  note         TEXT
);

CREATE TABLE shipments (
  id           BIGSERIAL PRIMARY KEY,
  order_id     TEXT NOT NULL REFERENCES orders(id),
  courier      TEXT NOT NULL,
  service      TEXT,
  waybill      TEXT,
  cost         BIGINT,
  status       TEXT,
  last_tracked_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ
);

CREATE TABLE complaints (
  id          BIGSERIAL PRIMARY KEY,
  order_id    TEXT NOT NULL REFERENCES orders(id),
  type        TEXT NOT NULL,                   -- rusak | salah_kirim | kurang | expired | reaksi_kulit | lainnya
  description TEXT,
  evidence_url TEXT,                           -- video unboxing
  resolution  TEXT,                            -- replace | refund | reject
  status      TEXT NOT NULL DEFAULT 'open',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at TIMESTAMPTZ
);

CREATE TABLE affiliate_clicks (              -- fase affiliate
  id          BIGSERIAL PRIMARY KEY,
  product_id  TEXT REFERENCES products(id),
  session_id  TEXT,
  platform    TEXT,                            -- shopee | tiktok | tokopedia
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE events (                        -- analitik funnel & AI
  id          BIGSERIAL PRIMARY KEY,
  session_id  TEXT, customer_id UUID,
  name        TEXT NOT NULL,                   -- quiz_start | quiz_complete | reco_shown | add_to_cart | checkout | chat_message
  props       JSONB,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- View laporan ----------
CREATE VIEW v_best_sellers AS
SELECT oi.product_id, p.name, p.brand_id, SUM(oi.qty) AS units, SUM(oi.qty*oi.unit_price) AS revenue,
       SUM(oi.qty*(oi.unit_price-COALESCE(oi.unit_cost,0))) AS gross_profit
FROM order_items oi JOIN orders o ON o.id = oi.order_id JOIN products p ON p.id = oi.product_id
WHERE o.status IN ('PAID','FORWARDED','PACKED','SHIPPED','DELIVERED','COMPLETED')
GROUP BY oi.product_id, p.name, p.brand_id;

CREATE VIEW v_daily_sales AS
SELECT date_trunc('day', paid_at) AS day, COUNT(*) AS orders,
       SUM(subtotal - bundle_discount - voucher_discount) AS net_sales, SUM(payment_fee + shipping_subsidy) AS variable_fees
FROM orders WHERE paid_at IS NOT NULL AND status <> 'CANCELLED' GROUP BY 1;

CREATE VIEW v_low_stock AS
SELECT i.product_id, p.name, i.on_hand - i.reserved AS available, i.low_stock_threshold
FROM inventory i JOIN products p ON p.id = i.product_id
WHERE i.on_hand - i.reserved <= i.low_stock_threshold;
