# 07 — Financial Projection

> File model: [`SKINSPACE_Financial_Model.xlsx`](SKINSPACE_Financial_Model.xlsx) — formula aktif; ubah sel kuning di sheet **Asumsi**, semua proyeksi & ringkasan ikut berubah. Generator: `scripts/build_financial_model.py`.
> **Semua angka di bawah adalah SIMULASI.** Yang berbasis data: harga jual referensi produk (katalog, Des 2026) dan kisaran tarif payment gateway publik (QRIS ±0,7%, VA ±Rp4.000 — dari sumber pihak ketiga, cek [Midtrans](https://docs.midtrans.com/docs/biaya)/[Xendit](https://www.xendit.co/en/pricing)). Selebihnya **asumsi**.

## 1. Fakta vs asumsi

| Komponen | Jenis | Nilai yang dipakai |
|---|---|---|
| Harga jual produk | **Data** (harga referensi listing) | Rp20.000–Rp208.500 per SKU; rutinitas hasil quiz budget Rp150 rb = Rp142.500 |
| Harga beli (HPP) | **Asumsi kritis** | 78% / 75% / 72% dari harga jual (diskon distributor 22–28%) — *belum ada price list resmi* |
| Biaya transaksi | Data + asumsi bauran metode | 2,0% / 1,8% / 1,6% dari nilai order |
| Ongkir ditanggung toko | Asumsi | Subsidi rata-rata Rp5.000 / 4.000 / 4.000 per order |
| Packaging | Asumsi | Rp3.000 / 2.500 / 2.500 per order |
| Pengunjung, conversion, AOV, pertumbuhan | Asumsi | lihat tabel skenario |

## 2. Modal awal

| Pos | Conservative | Moderate | Optimistic |
|---|---|---|---|
| Legalitas (NIB, badan usaha, NPWP) | 1.500.000 | 2.000.000 | 3.000.000 |
| Website & AI (integrasi MVP: payment, ongkir, DB) | 3.000.000 | 5.000.000 | 10.000.000 |
| Branding, foto, konten awal | 2.000.000 | 3.500.000 | 6.000.000 |
| Stok awal (15–20 SKU terlaris) | 7.500.000 | 10.000.000 | 20.000.000 |
| Kampanye launching | 2.000.000 | 4.000.000 | 7.000.000 |
| Dana cadangan | 5.000.000 | 7.500.000 | 10.000.000 |
| **Total** | **Rp21.000.000** | **Rp32.000.000** | **Rp56.000.000** |

## 3. Asumsi skenario

| Asumsi | Conservative | Moderate | Optimistic |
|---|---|---|---|
| Pengunjung bulan 1 | 2.000 | 4.000 | 8.000 |
| Pertumbuhan pengunjung / bulan | 12% | 18% | 25% |
| Conversion rate | 1,0% | 1,5% | 2,2% |
| AOV | Rp120.000 | Rp140.000 | Rp160.000 |
| Diskon/promo | 5% | 4% | 4% |
| HPP | 78% | 75% | 72% |
| Komisi affiliate/KOL | 2% | 2,5% | 3% |
| Biaya tetap / bulan (iklan+konten, CS, tech, lain-lain) | Rp2,2 jt | Rp5,1 jt | Rp8,25 jt |

## 4. Hasil tahun 1

| Metrik | Conservative | Moderate | Optimistic |
|---|---|---|---|
| Total order | 481 | 2.097 | 9.540 |
| Penjualan bersih | Rp54,8 jt | Rp281,8 jt | Rp1.465,3 jt |
| Laba kotor | Rp9,8 jt | Rp61,7 jt | Rp366,3 jt |
| **Gross profit margin** | 17,9% | 21,9% | 25,0% |
| Margin kontribusi (setelah fee, ongkir, packaging, retur, komisi) | Rp2,9 jt | Rp33,1 jt | Rp222,3 jt |
| **Laba (rugi) bersih operasional** | **−Rp23,5 jt** | **−Rp28,1 jt** | **+Rp123,3 jt** |
| Kontribusi per order | Rp6.130 | Rp15.777 | Rp23.298 |
| **Break-even operasional** | 359 order/bulan | 324 order/bulan | 355 order/bulan |
| Bulan pertama laba operasional ≥ 0 | > 12 bulan | **Bulan 12** | **Bulan 5** |
| Payback modal awal | > 12 bulan | > 12 bulan | Bulan 11 |
| Kas kumulatif akhir bulan 12 (setelah modal) | −Rp44,5 jt | −Rp60,1 jt | +Rp67,3 jt |

### Proyeksi penjualan bulanan (penjualan bersih, juta Rp)

| Bulan | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Conservative | 2,3 | 2,5 | 2,9 | 3,2 | 3,5 | 4,0 | 4,4 | 5,0 | 5,7 | 6,3 | 7,1 | 8,0 |
| Moderate | 8,1 | 9,5 | 11,3 | 13,3 | 15,6 | 18,4 | 21,8 | 25,7 | 30,4 | 35,8 | 42,2 | 49,9 |
| Optimistic | 27,0 | 33,8 | 42,2 | 52,8 | 66,0 | 82,5 | 103,1 | 128,9 | 161,1 | 201,4 | 251,8 | 314,7 |

| Laba bersih operasional (juta Rp) | 1 | 3 | 6 | 9 | 12 |
|---|---|---|---|---|---|
| Conservative | −2,08 | −2,05 | −1,99 | −1,89 | −1,77 |
| Moderate | −4,15 | −3,77 | −2,94 | −1,53 | **+0,75** |
| Optimistic | −4,15 | −1,84 | +4,26 | +16,19 | +39,49 |

## 5. Sensitivitas (skenario moderate)

| Perubahan | Laba bersih thn 1 | Bulan laba pertama | BEP order/bulan |
|---|---|---|---|
| Base (HPP 75%) | −Rp28,1 jt | 12 | 324 |
| HPP 70% (diskon distributor 30%) | −Rp13,4 jt | 9 | 224 |
| HPP 72% | −Rp19,3 jt | 10 | 256 |
| HPP 78% | −Rp36,9 jt | > 12 | 441 |
| HPP 80% | −Rp42,8 jt | > 12 | 582 |
| AOV Rp120 rb | −Rp34,8 jt | > 12 | 405 |
| AOV Rp160 rb | −Rp21,4 jt | 11 | 269 |
| Conversion 2,0% | −Rp17,1 jt | 10 | 324 |
| Biaya tetap "standar" Rp9,15 jt/bulan (iklan Rp5 jt + CS Rp2,5 jt + tools) | −Rp76,7 jt | > 12 | 580 |

## 6. Kesimpulan finansial [REKOMENDASI]

1. **Variabel terpenting adalah HPP.** Setiap 5 poin diskon distributor mengubah laba tahun 1 moderate sekitar Rp15 jt. → Prioritas #1 Fase 2: dapatkan price list resmi. **Jangan menyetok besar sebelum HPP ≤ 75% terkonfirmasi.**
2. **Bisnis hanya layak bila lean.** Dengan biaya tetap "standar" (Rp9,15 jt/bulan), skenario moderate rugi ±Rp77 jt di tahun 1. Founder harus memegang konten & CS di 6 bulan pertama; iklan berbayar hanya untuk retargeting.
3. **Naikkan AOV, bukan jumlah diskon**: AI routine & bundle mendorong 3–4 produk per order. Target AOV ≥ Rp140 rb.
4. **Fase affiliate dulu (bulan 0–2).** Pendapatan affiliate kecil — **[ASUMSI]** 3.000 pengunjung × 10% klik keluar × 5–10% konversi × Rp100 rb × komisi 3–5% ≈ Rp45–150 rb/bulan — tetapi memvalidasi traffic & konversi **tanpa modal stok**.
5. **Siapkan runway minimal Rp50–60 jt** (modal Rp32 jt + akumulasi rugi operasional ±Rp28 jt) untuk skenario moderate hingga titik laba bulanan.
6. **Sumber pendapatan tambahan** (co-marketing/sampling brand, listing berbayar) baru realistis setelah traffic ≥ ±30.000 pengunjung/bulan; tidak dimasukkan ke model agar proyeksi konservatif.
7. Laba belum dikurangi pajak (PPh Final UMKM 0,5% omzet bila memenuhi syarat) dan gaji founder.
