# 09 — Panduan tugas: sistem dropship AI + Instagram + 1 transaksi

Dokumen ini menjelaskan cara menjalankan dan membuktikan (dengan screenshot) tugas:

> Bikin sistem dropshipper pakai AI yang otomatis, bikin Instagram toko, pakai barang best seller, minimal 1 barang terjual (boleh dibeli sendiri). Hasil cukup di-screenshot.

Website berjalan dalam **mode dropship**. Pembeli membayar ke SKINSPACE (kamu). Kamu lalu membelikan barangnya di official store brand dengan alamat pembeli, sehingga paket dikirim langsung ke pembeli. Kamu tidak perlu menyimpan stok.

## Bagaimana sistemnya bekerja

```mermaid
flowchart LR
  IG[Instagram toko\nlink di bio] --> WEB[Website SKINSPACE]
  WEB --> AI[AI Skin Quiz + chatbot\nrekomendasi sesuai kulit & budget]
  AI --> CO[Keranjang → Checkout]
  CO --> WA[Pesanan otomatis\nmasuk WhatsApp toko]
  WA --> BAYAR[Pembeli bayar\nke SKINSPACE]
  BAYAR --> BELI[Kamu beli di official store\npakai ALAMAT PEMBELI]
  BELI --> KIRIM[Official store kirim\nlangsung ke pembeli]
  KIRIM --> RESI[Resi dicatat di Admin\n& dikirim ke pembeli via WA]
```

| Bagian | Siapa yang mengerjakan | Otomatis? |
|---|---|---|
| Menjawab "produk apa yang cocok?" | AI Skin Quiz & chatbot di website | Ya |
| Menyusun rutinitas sesuai budget | AI Budget Matching | Ya |
| Membuat pesanan lengkap (kode, produk, alamat) & mengirimnya ke WhatsApp toko | Website (checkout) | Ya, pembeli cukup tekan Kirim |
| Membuat pesan tagihan & pesan resi untuk pembeli | Admin → Pesanan (tombol "Kirim tagihan (WA)" dan "Kirim resi (WA)") | Ya, pesannya otomatis tersusun |
| Menghitung untung per pesanan | Admin (dana masuk − total bayar di official store) | Ya |
| Cek ongkir ke alamat pembeli | Kamu, lewat keranjang Shopee | Tidak |
| Mengecek transfer masuk | Kamu | Tidak |
| Checkout di official store dengan alamat pembeli | Kamu | Tidak |
| Mengemas & mengirim barang | Official store brand | Ya |
| Membalas DM Instagram pertama | Pesan otomatis Meta Business Suite | Ya, setelah diatur |
| Membuat akun & posting konten | Kamu | Tidak |

**Kenapa masih ada langkah manual:** ParagonCorp tidak punya program dropship resmi yang terbuka (lihat `03-supplier-and-operations.md`), jadi tidak ada sistem supplier yang bisa disambungkan otomatis. Yang bisa diotomatiskan sudah diotomatiskan: rekomendasi, pembuatan pesanan, pesan WhatsApp, dan pencatatan untung. Membayar ke official store tetap kamu lakukan sendiri, karena itu memakai akun dan uangmu.

**Sumber barang:** belilah selalu di toko berlabel **Mall / Official Store** brand tersebut (Wardah, Emina, Kahf, LABORÉ, Crystallure) agar produknya asli. Kalau official store punya opsi nama pengirim, isi dengan "SKINSPACE".

**Untung:** harga jual default = harga official store (`markup: 0`), sesuai tugas yang tidak mensyaratkan untung minimal. Untung = total yang dibayar pembeli − total yang kamu bayar di official store. Kalau ingin mengambil untung, isi `markup` (Rupiah per produk) di `mvp/data/shop-config.js`.

**Label best seller:** produk best seller di website diambil dari label "Best Seller" di situs resmi wardahbeauty.com (dicek 17 Des 2026): Perfect Bright Creamy Foam Bright + Oil Control, Perfect Bright Cooling Bright Jelly Facial Foam, Renew You Toner Essence, Renew You Ceramide Matrixyl 3000 Day Moisturizer, dan UV Shield Essential Gel Sunscreen Serum.

## Langkah-langkah

### A. Website (sudah jadi) — isi nomor WhatsApp toko
Alamat: https://stephaniesilalahi23-png.github.io/skinspace/

1. Buka https://github.com/stephaniesilalahi23-png/skinspace/blob/main/mvp/data/shop-config.js → ikon pensil.
2. Isi `whatsapp: '62…'`. Contoh: 0812 3456 7890 ditulis `'6281234567890'`.
3. Klik **Commit changes**. Website berubah dalam 1–2 menit.

Nomor ini akan **terlihat publik**. Sebaiknya pakai nomor khusus toko (WhatsApp Business), bukan nomor pribadi. Jangan menulis nomor rekening di file itu. Rekening diisi di **Admin → Pesanan → Info pembayaran di tagihan**, dan hanya tersimpan di browser kamu.

### B. Instagram toko
Ikuti `instagram/README.md`: buat akun, pasang foto profil & bio, upload 6 postingan, aktifkan pesan otomatis.

### C. Transaksi uji coba (1 barang)
Yang paling meyakinkan adalah meminta teman atau keluarga memesan. Kalau tidak ada, kamu boleh memesan sendiri dari HP lain.

**Sebagai pembeli:**
1. Buka Instagram toko → klik link di bio.
2. Isi **AI Skin Quiz** atau buka produk **Best Seller** → **+ Keranjang** atau **Beli sekarang**.
   - Pilihan paling murah: Wardah Perfect Bright Creamy Foam Bright + Oil Control (harga resmi Rp22.500).
3. **Checkout** → isi nama, nomor HP, dan alamat → **Kirim pesanan via WhatsApp** → tekan Kirim di WhatsApp.

**Sebagai admin (kamu):**
4. Buka website → **Admin → Pesanan**. Salin pesan pesanan dari WhatsApp, tempel di **Impor pesanan dari WhatsApp**.
5. Buka produk di official store Shopee, masukkan ke keranjang dengan **alamat pembeli** untuk melihat ongkir. Isi ongkir → **Simpan ongkir** → **Kirim tagihan (WA)**.
6. Setelah transfer masuk → **Pembayaran diterima**.
7. Checkout di official store dengan alamat pembeli. Isi **Total bayar di Shopee** → **Sudah dipesan**.
8. Setelah official store mengirim barang, isi kurir & nomor resi → **Simpan resi** → **Kirim resi (WA)**.
9. Setelah barang sampai → **Tandai diterima** → **Selesaikan**.

Data Admin tersimpan di browser yang kamu pakai. Kerjakan langkah admin selalu di browser yang sama (misalnya Chrome di laptop).

Aturan untuk transaksi uji coba:
- tulis "transaksi uji coba" di laporan dan di kolom catatan, jangan disebut pesanan pelanggan;
- jangan dipakai sebagai testimoni atau untuk menaikkan jumlah terjual.

## Daftar screenshot yang dikumpulkan

| No | Screenshot | Sumber |
|---|---|---|
| 1 | Halaman depan website ("Cara kerja" & "Best Seller") + katalog 30 produk bergambar | Sudah disiapkan di `screenshots/` |
| 2 | Hasil AI Skin Quiz (rutinitas + total harga) | Sudah disiapkan di `screenshots/` |
| 3 | Chatbot AI menjawab pertanyaan produk & cara pesan | Sudah disiapkan di `screenshots/` |
| 4 | Halaman produk Best Seller dengan tombol "+ Keranjang" / "Beli sekarang" | Sudah disiapkan di `screenshots/` |
| 5 | Checkout & halaman "Kirim ke WhatsApp" | Sudah disiapkan di `screenshots/` (contoh) — ulangi dengan pesanan asli |
| 6 | Admin → Pesanan (alur dropship) | Sudah disiapkan di `screenshots/` (contoh) — ulangi dengan pesanan asli |
| 7 | Profil Instagram toko (foto, bio, link, 6 postingan) | **Kamu**, dari HP |
| 8 | Pesan pesanan masuk di WhatsApp toko + tagihan terkirim | **Kamu** |
| 9 | Pesanan berhasil di official store Shopee (alamat pembeli) | **Kamu** — sensor alamat & nomor HP sebelum dibagikan |
| 10 | Status dikirim + nomor resi, dan Admin berstatus "Selesai" | **Kamu** |

Screenshot 1–6 diambil dari website yang sedang online; screenshot contoh di nomor 5–6 memakai pesanan bernama "Uji Coba". Screenshot 7–10 harus dari akun dan transaksi asli kamu. Jangan memakai gambar rekaan sebagai bukti.
