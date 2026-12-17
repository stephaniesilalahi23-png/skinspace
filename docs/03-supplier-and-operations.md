# 03 — Supplier Selection, Dropshipping System & Business Operations

## 1. Hasil verifikasi jalur pengadaan

| Pertanyaan | Temuan | Status |
|---|---|---|
| Apakah ParagonCorp punya program dropship publik? | **Tidak ditemukan** informasi publik tentang program dropship/reseller resmi Wardah/Emina/Paragon. | **[FAKTA: tidak terverifikasi]** — jangan diasumsikan ada |
| Siapa entitas distribusi grup? | Pemberitaan menyebut diversifikasi ParagonCorp ke distribusi & direct trade melalui **PT Parama Global Inspira** dan **PT Paranova Global Optima** ([Liputan6](https://www.liputan6.com/hot/read/5142313/profil-pt-paragon-technology-and-innovation-perusahaan-kecantikan-indonesia)). Syarat kemitraan tidak dipublikasikan. | Perlu kontak langsung |
| Kanal penjualan resmi yang bisa diverifikasi | Official store brand di marketplace, mis. [Emina Official](https://www.tokopedia.com/emina-official/emina-ms-pimple-acne-solution-face-wash-50-ml-solusi-atasi-jerawat), [Wardah Official](https://www.tokopedia.com/wardah-official/wardah-uv-shield-light-matte-sun-stick-22-g-twinpack-tekstur-ringan), [Crystallure Official](https://www.tokopedia.com/crystallureofficial/product) di Tokopedia; retailer resmi seperti Watsons Indonesia | Terverifikasi |
| Struktur sales | Paragon memiliki tim sales regional (Area Sales Manager per wilayah Jawa) — dari profil LinkedIn individu, bukan sumber resmi | Indikatif |

**Kesimpulan:** tidak ada supplier dropship resmi yang terverifikasi. Karena itu kami **tidak** membangun bisnis di atas asumsi dropship, melainkan model **bertahap** yang setiap tahapnya sah dan dapat dijalankan sekarang.

## 2. Alternatif supplier & evaluasi

Skor 1–5 (5 terbaik). Bobot: Legalitas/keaslian 30%, Margin 25%, Modal/MOQ 15%, Retur 10%, Kecepatan kirim 10%, Kemudahan mulai 10%.

| Alternatif | Legalitas & keaslian | Margin | Modal / MOQ | Retur | Kecepatan | Kemudahan mulai | **Skor** |
|---|---|---|---|---|---|---|---|
| A. **Affiliate** ke official store (Shopee/TikTok Shop/Tokopedia affiliate) | 5 (dijual langsung official store) | 2 (komisi kecil, bervariasi) | 5 (nol stok) | 5 (ditangani official store) | 4 | 5 | **4,15** |
| B. **Reseller stok terbatas** dari jalur distribusi resmi (PT Parama Global Inspira / cabang / sub-distributor resmi) | 5 (faktur resmi) | 4 (**[ASUMSI]** diskon 22–28%) | 3 (MOQ perlu verifikasi) | 3 (negosiasi) | 4 (kirim dari gudang sendiri) | 2 (butuh legalitas & approval) | **3,85** |
| C. **Supplier-fulfilled**: toko/grosir kosmetik yang membeli dari distributor resmi dan mau kirim atas nama SKINSPACE | 3 (wajib bukti faktur resmi) | 3 (margin terbagi) | 5 (nol stok) | 3 | 3 | 3 | **3,30** |
| D. Beli di official store saat promo lalu jual ulang | 4 (asli) | 1 (hampir nol) | 3 | 2 | 2 | 5 | **2,80** |
| E. Supplier "grosir murah" tanpa faktur resmi | 1 (risiko palsu/expired) | 4 | 4 | 1 | 3 | 4 | **❌ Ditolak** (gugur di kriteria legalitas) |

### Keputusan [REKOMENDASI]

| Fase | Model | Alasan |
|---|---|---|
| **Bulan 0–2 (validasi)** | **A — Affiliate.** Tombol "Beli di official store" untuk semua SKU. | Nol modal stok & nol risiko keaslian; memvalidasi traffic, quiz, dan konversi sebelum mengikat modal. |
| **Bulan 2–4 (pilot)** | **B — Reseller stok terbatas** untuk 15–20 SKU terlaris (data dari Fase A), SKU lain tetap affiliate. | Margin lebih baik, kontrol pengalaman (packaging, kecepatan, bundle). Stok kecil membatasi risiko. |
| **Bulan 4+ (scale)** | Negosiasi **C/kemitraan resmi**: konsinyasi, supplier-fulfilled, atau status *authorized online reseller*. | Mengurangi kebutuhan modal kerja saat volume naik; data penjualan menjadi bahan negosiasi. |

Website MVP sudah mendukung model hibrida: field `fulfillment` per produk (`stock` / `affiliate`), dan produk tanpa harga terverifikasi otomatis tidak bisa dibeli.

### Checklist due diligence supplier (wajib sebelum transaksi pertama)

1. Akta, NIB, NPWP supplier; surat penunjukan/keterangan sebagai distributor/sub-distributor resmi Paragon.
2. Faktur pembelian dari Paragon/distributor resmi untuk stok yang dijual.
3. Cek nomor notifikasi BPOM tiap SKU; minimal sisa masa kedaluwarsa (mis. ≥ 12 bulan).
4. Price list tertulis (harga beli, harga jual yang disarankan/kebijakan harga minimum).
5. MOQ, termin pembayaran, lead time, kebijakan retur barang rusak/expired.
6. Izin penggunaan foto & nama produk untuk toko online.

### Skrip kontak awal (email/WA ke distributor resmi)

> Selamat pagi Bapak/Ibu, saya [nama], pendiri SKINSPACE ([badan usaha], NIB [no.]) — toko online yang khusus mengkurasi produk skincare ParagonCorp untuk segmen Gen Z dengan fitur rekomendasi rutinitas berbasis AI. Kami ingin membeli secara resmi untuk ±15–20 SKU Wardah, Emina, Kahf, dan LABORÉ. Mohon informasi syarat menjadi reseller/outlet online resmi: price list, MOQ, termin, kebijakan retur, dan kebijakan harga jual online. Kami juga terbuka untuk skema konsinyasi atau pengiriman langsung dari gudang Bapak/Ibu. Terima kasih.

## 3. Dropshipping / fulfillment operational flow

```mermaid
flowchart TD
  A[Customer isi AI quiz / browse katalog] --> B[Tambah ke keranjang]
  B --> C{Produk mode?}
  C -- affiliate --> C1[Redirect ke official store<br/>komisi tercatat] --> Z1[Selesai: official store mengirim]
  C -- stock / supplier --> D[Checkout: alamat, kurir, voucher]
  D --> E[Payment gateway: QRIS / VA / e-wallet]
  E --> F{Webhook valid?<br/>signature + nominal + order_id}
  F -- tidak / kedaluwarsa 24 jam --> F1[Batal otomatis, stok dilepas]
  F -- ya --> G[Status PAID, stok direservasi,<br/>notif WA ke customer]
  G --> H{Sumber stok}
  H -- gudang sendiri --> I[Picking & packing ≤ 1x24 jam kerja]
  H -- supplier-fulfilled --> J[PO otomatis ke supplier: email/WA template<br/>+ label pengiriman SKINSPACE]
  J --> J1{Supplier konfirmasi ≤ 4 jam?}
  J1 -- tidak --> J2[Eskalasi: telepon / alihkan ke stok sendiri / refund]
  J1 -- ya --> I2[Supplier packing]
  I --> K[Booking kurir via agregator, resi otomatis]
  I2 --> K
  K --> L[Status SHIPPED, resi dikirim via WA & email]
  L --> M[Tracking otomatis (API kurir)]
  M --> N[DELIVERED]
  N --> O{Komplain ≤ 2x24 jam?}
  O -- tidak --> P[COMPLETED otomatis H+3, poin member masuk]
  O -- ya --> Q[CS cek video unboxing] --> R{Valid?}
  R -- ya --> S[Kirim pengganti / refund, klaim ke supplier/kurir]
  R -- tidak --> T[Tolak dengan alasan + rekomendasi alternatif]
```

### Proses per tahap & SLA

| Tahap | Pelaku | SLA | Alat |
|---|---|---|---|
| Order & pembayaran | Customer | Bayar ≤ 24 jam | Website + Midtrans/Xendit |
| Validasi pembayaran | Sistem | Real-time | Webhook (verifikasi signature, nominal, idempotensi) |
| Penerusan ke supplier | Sistem + Ops | ≤ 1 jam kerja | Template PO WA/email; tabel `supplier_orders` |
| Fulfillment | Ops / supplier | ≤ 1×24 jam kerja | Checklist packing (cek segel, expired, bubble wrap) |
| Pengiriman | Kurir | Jabodetabek 1–2 hr, Jawa 2–3 hr, luar Jawa 3–7 hr | Agregator kurir (mis. Biteship/Shipper — pilih setelah bandingkan tarif) |
| Tracking | Sistem | Update tiap 6 jam | API kurir → status order |
| Retur/komplain | CS | Respon ≤ 2 jam kerja, solusi ≤ 3 hari | WA Business, tabel `complaints` |

### Kebijakan retur & komplain (draft siap pakai)

1. Komplain maksimal **2×24 jam** setelah paket diterima, wajib **video unboxing** tanpa jeda.
2. Diterima: produk rusak/bocor, salah kirim, kurang item, expired.
3. Tidak diterima: produk sudah dibuka karena "tidak cocok" (alasan higienis) — CS menawarkan rekomendasi alternatif & voucher goodwill bila wajar.
4. Solusi: kirim pengganti (prioritas) atau refund ke metode bayar asal ≤ 7 hari kerja.
5. Reaksi kulit: sarankan hentikan pemakaian & konsultasi ke dokter; catat batch untuk dilaporkan ke supplier/brand.

### Customer service

- Kanal: WhatsApp Business (utama), email, DM Instagram/TikTok. Jam layanan 09.00–21.00.
- AI Assistant menjawab pertanyaan produk 24/7; eskalasi ke manusia untuk pesanan, komplain, dan kondisi medis.
- Template balasan: status pesanan, resi, retur, rekomendasi, kondisi medis (arahkan ke dokter).

### Pengelolaan database produk

- **Single source of truth**: tabel `products` (lihat dokumen 05) — setiap perubahan harga/kandungan wajib menyertakan `source_url` dan `verified_at`.
- Siklus: harga dicek **mingguan** terhadap price list supplier; kandungan dicek **saat stok baru datang** (foto INCI); status produk discontinue dicek **bulanan**.
- Produk tanpa harga terverifikasi otomatis berstatus tidak dapat dibeli (sudah diterapkan di MVP).

## 4. Bottleneck & solusi

| Bottleneck | Dampak | Solusi |
|---|---|---|
| Supplier lambat konfirmasi (model C) | Pengiriman telat, rating turun | SLA tertulis 4 jam; buffer stok sendiri untuk 10 SKU terlaris; eskalasi otomatis |
| Stok supplier tidak sinkron | Order dibayar tapi barang kosong | Sinkronisasi stok harian (Google Sheet/API) + reservasi stok saat PAID + refund otomatis |
| Verifikasi pembayaran manual | Lambat & rawan salah | Payment gateway + webhook (tidak ada transfer manual) |
| Lonjakan order saat kampanye | Packing tertunda | Pre-pack bundle terlaris sebelum kampanye; tenaga packing harian lepas |
| Komplain kerusakan kurir | Biaya & reputasi | Bubble wrap + kardus; asuransi pengiriman untuk order > Rp200 rb; klaim ke kurir |
| Data produk usang (harga/kandungan) | Klaim salah, kepercayaan turun | `verified_at` + pengingat 30 hari; AI hanya pakai data terverifikasi |
| Ketergantungan pada satu jalur supplier | Risiko putus pasokan | Minimal 2 sumber resmi per brand inti; mode affiliate sebagai fallback |
