// Ekspor katalog (data/catalog.js) ke JSON (untuk /api/chat & seed DB), CSV, dan tabel Markdown (untuk dokumen).
// Pakai: node scripts/export-catalog.mjs
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data/catalog.js"), "utf8"), sandbox);
const D = sandbox.window.SKINSPACE_DATA;

fs.writeFileSync(path.join(root, "data/catalog.json"), JSON.stringify(D, null, 2));

const cols = ["id", "brand", "name", "category", "fn", "keyIngredients", "ingredientsVerified", "skinTypes", "concerns", "price", "priceMin", "priceMax", "priceStatus", "priceOfficial", "priceSource", "sourceUrl"];
const cell = v => '"' + String(Array.isArray(v) ? v.join("; ") : v ?? "").replace(/"/g, '""') + '"';
fs.writeFileSync(path.join(root, "data/catalog.csv"), [cols.join(","), ...D.products.map(p => cols.map(c => cell(p[c])).join(","))].join("\n"));

const rp = n => (n == null ? "–" : "Rp" + n.toLocaleString("id-ID"));
const brand = id => D.brands.find(b => b.id === id).name;
let md = "";
for (const c of D.categories) {
  const list = D.products.filter(p => p.category === c.id);
  md += `\n### ${c.name} (${list.length})\n\n| Produk | Brand | Fungsi utama | Kandungan utama (sumber) | Jenis kulit | Harga referensi | Status data | Sumber |\n|---|---|---|---|---|---|---|---|\n`;
  for (const p of list) {
    const ing = p.keyIngredients.length ? p.keyIngredients.join(", ") + (p.ingredientsVerified ? "" : " ⚠️") : "perlu verifikasi";
    const price = p.priceStatus === "indikatif" ? (p.priceMin !== p.priceMax ? `${rp(p.priceMin)}–${rp(p.priceMax)}` : rp(p.price)) : "perlu verifikasi";
    md += `| ${p.name} | ${brand(p.brand)} | ${p.fn} | ${ing} | ${p.skinTypes.map(s => D.labels.skinTypes[s]).join(", ")} | ${price} | ${p.priceOfficial ? "harga resmi brand" : p.priceStatus === "indikatif" ? "harga indikatif" : "**verifikasi**"} | [link](${p.sourceUrl}) |\n`;
  }
}
fs.writeFileSync(path.join(root, "data/catalog-table.md"), md);
console.log(`OK: ${D.products.length} produk, ${D.products.filter(p => p.purchasable).length} siap jual`);
