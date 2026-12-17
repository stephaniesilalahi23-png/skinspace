/*
 * SKINSPACE — Link affiliate (mode dropship tanpa stok).
 *
 * Cara pakai:
 *  1. Daftar Shopee Affiliate, lalu buka menu "Custom Link" / "Link Produk".
 *  2. Buka produk di official store brand (toko berlabel Mall/Official), salin link affiliate-nya.
 *  3. Tempel di bawah sesuai ID produk (lihat ID di mvp/data/catalog.csv), contoh:
 *       'wrd-uv-essential40': 'https://s.shopee.co.id/xxxxxxx',
 *  4. Simpan (di GitHub: klik ikon pensil → Commit changes). Website ikut berubah dalam 1–2 menit.
 *
 * Produk yang tidak diisi otomatis memakai halaman pencarian Shopee berdasarkan nama produk.
 * Pembelian tetap terjadi di toko resmi: pembayaran, pengiriman, dan retur ditangani toko tersebut.
 */
window.SKINSPACE_AFFILIATE = {
  storeName: 'Shopee',
  links: {
    // 'wrd-uv-essential40': '',
    // 'wrd-pb-micellar100': '',
  }
};
