/*
 * SKINSPACE — Pengaturan toko (mode DROPSHIP).
 *
 * Alur dropship:
 *  1. Pembeli pilih produk → keranjang → checkout di website.
 *  2. Website otomatis membuat pesan pesanan (kode SKS-…, daftar produk, alamat) dan membukanya di WhatsApp toko.
 *  3. Admin cek ongkir & kirim total tagihan → pembeli transfer ke kamu.
 *  4. Kamu beli produknya di official store brand (mis. Shopee Mall) dengan ALAMAT PEMBELI.
 *  5. Resi dari official store kamu kirim ke pembeli & catat di Admin → Pesanan.
 *
 * Cara mengisi nomor WhatsApp:
 *  - Format internasional tanpa + dan tanpa spasi, contoh 081234567890 → '6281234567890'.
 *  - Di GitHub: buka file ini → ikon pensil → ubah → Commit changes. Website berubah dalam 1–2 menit.
 *  - PERHATIAN: file ini publik. Nomor WhatsApp akan terlihat oleh semua pengunjung.
 *    Jangan menulis nomor rekening / data pribadi lain di sini (info pembayaran diisi di Admin,
 *    tersimpan hanya di browser kamu).
 */
window.SKINSPACE_SHOP = {
  mode: 'dropship',          // 'dropship' (default) atau 'affiliate' (tombol "Beli di Shopee")
  shopName: 'SKINSPACE',
  whatsapp: '',              // contoh: '6281234567890'
  sourceStore: 'Shopee',     // tempat admin membeli barang (official store brand)
  markup: 0                  // tambahan harga per produk dalam Rupiah (0 = jual seharga official store)
};
