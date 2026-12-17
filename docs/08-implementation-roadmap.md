# 08 — Implementation Roadmap (dari nol sampai siap beroperasi)

Total ±6 bulan sampai *business launch*, lalu evaluasi & scaling. Fase 4 (website & AI) sebagian besar **sudah selesai di MVP**; sisa pekerjaannya adalah integrasi produksi.

```mermaid
gantt
  title SKINSPACE — roadmap 2027 (perkiraan, mulai Januari)
  dateFormat YYYY-MM-DD
  axisFormat %b
  section Validasi
  P1 Business validation           :p1, 2027-01-04, 4w
  P2 Product & supplier validation :p2, 2027-01-18, 6w
  P3 Business model finalization   :p3, after p2, 2w
  section Build & launch
  P4 Website & AI (integrasi)      :p4, 2027-02-15, 5w
  P5 Testing & pilot launch        :p5, after p4, 6w
  P6 Business launch               :milestone, p6, after p5, 0d
  section Scale
  P7 Evaluation & scaling          :p7, after p5, 12w
```

## Phase 1 — Business Validation (minggu 1–4)

| | |
|---|---|
| **Aktivitas** | Survei 100 responden target (Google Form via TikTok/IG/kampus); 10 wawancara mendalam; landing page + AI quiz (MVP) dengan tombol affiliate ke official store; uji 5 konten TikTok "budget routine" |
| **Output** | Laporan validasi pain point & willingness to pay; baseline traffic & quiz completion; keputusan go/no-go |
| **Tools** | MVP SKINSPACE (Vercel), Google Form, TikTok/IG, GA4, link affiliate Shopee/TikTok Shop |
| **Durasi** | 4 minggu |
| **Indikator sukses** | ≥ 60% responden menyatakan bingung memilih skincare; ≥ 1.000 pengunjung; quiz completion ≥ 50%; klik ke official store ≥ 10% |
| **Risiko & mitigasi** | Traffic rendah → kolaborasi 10 nano creator (barter); bias responden → sebar ke 3 kanal berbeda |

## Phase 2 — Product & Supplier Validation (minggu 3–8)

| | |
|---|---|
| **Aktivitas** | Legalitas (NIB, NPWP, badan usaha); hubungi jalur distribusi resmi ParagonCorp (PT Parama Global Inspira / cabang / sub-distributor) dengan skrip di dokumen 03; due diligence ≥ 2 supplier; verifikasi 18 SKU tanpa harga + kandungan ⚠️ + BPOM + halal; tentukan 15–20 SKU stok dari data klik affiliate |
| **Output** | Price list resmi, perjanjian supplier, katalog final terverifikasi (`price_status = final`), daftar SKU pilot |
| **Tools** | OSS, cekbpom.pom.go.id, spreadsheet katalog (`catalog.csv`), WhatsApp/email |
| **Durasi** | 6 minggu (paralel dengan P1) |
| **Indikator sukses** | ≥ 1 supplier resmi dengan faktur; HPP ≤ 75% harga jual; 100% SKU pilot terverifikasi |
| **Risiko & mitigasi** | Distributor menolak reseller online kecil → tetap mode affiliate + model C (toko yang membeli dari distributor resmi, bukti faktur); HPP > 78% → fokus SKU margin tertinggi & bundle, tunda stok |

## Phase 3 — Business Model Finalization (minggu 9–10)

| | |
|---|---|
| **Aktivitas** | Update model keuangan dengan HPP aktual; tetapkan harga jual, kebijakan ongkir & voucher; finalisasi kebijakan retur, privasi, S&K; SOP order & CS |
| **Output** | Model keuangan v2, price book, SOP, dokumen legal website |
| **Tools** | `SKINSPACE_Financial_Model.xlsx`, template S&K/privasi (review konsultan hukum) |
| **Durasi** | 2 minggu |
| **Indikator sukses** | Kontribusi per order ≥ Rp15.000; BEP ≤ 350 order/bulan |
| **Risiko & mitigasi** | Unit economics negatif → naikkan ambang subsidi ongkir, perbesar porsi bundle, tetap affiliate untuk SKU margin rendah |

## Phase 4 — Website & AI Development (minggu 7–11)

| | |
|---|---|
| **Aktivitas** | Deploy MVP; migrasi data ke Supabase (`db/schema.sql`); integrasi Midtrans/Xendit + webhook; agregator ongkir & resi; login customer; admin dengan role; aktifkan `/api/chat` (Claude) + rate limit; GA4/pixel; foto produk |
| **Output** | Website produksi dengan pembayaran & pengiriman nyata |
| **Tools** | Vercel, Supabase, Midtrans/Xendit, agregator kurir, Claude API, GitHub |
| **Durasi** | 5 minggu (1 developer freelance + founder) |
| **Indikator sukses** | 100% skenario uji lulus (order → bayar → resi → selesai → komplain); LCP < 2,5 dtk; 30 pertanyaan uji chatbot lulus (termasuk red flag) |
| **Risiko & mitigasi** | Scope creep → batasi ke fitur di dokumen 05; keterlambatan dev → MVP statis + affiliate tetap jalan |

## Phase 5 — Testing & Pilot Launch (minggu 12–17)

| | |
|---|---|
| **Aktivitas** | Soft launch ke 100–200 pengguna (komunitas, teman, nano creator); order nyata dengan stok pilot; ukur SLA fulfillment; perbaiki UX quiz & checkout; kumpulkan review |
| **Output** | Laporan pilot (funnel, AOV, SLA, komplain), daftar perbaikan, 30+ testimoni |
| **Tools** | Website produksi, WA Business, Google Sheet SLA, Hotjar/Clarity |
| **Durasi** | 6 minggu |
| **Indikator sukses** | ≥ 100 order; CR ≥ 1,2%; AOV ≥ Rp130 rb; ≥ 95% order dikirim ≤ 24 jam kerja; komplain < 3% |
| **Risiko & mitigasi** | Stok tidak terjual → pilih SKU berdasarkan data affiliate, bundle; kerusakan kirim → SOP packing |

## Phase 6 — Business Launch (minggu 18)

| | |
|---|---|
| **Aktivitas** | Kampanye "Find Your Space": TikTok challenge, 20–50 creator, voucher first order, live launching; aktifkan retargeting ads |
| **Output** | Launch resmi, basis pelanggan awal |
| **Tools** | TikTok/IG, Meta & TikTok Ads, affiliate dashboard |
| **Durasi** | 2 minggu kampanye intensif |
| **Indikator sukses** | 10.000 pengunjung di bulan launch; ≥ 150 order; CAC < Rp25 rb |
| **Risiko & mitigasi** | Lonjakan order → pre-pack bundle; CAC tinggi → hentikan iklan cold, fokus organik & creator |

## Phase 7 — Evaluation & Scaling (bulan 6–12)

| | |
|---|---|
| **Aktivitas** | Review bulanan vs model keuangan; kalibrasi bobot AI dari data; re-stock reminder & referral; tambah brand fase 2 (Make Over, Instaperfect, Biodef) bila data terverifikasi; negosiasi konsinyasi/authorized reseller; jajaki co-marketing dengan brand |
| **Output** | Dashboard KPI bulanan, roadmap fitur v2, perjanjian supplier v2 |
| **Tools** | Admin dashboard, Metabase/Looker Studio, model keuangan |
| **Durasi** | Berkelanjutan (review tiap bulan, keputusan scaling di bulan 9) |
| **Indikator sukses** | Laba operasional bulanan ≥ 0 (target moderate: bulan 12); repeat rate 90 hari ≥ 25%; ≥ 40% order dari AI quiz |
| **Risiko & mitigasi** | Pertumbuhan stagnan → evaluasi kanal & positioning; tekanan harga dari official store → perkuat nilai kurasi, bundle, layanan |

## Ringkasan go / no-go gates

| Gate | Kapan | Syarat lanjut |
|---|---|---|
| G1 | Akhir P1 | Pain point tervalidasi & quiz completion ≥ 50% |
| G2 | Akhir P2–P3 | Supplier resmi + HPP ≤ 75% (jika tidak: tetap model affiliate, tunda stok) |
| G3 | Akhir P5 | ≥ 100 order pilot, komplain < 3%, kontribusi per order positif |
| G4 | Bulan 9 | Tren menuju BEP sesuai skenario moderate → tambah budget marketing/stok |
