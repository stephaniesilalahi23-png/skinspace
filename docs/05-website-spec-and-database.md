# 05 — Website Structure, Feature Specification & Database Design

## 1. Status MVP

MVP fungsional ada di folder [`mvp/`](../mvp/) — buka `mvp/index.html` di browser (tanpa server) atau jalankan `npm run serve`. Semua halaman wajib tersedia dan sudah diuji end-to-end dengan Playwright (quiz → keranjang → checkout → simulasi bayar → tracking → admin) tanpa error.

| Komponen MVP | File |
|---|---|
| Halaman & router | `mvp/index.html`, `mvp/js/app.js`, `mvp/styles.css` |
| AI engine (rekomendasi, budget, routine, assistant lokal) | `mvp/js/ai.js` |
| State, harga, order lifecycle | `mvp/js/store.js` |
| Admin dashboard | `mvp/js/admin.js` |
| Katalog terverifikasi | `mvp/data/catalog.js` (+ `catalog.json`, `catalog.csv`) |
| Endpoint LLM produksi | `mvp/api/chat.js` |
| Skema database produksi (PostgreSQL) | `mvp/db/schema.sql` |

Keterbatasan MVP (disengaja): data disimpan di `localStorage` browser, pembayaran disimulasikan, admin tanpa login, pesanan demo ditandai "(demo)".

## 2. Sitemap & spesifikasi halaman

| # | Halaman | Route MVP | Fitur utama | Status |
|---|---|---|---|---|
| 1 | Homepage | `#/` | Hero + CTA quiz, kategori, brand, produk terlaris (dari data order), bundle, value proposition | ✅ |
| 2 | Product Catalog | `#/catalog` | Filter kategori/brand/jenis kulit/kebutuhan/harga maks/hanya bisa dibeli, pencarian bahan (mis. "niacinamide"), urutkan harga | ✅ |
| 3 | Brand Collection | `#/brands`, `#/brand/:id` | Kartu brand + status (aktif/fase 2/verifikasi), daftar produk per brand | ✅ |
| 4 | Product Detail | `#/product/:id` | Harga ref. + sumber, fungsi, kandungan + label verifikasi, jenis kulit, cara pakai, link sumber data, skor kecocokan dengan profil, stok, produk serupa, "Tanya AI" | ✅ |
| 5 | AI Skin Recommendation | `#/quiz` | 8 pertanyaan, hasil rutinitas dalam budget, skor & alasan, AM/PM, alternatif per langkah, tambah semua ke keranjang, deteksi red flag | ✅ |
| 6 | AI Chat Assistant | `#/chat` | Chat dengan saran pertanyaan, tabel perbandingan, chip produk; mode LLM opsional (`window.SKINSPACE_LLM = true`) | ✅ |
| 7 | Shopping Cart | `#/cart` | Ubah qty (dibatasi stok), hapus, diskon bundle otomatis, progres subsidi ongkir | ✅ |
| 8 | Checkout | `#/checkout`, `#/pay/:id` | Form alamat, zona ongkir, metode bayar (QRIS/VA/e-wallet), voucher `SKINSPACE10`, persetujuan kebijakan, halaman bayar (simulasi) | ✅ |
| 9 | Order Tracking | `#/track?id=` | Timeline status, resi, rincian biaya, ajukan komplain (2×24 jam) | ✅ |
| 10 | Customer Profile | `#/profile` | Data diri, profil kulit, poin & tier (Starter/Orbit/Galaxy), riwayat pesanan | ✅ |
| 11 | Admin Dashboard | `#/admin` | Lihat tabel fitur admin di bawah | ✅ |
| + | Bandingkan | `#/compare` | Hingga 3 produk berdampingan + skor kecocokan | ✅ |

### Fitur admin

| Fitur yang diminta | Tab MVP | Isi |
|---|---|---|
| Manajemen produk | Produk | Edit harga (mengaktifkan produk "verifikasi"), aktif/nonaktif, status data (harga & INCI), HPP & margin, export CSV |
| Manajemen brand | Brand | Status brand, jumlah SKU & SKU siap jual |
| Manajemen supplier | Supplier | Daftar jalur pengadaan + status, dropship, MOQ, lead time; form tambah kandidat |
| Manajemen pesanan | Pesanan | Filter (perlu tindakan, baru dibayar, dikirim, komplain), verifikasi bayar, teruskan ke supplier, kemas, input resi, selesai, batalkan/refund |
| Monitoring stok supplier | Stok supplier | Stok, status (aman/menipis/habis), terjual 30 hari, perkiraan hari habis, restock |
| Monitoring transaksi | Transaksi | Dana masuk, fee payment gateway, net settlement, refund |
| Laporan penjualan | Laporan | Laba-rugi kontribusi, penjualan per brand & kategori |
| Analisis produk terlaris | Ringkasan + Laporan | Top produk (unit, omzet, kontribusi %), grafik 14 hari |

## 3. Teknologi yang direkomendasikan (bertahap)

| Lapisan | Tahap 1 (MVP → pilot) | Tahap 2 (scale) | Alasan |
|---|---|---|---|
| Frontend | Static HTML/CSS/JS (MVP ini) di **Vercel/Netlify** (gratis) | **Next.js** (React) + Tailwind, PWA | MVP nol biaya & cepat; Next.js untuk SEO halaman produk & skalabilitas tim |
| Backend | Serverless functions (`/api/*`) | Next.js API routes / Node service | Tidak perlu server yang selalu menyala |
| Database & auth | **Supabase** (PostgreSQL + Auth + Storage), skema `db/schema.sql` | Supabase Pro / PostgreSQL terkelola | Postgres standar, ada free tier, Row Level Security untuk data pelanggan |
| AI | Engine rule-based di browser + **Claude API** untuk chat (`api/chat.js`) | + logging & kalibrasi bobot dari data | Biaya per pengguna sangat rendah; LLM hanya saat chat |
| Payment | **Midtrans** atau **Xendit** (QRIS, VA, e-wallet) via Snap/Invoice + webhook | Sama | Tarif publik setara (QRIS ±0,7%, VA ±Rp4.000 — cek halaman tarif resmi) |
| Shipping | Agregator ongkir & resi (mis. Biteship/Shipper/RajaOngkir — bandingkan tarif & API) | Integrasi langsung + pickup terjadwal | Satu API untuk banyak kurir |
| Notifikasi | WhatsApp Business (manual → WA Business API via BSP), email (Resend/Brevo) | Otomasi penuh | WA adalah kanal utama konsumen Indonesia |
| Analitik | GA4 + Meta Pixel + TikTok Pixel + tabel `events` | Dashboard Metabase/Looker Studio | Funnel quiz → order |
| Alternatif no-code | Shopify/WooCommerce + embed quiz | – | Jika tidak ada developer; biaya langganan & plugin lebih tinggi |

**Keputusan [REKOMENDASI]:** lanjutkan MVP ini → hubungkan ke Supabase + Midtrans/Xendit + agregator kurir oleh satu developer freelance (perkiraan 3–5 minggu), daripada membangun ulang dari nol.

## 4. Database design

Skema lengkap dan tervalidasi (dijalankan tanpa error di PostgreSQL 16): [`mvp/db/schema.sql`](../mvp/db/schema.sql).

```mermaid
erDiagram
  BRANDS ||--o{ PRODUCTS : has
  PRODUCTS ||--o{ SUPPLIER_PRODUCTS : "priced by"
  SUPPLIERS ||--o{ SUPPLIER_PRODUCTS : offers
  PRODUCTS ||--|| INVENTORY : stock
  PRODUCTS ||--o{ STOCK_MOVEMENTS : logs
  BUNDLES ||--o{ BUNDLE_ITEMS : contains
  PRODUCTS ||--o{ BUNDLE_ITEMS : in
  CUSTOMERS ||--o{ ADDRESSES : has
  CUSTOMERS ||--o{ SKIN_PROFILES : has
  SKIN_PROFILES ||--o{ RECOMMENDATIONS : generates
  CUSTOMERS ||--o{ ORDERS : places
  RECOMMENDATIONS ||--o{ ORDERS : "attributed to"
  ORDERS ||--|{ ORDER_ITEMS : contains
  PRODUCTS ||--o{ ORDER_ITEMS : sold
  ORDERS ||--o{ ORDER_STATUS_HISTORY : tracks
  ORDERS ||--o{ PAYMENTS : paid_by
  ORDERS ||--o{ SUPPLIER_ORDERS : forwarded
  SUPPLIERS ||--o{ SUPPLIER_ORDERS : fulfills
  ORDERS ||--o{ SHIPMENTS : shipped
  ORDERS ||--o{ COMPLAINTS : has
  VOUCHERS ||--o{ ORDERS : applied
```

Keputusan desain penting:
- **`products.price_status` + constraint `sellable_needs_price`**: produk tidak bisa dijual (stock/supplier) sebelum harga terverifikasi — aturan "jangan mengarang harga" ditegakkan di level database.
- **`source_url`, `verified_at`, `ingredients_verified`** wajib untuk audit data.
- **Snapshot di order** (`name_snapshot`, `unit_price`, `unit_cost`, `address_snapshot`) agar laporan laba tidak berubah saat harga master berubah.
- **`payments.gateway_ref` UNIQUE** → webhook idempoten (pembayaran tidak tercatat dua kali).
- **`recommendations` ↔ `orders`** → mengukur kontribusi AI terhadap penjualan.
- **`skin_profiles.consent_at`** → kepatuhan UU PDP untuk data profil kulit.

## 5. Non-functional requirements

| Area | Target |
|---|---|
| Performa | LCP < 2,5 dtk di 4G; halaman katalog < 300 KB tanpa gambar |
| Mobile-first | Semua alur bisa dilakukan di layar 360 px (diuji 390 px) |
| Keamanan | HTTPS, kunci API hanya di server, RLS Supabase, validasi signature webhook, rate limit `/api/chat` |
| Privasi | Kebijakan privasi, consent profil kulit, hapus data atas permintaan |
| Ketersediaan | Hosting serverless; fallback chat lokal bila LLM gagal |
| Aksesibilitas | Kontras teks memadai, label form, navigasi keyboard |
