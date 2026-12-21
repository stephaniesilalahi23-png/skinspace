# 09 — Panduan tugas: sistem dropship AI + Instagram + 1 transaksi

Dokumen ini menjelaskan cara menjalankan dan membuktikan (dengan screenshot) tugas:

> Bikin sistem dropshipper pakai AI yang otomatis, bikin Instagram toko, pakai barang best seller, minimal 1 barang terjual (boleh dibeli sendiri). Hasil cukup di-screenshot.

## Bagaimana sistemnya bekerja

```mermaid
flowchart LR
  IG[Instagram toko\nlink di bio] --> WEB[Website SKINSPACE]
  WEB --> QUIZ[AI Skin Quiz\n+ chatbot]
  QUIZ --> REKO[Rekomendasi sesuai\nkulit & budget]
  REKO --> BELI[Tombol Beli]
  BELI --> TOKO[Official store\nShopee / situs brand]
  TOKO --> KIRIM[Toko resmi kirim\nbarang ke pembeli]
```

| Bagian | Siapa yang mengerjakan | Otomatis? |
|---|---|---|
| Menjawab "produk apa yang cocok?" | AI Skin Quiz & chatbot di website | Ya |
| Menyusun rutinitas sesuai budget | AI Budget Matching | Ya |
| Menerima pembayaran | Toko resmi (Shopee / wardahbeauty.com) | Ya |
| Mengirim barang & memberi resi | Toko resmi | Ya |
| Retur / komplain barang | Toko resmi | Ya |
| Membalas DM Instagram pertama | Pesan otomatis Meta Business Suite | Ya, setelah diatur |
| Membuat akun & posting konten | Kamu | Tidak |

**Kenapa modelnya affiliate, bukan dropship klasik:** dari riset (lihat `03-supplier-and-operations.md`), ParagonCorp tidak punya program dropship resmi yang terbuka. Dropship klasik berarti kamu menerima uang lalu memesan ulang secara manual ke supplier, jadi tidak otomatis dan berisiko produk tidak asli. Dengan model affiliate, kamu tetap **tidak pegang stok dan barang dikirim langsung oleh pihak lain**, tapi seluruh proses pembayaran dan pengiriman berjalan otomatis di toko resmi.

**Label best seller:** produk best seller di website diambil dari label "Best Seller" di situs resmi wardahbeauty.com (dicek 17 Des 2026): Perfect Bright Creamy Foam Bright + Oil Control, Perfect Bright Cooling Bright Jelly Facial Foam, Renew You Toner Essence, Renew You Ceramide Matrixyl 3000 Day Moisturizer, dan UV Shield Essential Gel Sunscreen Serum.

## Langkah-langkah

### A. Website (sudah jadi)
Alamat: https://stephaniesilalahi23-png.github.io/skinspace/

Opsional, kalau ingin dapat komisi: daftar **Shopee Affiliate**, buat link untuk produk yang dipilih, lalu tempel di `mvp/data/affiliate-links.js` (caranya tertulis di file itu). Tanpa langkah ini, tombol "Beli" tetap berfungsi dan membuka pencarian produk di Shopee.

### B. Instagram toko
Ikuti `instagram/README.md`: buat akun, pasang foto profil & bio, upload 6 postingan, aktifkan pesan otomatis.

### C. Transaksi uji coba (1 barang)
1. Buka Instagram toko → klik link di bio.
2. Di website, isi **AI Skin Quiz** atau buka produk **Best Seller**.
3. Klik **Beli di Shopee** → pilih toko berlabel **Mall / Official Store** dari brand tersebut.
   - Pilihan paling murah: Wardah Perfect Bright Creamy Foam Bright + Oil Control (harga resmi Rp22.500, belum termasuk ongkir).
4. Bayar seperti belanja biasa.
5. Tunggu pesanan dikirim dan masukkan resinya.

Pembelian oleh pemilik toko sah sebagai **uji coba alur**, tapi:
- tulis "transaksi uji coba" di laporan, jangan disebut pesanan pelanggan;
- jangan dipakai sebagai testimoni atau untuk menaikkan jumlah terjual;
- kalau lewat link affiliate, pembelian sendiri biasanya tidak dihitung komisi. Itu tidak masalah karena tugas tidak mensyaratkan untung.

## Daftar screenshot yang dikumpulkan

| No | Screenshot | Sumber |
|---|---|---|
| 1 | Halaman depan website (bagian "Cara kerja" & "Best Seller") + katalog 30 produk bergambar | Sudah disiapkan di `screenshots/` |
| 2 | Hasil AI Skin Quiz (rutinitas + total harga) | Sudah disiapkan di `screenshots/` |
| 3 | Chatbot AI menjawab pertanyaan produk | Sudah disiapkan di `screenshots/` |
| 4 | Halaman produk Best Seller dengan tombol "Beli" | Sudah disiapkan di `screenshots/` |
| 5 | Dashboard admin (klik tombol Beli tercatat) | Sudah disiapkan di `screenshots/` |
| 6 | Profil Instagram toko (foto, bio, link, 6 postingan) | **Kamu**, dari HP |
| 7 | Pengaturan pesan otomatis DM | **Kamu**, dari Meta Business Suite |
| 8 | Halaman pembayaran / pesanan berhasil di Shopee | **Kamu** |
| 9 | Status pesanan dikirim + nomor resi | **Kamu** |
| 10 | Barang diterima (foto paket, opsional) | **Kamu** |

Screenshot 1–5 diambil dari website yang sedang online. Screenshot 6–10 harus dari akun dan transaksi asli kamu; jangan memakai gambar rekaan sebagai bukti.
