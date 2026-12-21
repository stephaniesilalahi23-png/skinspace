/*
 * SKINSPACE AI Engine (MVP, berjalan di browser tanpa API key).
 *
 * A. Skin Recommendation  -> recommend()
 * B. Product Matching     -> scoreProduct()
 * C. Budget Matching      -> fitBudget()
 * D. Routine Builder      -> buildRoutine()
 * E. Product Assistant    -> assistant.reply()  (retrieval + intent; di produksi diganti LLM via /api/chat)
 *
 * Prinsip: deterministik, bisa dijelaskan (explainable), hanya memakai data katalog terverifikasi,
 * TIDAK memberi diagnosis medis.
 */
(function () {
  const D = window.SKINSPACE_DATA;
  const byId = Object.fromEntries(D.products.map(p => [p.id, p]));
  const fmt = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
  const all = () => (window.Store ? window.Store.products() : D.products);
  const ch = () => (window.Store && window.Store.CONFIG.chat && window.Store.CONFIG.chat.name) || 'WhatsApp';

  // Kata kunci yang memicu peringatan medis (red flags).
  const RED_FLAGS = ['nanah', 'bernanah', 'berdarah', 'infeksi', 'jerawat batu', 'kistik', 'nodul', 'eksim', 'eczema', 'psoriasis', 'dermatitis',
    'alergi parah', 'bengkak', 'melepuh', 'luka', 'flek tiba-tiba', 'tahi lalat berubah', 'hamil', 'menyusui', 'obat dokter', 'tretinoin', 'isotretinoin', 'rosacea', 'gatal parah', 'sakit'];
  const MEDICAL_NOTE = 'SKINSPACE bukan layanan medis dan tidak memberi diagnosis. Untuk kondisi seperti jerawat meradang/bernanah, iritasi berat, alergi, ' +
    'eksim, kehamilan, atau sedang memakai obat dari dokter, konsultasikan dulu ke dokter kulit (Sp.KK/Sp.DVE) sebelum memakai produk baru.';

  const STEP_ORDER = ['cleanse', 'tone', 'exfoliate', 'treat', 'moisturize', 'protect'];
  const STEP_LABEL = { cleanse: 'Pembersih', tone: 'Toner', exfoliate: 'Eksfoliasi', treat: 'Serum', moisturize: 'Pelembap', protect: 'Sunscreen', lip: 'Lip care', body: 'Body care' };
  const ROUTINE_LEVEL = {
    basic: ['cleanse', 'moisturize', 'protect'],
    standard: ['cleanse', 'tone', 'treat', 'moisturize', 'protect'],
    complete: ['cleanse', 'tone', 'exfoliate', 'treat', 'moisturize', 'protect']
  };

  function detectRedFlags(text) {
    const t = (text || '').toLowerCase();
    return RED_FLAGS.filter(k => t.includes(k));
  }

  /** B. Product Matching: skor 0..100 + alasan. */
  function scoreProduct(p, profile) {
    let score = 0; const why = [];
    if (p.skinTypes.includes(profile.skinType)) { score += 35; why.push('cocok untuk kulit ' + D.labels.skinTypes[profile.skinType].toLowerCase()); }
    else if (profile.skinType === 'combination' && (p.skinTypes.includes('oily') || p.skinTypes.includes('normal'))) { score += 20; }
    const hits = (profile.concerns || []).filter(c => p.concerns.includes(c));
    if (hits.length) { score += Math.min(40, hits.length * 22); why.push('menargetkan ' + hits.map(c => D.labels.concerns[c].toLowerCase()).join(' & ')); }
    if (profile.sensitive) {
      if (p.skinTypes.includes('sensitive')) { score += 15; why.push('diposisikan untuk kulit sensitif'); }
      if (p.step === 'exfoliate' || /retinol/i.test(p.name)) { score -= 30; why.push('⚠ bahan aktif kuat — mulai perlahan / hindari dulu'); }
    }
    if (profile.gender === 'men' && p.gender === 'men') { score += 8; why.push('diformulasikan untuk pria'); }
    if (profile.gender === 'women' && p.gender === 'men') score -= 15;
    if (profile.preferBrands && profile.preferBrands.length && profile.preferBrands.includes(p.brand)) { score += 6; }
    if (profile.texture === 'light' && /gel|essence|water|fresh|light/i.test(p.name)) { score += 5; why.push('tekstur ringan'); }
    if (profile.texture === 'rich' && /cream|oil|revive/i.test(p.name)) { score += 5; why.push('tekstur lebih kaya'); }
    if (p.ingredientsVerified) score += 2;
    return { score: Math.max(0, Math.min(100, score)), why };
  }

  /** C. Budget Matching: pilih kombinasi 1 produk/step yang memaksimalkan skor di bawah budget. */
  function fitBudget(candidatesByStep, steps, budget) {
    // brute force kecil (maks 3 kandidat/step, 6 step = 729 kombinasi)
    let best = null;
    const lists = steps.map(s => (candidatesByStep[s] || []).slice(0, 3));
    function rec(i, chosen, cost, score) {
      if (cost > budget) return;
      if (i === lists.length) {
        const filled = chosen.filter(Boolean).length;
        const val = score + filled * 25; // prioritaskan rutinitas lengkap
        if (!best || val > best.val || (val === best.val && cost < best.cost)) best = { val, cost, items: chosen.slice() };
        return;
      }
      const list = lists[i];
      if (!list.length) return rec(i + 1, [...chosen, null], cost, score);
      list.forEach(c => rec(i + 1, [...chosen, c], cost + c.p.price, score + c.score));
      // boleh lewati step non-esensial bila budget sempit
      if (!['cleanse', 'protect'].includes(steps[i])) rec(i + 1, [...chosen, null], cost, score - 10);
    }
    rec(0, [], 0, 0);
    return best;
  }

  /** A. Skin Recommendation (menggabungkan B, C, D). */
  function recommend(profile) {
    const flags = detectRedFlags(profile.notes);
    const level = profile.routine || 'standard';
    const steps = ROUTINE_LEVEL[level];
    const pool = all().filter(p => p.purchasable);
    const byStep = {};
    pool.forEach(p => {
      const s = scoreProduct(p, profile);
      if (s.score < 25) return;
      (byStep[p.step] = byStep[p.step] || []).push({ p, score: s.score, why: s.why });
    });
    Object.values(byStep).forEach(arr => arr.sort((a, b) => b.score - a.score || a.p.price - b.p.price));

    const budget = profile.budget || 150000;
    const best = fitBudget(byStep, steps, budget);
    const routineItems = [];
    if (best) best.items.forEach((c, i) => { if (c) routineItems.push({ step: steps[i], ...c }); });

    // Alternatif per kategori (top 3 selain yang terpilih) untuk fitur compare
    const chosenIds = new Set(routineItems.map(r => r.p.id));
    const alternatives = {};
    steps.forEach(s => { alternatives[s] = (byStep[s] || []).filter(c => !chosenIds.has(c.p.id)).slice(0, 3); });

    const total = routineItems.reduce((a, r) => a + r.p.price, 0);
    const missing = steps.filter(s => !routineItems.find(r => r.step === s));
    const notes = [];
    if (missing.length) notes.push('Budget belum cukup untuk langkah: ' + missing.map(s => STEP_LABEL[s]).join(', ') + '. Prioritas: pembersih, pelembap, sunscreen.');
    if (!routineItems.find(r => r.step === 'protect')) notes.push('Sunscreen adalah langkah paling penting di pagi hari — pertimbangkan menaikkan budget sedikit.');
    if (profile.sensitive) notes.push('Kulit sensitif: perkenalkan 1 produk baru per minggu dan lakukan patch test di belakang telinga/lengan dalam 24–48 jam.');

    return {
      profile, level, steps, items: routineItems, alternatives, total, budget,
      withinBudget: total <= budget, notes, redFlags: flags, medicalNote: MEDICAL_NOTE,
      routine: buildRoutine(routineItems.map(r => r.p))
    };
  }

  /** D. Routine Builder: susun AM/PM dari daftar produk. */
  function buildRoutine(products) {
    const am = [], pm = [];
    const sorted = products.slice().sort((a, b) => STEP_ORDER.indexOf(a.step) - STEP_ORDER.indexOf(b.step));
    sorted.forEach(p => {
      if (p.time.includes('AM') && p.step !== 'exfoliate') am.push(p);
      if (p.time.includes('PM') && p.step !== 'protect') pm.push(p);
    });
    const tips = [];
    if (sorted.some(p => p.step === 'exfoliate')) tips.push('Eksfoliasi cukup 2–3 malam per minggu; malam lainnya lewati langkah ini.');
    if (sorted.some(p => /retinol/i.test(p.name)) && sorted.some(p => p.step === 'exfoliate')) tips.push('Jangan pakai retinol dan eksfolian AHA/PHA di malam yang sama.');
    if (!sorted.some(p => p.step === 'protect')) tips.push('Tambahkan sunscreen di pagi hari.');
    return { am, pm, tips, stepLabel: STEP_LABEL };
  }

  /* ---------------- E. AI Product Assistant ---------------- */
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const tokenize = s => norm(s).replace(/[^a-z0-9% ]/g, ' ').split(/\s+/).filter(w => w.length > 2);
  const STOP = new Set(['yang', 'untuk', 'dan', 'apa', 'ini', 'itu', 'dengan', 'bisa', 'aku', 'saya', 'kak', 'mau', 'cocok', 'produk', 'gimana', 'bagaimana', 'berapa', 'harga', 'dong', 'nya', 'kulit', 'wajah', 'muka', 'skincare', 'buat', 'pakai', 'yg', 'kah', 'tolong', 'rekomendasi', 'beda', 'bedanya', 'antara', 'atau', 'vs', 'cara', 'kandungan', 'bahan', 'fungsi', 'manfaat']);

  const CONCERN_WORDS = {
    acne: ['jerawat', 'acne', 'pimple', 'breakout', 'beruntusan'], dull: ['kusam', 'cerah', 'glow', 'bright', 'mencerahkan'],
    dark_spot: ['noda', 'flek', 'bekas jerawat', 'dark spot', 'pih'], dehydrated: ['kering', 'dehidrasi', 'lembap', 'hydrat', 'kusam kering'],
    barrier: ['barrier', 'iritasi', 'kemerahan', 'merah', 'perih'], aging: ['kerutan', 'aging', 'garis halus', 'penuaan', 'retinol'],
    oil_control: ['minyak', 'berminyak', 'oily', 'mengkilap'], pores: ['pori', 'komedo', 'blackhead', 'whitehead'], sun: ['sunscreen', 'sunblock', 'spf', 'matahari', 'uv', 'tabir surya']
  };
  const CAT_WORDS = { cleanser: ['sabun', 'face wash', 'facial wash', 'cleanser', 'pembersih', 'micellar', 'foam'], toner: ['toner'], exfoliant: ['eksfoliasi', 'exfoliat', 'aha', 'pha', 'bha', 'scrub'], serum: ['serum', 'ampoule', 'essence'], moisturizer: ['pelembap', 'pelembab', 'moisturizer', 'krim', 'cream', 'gel'], sunscreen: ['sunscreen', 'sunblock', 'spf', 'tabir surya'], lip: ['bibir', 'lip'], body: ['badan', 'body', 'tubuh'] };
  const SKIN_WORDS = { oily: ['berminyak', 'oily'], dry: ['kering', 'dry'], combination: ['kombinasi', 'combination'], sensitive: ['sensitif', 'sensitive'], normal: ['normal'] };

  function findProducts(q) {
    const qn = norm(q);
    const toks = tokenize(q).filter(t => !STOP.has(t));
    const scored = all().map(p => {
      const hay = norm(p.name + ' ' + p.brand + ' ' + p.keyIngredients.join(' '));
      let s = 0;
      toks.forEach(t => { if (hay.includes(t)) s += t.length > 4 ? 3 : 2; });
      if (qn.includes(norm(p.name))) s += 20;
      return { p, s };
    }).filter(x => x.s >= 4).sort((a, b) => b.s - a.s);
    if (!scored.length) return [];
    const top = scored[0].s;
    return scored.filter(x => x.s >= top * 0.8).map(x => x.p);
  }
  const pick = (map, qn) => Object.keys(map).filter(k => map[k].some(w => qn.includes(w)));

  function productCard(p) {
    const ing = p.keyIngredients.length ? p.keyIngredients.join(', ') + (p.ingredientsVerified ? '' : ' *(perlu verifikasi kemasan)*') : 'belum tersedia di data terverifikasi kami';
    const price = p.purchasable ? fmt(p.price) + ' (harga referensi indikatif)' : 'sedang diverifikasi';
    return `**${p.name}**\n• Fungsi: ${p.fn}\n• Kandungan utama: ${ing}\n• Cocok untuk: ${p.skinTypes.map(s => D.labels.skinTypes[s]).join(', ')}\n• Cara pakai (umum): ${p.usage}\n• Harga: ${price}`;
  }

  const assistant = {
    greeting: 'Hai! Aku **SKINSPACE Assistant** 🤍 Aku bisa bantu jelaskan fungsi, kandungan, cara pakai, dan bandingkan produk dari brand ParagonCorp (Wardah, Emina, Kahf, LABORÉ, Crystallure). Coba tanya: *"sunscreen untuk kulit berminyak"*, *"bedanya Emina Ms. Pimple face wash vs Kahf Oil and Acne Care"*, atau *"cara pakai exfoliating toner"*.',
    reply(q) {
      const qn = norm(q);
      const flags = detectRedFlags(q);
      const out = { text: '', products: [] };
      if (flags.length) {
        out.text = '⚠️ ' + MEDICAL_NOTE + '\n\nYang bisa aku bantu: info umum produk yang lembut untuk kulit (misalnya pembersih & pelembap untuk kulit sensitif) — tetap setelah berkonsultasi dengan dokter ya.';
        out.products = all().filter(p => p.purchasable && p.skinTypes.includes('sensitive') && ['cleanse', 'moisturize'].includes(p.step)).slice(0, 3);
        return out;
      }
      if (/^(hai|halo|hi|hello|pagi|siang|malam)\b/.test(qn)) { out.text = this.greeting; return out; }
      if (/(ongkir|pengiriman|kirim|resi|lacak|tracking|cara (pesan|beli|order)|pesan di mana|bayar)/.test(qn)) { out.text = (window.SKINSPACE_SHOP || {}).mode === 'affiliate' ? 'Pembelian dilakukan di toko resmi lewat tombol **Beli**, jadi ongkir, pengiriman, dan resi mengikuti toko tersebut.' : 'Cara pesan: masukkan produk ke keranjang → **Checkout** → pesan pesananmu disiapkan otomatis untuk dikirim ke ' + ch() + ' kami. Admin cek ongkir ke alamatmu dan mengirim total tagihan. Setelah kamu bayar, produk dibelikan di official store brand dan dikirim **langsung ke alamatmu** (biasanya 2–5 hari). Nomor resi dikirim lewat ' + ch() + '.'; return out; }
      if (/(retur|refund|komplain|rusak|palsu|asli|original)/.test(qn)) { out.text = 'Semua produk SKINSPACE berasal dari jalur resmi ParagonCorp / official store brand. Jika produk rusak/salah kirim: laporkan maks. 2×24 jam setelah diterima dengan **video unboxing** lewat ' + ch() + ' kami (atau menu Lacak Pesanan → Ajukan Komplain); admin meneruskan klaimnya ke official store tempat produk dibeli. Produk yang sudah dibuka karena tidak cocok tidak dapat diretur, tetapi tim kami akan bantu rekomendasikan alternatif.'; return out; }
      if (/(halal)/.test(qn)) { out.text = 'ParagonCorp dikenal sebagai pionir kosmetik halal di Indonesia (Wardah). Status sertifikat halal per produk sebaiknya dicek di kemasan atau situs BPJPH/halal MUI — kami sedang melengkapi nomor sertifikat per produk di katalog.'; return out; }
      if (/(cara pakai|urutan|pemakaian|rutinitas|routine|step)/.test(qn) && !findProducts(q).length) {
        out.text = 'Urutan skincare dasar:\n**Pagi:** Pembersih → Toner (opsional) → Serum → Pelembap → **Sunscreen**\n**Malam:** Pembersih → Toner → Eksfoliasi (2–3x/minggu) / Serum → Pelembap\n\nMau aku susunkan sesuai kulit & budget kamu? Buka **AI Skin Quiz** ✨'; return out;
      }

      const found = findProducts(q);
      const isCompare = /(beda|banding|compare| vs |atau|lebih bagus)/.test(qn);
      // Perbandingan: cari produk terbaik untuk tiap sisi kalimat ("A vs B", "A atau B", "A dengan B")
      const sides = qn.split(/\s(?:vs\.?|versus|atau|dengan|sama|dan)\s/).filter(x => x.trim());
      let pair = null;
      if (isCompare && sides.length >= 2) {
        const a1 = findProducts(sides[0])[0], b1 = findProducts(sides.slice(1).join(' '))[0];
        if (a1 && b1 && a1.id !== b1.id) pair = [a1, b1];
      }
      if (isCompare && !pair && found.length >= 2) pair = found.slice(0, 2);
      if (pair) {
        const [a, b] = pair;
        out.text = `Perbandingan berdasarkan data terverifikasi kami:\n\n| | ${a.name} | ${b.name} |\n|---|---|---|\n| Brand | ${D.brands.find(x => x.id === a.brand).name} | ${D.brands.find(x => x.id === b.brand).name} |\n| Kategori | ${a.category} | ${b.category} |\n| Fungsi | ${a.fn} | ${b.fn} |\n| Kandungan utama | ${a.keyIngredients.join(', ') || '–'} | ${b.keyIngredients.join(', ') || '–'} |\n| Jenis kulit | ${a.skinTypes.map(s => D.labels.skinTypes[s]).join(', ')} | ${b.skinTypes.map(s => D.labels.skinTypes[s]).join(', ')} |\n| Harga ref. | ${a.purchasable ? fmt(a.price) : 'verifikasi'} | ${b.purchasable ? fmt(b.price) : 'verifikasi'} |\n\nPilih berdasarkan jenis kulit & kebutuhan utama kamu. Info kandungan bertanda verifikasi perlu dicek ulang di kemasan.`;
        out.products = [a, b]; return out;
      }
      if (found.length && found.length <= 3) {
        out.text = found.slice(0, 2).map(productCard).join('\n\n');
        out.products = found.slice(0, 3); return out;
      }

      // Pencarian berbasis kebutuhan
      const concerns = pick(CONCERN_WORDS, qn), cats = pick(CAT_WORDS, qn), skins = pick(SKIN_WORDS, qn);
      const men = /(cowok|pria|laki|men\b|kahf)/.test(qn);
      const budgetMatch = qn.match(/(\d+)\s*(rb|ribu|k)\b/);
      const maxPrice = budgetMatch ? parseInt(budgetMatch[1], 10) * 1000 : null;
      if (concerns.length || cats.length || skins.length || maxPrice) {
        let list = all().filter(p => p.purchasable)
          .filter(p => cats.length ? cats.includes(p.category) : !['lip', 'body'].includes(p.category))
          .filter(p => !maxPrice || p.price <= maxPrice)
          .filter(p => !men || p.gender !== 'women');
        list = list.map(p => {
          let s = 0;
          concerns.forEach(c => { if (p.concerns.includes(c)) s += 3; });
          skins.forEach(k => { if (p.skinTypes.includes(k)) s += 2 + (p.skinTypes.length <= 3 ? 1 : 0); });
          if (men && p.gender === 'men') s += 2;
          return { p, s };
        }).filter(x => x.s > 0 || (!concerns.length && !skins.length)).sort((a, b) => b.s - a.s || a.p.price - b.p.price).map(x => x.p).slice(0, 4);
        if (list.length) {
          const desc = [cats.map(c => D.categories.find(x => x.id === c).name).join('/'), skins.map(s => 'kulit ' + D.labels.skinTypes[s].toLowerCase()).join(', '), concerns.map(c => D.labels.concerns[c].toLowerCase()).join(', '), maxPrice ? 'maks ' + fmt(maxPrice) : ''].filter(Boolean).join(' • ');
          out.text = `Berikut pilihan yang paling relevan (${desc}):\n\n` + list.map(p => `• **${p.name}** — ${p.fn}. ${fmt(p.price)}`).join('\n') + '\n\nKlik produk untuk detail, atau ikuti **AI Skin Quiz** untuk rutinitas lengkap sesuai budget.';
          out.products = list; return out;
        }
      }
      out.text = 'Maaf, aku belum menemukan jawaban yang pasti dari data produk terverifikasi kami. Coba sebutkan nama produk, jenis kulit (berminyak/kering/kombinasi/sensitif), atau kebutuhan (jerawat, kusam, sunscreen). Untuk pertanyaan pesanan, hubungi CS kami via ' + ch() + '.';
      return out;
    }
  };

  window.SkinAI = { recommend, scoreProduct, buildRoutine, fitBudget, detectRedFlags, assistant, MEDICAL_NOTE, STEP_LABEL, byId, fmt };
})();
