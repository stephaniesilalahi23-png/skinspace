/*
 * SKINSPACE — Pengaturan toko (mode DROPSHIP).
 *
 * Alur dropship:
 *  1. Pembeli pilih produk → keranjang → checkout di website.
 *  2. Website otomatis menyusun pesan pesanan (kode SKS-…, daftar produk, alamat), menyalinnya,
 *     lalu membuka DM Instagram toko. Pembeli tinggal tempel (paste) dan kirim.
 *  3. Admin cek ongkir & kirim total tagihan lewat DM → pembeli transfer ke kamu.
 *  4. Kamu beli produknya di official store brand (mis. Shopee Mall) dengan ALAMAT PEMBELI.
 *  5. Resi dari official store kamu kirim ke pembeli & catat di Admin → Pesanan.
 *
 * Cara mengisi username Instagram toko:
 *  - Tulis tanpa @, contoh: 'skinspace.id'.
 *  - Di GitHub: buka file ini → ikon pensil → ubah → Commit changes. Website berubah dalam 1–2 menit.
 *  - File ini publik. Jangan menulis nomor rekening / data pribadi di sini (info pembayaran diisi di
 *    Admin, tersimpan hanya di browser kamu).
 *
 * Mau pakai WhatsApp? Ganti orderChannel ke 'whatsapp' dan isi whatsapp: '62…' (nomor akan terlihat publik).
 */
window.SKINSPACE_SHOP = {
  mode: 'dropship',          // 'dropship' (default) atau 'affiliate' (tombol "Beli di Shopee")
  shopName: 'SKINSPACE',
  orderChannel: 'instagram', // 'instagram' (DM Instagram) atau 'whatsapp'
  instagram: '',             // username Instagram toko tanpa @, contoh: 'skinspace.id'
  whatsapp: '',              // hanya dipakai bila orderChannel: 'whatsapp', contoh: '6281234567890'
  sourceStore: 'Shopee',     // tempat admin membeli barang (official store brand)
  markup: 0                  // tambahan harga per produk dalam Rupiah (0 = jual seharga official store)
};
