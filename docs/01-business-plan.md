# 01 — Business Plan & Business Model SKINSPACE

> Snapshot riset: **Desember 2026**. Konvensi penanda di seluruh dokumen:
> **[FAKTA]** = dari sumber yang dapat dicek (link disertakan) · **[ASUMSI]** = estimasi untuk simulasi, wajib divalidasi · **[REKOMENDASI]** = keputusan yang kami usulkan beserta alasannya.

## 1. Ringkasan eksekutif

**SKINSPACE** adalah toko online multi-brand yang hanya menjual skincare dari brand di bawah **ParagonCorp (PT Paragon Technology and Innovation)**, dengan pembeda utama **rekomendasi AI** yang menyusun rutinitas sesuai jenis kulit, kebutuhan, dan **anggaran** pelanggan.

| Aspek | Keputusan |
|---|---|
| Positioning | *One-stop skincare shopping platform with AI-powered personalized recommendations* — khusus ekosistem ParagonCorp |
| Target | Gen Z & young adults (±17–30 th), pemula maupun pengguna rutin, sensitif harga |
| Brand fase 1 | Wardah, Emina, Kahf, LABORÉ, Crystallure (50 SKU, 33 siap jual; 11 harga Wardah sudah dicocokkan ke situs resmi) |
| Brand fase 2 | Make Over & Instaperfect (makeup), Biodef (body care) setelah data produk terverifikasi |
| Model pengadaan | **Bertahap**: (1) affiliate ke official store → (2) reseller stok terbatas dari jalur distribusi resmi → (3) kemitraan resmi/supplier-fulfilled |
| Status produk | MVP website + AI berfungsi (folder `mvp/`), katalog 50 SKU dengan sumber, model keuangan 3 skenario |
| Temuan kunci | Margin reseller diperkirakan tipis (asumsi 22–28%) → bisnis **harus lean**, AOV harus dinaikkan lewat rutinitas/bundle, dan pendapatan non-produk (affiliate, co-marketing) penting |

## 2. Mengapa ada peluang

1. **[FAKTA] Portofolio Paragon besar dan saling melengkapi.** ParagonCorp menaungi ±14–16 brand (sumber berbeda menyebut jumlah berbeda): Wardah, Make Over, Emina, Kahf, Putri, Crystallure, Instaperfect, Biodef, Tavi, OMG, Beyondly, Earth Love Life, LABORÉ, dll. ([KabarBursa](https://www.kabarbursa.com/makro/paragoncorp-dorong-industri-kecantikan-tumbuh-berkelanjutan.md), [Kontan](https://industri.kontan.co.id/news/paragoncorp-catat-pertumbuhan-penjualan-dua-digit-di-2024), [HaiBunda](https://www.haibunda.com/moms-life/20251001213226-76-376612/cerita-nurhayati-subakat-pemilik-14-brand-kecantikan-di-indonesia)). Rentang harga skincare yang kami temukan: ±Rp20 rb (Emina Skin Buddy Toner) sampai ±Rp208 rb (Crystallure Supreme Revitalizing Oil Serum) → cocok untuk strategi *affordable–premium*.
2. **[FAKTA] Setiap brand dijual terpisah** (Wardah Official, Emina Official, Crystallure Official di Tokopedia, dst.). Konsumen harus berpindah toko untuk menyusun rutinitas lintas brand (mis. pembersih Emina + serum Wardah + sunscreen Kahf).
3. **[ASUMSI berbasis pengamatan] Pain point Gen Z**: bingung memilih di antara puluhan varian (Wardah saja punya lini Lightening, Crystal Secret, Acnederm, Hydra Rose, Renew You, UV Shield), takut salah beli, budget terbatas.
4. **Teknologi AI kini murah** untuk dijalankan: rekomendasi deterministik di browser (gratis), chatbot LLM hanya dipanggil saat dibutuhkan.

**Bagaimana SKINSPACE berbeda dari marketplace:** marketplace mengoptimalkan *pilihan sebanyak mungkin + promo*; SKINSPACE mengoptimalkan *keputusan yang tepat dalam budget* — kurasi satu ekosistem brand halal lokal, rutinitas siap pakai, alasan rekomendasi yang transparan, data kandungan yang ditandai bila belum terverifikasi.

## 3. Business Model Canvas

| Blok | Isi |
|---|---|
| **Customer Segments** | (1) *Skincare beginner* Gen Z 17–24 th, budget ≤Rp150 rb/rutinitas; (2) *Routine user* 22–30 th yang ingin upgrade/hemat waktu; (3) Pria muda (Kahf); (4) Kulit sensitif (LABORÉ) |
| **Value Propositions** | Rutinitas personal < 2 menit sesuai budget; satu keranjang untuk lintas brand Paragon; produk asli dari jalur resmi; info kandungan jujur & bisa dicek; bundle hemat |
| **Channels** | Website SKINSPACE (PWA), TikTok & Instagram (konten edukasi + live), WhatsApp (CS & re-order), affiliate creator |
| **Customer Relationships** | Self-service AI (quiz, chat) + CS manusia via WhatsApp; member tier & poin; pengingat re-stock otomatis |
| **Revenue Streams** | Margin penjualan produk (utama); komisi affiliate (fase 1); bundle; potensi co-marketing/listing berbayar dari brand/distributor (fase 3) |
| **Key Resources** | Database produk terverifikasi, mesin AI rekomendasi, konten & komunitas, relasi supplier |
| **Key Activities** | Kurasi & verifikasi data produk, pemasaran konten, fulfillment & CS, pengembangan AI |
| **Key Partners** | Jalur distribusi resmi ParagonCorp, official store brand (affiliate), payment gateway (Midtrans/Xendit), agregator kurir, kreator/KOL |
| **Cost Structure** | HPP produk (terbesar), iklan & konten, biaya transaksi & ongkir, tools/AI, CS |

## 4. Value proposition (per segmen)

| Segmen | Job-to-be-done | Pain | Gain dari SKINSPACE |
|---|---|---|---|
| Beginner Gen Z | "Aku mau mulai skincare yang benar tanpa boros" | Bingung urutan & produk, takut breakout, uang saku terbatas | AI quiz → rutinitas 3–5 langkah sesuai budget + panduan AM/PM |
| Routine user | "Aku mau upgrade rutinitas / ganti produk yang lebih cocok" | Harus cek banyak toko, susah membandingkan | Fitur bandingkan, skor kecocokan dengan profil kulit |
| Pria | "Perawatan simpel, nggak ribet" | Malu/tidak paham | Men Daily Kit (Kahf), rekomendasi gender-aware |
| Kulit sensitif | "Aman, nggak bikin iritasi" | Takut bahan aktif | Filter sensitif, AI menurunkan skor eksfolian/retinol, peringatan patch test |

## 5. Customer pain points (hipotesis untuk divalidasi di Fase 1)

1. Terlalu banyak pilihan & varian → *decision fatigue*.
2. Tidak tahu jenis kulit sendiri dan urutan pemakaian.
3. Budget terbatas; tidak tahu prioritas langkah (jawaban kami: pembersih, pelembap, sunscreen dulu).
4. Khawatir produk palsu/expired di toko tidak resmi.
5. Informasi kandungan tersebar dan kadang tidak akurat.

## 6. Competitive advantage

| Keunggulan | Seberapa sulit ditiru | Catatan |
|---|---|---|
| Spesialisasi ekosistem Paragon (halal, lokal) + rutinitas lintas brand | Sedang | Official store per brand tidak menjual brand lain |
| AI budget-matching yang *explainable* + data yang ditandai jujur | Sedang | Dibangun di atas database terverifikasi milik sendiri |
| Data profil kulit & perilaku belanja pelanggan | Tinggi (akumulatif) | Menjadi aset untuk personalisasi & negosiasi dengan supplier |
| Komunitas & konten edukasi | Tinggi (akumulatif) | Butuh konsistensi |

Kelemahan jujur: harga tidak bisa lebih murah dari official store/flash sale marketplace; margin tipis. Karena itu kompetisi **bukan di harga**, melainkan di **kemudahan keputusan dan kepercayaan**.

## 7. Revenue streams

| Aliran | Fase | Mekanisme | Status |
|---|---|---|---|
| Margin produk (reseller) | 2–3 | Harga jual = harga referensi pasar; HPP dari distributor | **[ASUMSI]** margin 22–28%, perlu price list resmi |
| Komisi affiliate | 1 (dan seterusnya untuk SKU tanpa stok) | Link ke official store di marketplace | **[FAKTA]** komisi Shopee bervariasi per produk/seller ([dealls](https://dealls.com/pengembangan-karir/cara-menggunakan-shopee-affiliate-bagi-pemula)); cek dashboard |
| Bundle & rutinitas | 2–3 | Menaikkan AOV (diskon 10% dari margin) | Fitur sudah ada di MVP |
| Co-marketing / sampling berbayar | 3 | Brand/distributor membayar slot kampanye ke basis pelanggan | Butuh traffic ≥ puluhan ribu/bulan |

## 8. Cost structure (ringkas; detail di dokumen 07)

- Variabel per order: HPP (±72–78% harga), payment gateway (±1,6–2%), subsidi ongkir, packaging, komisi affiliate, cadangan retur.
- Tetap per bulan (rencana lean): konten & iklan Rp1,5–4 jt, CS Rp0–2,5 jt, tech & AI Rp0,4–1 jt, lain-lain Rp0,3–0,75 jt.
- Modal awal: Rp21–56 jt tergantung skenario (stok awal adalah komponen terbesar).

## 9. SWOT

| **Strengths** | **Weaknesses** |
|---|---|
| Fokus & kurasi jelas; AI rekomendasi + budget; MVP sudah berfungsi; biaya teknologi rendah; brand Paragon sudah dikenal & dipercaya | Belum ada kerja sama resmi; margin tipis; tidak bisa bersaing harga dengan official store/flash sale; brand baru tanpa traffic |
| **Opportunities** | **Threats** |
| Pengguna skincare muda terus bertambah; konten edukasi TikTok efektif; tren rutinitas sederhana & produk lokal halal; potensi menjadi mitra digital/affiliate resmi | Official store & marketplace (promo besar, gratis ongkir); kebijakan harga/MAP dari prinsipal; produk palsu di pasar menurunkan kepercayaan kanal non-resmi; perubahan algoritma media sosial; regulasi klaim kosmetik & data pribadi |

## 10. Competitor analysis

> Berdasarkan pengamatan umum model bisnis; angka spesifik kompetitor tidak kami cantumkan karena belum diverifikasi.

| Kompetitor | Tipe | Kekuatan | Celah yang diisi SKINSPACE |
|---|---|---|---|
| Official store brand Paragon di Shopee/Tokopedia/TikTok Shop | Kanal resmi per brand | Harga & promo terbaik, keaslian terjamin, gratis ongkir marketplace | Tidak lintas brand; tidak ada rekomendasi rutinitas personal berbasis budget |
| Marketplace umum (Shopee, Tokopedia, Lazada) | Marketplace | Traffic & logistik masif | Terlalu banyak pilihan, risiko penjual tidak resmi |
| Sociolla | Beauty e-commerce multi-brand + review (Female Daily dalam satu ekosistem) | Kurasi & ulasan | Multi-brand sangat luas; SKINSPACE fokus satu ekosistem halal lokal + budget-first |
| Watsons / Guardian (online & offline) | Health & beauty retail | Jaringan toko, member program | Rekomendasi personal terbatas |
| Toko kosmetik lokal / reseller IG | Retail kecil | Dekat dengan konsumen | Konsistensi info & keaslian bervariasi |

## 11. Market positioning

```
                Personalisasi tinggi
                        │
         SKINSPACE ●    │
                        │        ● Sociolla (kurasi + review)
 Fokus satu ────────────┼──────────────────── Multi-brand luas
 ekosistem              │
   ● Official store     │        ● Marketplace umum
     per brand          │
                Personalisasi rendah
```

Pernyataan positioning: *"Untuk Gen Z yang bingung memulai atau menyempurnakan skincare, SKINSPACE adalah tempat belanja produk ParagonCorp yang menyusunkan rutinitas paling pas untuk kulit dan budgetmu dalam 2 menit — dengan produk asli dan info yang jujur."*

## 12. Aspek legal & kepatuhan (wajib sebelum operasional)

| Item | Keterangan | Status |
|---|---|---|
| Badan usaha & NIB (OSS) | PT perorangan/CV; pilih KBLI perdagangan eceran melalui internet yang sesuai (konfirmasi kode di OSS) | To do |
| NPWP & pajak | PPh Final UMKM 0,5% omzet bila memenuhi syarat (PP 55/2022) — konsultasikan dengan konsultan pajak | To do |
| Produk | Hanya jual produk bersegel asli dengan notifikasi BPOM; **dilarang** share-in-jar/repack | Kebijakan |
| Klaim pemasaran | Tidak boleh klaim medis ("menyembuhkan jerawat"); gunakan klaim yang tertera pada produk | Diterapkan di AI & konten |
| Sertifikasi halal | Status halal per produk dicek di kemasan/BPJPH; kewajiban halal kosmetik berlaku bertahap — verifikasi jadwal terbaru | Data per produk: to do |
| Data pribadi | UU PDP No. 27/2022: kebijakan privasi, consent, keamanan data profil kulit | Kebijakan privasi: to do |
| PSE Lingkup Privat | Pendaftaran Penyelenggara Sistem Elektronik bila website menjadi platform transaksi | To do |
| Merek "SKINSPACE" | Cek & daftarkan di PDKI (DJKI) | To do |
| Penggunaan nama/logo brand | Gunakan nama produk secara deskriptif; logo/foto resmi hanya dengan izin; tulis "SKINSPACE bukan situs resmi ParagonCorp" | Diterapkan di footer MVP |
