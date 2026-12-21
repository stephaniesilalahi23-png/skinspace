/*
 * SKINSPACE — Katalog produk (single source of truth untuk website, AI engine, dan dokumen).
 *
 * ATURAN DATA
 *  - Semua produk adalah brand di bawah ParagonCorp (PT Paragon Technology and Innovation).
 *  - Nama produk & ukuran diambil dari listing retailer/marketplace yang dapat dicek (link di sourceUrl).
 *  - keyIngredients hanya diisi bila disebut oleh sumber; ingredientsVerified=false berarti WAJIB dicek ulang
 *    dari kemasan / situs resmi brand sebelum go-live.
 *  - price = harga referensi INDIKATIF (snapshot listing pihak ketiga, bisa berubah / promo).
 *    priceStatus 'indikatif'  -> ada angka dari sumber, tetap perlu konfirmasi ke supplier.
 *    priceStatus 'verifikasi' -> belum ada angka yang dapat dipercaya; produk tampil tetapi TIDAK bisa dibeli.
 *    priceOfficial true       -> angka sudah dicocokkan ke harga di situs resmi brand (wardahbeauty.com, dicek 17 Des 2026).
 *  - bestSeller = label "Best Seller" dari situs resmi brand (bukan klaim SKINSPACE).
 *  - image = ilustrasi kemasan (bukan foto resmi); active = tampil di etalase website (30 produk).
 *  - buyUrl = link produk di official store/marketplace. Mode affiliate: tombol "Beli"; mode dropship: dipakai admin
 *    untuk membelikan pesanan. Atur link di data/affiliate-links.js, mode toko di data/shop-config.js.
 *  - skinTypes / concerns = tag SKINSPACE yang diturunkan dari nama & klaim produk (bukan klaim medis).
 *  - Snapshot riset: Desember 2026.
 */
window.SKINSPACE_DATA = (function () {
  const brands = [
    { id: 'wardah', name: 'Wardah', since: 1995, tagline: 'Brand anchor ParagonCorp, pionir kosmetik halal Indonesia', segment: 'Semua usia, affordable–mid', color: '#1aa39a', status: 'aktif' },
    { id: 'emina', name: 'Emina', since: null, tagline: 'Sister brand Wardah untuk remaja & Gen Z', segment: 'Gen Z, pemula, affordable', color: '#ff7aa8', status: 'aktif' },
    { id: 'kahf', name: 'Kahf', since: 2020, tagline: 'Perawatan diri halal khusus laki-laki', segment: 'Pria muda, affordable–mid', color: '#2f5d50', status: 'aktif' },
    { id: 'labore', name: 'LABORÉ', since: null, tagline: 'Rangkaian skincare untuk kulit sensitif (microbiome care)', segment: 'Kulit sensitif, mid', color: '#6a7fdb', status: 'aktif' },
    { id: 'crystallure', name: 'Crystallure', since: null, tagline: 'Lini skincare premium ParagonCorp', segment: 'Premium, 25+', color: '#a07b4f', status: 'aktif' },
    { id: 'makeover', name: 'Make Over', since: null, tagline: 'Brand makeup profesional ParagonCorp', segment: 'Makeup — fase 2', color: '#222222', status: 'fase-2' },
    { id: 'instaperfect', name: 'Instaperfect', since: null, tagline: 'Brand makeup (dulu bagian Wardah)', segment: 'Makeup — fase 2', color: '#c2185b', status: 'fase-2' },
    { id: 'biodef', name: 'Biodef', since: null, tagline: 'Brand body care ParagonCorp', segment: 'Body care — data produk belum terverifikasi', color: '#3a9d5d', status: 'verifikasi' }
  ];

  // Panduan pemakaian UMUM per langkah rutinitas (bukan klaim produk spesifik).
  const usageGuide = {
    cleanse: 'Basahi wajah, pijat lembut ±30–60 detik, bilas. Pagi & malam. Ikuti petunjuk di kemasan.',
    tone: 'Tuang ke telapak tangan/kapas, tepuk lembut ke wajah setelah membersihkan.',
    exfoliate: 'Pakai malam hari, mulai 2–3x per minggu. Hindari bersamaan dengan retinol/eksfolian lain. Wajib sunscreen di pagi hari.',
    treat: 'Teteskan 2–3 tetes setelah toner, ratakan sebelum pelembap. Lakukan patch test terlebih dahulu.',
    moisturize: 'Ratakan secukupnya ke wajah & leher setelah serum, pagi dan/atau malam.',
    protect: 'Langkah terakhir pagi hari, ±2 ruas jari untuk wajah & leher. Ulangi setiap 2–3 jam bila beraktivitas di luar.',
    lip: 'Oleskan ke bibir kapan saja dibutuhkan.',
    body: 'Gunakan saat mandi / setelah mandi sesuai petunjuk kemasan.'
  };

  const W = 'https://www.watsons.co.id/en/';
  const H = 'https://www.halodoc.com/obat-dan-vitamin/';

  // p(id, brand, name, category, step, data)
  const products = [
    // ---------- FACIAL CLEANSER ----------
    { id: 'emn-bs-fw100', brand: 'emina', name: 'Emina Bright Stuff Face Wash 100 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Membersihkan wajah dengan bahan pencerah, untuk kulit kusam / acne-prone', keyIngredients: ['Summer plum extract', 'Niacinamide (Vit. B3)', 'Licorice extract'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'normal'], concerns: ['dull', 'acne'], price: 34000, priceMin: 31500, priceMax: 34000, priceStatus: 'indikatif',
      priceSource: 'Listing Tokopedia (snapshot)', sourceUrl: 'https://www.watsons.com.my/emina-bright-stuff-face-wash-100ml/p/BP_80917', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-mp-fw50', brand: 'emina', name: 'Emina Ms. Pimple Acne Solution Face Wash 50 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Sabun wajah untuk kulit berjerawat', keyIngredients: ['Salicylic acid', 'Zinc gluconate', 'Allantoin'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['acne', 'oil_control'], price: 23000, priceMin: 21850, priceMax: 23000, priceStatus: 'indikatif',
      priceSource: 'Tokopedia Emina Official Rp21.850; Watsons ID ±Rp23.000', sourceUrl: 'https://www.tokopedia.com/emina-official/emina-ms-pimple-acne-solution-face-wash-50-ml-solusi-atasi-jerawat', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-amino-pha70', brand: 'emina', name: 'Emina Amino PHA Brightening Low pH Cleanser 70 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Pembersih low pH dengan amino & PHA untuk mencerahkan', keyIngredients: ['Amino acid', 'PHA'], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'dry'], concerns: ['dull'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'emina-amino-pha-brightening-low-ph-cleanser-70ml/p/BP_59803', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-oat-madecica70', brand: 'emina', name: 'Emina Oat Madecica Acne Calm Low pH Cleanser 70 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Pembersih low pH untuk menenangkan kulit berjerawat', keyIngredients: ['Oat', 'Madecassoside (Centella)'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'sensitive'], concerns: ['acne', 'barrier'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'emina-emina-oat-madecica-acne-calm-low-ph-cleanser-70ml/p/BP_59802', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'wrd-lt-whip100', brand: 'wardah', name: 'Wardah Lightening Whip Facial Foam 100 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Facial foam low pH untuk wajah cerah', keyIngredients: ['Nano niacinamide', 'Low molecular hyaluronic acid'], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'oily'], concerns: ['dull', 'dark_spot'], price: 37500, priceMin: 37500, priceMax: 37500, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp37.500 (dicek 17 Des 2026)', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/wardah-lightening-whip-facial-foam', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'wrd-pb-micellar100', brand: 'wardah', name: 'Wardah Perfect Bright Tone Up Micellar Water 100 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Micellar water untuk membersihkan makeup & kotoran (first cleanse)', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'oily', 'dry'], concerns: ['dull'], price: 31500, priceMin: 26700, priceMax: 31500, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp31.500 (dicek 17 Des 2026); pembanding: Watsons ID Rp31.500 (promo Rp26.700)', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/perfect-bright-tone-up-micellar-water', tier: 'affordable', gender: 'unisex', time: ['PM'] },
    { id: 'wrd-micellar-gw', brand: 'wardah', name: 'Wardah Lightening Micellar Gentle Wash 50 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Pembersih wajah non-soap formula yang menjaga hidrasi', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'combination'], concerns: ['dull', 'dehydrated'], price: 25000, priceMin: 25000, priceMax: 25000, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp25.000 (dicek 17 Des 2026)', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/wardah-lightening-micellar-gentle-wash', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'wrd-pb-foam-oc', brand: 'wardah', name: 'Wardah Perfect Bright Creamy Foam Bright + Oil Control 50 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Facial foam untuk wajah tampak cerah & membantu mengontrol minyak (klaim dari nama produk resmi)', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'normal'], concerns: ['dull', 'oil_control'], price: 22500, priceMin: 22500, priceMax: 22500, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp22.500 (dicek 17 Des 2026)', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/perfect-bright-creamy-foam-bright-oil-control', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'wrd-pb-jelly-foam', brand: 'wardah', name: 'Wardah Perfect Bright Cooling Bright Jelly Facial Foam', category: 'cleanser', step: 'cleanse',
      fn: 'Facial foam bertekstur jelly dengan sensasi sejuk untuk wajah tampak cerah (klaim dari nama produk resmi)', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'normal'], concerns: ['dull'], price: null, priceStatus: 'verifikasi',
      priceSource: 'Harga belum tercantum di wardahbeauty.com (dicek 17 Des 2026)', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/perfect-bright-cooling-bright-jelly-facial-foam', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'khf-oac-fw100', brand: 'kahf', name: 'Kahf Oil and Acne Care Face Wash 100 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Face wash pria untuk kulit berminyak & berjerawat', keyIngredients: ['Salicylic acid', 'Azeclair'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['acne', 'oil_control'], price: 42500, priceMin: 42500, priceMax: 51000, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp42.500; Alodokter Rp51.000', sourceUrl: W + 'kahf-oil-and-acne-care-face-wash-100-ml/p/BP_18031', tier: 'affordable', gender: 'men', time: ['AM', 'PM'] },
    { id: 'khf-oac-fw50', brand: 'kahf', name: 'Kahf Oil and Acne Care Face Wash 50 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Ukuran travel face wash pria untuk kulit berminyak & berjerawat', keyIngredients: ['Salicylic acid', 'Azeclair'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['acne', 'oil_control'], price: 29000, priceMin: 29000, priceMax: 29000, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp29.000', sourceUrl: 'https://www.watsons.co.id/id/kahf-oil-and-acne-care-face-wash-50ml/p/BP_37953', tier: 'affordable', gender: 'men', time: ['AM', 'PM'] },
    { id: 'khf-triple-fw100', brand: 'kahf', name: 'Kahf Triple Action Oil and Comedo Defense Face Wash 100 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Face wash pria untuk minyak berlebih & komedo', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['oil_control', 'pores'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'face-wash-triple-action-100ml/p/BP_27218', tier: 'affordable', gender: 'men', time: ['AM', 'PM'] },
    { id: 'lbr-gb-mild100', brand: 'labore', name: 'LABORÉ GentleBiome Mild Cleanser 100 ml', category: 'cleanser', step: 'cleanse',
      fn: 'Pembersih lembut untuk kulit sensitif', keyIngredients: ['AHA', 'Hyaluronic acid'], ingredientsVerified: false,
      skinTypes: ['sensitive', 'dry', 'normal'], concerns: ['barrier', 'dehydrated'], price: 96000, priceMin: 96000, priceMax: 96000, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp96.000 (beda tiap apotek); bahan dari Skinsort', sourceUrl: H + 'labore-sensitive-skin-care-gentlebiome-mild-cleanser-100-ml', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] },

    // ---------- TONER ----------
    { id: 'wrd-renew-toner', brand: 'wardah', name: 'Wardah Renew You Toner Essence 50 ml', category: 'toner', step: 'tone',
      fn: 'Toner essence dari rangkaian anti-aging Wardah Renew You', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'combination'], concerns: ['aging', 'dehydrated'], price: 99000, priceMin: 99000, priceMax: 99000, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp99.000 (dicek 17 Des 2026)', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/renew-you-tonner-essence', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-skinbuddy50', brand: 'emina', name: 'Emina Skin Buddy Face Toner 50 ml', category: 'toner', step: 'tone',
      fn: 'Toner menenangkan & melembapkan untuk pemula', keyIngredients: ['Calendula extract', 'Hyaluronic acid'], ingredientsVerified: true,
      skinTypes: ['normal', 'dry', 'combination', 'sensitive'], concerns: ['dehydrated', 'barrier'], price: 20000, priceMin: 20000, priceMax: 20000, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp20.000', sourceUrl: 'https://watsons.co.id/en/skin-buddy-face-toner-50ml/p/BP_27531', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-bs-toner50', brand: 'emina', name: 'Emina Bright Stuff Face Toner 50 ml', category: 'toner', step: 'tone',
      fn: 'Toner pencerah untuk kulit kusam', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'oily'], concerns: ['dull'], price: 34200, priceMin: 17900, priceMax: 34200, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp17.900–Rp34.200', sourceUrl: H + 'emina-bright-stuff-face-wash-50-ml', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-mp-toner50', brand: 'emina', name: 'Emina Ms. Pimple Toner 50 ml', category: 'toner', step: 'tone',
      fn: 'Toner untuk kulit berjerawat', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['acne'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: 'https://watsons.co.id/en/ms-pimple-toner-50ml/p/BP_27532', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'lbr-gb-toner100', brand: 'labore', name: 'LABORÉ GentleBiome Hydration Toner 100 ml', category: 'toner', step: 'tone',
      fn: 'Toner hidrasi untuk kulit sensitif', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['sensitive', 'dry'], concerns: ['dehydrated', 'barrier'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: H + 'labore-sensitive-skin-care-gentlebiome-hydration-toner-100-ml', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] },

    // ---------- EXFOLIATING ----------
    { id: 'wrd-cs-exftoner', brand: 'wardah', name: 'Wardah Crystal Secret Exfoliating Toner 100 ml', category: 'exfoliant', step: 'exfoliate',
      fn: 'Eksfoliasi lembut sel kulit mati untuk kulit lebih cerah & rata', keyIngredients: ['Natural AHA', 'PHA', 'Edelweiss extract', 'Allantoin'], ingredientsVerified: true,
      skinTypes: ['normal', 'combination', 'oily'], concerns: ['dull', 'dark_spot', 'pores'], price: 83000, priceMin: 83000, priceMax: 83000, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp83.000 (dicek 17 Des 2026); pembanding: Popbela ±Rp83 ribu (artikel, perlu cek terbaru)', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/crystal-secret-exfoliating-toner-with-natural-ahapha', tier: 'mid', gender: 'unisex', time: ['PM'] },
    { id: 'wrd-3aha-pha100', brand: 'wardah', name: 'Wardah 3% AHA-PHA Phyto-Enzyme Exfoliating & Clarifying Toner 100 ml', category: 'exfoliant', step: 'exfoliate',
      fn: 'Toner eksfoliasi & clarifying', keyIngredients: ['AHA 3%', 'PHA', 'Phyto-enzyme'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'normal'], concerns: ['dull', 'pores', 'acne'], price: 100000, priceMin: 100000, priceMax: 100000, priceStatus: 'indikatif',
      priceSource: 'Female Daily Rp100.000', sourceUrl: W + 'wardah-3-aha-pha-phyto-enzyme-exfoliating-clarifying-toner-100ml/p/BP_62211', tier: 'mid', gender: 'unisex', time: ['PM'] },
    { id: 'khf-scrub100', brand: 'kahf', name: 'Kahf Face Scrub Acne and Pore Cleanse 100 ml', category: 'exfoliant', step: 'exfoliate',
      fn: 'Scrub wajah pria untuk pori & jerawat', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['pores', 'acne'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'kahf-f-scrub-acne-and-pore-cleanse-100ml/p/BP_42102', tier: 'affordable', gender: 'men', time: ['PM'] },

    // ---------- SERUM ----------
    { id: 'wrd-lt-ampoule30', brand: 'wardah', name: 'Wardah Lightening Serum Ampoule 30 ml', category: 'serum', step: 'treat',
      fn: 'Mencerahkan, menyamarkan bekas jerawat', keyIngredients: ['10X Advanced Niacinamide', 'Hyaluronic acid', 'Biosaccharide', 'Aloe vera'], ingredientsVerified: true,
      skinTypes: ['normal', 'combination', 'oily', 'dry'], concerns: ['dull', 'dark_spot'], price: 79200, priceMin: 62100, priceMax: 79200, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp62.100–Rp79.200', sourceUrl: 'https://watsons.co.id/en/wardah-serum-ampoule-30ml/p/BP_20574', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'wrd-acnederm-serum15', brand: 'wardah', name: 'Wardah Acnederm Acne Care Serum 15 ml', category: 'serum', step: 'treat',
      fn: 'Serum perawatan kulit berjerawat', keyIngredients: ['Salicylic acid / Zinc (lini Acnederm)'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['acne', 'oil_control'], price: 75000, priceMin: 67700, priceMax: 75000, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp67.700–Rp75.000', sourceUrl: 'https://www.halodoc.com/obat-dan-vitamin/search/wardahserum', tier: 'affordable', gender: 'unisex', time: ['PM'] },
    { id: 'wrd-hydrarose-serum30', brand: 'wardah', name: 'Wardah Hydra Rose Micro Gel Serum 30 ml', category: 'serum', step: 'treat',
      fn: 'Membantu menjaga skin barrier, untuk kulit kering & kemerahan', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['dry', 'normal', 'sensitive'], concerns: ['dehydrated', 'barrier'], price: 139000, priceMin: 108000, priceMax: 154600, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp139.000 (dicek 17 Des 2026); pembanding: Halodoc Rp108.000–Rp154.600', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/hydra-rose-14x-hyaluron-pentavitin-deep-barrier-repair-serum', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'wrd-renew-retinol', brand: 'wardah', name: 'Wardah Renew You 1% Retinol Microcapsule Ceramide Serum', category: 'serum', step: 'treat',
      fn: 'Serum anti-aging retinol slow-release', keyIngredients: ['Retinol microcapsule 1%', 'Ceramide', 'Apple PhytoCell extract'], ingredientsVerified: true,
      skinTypes: ['normal', 'dry', 'combination'], concerns: ['aging'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: 'https://www.alodokter.com/serum-wardah', tier: 'mid', gender: 'unisex', time: ['PM'] },
    { id: 'lbr-gb-serum7', brand: 'labore', name: 'LABORÉ GentleBiome Barrier Repair Serum 7 ml', category: 'serum', step: 'treat',
      fn: 'Serum untuk mendukung skin barrier kulit sensitif', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['sensitive', 'dry'], concerns: ['barrier'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: H + 'labore-sensitive-skin-care-gentlebiome-barrier-repair-serum-7-ml', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'cry-oilserum30', brand: 'crystallure', name: 'Crystallure Supreme Revitalizing Oil Serum 30 ml', category: 'serum', step: 'treat',
      fn: 'Oil serum premium untuk revitalisasi kulit', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['dry', 'normal'], concerns: ['aging', 'dehydrated'], price: 208500, priceMin: 198075, priceMax: 208500, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp208.500 (promo Rp198.075)', sourceUrl: W + 'crystallure-supreme-revitalizing-oil-serum-30ml/p/BP_45564', tier: 'premium', gender: 'unisex', time: ['PM'] },
    { id: 'cry-booster30', brand: 'crystallure', name: 'Crystallure Supreme Activating Booster Essence 30 ml', category: 'serum', step: 'treat',
      fn: 'Booster essence premium', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'combination'], concerns: ['aging', 'dull'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'crystallure-supreme-activating-booster-essence-30ml/p/BP_45563', tier: 'premium', gender: 'unisex', time: ['AM', 'PM'] },

    // ---------- MOISTURIZER ----------
    { id: 'wrd-renew-daymoist', brand: 'wardah', name: 'Wardah Renew You Ceramide Matrixyl 3000 Lift & Firm Day Moisturizer SPF 35 PA+++', category: 'moisturizer', step: 'moisturize',
      fn: 'Pelembap siang anti-aging dengan SPF 35 PA+++ (klaim dari nama produk resmi)', keyIngredients: ['Ceramide', 'Matrixyl 3000'], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'combination'], concerns: ['aging'], price: 119000, priceMin: 119000, priceMax: 119000, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp119.000 (dicek 17 Des 2026) — ukuran tidak disebut di situs resmi', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/renew-you-ceramide-matrixyl-3000-lift-firm-day-moisturizer', tier: 'mid', gender: 'unisex', time: ['AM'] },
    { id: 'emn-mp-gel20', brand: 'emina', name: 'Emina Ms. Pimple Acne Solution Moisturizing Gel 20 ml', category: 'moisturizer', step: 'moisturize',
      fn: 'Pelembap gel ringan untuk kulit berjerawat', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['acne', 'oil_control'], price: 31500, priceMin: 25800, priceMax: 35100, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp25.800–Rp31.500; Tokopedia Rp35.100', sourceUrl: H + 'emina-ms-pimple-acne-solution-moisturizing-gel-20-ml', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-bs-cream20', brand: 'emina', name: 'Emina Bright Stuff Ultra Light Moisturizing Cream 20 ml', category: 'moisturizer', step: 'moisturize',
      fn: 'Pelembap ringan pencerah', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'oily'], concerns: ['dull'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'emina-bright-stuff-ultra-light-moisturizing-cream-20-ml/p/BP_50022', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-glorad-gel50', brand: 'emina', name: 'Emina Glo Rad+ 9-Hyalucica Glow Moisture Gel 50 ml', category: 'moisturizer', step: 'moisturize',
      fn: 'Moisture gel untuk hidrasi & glow', keyIngredients: ['Hyaluronic acid (multi)', 'Centella (cica)'], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'dry', 'oily'], concerns: ['dehydrated', 'dull'], price: 99000, priceMin: 99000, priceMax: 99000, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp99.000', sourceUrl: W + 'emina-glo-rad-9-hyalucica-glow-moisture-gel-50ml/p/BP_43565', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-water-barrier30', brand: 'emina', name: 'Emina Water Barrier Balancing Gel 30 g', category: 'moisturizer', step: 'moisturize',
      fn: 'Gel pelembap untuk menyeimbangkan skin barrier', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['combination', 'normal', 'sensitive'], concerns: ['barrier', 'dehydrated'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: 'https://watsons.co.id/en/emina-water-barrier-balancing-gel-30g/p/BP_44249', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'lbr-br-revive10', brand: 'labore', name: 'LABORÉ BiomeRepair Barrier Revive Cream 10 ml', category: 'moisturizer', step: 'moisturize',
      fn: 'Pelembap intensif untuk kulit sensitif di iklim tropis', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['sensitive', 'dry'], concerns: ['barrier', 'dehydrated'], price: 70000, priceMin: 66000, priceMax: 70000, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp66.000–Rp70.000', sourceUrl: H + 'labore-sensitive-skin-care-biomerepair-barrier-revive-cream-10-ml', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'lbr-gb-nutrigel50', brand: 'labore', name: 'LABORÉ GentleBiome Skin Nutrition Gel 50 ml', category: 'moisturizer', step: 'moisturize',
      fn: 'Moisturizer gel untuk kulit sensitif', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['sensitive', 'combination', 'oily'], concerns: ['barrier', 'dehydrated'], price: 179000, priceMin: 131565, priceMax: 179000, priceStatus: 'indikatif',
      priceSource: 'Tokopedia Rp131.565–Rp179.000 (beda penjual)', sourceUrl: 'https://www.tokopedia.com/halomedikabsd/labore-sensitive-skin-care-gentlebiome-skin-nutrition-gel-50-ml', tier: 'premium', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'cry-hydragel50', brand: 'crystallure', name: 'Crystallure Supreme Advanced Hydra Gel 50 g', category: 'moisturizer', step: 'moisturize',
      fn: 'Hydra gel premium', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'dry'], concerns: ['dehydrated', 'aging'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'crystallure-crystallure-supreme-advanced-hydra-gel-50g/p/BP_45567', tier: 'premium', gender: 'unisex', time: ['AM', 'PM'] },

    // ---------- SUNSCREEN ----------
    { id: 'wrd-uv-aqua30', brand: 'wardah', name: 'Wardah UV Shield Aqua Fresh Essence SPF 50 PA++++ 30 ml', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen essence ringan, broad spectrum', keyIngredients: ['Broad spectrum UV filter', '0% alcohol'], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'normal', 'dry'], concerns: ['sun', 'dull'], price: 62000, priceMin: 40000, priceMax: 62000, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp62.000 (dicek 17 Des 2026); pembanding: Tokopedia blog Rp40–56rb; Zalora Rp56.100; Watsons ID Rp62.000', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/uv-shield-aqua-fresh-sunscreen-serum-spf-50-pa', tier: 'affordable', gender: 'unisex', time: ['AM'] },
    { id: 'wrd-uv-active35', brand: 'wardah', name: 'Wardah UV Shield Active Protection Serum SPF 50 PA++++ 35 ml', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen serum untuk aktivitas aktif', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'oily'], concerns: ['sun'], price: 89000, priceMin: 66100, priceMax: 90000, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp89.000 (dicek 17 Des 2026) — ukuran tidak disebut di situs resmi, cocokkan ke 35 ml; pembanding: Zalora Rp75.100; Halodoc Rp66.100–Rp90.000', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/wardah-uv-shield-active-protection-serum-spf-50-pa', tier: 'affordable', gender: 'unisex', time: ['AM'] },
    { id: 'wrd-uv-essential40', brand: 'wardah', name: 'Wardah UV Shield Essential Gel Sunscreen Serum 40 ml', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen gel harian (SPF 30/35 — nilai SPF perlu dicek di kemasan terbaru)', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'normal'], concerns: ['sun'], price: 42800, priceMin: 40000, priceMax: 42800, priceStatus: 'indikatif',
      priceSource: 'Tokopedia Rp40.000–Rp42.800', sourceUrl: 'https://watsons.co.id/en/wardah-uv-shield-essential-gel-sunscreen-serum-spf-35-pa/p/BP_18208', tier: 'affordable', gender: 'unisex', time: ['AM'] },
    { id: 'wrd-uv-stick22', brand: 'wardah', name: 'Wardah UV Shield Light Matte Sun Stick SPF 50 PA++++ 22 g', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen stick matte untuk reapply praktis', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['sun', 'oil_control'], price: 99900, priceMin: 98000, priceMax: 105000, priceStatus: 'indikatif', priceOfficial: true,
      priceSource: 'Harga resmi wardahbeauty.com Rp99.900 (dicek 17 Des 2026); pembanding: Shopee Inspirasi Rp98.000; Tokopedia Rp99.750–Rp105.000', sourceUrl: 'https://www.wardahbeauty.com/id/product/skincare/wardah-uv-shield-light-matte-sun-stick-spf-50-pa', tier: 'mid', gender: 'unisex', time: ['AM'] },
    { id: 'wrd-uv-acnecalm40', brand: 'wardah', name: 'Wardah UV Shield Acne Calming Sunscreen Serum SPF 50 PA++++ 40 ml', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen serum untuk kulit berjerawat', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'sensitive'], concerns: ['sun', 'acne'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'wardah-uvs-acc-sunscr-srm-spf50-pa-40ml/p/BP_40889', tier: 'affordable', gender: 'unisex', time: ['AM'] },
    { id: 'emn-sunbattle60', brand: 'emina', name: 'Emina Sun Battle SPF 30 PA+++ 60 ml', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen harian ukuran besar, ramah pemula', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'combination', 'oily', 'dry'], concerns: ['sun'], price: 36200, priceMin: 30800, priceMax: 36200, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp30.800–Rp36.200', sourceUrl: H + 'emina-sun-battle-spf-30-pa-60-ml', tier: 'affordable', gender: 'unisex', time: ['AM'] },
    { id: 'khf-acnecalm-ss40', brand: 'kahf', name: 'Kahf Acne Calming Sunscreen SPF 50 40 ml', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen pria untuk kulit berjerawat', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination'], concerns: ['sun', 'acne'], price: 68500, priceMin: 59000, priceMax: 68500, priceStatus: 'indikatif',
      priceSource: 'Watsons ID special price Rp59.000 (diskon 14% → harga normal ±Rp68.500)', sourceUrl: W + 'kahf-kahf-acne-calming-sunscreen-spf-50-40ml/p/BP_76884', tier: 'affordable', gender: 'men', time: ['AM'] },
    { id: 'khf-matte-stick22', brand: 'kahf', name: 'Kahf Invisible Matte Sunscreen Stick 22 g', category: 'sunscreen', step: 'protect',
      fn: 'Sunscreen stick matte untuk pria', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['oily', 'combination', 'normal'], concerns: ['sun', 'oil_control'], price: 115000, priceMin: 115000, priceMax: 115000, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp115.000', sourceUrl: W + 'kahf-kahf-invisible-matte-sunscreen-stick-22g/p/BP_37954', tier: 'mid', gender: 'men', time: ['AM'] },
    { id: 'lbr-bp-physical10', brand: 'labore', name: 'LABORÉ BiomeProtect Physical Sunscreen 10 ml', category: 'sunscreen', step: 'protect',
      fn: 'Physical sunscreen untuk kulit sensitif', keyIngredients: ['Physical (mineral) UV filter'], ingredientsVerified: false,
      skinTypes: ['sensitive', 'dry', 'normal'], concerns: ['sun', 'barrier'], price: 78900, priceMin: 65200, priceMax: 78900, priceStatus: 'indikatif',
      priceSource: 'Halodoc Rp65.200–Rp78.900', sourceUrl: H + 'labore-sensitive-skin-care-biomeprotect-physical-sunscreen-30-ml', tier: 'mid', gender: 'unisex', time: ['AM'] },

    // ---------- LIP CARE ----------
    { id: 'emn-lipmask-vp9', brand: 'emina', name: 'Emina Lip Mask Vanilla Pretzel 9 g', category: 'lip', step: 'lip',
      fn: 'Lip mask untuk bibir kering', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'oily', 'combination', 'sensitive'], concerns: ['dehydrated'], price: 47500, priceMin: 47500, priceMax: 47500, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp47.500', sourceUrl: W + 'emina-emina-lip-mask-vanilla-pretzel-9g/p/BP_25557', tier: 'affordable', gender: 'unisex', time: ['PM'] },
    { id: 'emn-hyalupeptide-02', brand: 'emina', name: 'Emina Hyalupeptide Color Melt Balm 02 Peach Pop 1,8 g', category: 'lip', step: 'lip',
      fn: 'Tinted lip balm', keyIngredients: ['Hyaluronic acid', 'Peptide'], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'oily', 'combination', 'sensitive'], concerns: ['dehydrated'], price: 66000, priceMin: 66000, priceMax: 66000, priceStatus: 'indikatif',
      priceSource: 'Watsons ID Rp66.000', sourceUrl: W + 'emina-hyalupeptide-color-melt-balm-02-peach-pop-1.8g/p/BP_44999', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },
    { id: 'emn-plumpypop-03', brand: 'emina', name: 'Emina Plumpy Pop Lip Serum SPF 50 PA++++ 03 Choco Float 7 g', category: 'lip', step: 'lip',
      fn: 'Lip serum dengan perlindungan SPF', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'oily', 'combination', 'sensitive'], concerns: ['dehydrated', 'sun'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'emina-plumpy-pop-lip-serum-spf-50-pa-03-choco-float-7g/p/BP_76404', tier: 'affordable', gender: 'unisex', time: ['AM'] },
    { id: 'wrd-liprescue-dr', brand: 'wardah', name: 'Wardah Lip Rescue Jelly Balm Dusty Rose 7 g', category: 'lip', step: 'lip',
      fn: 'Jelly lip balm', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['normal', 'dry', 'oily', 'combination', 'sensitive'], concerns: ['dehydrated'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: W + 'wardah-wardah-lip-rescue-jelly-balm-dusty-rose-7g/p/BP_44061', tier: 'affordable', gender: 'unisex', time: ['AM', 'PM'] },

    // ---------- BODY CARE ----------
    { id: 'lbr-gb-facebody250', brand: 'labore', name: 'LABORÉ GentleBiome Hydrating Face & Body Cleanser 250 ml', category: 'body', step: 'body',
      fn: 'Pembersih wajah & tubuh untuk kulit sensitif', keyIngredients: [], ingredientsVerified: false,
      skinTypes: ['sensitive', 'dry', 'normal'], concerns: ['barrier', 'dehydrated'], price: null, priceStatus: 'verifikasi',
      priceSource: '-', sourceUrl: H + 'labore-dermalab-revolutionaire-hydrating-face-dan-body-cleanser-250-ml', tier: 'mid', gender: 'unisex', time: ['AM', 'PM'] }
  ];

  // Halaman produk di situs resmi Wardah (dicek 17 Des 2026). Situs resmi brand lain belum dapat diakses.
  const OFFICIAL_WARDAH = 'https://www.wardahbeauty.com/id/product/skincare/';
  const officialPages = {
    'wrd-lt-whip100': 'wardah-lightening-whip-facial-foam', 'wrd-pb-micellar100': 'perfect-bright-tone-up-micellar-water',
    'wrd-micellar-gw': 'wardah-lightening-micellar-gentle-wash', 'wrd-pb-foam-oc': 'perfect-bright-creamy-foam-bright-oil-control',
    'wrd-pb-jelly-foam': 'perfect-bright-cooling-bright-jelly-facial-foam', 'wrd-renew-toner': 'renew-you-tonner-essence',
    'wrd-cs-exftoner': 'crystal-secret-exfoliating-toner-with-natural-ahapha', 'wrd-lt-ampoule30': 'ightening-serum-ampoule',
    'wrd-acnederm-serum15': 'acnederm-acne-care-serum', 'wrd-hydrarose-serum30': 'hydra-rose-14x-hyaluron-pentavitin-deep-barrier-repair-serum',
    'wrd-renew-retinol': 'renew-you-1-retinol-microcapsule-ceramide-cell-renewal-serum', 'wrd-renew-daymoist': 'renew-you-ceramide-matrixyl-3000-lift-firm-day-moisturizer',
    'wrd-uv-aqua30': 'uv-shield-aqua-fresh-sunscreen-serum-spf-50-pa', 'wrd-uv-active35': 'wardah-uv-shield-active-protection-serum-spf-50-pa',
    'wrd-uv-essential40': 'uv-shield-essential-gel-sunscreen-serum-spf-35-pa', 'wrd-uv-stick22': 'wardah-uv-shield-light-matte-sun-stick-spf-50-pa',
    'wrd-uv-acnecalm40': 'uv-shield-acne-calming-sunscreen-serum-spf50-pa'
  };
  // Produk berlabel "Best Seller" di wardahbeauty.com (dicek 17 Des 2026). Hanya label yang sumbernya bisa dicek.
  const bestSellers = ['wrd-pb-foam-oc', 'wrd-pb-jelly-foam', 'wrd-renew-toner', 'wrd-renew-daymoist', 'wrd-uv-essential40'];
  const bestSellerSource = 'Label "Best Seller" di situs resmi wardahbeauty.com (dicek 17 Des 2026)';
  // Link beli (mode affiliate): link affiliate milikmu dari data/affiliate-links.js; kosong = pencarian Shopee.
  const AFF = window.SKINSPACE_AFFILIATE || { storeName: 'Shopee', links: {} };
  // Mode toko (data/shop-config.js). Dropship: harga jual = harga official store + markup (default 0).
  const SHOP = window.SKINSPACE_SHOP || {};
  const DROP = SHOP.mode !== 'affiliate';
  const MARKUP = DROP ? Math.max(0, Math.round(+SHOP.markup || 0)) : 0;

  // Etalase website: 30 produk yang sudah punya harga, masing-masing dengan gambar ilustrasi kemasan
  // (buatan SKINSPACE, bukan foto resmi brand — sumber gambar: mvp/img/source/products.py).
  // Produk lain tetap ada di data, tapi tidak tampil sampai diaktifkan dari Admin → Produk.
  const showcase = [
    'wrd-pb-foam-oc', 'wrd-lt-whip100', 'wrd-micellar-gw', 'wrd-pb-micellar100', 'wrd-renew-toner',
    'wrd-cs-exftoner', 'wrd-lt-ampoule30', 'wrd-acnederm-serum15', 'wrd-hydrarose-serum30', 'wrd-renew-daymoist',
    'wrd-uv-aqua30', 'wrd-uv-active35', 'wrd-uv-essential40', 'wrd-uv-stick22', 'emn-bs-fw100',
    'emn-mp-fw50', 'emn-skinbuddy50', 'emn-bs-toner50', 'emn-mp-gel20', 'emn-glorad-gel50',
    'emn-sunbattle60', 'emn-lipmask-vp9', 'emn-hyalupeptide-02', 'khf-oac-fw100', 'khf-acnecalm-ss40',
    'khf-matte-stick22', 'lbr-gb-mild100', 'lbr-br-revive10', 'lbr-bp-physical10', 'cry-oilserum30'
  ];

  products.forEach(p => {
    p.usage = usageGuide[p.step];
    p.image = showcase.includes(p.id) ? 'img/products/' + p.id + '.jpg' : null;
    p.active = showcase.includes(p.id);
    p.officialUrl = officialPages[p.id] ? OFFICIAL_WARDAH + officialPages[p.id] : null;
    p.bestSeller = bestSellers.includes(p.id);
    p.bestSellerSource = p.bestSeller ? bestSellerSource : null;
    const aff = (AFF.links || {})[p.id];
    p.buyIsAffiliate = !!aff;
    p.buyUrl = aff || 'https://shopee.co.id/search?keyword=' + encodeURIComponent(p.name);
    p.buyStore = aff ? (AFF.storeName || 'Shopee') : 'Shopee';
    p.purchasable = p.priceStatus === 'indikatif' && typeof p.price === 'number';
    if (p.purchasable && MARKUP) { p.priceReference = p.price; p.price += MARKUP; }
    // Harga beli (COGS) = ASUMSI simulasi: diskon distributor 25% dari harga referensi. WAJIB diganti dengan price list supplier.
    p.costAssumption = p.purchasable ? Math.round(p.price * 0.75 / 100) * 100 : null;
    p.fulfillment = !p.purchasable ? 'affiliate' : DROP ? 'dropship' : 'stock';
  });

  // Bundle kurasi SKINSPACE (harga = jumlah harga referensi, diskon bundling 10% = keputusan bisnis SKINSPACE).
  const bundles = [
    { id: 'bdl-acne-starter', name: 'Acne Starter Kit (Emina)', target: 'Pemula, kulit berminyak & berjerawat', items: ['emn-mp-fw50', 'emn-skinbuddy50', 'emn-mp-gel20', 'emn-sunbattle60'], discount: 0.10 },
    { id: 'bdl-glow-basic', name: 'Glow Basic (Wardah x Emina)', target: 'Kulit kusam, budget < Rp200 rb', items: ['emn-bs-fw100', 'wrd-lt-ampoule30', 'emn-glorad-gel50', 'wrd-uv-aqua30'], discount: 0.10 },
    { id: 'bdl-sensitive-care', name: 'Sensitive Barrier Care (LABORÉ)', target: 'Kulit sensitif / barrier lemah', items: ['lbr-gb-mild100', 'lbr-br-revive10', 'lbr-bp-physical10'], discount: 0.10 },
    { id: 'bdl-men-daily', name: 'Men Daily Kit (Kahf)', target: 'Pria, kulit berminyak', items: ['khf-oac-fw100', 'khf-acnecalm-ss40'], discount: 0.10 }
  ];

  const categories = [
    { id: 'cleanser', name: 'Facial Cleanser' }, { id: 'toner', name: 'Toner' }, { id: 'exfoliant', name: 'Exfoliating' },
    { id: 'serum', name: 'Serum' }, { id: 'moisturizer', name: 'Moisturizer' }, { id: 'sunscreen', name: 'Sunscreen' },
    { id: 'lip', name: 'Lip Care' }, { id: 'body', name: 'Body Care' }
  ];

  const labels = {
    skinTypes: { oily: 'Berminyak', dry: 'Kering', combination: 'Kombinasi', normal: 'Normal', sensitive: 'Sensitif' },
    concerns: { acne: 'Jerawat', dull: 'Kusam', dark_spot: 'Noda hitam / bekas jerawat', dehydrated: 'Dehidrasi', barrier: 'Skin barrier', aging: 'Tanda penuaan', oil_control: 'Minyak berlebih', pores: 'Pori & komedo', sun: 'Perlindungan UV' }
  };

  // Supplier master (status realistis per Des 2026 — lihat docs/04-supplier-dropshipping.md)
  const suppliers = [
    { id: 'sup-pgi', name: 'Jalur distribusi resmi ParagonCorp (PT Parama Global Inspira)', type: 'Distributor resmi (B2B)', status: 'Perlu kontak & aplikasi', dropship: 'Belum terverifikasi', moq: 'Perlu verifikasi', leadTime: 'Perlu verifikasi', notes: 'Entitas distribusi grup Paragon menurut pemberitaan; syarat kemitraan tidak dipublikasikan.' },
    { id: 'sup-official-store', name: 'Official Store brand di marketplace (Shopee/Tokopedia/TikTok Shop)', type: DROP ? 'Dropship (beli eceran atas alamat pembeli)' : 'Affiliate / retail', status: 'Siap dipakai (fase 1)', dropship: DROP ? 'Ya — admin checkout di official store dengan alamat pembeli' : 'Tidak (model affiliate link)', moq: '0', leadTime: '1–4 hari (dikirim official store)', notes: DROP ? 'Produk asli dari official store. Untung = harga jual − total bayar di official store. Tidak ada perjanjian resmi; harga & stok bisa berubah sewaktu-waktu.' : 'Produk 100% asli, SKINSPACE dapat komisi affiliate.' },
    { id: 'sup-local-reseller', name: 'Toko kosmetik / grosir lokal yang membeli dari distributor resmi', type: 'Supplier-fulfilled (perjanjian)', status: 'Kandidat — perlu survei', dropship: 'Negosiasi', moq: 'Negosiasi', leadTime: '1–2 hari', notes: 'Wajib minta bukti faktur pembelian dari distributor resmi.' }
  ];

  return { brands, products, bundles, categories, labels, suppliers, usageGuide, researchDate: '2026-12' };
})();
