# 02 — Validated Product Catalog

> File data utama: [`mvp/data/catalog.js`](../mvp/data/catalog.js) (juga diekspor ke `catalog.json` dan `catalog.csv` lewat `node scripts/export-catalog.mjs`). Tabel di bawah dihasilkan otomatis dari file tersebut.

## Metodologi verifikasi

1. **Brand**: hanya brand yang disebut berada di bawah ParagonCorp oleh pemberitaan (KabarBursa, Kontan, Liputan6). Listing Tokopedia LABORÉ mencantumkan *"Produsen Paragon Technology and Innovation"*.
2. **Nama & ukuran produk**: dari listing retailer/marketplace yang dapat dicek (Watsons Indonesia, Halodoc, Tokopedia official store, Alodokter, Zalora). **Pembaruan 17 Des 2026:** wardahbeauty.com berhasil diakses; 11 SKU Wardah kini memakai **harga resmi dari toko online Wardah** (ditandai "harga resmi brand"). emina-cosmetics.com dan paragoncorp.com masih gagal diakses (502/timeout), paragon-innovation.com tidak memuat daftar produk/harga — verifikasi Emina, Kahf, LABORÉ, Crystallure ke kanal resmi tetap langkah wajib berikutnya.
3. **Kandungan**: hanya bahan yang disebut sumber. ⚠️ = disebut sumber pihak ketiga, perlu dicocokkan ke kemasan/INCI resmi. "perlu verifikasi" = sumber tidak menyebut.
4. **Harga**: harga resmi brand bila tersedia (saat ini 11 SKU Wardah); selebihnya harga **referensi indikatif** dari listing (bisa harga promo/berbeda per penjual). Produk dengan harga "perlu verifikasi" tampil di website tetapi **tidak bisa dibeli**.
5. **Best Seller**: hanya label "Best Seller" dari situs resmi brand (5 produk Wardah, dicek 17 Des 2026); SKINSPACE tidak membuat klaim best seller sendiri.
6. **Jenis kulit & kebutuhan**: tag SKINSPACE berdasarkan nama/klaim produk — bukan klaim medis.

## Ringkasan

| Kategori | SKU | Siap jual (harga indikatif/resmi) |
|---|---|---|
| Facial Cleanser | 13 | 9 |
| Toner | 5 | 3 |
| Exfoliating | 3 | 2 |
| Serum | 7 | 4 |
| Moisturizer | 8 | 5 |
| Sunscreen | 9 | 8 |
| Lip Care | 4 | 2 |
| Body Care | 1 | 0 |
| **Total** | **50** | **33** |

| Brand | SKU |
|---|---|
| Wardah (aktif) | 19 |
| Emina (aktif) | 15 |
| Kahf (aktif) | 6 |
| LABORÉ (aktif) | 7 |
| Crystallure (aktif) | 3 |
| Make Over (fase-2) | 0 |
| Instaperfect (fase-2) | 0 |
| Biodef (verifikasi) | 0 |

## Seleksi produk: mengapa produk ini

- **Sunscreen & cleanser** diprioritaskan (kebutuhan dasar, pembelian ulang tinggi, harga terjangkau) — Wardah UV Shield, Emina Sun Battle, Kahf.
- **Emina** untuk pemula Gen Z (harga Rp20–47 rb untuk mayoritas SKU).
- **Wardah** sebagai jangkar *affordable–mid* dengan lini serum & eksfolian.
- **LABORÉ** untuk segmen kulit sensitif (pembeda; jarang dikurasi bersama brand lain).
- **Kahf** untuk segmen pria.
- **Crystallure** sebagai opsi premium (harga >Rp200 rb) untuk menaikkan AOV.
- **Make Over & Instaperfect** ditunda ke fase 2 karena merupakan brand makeup; **Putri** (hair care) tidak dimasukkan karena di luar skincare; **Biodef** body care ditunda — produk yang ditemukan hanya item *gift not for sale*.

## Katalog lengkap

### Facial Cleanser (13)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| Emina Bright Stuff Face Wash 100 ml | Emina | Membersihkan wajah dengan bahan pencerah, untuk kulit kusam / acne-prone | Summer plum extract, Niacinamide (Vit. B3), Licorice extract ⚠️ | Berminyak, Kombinasi, Normal | Rp31.500–Rp34.000 | harga indikatif | [link](https://www.watsons.com.my/emina-bright-stuff-face-wash-100ml/p/BP_80917) |
| Emina Ms. Pimple Acne Solution Face Wash 50 ml | Emina | Sabun wajah untuk kulit berjerawat | Salicylic acid, Zinc gluconate, Allantoin ⚠️ | Berminyak, Kombinasi | Rp21.850–Rp23.000 | harga indikatif | [link](https://www.tokopedia.com/emina-official/emina-ms-pimple-acne-solution-face-wash-50-ml-solusi-atasi-jerawat) |
| Emina Amino PHA Brightening Low pH Cleanser 70 ml | Emina | Pembersih low pH dengan amino & PHA untuk mencerahkan | Amino acid, PHA ⚠️ | Normal, Kombinasi, Kering | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/emina-amino-pha-brightening-low-ph-cleanser-70ml/p/BP_59803) |
| Emina Oat Madecica Acne Calm Low pH Cleanser 70 ml | Emina | Pembersih low pH untuk menenangkan kulit berjerawat | Oat, Madecassoside (Centella) ⚠️ | Berminyak, Kombinasi, Sensitif | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/emina-emina-oat-madecica-acne-calm-low-ph-cleanser-70ml/p/BP_59802) |
| Wardah Lightening Whip Facial Foam 100 ml | Wardah | Facial foam low pH untuk wajah cerah | Nano niacinamide, Low molecular hyaluronic acid ⚠️ | Normal, Kombinasi, Berminyak | Rp37.500 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/wardah-lightening-whip-facial-foam) |
| Wardah Perfect Bright Tone Up Micellar Water 100 ml | Wardah | Micellar water untuk membersihkan makeup & kotoran (first cleanse) | perlu verifikasi | Normal, Kombinasi, Berminyak, Kering | Rp26.700–Rp31.500 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/perfect-bright-tone-up-micellar-water) |
| Wardah Lightening Micellar Gentle Wash 50 ml | Wardah | Pembersih wajah non-soap formula yang menjaga hidrasi | perlu verifikasi | Normal, Kering, Kombinasi | Rp25.000 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/wardah-lightening-micellar-gentle-wash) |
| Wardah Perfect Bright Creamy Foam Bright + Oil Control 50 ml | Wardah | Facial foam untuk wajah tampak cerah & membantu mengontrol minyak (klaim dari nama produk resmi) | perlu verifikasi | Berminyak, Kombinasi, Normal | Rp22.500 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/perfect-bright-creamy-foam-bright-oil-control) |
| Wardah Perfect Bright Cooling Bright Jelly Facial Foam | Wardah | Facial foam bertekstur jelly dengan sensasi sejuk untuk wajah tampak cerah (klaim dari nama produk resmi) | perlu verifikasi | Berminyak, Kombinasi, Normal | perlu verifikasi | **verifikasi** | [link](https://www.wardahbeauty.com/id/product/skincare/perfect-bright-cooling-bright-jelly-facial-foam) |
| Kahf Oil and Acne Care Face Wash 100 ml | Kahf | Face wash pria untuk kulit berminyak & berjerawat | Salicylic acid, Azeclair ⚠️ | Berminyak, Kombinasi | Rp42.500–Rp51.000 | harga indikatif | [link](https://www.watsons.co.id/en/kahf-oil-and-acne-care-face-wash-100-ml/p/BP_18031) |
| Kahf Oil and Acne Care Face Wash 50 ml | Kahf | Ukuran travel face wash pria untuk kulit berminyak & berjerawat | Salicylic acid, Azeclair ⚠️ | Berminyak, Kombinasi | Rp29.000 | harga indikatif | [link](https://www.watsons.co.id/id/kahf-oil-and-acne-care-face-wash-50ml/p/BP_37953) |
| Kahf Triple Action Oil and Comedo Defense Face Wash 100 ml | Kahf | Face wash pria untuk minyak berlebih & komedo | perlu verifikasi | Berminyak, Kombinasi | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/face-wash-triple-action-100ml/p/BP_27218) |
| LABORÉ GentleBiome Mild Cleanser 100 ml | LABORÉ | Pembersih lembut untuk kulit sensitif | AHA, Hyaluronic acid ⚠️ | Sensitif, Kering, Normal | Rp96.000 | harga indikatif | [link](https://www.halodoc.com/obat-dan-vitamin/labore-sensitive-skin-care-gentlebiome-mild-cleanser-100-ml) |

### Toner (5)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| Wardah Renew You Toner Essence 50 ml | Wardah | Toner essence dari rangkaian anti-aging Wardah Renew You | perlu verifikasi | Normal, Kering, Kombinasi | Rp99.000 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/renew-you-tonner-essence) |
| Emina Skin Buddy Face Toner 50 ml | Emina | Toner menenangkan & melembapkan untuk pemula | Calendula extract, Hyaluronic acid | Normal, Kering, Kombinasi, Sensitif | Rp20.000 | harga indikatif | [link](https://watsons.co.id/en/skin-buddy-face-toner-50ml/p/BP_27531) |
| Emina Bright Stuff Face Toner 50 ml | Emina | Toner pencerah untuk kulit kusam | perlu verifikasi | Normal, Kombinasi, Berminyak | Rp17.900–Rp34.200 | harga indikatif | [link](https://www.halodoc.com/obat-dan-vitamin/emina-bright-stuff-face-wash-50-ml) |
| Emina Ms. Pimple Toner 50 ml | Emina | Toner untuk kulit berjerawat | perlu verifikasi | Berminyak, Kombinasi | perlu verifikasi | **verifikasi** | [link](https://watsons.co.id/en/ms-pimple-toner-50ml/p/BP_27532) |
| LABORÉ GentleBiome Hydration Toner 100 ml | LABORÉ | Toner hidrasi untuk kulit sensitif | perlu verifikasi | Sensitif, Kering | perlu verifikasi | **verifikasi** | [link](https://www.halodoc.com/obat-dan-vitamin/labore-sensitive-skin-care-gentlebiome-hydration-toner-100-ml) |

### Exfoliating (3)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| Wardah Crystal Secret Exfoliating Toner 100 ml | Wardah | Eksfoliasi lembut sel kulit mati untuk kulit lebih cerah & rata | Natural AHA, PHA, Edelweiss extract, Allantoin | Normal, Kombinasi, Berminyak | Rp83.000 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/crystal-secret-exfoliating-toner-with-natural-ahapha) |
| Wardah 3% AHA-PHA Phyto-Enzyme Exfoliating & Clarifying Toner 100 ml | Wardah | Toner eksfoliasi & clarifying | AHA 3%, PHA, Phyto-enzyme ⚠️ | Berminyak, Kombinasi, Normal | Rp100.000 | harga indikatif | [link](https://www.watsons.co.id/en/wardah-3-aha-pha-phyto-enzyme-exfoliating-clarifying-toner-100ml/p/BP_62211) |
| Kahf Face Scrub Acne and Pore Cleanse 100 ml | Kahf | Scrub wajah pria untuk pori & jerawat | perlu verifikasi | Berminyak, Kombinasi | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/kahf-f-scrub-acne-and-pore-cleanse-100ml/p/BP_42102) |

### Serum (7)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| Wardah Lightening Serum Ampoule 30 ml | Wardah | Mencerahkan, menyamarkan bekas jerawat | 10X Advanced Niacinamide, Hyaluronic acid, Biosaccharide, Aloe vera | Normal, Kombinasi, Berminyak, Kering | Rp62.100–Rp79.200 | harga indikatif | [link](https://watsons.co.id/en/wardah-serum-ampoule-30ml/p/BP_20574) |
| Wardah Acnederm Acne Care Serum 15 ml | Wardah | Serum perawatan kulit berjerawat | Salicylic acid / Zinc (lini Acnederm) ⚠️ | Berminyak, Kombinasi | Rp67.700–Rp75.000 | harga indikatif | [link](https://www.halodoc.com/obat-dan-vitamin/search/wardahserum) |
| Wardah Hydra Rose Micro Gel Serum 30 ml | Wardah | Membantu menjaga skin barrier, untuk kulit kering & kemerahan | perlu verifikasi | Kering, Normal, Sensitif | Rp108.000–Rp154.600 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/hydra-rose-14x-hyaluron-pentavitin-deep-barrier-repair-serum) |
| Wardah Renew You 1% Retinol Microcapsule Ceramide Serum | Wardah | Serum anti-aging retinol slow-release | Retinol microcapsule 1%, Ceramide, Apple PhytoCell extract | Normal, Kering, Kombinasi | perlu verifikasi | **verifikasi** | [link](https://www.alodokter.com/serum-wardah) |
| LABORÉ GentleBiome Barrier Repair Serum 7 ml | LABORÉ | Serum untuk mendukung skin barrier kulit sensitif | perlu verifikasi | Sensitif, Kering | perlu verifikasi | **verifikasi** | [link](https://www.halodoc.com/obat-dan-vitamin/labore-sensitive-skin-care-gentlebiome-barrier-repair-serum-7-ml) |
| Crystallure Supreme Revitalizing Oil Serum 30 ml | Crystallure | Oil serum premium untuk revitalisasi kulit | perlu verifikasi | Kering, Normal | Rp198.075–Rp208.500 | harga indikatif | [link](https://www.watsons.co.id/en/crystallure-supreme-revitalizing-oil-serum-30ml/p/BP_45564) |
| Crystallure Supreme Activating Booster Essence 30 ml | Crystallure | Booster essence premium | perlu verifikasi | Normal, Kering, Kombinasi | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/crystallure-supreme-activating-booster-essence-30ml/p/BP_45563) |

### Moisturizer (8)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| Wardah Renew You Ceramide Matrixyl 3000 Lift & Firm Day Moisturizer SPF 35 PA+++ | Wardah | Pelembap siang anti-aging dengan SPF 35 PA+++ (klaim dari nama produk resmi) | Ceramide, Matrixyl 3000 ⚠️ | Normal, Kering, Kombinasi | Rp119.000 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/renew-you-ceramide-matrixyl-3000-lift-firm-day-moisturizer) |
| Emina Ms. Pimple Acne Solution Moisturizing Gel 20 ml | Emina | Pelembap gel ringan untuk kulit berjerawat | perlu verifikasi | Berminyak, Kombinasi | Rp25.800–Rp35.100 | harga indikatif | [link](https://www.halodoc.com/obat-dan-vitamin/emina-ms-pimple-acne-solution-moisturizing-gel-20-ml) |
| Emina Bright Stuff Ultra Light Moisturizing Cream 20 ml | Emina | Pelembap ringan pencerah | perlu verifikasi | Normal, Kombinasi, Berminyak | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/emina-bright-stuff-ultra-light-moisturizing-cream-20-ml/p/BP_50022) |
| Emina Glo Rad+ 9-Hyalucica Glow Moisture Gel 50 ml | Emina | Moisture gel untuk hidrasi & glow | Hyaluronic acid (multi), Centella (cica) ⚠️ | Normal, Kombinasi, Kering, Berminyak | Rp99.000 | harga indikatif | [link](https://www.watsons.co.id/en/emina-glo-rad-9-hyalucica-glow-moisture-gel-50ml/p/BP_43565) |
| Emina Water Barrier Balancing Gel 30 g | Emina | Gel pelembap untuk menyeimbangkan skin barrier | perlu verifikasi | Kombinasi, Normal, Sensitif | perlu verifikasi | **verifikasi** | [link](https://watsons.co.id/en/emina-water-barrier-balancing-gel-30g/p/BP_44249) |
| LABORÉ BiomeRepair Barrier Revive Cream 10 ml | LABORÉ | Pelembap intensif untuk kulit sensitif di iklim tropis | perlu verifikasi | Sensitif, Kering | Rp66.000–Rp70.000 | harga indikatif | [link](https://www.halodoc.com/obat-dan-vitamin/labore-sensitive-skin-care-biomerepair-barrier-revive-cream-10-ml) |
| LABORÉ GentleBiome Skin Nutrition Gel 50 ml | LABORÉ | Moisturizer gel untuk kulit sensitif | perlu verifikasi | Sensitif, Kombinasi, Berminyak | Rp131.565–Rp179.000 | harga indikatif | [link](https://www.tokopedia.com/halomedikabsd/labore-sensitive-skin-care-gentlebiome-skin-nutrition-gel-50-ml) |
| Crystallure Supreme Advanced Hydra Gel 50 g | Crystallure | Hydra gel premium | perlu verifikasi | Normal, Kombinasi, Kering | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/crystallure-crystallure-supreme-advanced-hydra-gel-50g/p/BP_45567) |

### Sunscreen (9)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| Wardah UV Shield Aqua Fresh Essence SPF 50 PA++++ 30 ml | Wardah | Sunscreen essence ringan, broad spectrum | Broad spectrum UV filter, 0% alcohol ⚠️ | Berminyak, Kombinasi, Normal, Kering | Rp40.000–Rp62.000 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/uv-shield-aqua-fresh-sunscreen-serum-spf-50-pa) |
| Wardah UV Shield Active Protection Serum SPF 50 PA++++ 35 ml | Wardah | Sunscreen serum untuk aktivitas aktif | perlu verifikasi | Normal, Kombinasi, Berminyak | Rp66.100–Rp90.000 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/wardah-uv-shield-active-protection-serum-spf-50-pa) |
| Wardah UV Shield Essential Gel Sunscreen Serum 40 ml | Wardah | Sunscreen gel harian (SPF 30/35 — nilai SPF perlu dicek di kemasan terbaru) | perlu verifikasi | Berminyak, Kombinasi, Normal | Rp40.000–Rp42.800 | harga indikatif | [link](https://watsons.co.id/en/wardah-uv-shield-essential-gel-sunscreen-serum-spf-35-pa/p/BP_18208) |
| Wardah UV Shield Light Matte Sun Stick SPF 50 PA++++ 22 g | Wardah | Sunscreen stick matte untuk reapply praktis | perlu verifikasi | Berminyak, Kombinasi | Rp98.000–Rp105.000 | harga resmi brand | [link](https://www.wardahbeauty.com/id/product/skincare/wardah-uv-shield-light-matte-sun-stick-spf-50-pa) |
| Wardah UV Shield Acne Calming Sunscreen Serum SPF 50 PA++++ 40 ml | Wardah | Sunscreen serum untuk kulit berjerawat | perlu verifikasi | Berminyak, Kombinasi, Sensitif | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/wardah-uvs-acc-sunscr-srm-spf50-pa-40ml/p/BP_40889) |
| Emina Sun Battle SPF 30 PA+++ 60 ml | Emina | Sunscreen harian ukuran besar, ramah pemula | perlu verifikasi | Normal, Kombinasi, Berminyak, Kering | Rp30.800–Rp36.200 | harga indikatif | [link](https://www.halodoc.com/obat-dan-vitamin/emina-sun-battle-spf-30-pa-60-ml) |
| Kahf Acne Calming Sunscreen SPF 50 40 ml | Kahf | Sunscreen pria untuk kulit berjerawat | perlu verifikasi | Berminyak, Kombinasi | Rp59.000–Rp68.500 | harga indikatif | [link](https://www.watsons.co.id/en/kahf-kahf-acne-calming-sunscreen-spf-50-40ml/p/BP_76884) |
| Kahf Invisible Matte Sunscreen Stick 22 g | Kahf | Sunscreen stick matte untuk pria | perlu verifikasi | Berminyak, Kombinasi, Normal | Rp115.000 | harga indikatif | [link](https://www.watsons.co.id/en/kahf-kahf-invisible-matte-sunscreen-stick-22g/p/BP_37954) |
| LABORÉ BiomeProtect Physical Sunscreen 10 ml | LABORÉ | Physical sunscreen untuk kulit sensitif | Physical (mineral) UV filter ⚠️ | Sensitif, Kering, Normal | Rp65.200–Rp78.900 | harga indikatif | [link](https://www.halodoc.com/obat-dan-vitamin/labore-sensitive-skin-care-biomeprotect-physical-sunscreen-30-ml) |

### Lip Care (4)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| Emina Lip Mask Vanilla Pretzel 9 g | Emina | Lip mask untuk bibir kering | perlu verifikasi | Normal, Kering, Berminyak, Kombinasi, Sensitif | Rp47.500 | harga indikatif | [link](https://www.watsons.co.id/en/emina-emina-lip-mask-vanilla-pretzel-9g/p/BP_25557) |
| Emina Hyalupeptide Color Melt Balm 02 Peach Pop 1,8 g | Emina | Tinted lip balm | Hyaluronic acid, Peptide ⚠️ | Normal, Kering, Berminyak, Kombinasi, Sensitif | Rp66.000 | harga indikatif | [link](https://www.watsons.co.id/en/emina-hyalupeptide-color-melt-balm-02-peach-pop-1.8g/p/BP_44999) |
| Emina Plumpy Pop Lip Serum SPF 50 PA++++ 03 Choco Float 7 g | Emina | Lip serum dengan perlindungan SPF | perlu verifikasi | Normal, Kering, Berminyak, Kombinasi, Sensitif | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/emina-plumpy-pop-lip-serum-spf-50-pa-03-choco-float-7g/p/BP_76404) |
| Wardah Lip Rescue Jelly Balm Dusty Rose 7 g | Wardah | Jelly lip balm | perlu verifikasi | Normal, Kering, Berminyak, Kombinasi, Sensitif | perlu verifikasi | **verifikasi** | [link](https://www.watsons.co.id/en/wardah-wardah-lip-rescue-jelly-balm-dusty-rose-7g/p/BP_44061) |

### Body Care (1)

| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |
|---|---|---|---|---|---|---|---|
| LABORÉ GentleBiome Hydrating Face & Body Cleanser 250 ml | LABORÉ | Pembersih wajah & tubuh untuk kulit sensitif | perlu verifikasi | Sensitif, Kering, Normal | perlu verifikasi | **verifikasi** | [link](https://www.halodoc.com/obat-dan-vitamin/labore-dermalab-revolutionaire-hydrating-face-dan-body-cleanser-250-ml) |

## Bundle kurasi SKINSPACE (diskon 10% otomatis di keranjang)

| Bundle | Target | Isi | Harga normal → bundle |
|---|---|---|---|
| Acne Starter Kit (Emina) | Pemula, kulit berminyak & berjerawat | Emina Ms. Pimple Acne Solution Face Wash 50 ml; Emina Skin Buddy Face Toner 50 ml; Emina Ms. Pimple Acne Solution Moisturizing Gel 20 ml; Emina Sun Battle SPF 30 PA+++ 60 ml | Rp110.700 → Rp99.630 |
| Glow Basic (Wardah x Emina) | Kulit kusam, budget < Rp200 rb | Emina Bright Stuff Face Wash 100 ml; Wardah Lightening Serum Ampoule 30 ml; Emina Glo Rad+ 9-Hyalucica Glow Moisture Gel 50 ml; Wardah UV Shield Aqua Fresh Essence SPF 50 PA++++ 30 ml | Rp268.200 → Rp241.380 |
| Sensitive Barrier Care (LABORÉ) | Kulit sensitif / barrier lemah | LABORÉ GentleBiome Mild Cleanser 100 ml; LABORÉ BiomeRepair Barrier Revive Cream 10 ml; LABORÉ BiomeProtect Physical Sunscreen 10 ml | Rp244.900 → Rp220.410 |
| Men Daily Kit (Kahf) | Pria, kulit berminyak | Kahf Oil and Acne Care Face Wash 100 ml; Kahf Acne Calming Sunscreen SPF 50 40 ml | Rp111.000 → Rp99.900 |

## Gap data & cara memvalidasi (checklist Fase 2)

| Gap | Cara validasi | PIC / alat |
|---|---|---|
| 18 SKU belum punya harga | Minta *price list* ke distributor; cek official store (harga normal, bukan flash sale) | Founder · spreadsheet |
| Kandungan ⚠️ / kosong | Foto kemasan (INCI) saat stok datang; cocokkan dengan situs resmi brand | Ops |
| Nomor notifikasi BPOM per SKU | Cek di cekbpom.pom.go.id | Ops |
| Status/nomor sertifikat halal | Cek kemasan & situs BPJPH | Ops |
| Foto produk | Foto sendiri (izin penggunaan aset resmi diminta ke brand) | Kreatif |
| Varian yang sudah discontinue | Konfirmasi ke distributor setiap kuartal | Ops |
