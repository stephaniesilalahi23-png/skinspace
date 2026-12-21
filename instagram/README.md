# Kit Instagram toko SKINSPACE

Semua bahan untuk akun Instagram toko: foto profil, 6 postingan feed, bio, caption, dan balasan otomatis DM.
Akunnya **harus kamu buat sendiri**, karena pendaftaran Instagram butuh nomor HP atau email dan verifikasi, dan Meta melarang pembuatan akun otomatis.

| File | Untuk |
|---|---|
| `00-foto-profil.png` | Foto profil (1080×1080, otomatis dipotong lingkaran) |
| `01-perkenalan.png` s/d `06-kenapa-skinspace.png` | Postingan feed (1080×1350, rasio 4:5) |
| `source/posts.html` + `source/render.js` | Sumber desain, kalau mau mengubah teks lalu render ulang (`node instagram/source/render.js`) |

Desain sengaja tidak memakai logo atau foto produk resmi brand (hak cipta milik brand). Produk digambarkan dengan ilustrasi botol sederhana.

---

## 1. Buat akun (±10 menit)

1. Daftar akun Instagram baru (bisa dari aplikasi: **Profil → ☰ → Tambahkan akun → Buat akun baru**, jadi tidak perlu logout dari akun pribadi).
2. Pilih username. Cek mana yang masih tersedia:
   - `skinspace.id`
   - `skinspace.idn`
   - `myskinspace.id`
   - `skinspace.store`
3. Upload `00-foto-profil.png` sebagai foto profil.
4. Ubah ke akun profesional: **Pengaturan → Jenis akun dan alat → Beralih ke akun profesional → Bisnis**, kategori **Toko Kesehatan/Kecantikan**.
5. Isi **Nama**: `SKINSPACE · Skincare AI`
6. Isi **Bio** (145 karakter, batas Instagram 150):

```
Skincare Wardah, Emina, Kahf & LABORÉ yang pas buat kulit & budget kamu
AI Skin Quiz gratis di link bawah
Toko independen, bukan akun resmi brand
```

7. Isi **Tautan**: `https://stephaniesilalahi23-png.github.io/skinspace/`

> Kalimat "bukan akun resmi brand" penting: akun toko tidak boleh terlihat seperti akun resmi Wardah, Emina, dan lainnya.

## 2. Urutan upload postingan

Instagram menaruh postingan terbaru di kiri atas. Supaya postingan perkenalan tampil paling atas, upload dengan urutan **06 → 05 → 04 → 03 → 02 → 01**.

## 3. Caption siap pakai

**06 — Kenapa SKINSPACE**
```
Belanja skincare sering bikin bingung: produknya banyak, takut salah pilih, takut barang palsu.

Di SKINSPACE:
1. Produk asli: kami belikan di official store brand, lalu paket dikirim langsung ke alamat kamu.
2. Harga & label best seller kami ambil dari sumber yang bisa dicek.
3. AI menyusun rutinitas yang gak lewat budget kamu.

Punya masalah kulit serius? Konsultasi ke dokter kulit ya.

#skincareindonesia #skincarepemula #skincareroutine #wardah #emina
```

**05 — AI Skin Quiz**
```
Bingung mulai skincare dari mana? Coba AI Skin Quiz SKINSPACE, gratis.

Jawab 8 pertanyaan (jenis kulit, kebutuhan, budget). Contoh hasilnya: kulit kombinasi, jerawat & kusam, budget Rp150 rb → 4 produk, total Rp142.500.

Link di bio. Ini rekomendasi produk, bukan diagnosis medis.

#skincarequiz #skincarepemula #skincaremurah #skincareindonesia
```

**04 — Rutinitas pagi**
```
Rutinitas pagi gak harus ribet. 3 langkah ini cukup buat mulai:

1. Cleanser: Wardah Perfect Bright Creamy Foam Bright + Oil Control (Rp22.500, harga resmi)
2. Moisturizer: Emina Ms. Pimple Acne Solution Moisturizing Gel (±Rp31.500)
3. Sunscreen: Wardah UV Shield Essential Gel Sunscreen Serum (±Rp42.800)

Total ±Rp96.800. Coba di area kecil dulu sebelum dipakai ke seluruh wajah.
Harga bertanda ± adalah harga referensi dan bisa berubah.

Simpan postingan ini biar gak lupa.

#skincareroutine #morningroutine #skincarepemula #wardah #emina
```

**03 — Best Seller Perfect Bright**
```
BEST SELLER di situs resmi Wardah: Perfect Bright Creamy Foam Bright + Oil Control 50 ml.

Untuk kulit berminyak & kombinasi yang mau wajah tampak lebih cerah. Pakai pagi & malam.
Harga resmi di wardahbeauty.com: Rp22.500 (dicek Desember 2026).

Pesan lewat link di bio, atau DM kami.

#wardah #wardahperfectbright #facialfoam #skincaremurah
```

**02 — Best Seller UV Shield**
```
BEST SELLER di situs resmi Wardah: UV Shield Essential Gel Sunscreen Serum SPF 35 PA+++.

Teksturnya gel serum, cocok buat kulit berminyak, kombinasi, dan normal. Pakai pagi sebagai langkah terakhir skincare.
Harga referensi di marketplace sekitar Rp40–43 rb, bisa berubah.

Pesan lewat link di bio, atau DM kami.

#sunscreen #wardahuvshield #sunscreenmurah #skincareindonesia
```

**01 — Perkenalan**
```
Halo! Kami SKINSPACE.

Kami bantu kamu pilih skincare dari Wardah, Emina, Kahf, LABORÉ, dan Crystallure yang pas sama jenis kulit dan budget kamu, pakai AI Skin Quiz gratis.

Setelah dapat rekomendasi, checkout di website dan kirim pesanannya lewat DM ke akun ini. Produknya dikirim langsung dari official store brand.

Coba quiz-nya lewat link di bio.

#skinspace #skincareindonesia #skincarepemula #skincareai
```

## 4. Balasan otomatis DM

Supaya DM terjawab tanpa dibalas manual, atur di **Meta Business Suite → Kotak Masuk → Otomatisasi**. Kalau menu-nya berbeda di akunmu, cari fitur *pesan instan*, *FAQ*, atau *balasan tersimpan*.

**Pesan sambutan (otomatis untuk chat pertama, termasuk saat pembeli mengirim pesan pesanan):**
```
Halo, makasih udah mampir ke SKINSPACE!
Mau cari skincare yang pas? Coba AI Skin Quiz gratis di sini: https://stephaniesilalahi23-png.github.io/skinspace/
Setelah dapat rekomendasi, klik "+ Keranjang" lalu Checkout. Pesan pesananmu otomatis tersalin, tinggal tempel & kirim di DM ini ya.
Sudah kirim pesanan (kode SKS-…)? Admin akan membalas dengan total + ongkir secepatnya.
```

**FAQ (tombol pertanyaan):**

| Pertanyaan | Jawaban |
|---|---|
| Produknya asli? | Asli. Kami membelikan pesananmu di official store brand (toko berlabel Mall/Official), lalu paket dikirim langsung dari sana ke alamatmu. |
| Cara pesan? | Buka link di bio → pilih produk atau isi AI Skin Quiz → + Keranjang → Checkout → tempel pesan pesanan di DM ini. Kami kirim total + ongkir, kamu transfer, lalu barang kami pesankan. |
| Cocok buat kulitku? | Coba AI Skin Quiz di link bio. Kalau kulitmu bermasalah serius (meradang, alergi, sedang hamil), konsultasi ke dokter kulit dulu ya. |
| Kapan barang sampai? | Biasanya 2–5 hari setelah pembayaran, tergantung kurir dan kotamu. Nomor resi kami kirim lewat DM. |

## 5. Ide Story & Reels berikutnya

- Story: polling "Kulit kamu tipe apa?" + sticker link ke AI Skin Quiz.
- Reels 15 detik: "Isi AI Skin Quiz, dapat rutinitas Rp142.500" (rekam layar website).
- Reels: "3 sunscreen di bawah Rp50 rb" dengan harga yang sudah dicek.

## Aturan yang perlu dijaga

- Jangan menulis testimoni atau jumlah terjual yang tidak benar.
- Setelah akun jadi, isi username toko di `mvp/data/shop-config.js` (`instagram: 'username'`, tanpa @) supaya tombol checkout membuka DM akun ini. Jangan menaruh nomor rekening di website.
- Pembelian uji coba oleh pemilik toko boleh dipakai sebagai bukti alur jalan, tapi sebut sebagai **transaksi uji coba**, bukan pesanan pelanggan.
- Jangan pakai logo atau foto resmi brand tanpa izin. Tulis harga yang sudah dicek, dan beri tanda kalau harganya referensi.
