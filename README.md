# SKINSPACE — AI-powered multi-brand skincare store (ParagonCorp)

Paket lengkap rancangan bisnis + MVP untuk SKINSPACE. Snapshot riset: Desember 2026.

## Isi

| # | Deliverable | File |
|---|---|---|
| 1 | Complete Business Plan (konsep, value proposition, segmen, pain point, keunggulan, revenue, biaya, SWOT, kompetitor, positioning, legal) | [docs/01-business-plan.md](docs/01-business-plan.md) |
| 2 | Business Model Canvas | [docs/01-business-plan.md § 3](docs/01-business-plan.md#3-business-model-canvas) |
| 3 | Validated Product Catalog (50 SKU, 5 brand, sumber per produk) | [docs/02-product-catalog.md](docs/02-product-catalog.md) · data: [mvp/data/catalog.csv](mvp/data/catalog.csv) |
| 4 | Supplier Selection & Evaluation | [docs/03-supplier-and-operations.md § 1–2](docs/03-supplier-and-operations.md) |
| 5 | Dropshipping/Fulfillment Operational Flow + bottleneck | [docs/03-supplier-and-operations.md § 3–4](docs/03-supplier-and-operations.md) |
| 6 | AI System Architecture | [docs/04-ai-system-architecture.md](docs/04-ai-system-architecture.md) |
| 7 | Website Structure & Feature Specification | [docs/05-website-spec-and-database.md](docs/05-website-spec-and-database.md) |
| 8 | Database Design (PostgreSQL, tervalidasi) | [mvp/db/schema.sql](mvp/db/schema.sql) |
| 9 | Marketing Strategy + contoh konten | [docs/06-marketing-strategy.md](docs/06-marketing-strategy.md) |
| 10 | Financial Projection (3 skenario) | [docs/07-financial-projection.md](docs/07-financial-projection.md) · [docs/SKINSPACE_Financial_Model.xlsx](docs/SKINSPACE_Financial_Model.xlsx) |
| 11 | Implementation Roadmap (7 fase) | [docs/08-implementation-roadmap.md](docs/08-implementation-roadmap.md) |
| 12 | Functional MVP website | [mvp/](mvp/) — buka `mvp/index.html` |
| 13 | Kit Instagram toko (foto profil, 6 postingan, bio, caption, auto-reply DM) | [instagram/](instagram/README.md) |
| 14 | Panduan tugas dropship AI + daftar screenshot | [docs/09-panduan-tugas-dropship-ai.md](docs/09-panduan-tugas-dropship-ai.md) · [screenshots/](screenshots/) |

## Keputusan utama (ringkas)

1. **Tidak ada program dropship resmi ParagonCorp yang terverifikasi** → model bertahap: affiliate ke official store (bulan 0–2) → reseller stok terbatas dari jalur distribusi resmi (bulan 2–4) → kemitraan/supplier-fulfilled (bulan 4+).
2. **Fokus 5 brand skincare**: Wardah, Emina, Kahf, LABORÉ, Crystallure. Make Over & Instaperfect (makeup) dan Biodef (body care) masuk fase 2.
3. **Pembeda = AI budget-matching yang jujur**, bukan harga termurah.
4. **Unit economics tipis** (asumsi margin 22–28%): bisnis harus lean; HPP resmi adalah variabel penentu. Skenario moderate mencapai laba operasional bulanan di bulan 12; butuh runway ±Rp50–60 jt.

## Menjalankan MVP

```bash
cd mvp && npm run serve      # atau buka mvp/index.html langsung di browser
```

Update katalog: edit `mvp/data/catalog.js`, lalu `node mvp/scripts/export-catalog.mjs`.
Model keuangan: `python3 scripts/build_financial_model.py` (butuh `openpyxl`).
Chat LLM produksi: deploy `mvp/` ke Vercel, set `ANTHROPIC_API_KEY`, dan set `window.SKINSPACE_LLM = true` di `index.html`.

## Konvensi data

**[FAKTA]** bersumber & berlink · **[ASUMSI]** estimasi simulasi · **[REKOMENDASI]** keputusan + alasan. Harga produk = harga resmi brand bila tersedia (11 SKU Wardah, dicocokkan ke wardahbeauty.com pada 17 Des 2026) atau harga referensi indikatif dari listing retailer/marketplace; semuanya wajib dikonfirmasi ke supplier (harga beli). Situs resmi Emina dan ParagonCorp masih gagal diakses, jadi verifikasi brand lain ke kanal resmi adalah langkah berikutnya.

## Website online (GitHub Pages)

Setelah GitHub Pages diaktifkan (Settings → Pages → Deploy from a branch → `main` / `(root)`), website MVP tersedia di:
https://stephaniesilalahi23-png.github.io/skinspace/

Halaman depan repository otomatis mengarah ke folder `mvp/`. Website berjalan dalam **mode dropship**: pembeli checkout di website, pesan pesanan otomatis tersusun & tersalin lalu dikirim ke DM Instagram toko, pembeli membayar ke SKINSPACE, lalu admin membelikan produk di official store brand dengan alamat pembeli dan mencatat resi di Admin → Pesanan. Username Instagram toko (atau WhatsApp) dan markup diatur di `mvp/data/shop-config.js` (ganti `mode` ke `'affiliate'` untuk kembali ke tombol "Beli di Shopee"). Etalase menampilkan **30 produk** yang sudah punya harga, masing-masing dengan gambar ilustrasi kemasan (buatan sendiri, bukan foto resmi brand; sumber di `mvp/img/source/`). 20 produk lain tetap ada di data dan bisa diaktifkan dari Admin → Produk. Dokumen bisnis tetap dibaca di folder `docs/`.
