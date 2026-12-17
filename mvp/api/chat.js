// SKINSPACE AI Product Assistant — endpoint produksi (Vercel / Netlify Functions, Node 18+).
//
// Pola: Retrieval-Augmented Generation sederhana. Seluruh katalog terverifikasi (≈50 SKU, kecil)
// dimasukkan ke system prompt dan di-cache (prompt caching), sehingga model HANYA menjawab dari data katalog.
//
// Setup:
//   npm install @anthropic-ai/sdk
//   Set env ANTHROPIC_API_KEY di dashboard hosting (jangan pernah di frontend).
//   (Lokal: `ant auth login` atau set ANTHROPIC_API_KEY.)
//   Jalankan `node scripts/export-catalog.mjs` agar data/catalog.json ter-update.
//
// Request:  POST /api/chat  { "messages": [{ "role": "user", "content": "..." }, ...] }
// Response: { "text": "...", "productIds": ["wrd-uv-aqua30", ...] }

import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";

const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data/catalog.json"), "utf8"));
const client = new Anthropic(); // membaca ANTHROPIC_API_KEY dari environment

// Ringkas katalog: hanya field yang relevan untuk menjawab.
const catalogText = JSON.stringify(
  catalog.products.map(p => ({
    id: p.id, brand: p.brand, name: p.name, category: p.category, fungsi: p.fn,
    kandungan_utama: p.keyIngredients, kandungan_terverifikasi: p.ingredientsVerified,
    jenis_kulit: p.skinTypes, kebutuhan: p.concerns,
    harga_ref_idr: p.purchasable ? p.price : null, bisa_dibeli: p.purchasable, cara_pakai_umum: p.usage,
  }))
);

// System prompt dibekukan (tidak ada timestamp / nilai yang berubah) supaya cache prefix tetap valid.
const SYSTEM = `Kamu adalah SKINSPACE Assistant, asisten belanja skincare untuk toko online SKINSPACE yang menjual produk brand di bawah ParagonCorp (Wardah, Emina, Kahf, LABORÉ, Crystallure).

Gaya: bahasa Indonesia santai dan ramah untuk Gen Z, ringkas (maks. ±150 kata kecuali diminta membandingkan; gunakan tabel markdown untuk perbandingan).

Aturan data:
- Jawab HANYA berdasarkan KATALOG di bawah. Jangan mengarang produk, harga, kandungan, atau klaim manfaat yang tidak ada di katalog.
- Jika "kandungan_terverifikasi" false, sebut bahwa info kandungan perlu dicek di kemasan.
- Jika harga_ref_idr null, katakan harga sedang diverifikasi.
- Jika pengguna menanyakan produk/brand di luar katalog, katakan dengan jujur bahwa produk itu belum tersedia di SKINSPACE.
- Harga adalah harga referensi indikatif, bisa berubah saat checkout.

Aturan keamanan (wajib):
- Kamu bukan dokter. Jangan mendiagnosis, jangan menyebut produk dapat "menyembuhkan" atau "mengobati" penyakit kulit.
- Untuk jerawat meradang/bernanah/kistik, iritasi berat, alergi, eksim, rosacea, kehamilan/menyusui, atau pengguna obat resep (mis. tretinoin/isotretinoin): sarankan konsultasi ke dokter kulit (Sp.DVE) sebelum mencoba produk baru, dan hanya beri info umum produk yang lembut.
- Selalu ingatkan patch test untuk bahan aktif (AHA/PHA, salicylic acid, retinol).

Format: setelah jawaban, jika kamu merekomendasikan atau membahas produk, tambahkan baris terakhir persis seperti: PRODUCTS: id1, id2 (maks. 4 id dari katalog). Jika tidak ada, jangan tambahkan baris itu.

KATALOG (JSON):
${catalogText}`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  // Validasi input sederhana: hanya role user/assistant berupa teks, batasi panjang & jumlah giliran.
  const clean = messages
    .filter(m => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!clean.length || clean[clean.length - 1].role !== "user") return res.status(400).json({ error: "Pesan terakhir harus dari user" });

  try {
    const response = await client.beta.messages.create({
      model: process.env.SKINSPACE_MODEL || "claude-opus-5-5",
      max_tokens: 2000,
      output_config: { effort: "low" }, // chat ringan: effort rendah = lebih cepat & hemat
      cache_control: { type: "ephemeral" }, // cache system prompt + katalog
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // bila model menolak (refusal), API mencoba model cadangan otomatis
      system: SYSTEM,
      messages: clean,
    });

    if (response.stop_reason === "refusal") {
      return res.status(200).json({ text: "Maaf, aku tidak bisa membantu pertanyaan itu. Untuk masalah kulit yang serius, konsultasikan ke dokter kulit ya.", productIds: [] });
    }
    const text = response.content.filter(b => b.type === "text").map(b => b.text).join("\n").trim();
    const match = text.match(/\n?PRODUCTS:\s*(.+)\s*$/);
    const validIds = new Set(catalog.products.map(p => p.id));
    const productIds = match ? match[1].split(",").map(s => s.trim()).filter(id => validIds.has(id)).slice(0, 4) : [];
    return res.status(200).json({ text: match ? text.slice(0, match.index).trim() : text, productIds });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "Sedang ramai, coba lagi sebentar." });
    if (error instanceof Anthropic.APIError) return res.status(502).json({ error: `AI error ${error.status}` });
    return res.status(500).json({ error: "Internal error" });
  }
}
