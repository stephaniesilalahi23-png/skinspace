# 04 — AI System Architecture

## 1. Prinsip desain

1. **Grounded**: AI hanya memakai database produk terverifikasi SKINSPACE; tidak boleh mengarang produk, harga, atau kandungan.
2. **Explainable**: setiap rekomendasi menampilkan skor kecocokan dan alasannya ("cocok untuk kulit kombinasi, menargetkan jerawat").
3. **Murah & bertahap**: fitur rekomendasi berjalan *rule-based* di browser (biaya Rp0 per pengguna). LLM hanya untuk percakapan bebas (chatbot).
4. **Aman**: tidak mendiagnosis, tidak klaim menyembuhkan; deteksi *red flag* → arahkan ke dokter kulit.

## 2. Arsitektur

```mermaid
flowchart LR
  subgraph Browser [Website SKINSPACE]
    Q[AI Skin Quiz<br/>8 pertanyaan] --> ENG
    CH[AI Chat UI] -->|mode lokal| AST
    ENG[Recommendation Engine<br/>js/ai.js]
    AST[Assistant lokal<br/>intent + retrieval]
  end
  DB[(Katalog terverifikasi<br/>products + labels)] --> ENG
  DB --> AST
  CH -->|mode produksi| API[/api/chat<br/>serverless/]
  API --> LLM[Claude API<br/>system prompt + katalog ter-cache]
  DB --> API
  ENG --> OUT[Rutinitas AM/PM, total vs budget,<br/>alternatif, peringatan]
  API --> OUT2[Jawaban + PRODUCTS: id valid]
  OUT --> CART[Keranjang & checkout]
  OUT2 --> CART
  ENG --> LOG[(Event log: quiz_answers,<br/>reco_shown, add_to_cart)]
```

## 3. Fitur & algoritma

### A. AI Skin Recommendation (`recommend(profile)`)
Input profil: gender, jenis kulit, sensitif (ya/tidak), 1–3 kebutuhan (+ perlindungan UV otomatis), budget, tingkat rutinitas (3/5/6 langkah), tekstur, catatan bebas.
Proses: filter produk yang bisa dibeli → skor tiap produk (B) → pilih kombinasi per langkah dalam budget (C) → susun AM/PM (D) → catatan & peringatan.

### B. AI Product Matching (`scoreProduct`) — skor 0–100

| Sinyal | Bobot |
|---|---|
| Jenis kulit cocok | +35 (kombinasi ↔ berminyak/normal: +20) |
| Kebutuhan cocok | +22 per kebutuhan (maks. +40) |
| Kulit sensitif & produk diposisikan untuk sensitif | +15 |
| Kulit sensitif & bahan aktif kuat (eksfolian, retinol) | −30 + peringatan |
| Gender pria & produk pria | +8 (perempuan & produk khusus pria: −15) |
| Preferensi tekstur cocok | +5 |
| Kandungan terverifikasi | +2 |

Produk dengan skor < 25 tidak direkomendasikan.

### C. AI Budget Matching (`fitBudget`)
Optimasi kombinatorial kecil: maks. 3 kandidat teratas per langkah × ≤ 6 langkah (≤ 729 kombinasi, < 5 ms). Objektif = total skor + 25 × jumlah langkah terisi; langkah non-esensial boleh dilewati (penalti −10), **pembersih & sunscreen tidak boleh dilewati**. Jika budget tidak cukup, sistem menjelaskan langkah yang terlewat dan prioritasnya.

Contoh nyata dari MVP (kulit kombinasi, jerawat + kusam, budget Rp150 rb, rutinitas standar): Emina Bright Stuff Face Wash + Emina Bright Stuff Toner + Emina Ms. Pimple Moisturizing Gel + Wardah UV Shield Essential Gel = **Rp142.500**; serum dilewati dengan penjelasan.

### D. AI Skincare Routine Builder (`buildRoutine`)
Urutan baku: pembersih → toner → eksfoliasi → serum → pelembap → sunscreen. Sunscreen hanya pagi; eksfolian hanya malam, 2–3×/minggu; peringatan bila retinol + AHA/PHA dipakai bersamaan.

### E. AI Product Assistant
- **Mode lokal (MVP, gratis)**: deteksi intent (sapaan, pengiriman, retur, halal, cara pakai, perbandingan, pencarian kebutuhan), retrieval produk berbasis token, tabel perbandingan, filter budget ("di bawah 100rb"), dan *guardrail* red flag.
- **Mode produksi (LLM)**: [`mvp/api/chat.js`](../mvp/api/chat.js) — Claude API (`claude-opus-5-5`, effort `low` untuk chat cepat & hemat), seluruh katalog (±50 SKU) dimasukkan ke system prompt dan di-*cache* (prompt caching) sehingga biaya per pertanyaan rendah; *server-side refusal fallback* aktif; model wajib menutup jawaban dengan `PRODUCTS: id1, id2` dan server hanya meneruskan id yang benar-benar ada di katalog (mencegah halusinasi produk). Bila API gagal, UI otomatis kembali ke mode lokal.
- Untuk menekan biaya lebih jauh, model dapat diganti via env `SKINSPACE_MODEL` (keputusan bisnis; ukur kualitas jawaban dulu dengan set pertanyaan uji).

## 4. Guardrail keamanan & medis

| Risiko | Kontrol |
|---|---|
| Diagnosis / klaim menyembuhkan | System prompt melarang; teks UI "bukan saran medis" di quiz, hasil, chat, checkout |
| Kondisi serius (bernanah, kistik, eksim, rosacea, alergi berat, hamil/menyusui, obat resep seperti tretinoin/isotretinoin) | Deteksi kata kunci → pesan konsultasi dokter kulit (Sp.DVE); hanya produk lembut yang ditampilkan |
| Bahan aktif pada kulit sensitif | Skor dikurangi + peringatan patch test |
| Halusinasi produk/harga | Retrieval dari katalog; id produk divalidasi server; produk tanpa harga = "sedang diverifikasi" |
| Prompt injection lewat chat | Riwayat dibatasi 12 giliran & 2.000 karakter/pesan; model tidak punya tools/akses data pelanggan |
| Data pribadi (profil kulit) | Disimpan dengan consent; tidak dikirim ke LLM kecuali isi pesan; kebijakan privasi sesuai UU PDP |

## 5. Data & peningkatan bertahap

| Tahap | Peningkatan | Data yang dibutuhkan |
|---|---|---|
| MVP (sekarang) | Rule-based + chat lokal | Katalog terverifikasi |
| Bulan 2–4 | LLM chat (Claude) aktif; logging quiz → order | Event log |
| Bulan 4–8 | Kalibrasi bobot skor dari data konversi & komplain ("tidak cocok") | ≥ 500 order dengan profil |
| Bulan 8+ | Re-order reminder (perkiraan produk habis), rekomendasi "yang dibeli bersama" | Riwayat pembelian |
| Opsional | Analisis foto kulit — **tidak direkomendasikan** di tahap awal (risiko klaim medis, privasi, biaya) | – |

## 6. Metrik AI

- Quiz completion rate (target ≥ 60%), reco → add-to-cart (target ≥ 25%), reco → order (target ≥ 8%).
- % jawaban chat yang dieskalasi ke CS; % komplain "tidak cocok" per produk yang direkomendasikan.
- Uji regresi: 30 pertanyaan standar (termasuk kasus red flag) dijalankan setiap kali prompt/katalog berubah.
