/* SKINSPACE MVP — router & halaman customer. */
(function () {
  const D = window.SKINSPACE_DATA, AI = window.SkinAI, S = window.Store;
  const DROP = S.CONFIG.mode === 'dropship', SHOP = S.CONFIG.shop;
  const CH = S.CONFIG.chat.name, IGM = S.CONFIG.chat.channel === 'instagram';
  /** Salin teks secara sinkron (harus sebelum membuka tab DM, saat halaman masih fokus). */
  function copyNow(t) {
    try {
      const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length); const ok = document.execCommand('copy'); ta.remove(); if (ok) return true;
    } catch (e) { /* lanjut ke Clipboard API */ }
    try { navigator.clipboard.writeText(t); return true; } catch (e) { return false; }
  }
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const app = $('#app');
  const fmt = AI.fmt;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brandOf = id => D.brands.find(b => b.id === id) || { name: id, color: '#999' };
  const catName = id => (D.categories.find(c => c.id === id) || {}).name || id;
  const dateFmt = t => new Date(t).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }
  window.toast = toast;

  // Markdown mini untuk chat (bold, italic, tabel, baris baru)
  function md(text) {
    const lines = esc(text).split('\n'); let html = ''; let i = 0;
    const inline = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
    while (i < lines.length) {
      if (lines[i].trim().startsWith('|')) {
        const rows = []; while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i]); i++; }
        const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim()));
        html += '<div class="table-wrap"><table><thead><tr>' + cells(rows[0]).map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>' +
          rows.slice(2).map(r => '<tr>' + cells(r).map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
      } else { html += inline(lines[i]) + '\n'; i++; }
    }
    return html.trim();
  }

  function thumb(p, big) {
    const b = brandOf(p.brand);
    const short = b.name.toUpperCase();
    const art = p.image
      ? `<img class="p-img" src="${esc(p.image)}" alt="${esc(p.name)} (ilustrasi kemasan)" loading="lazy" width="800" height="800">`
      : `<span class="cap"></span><div class="bottle" style="${big ? 'font-size:13px' : ''}">${esc(short)}<br><span style="font-weight:500;opacity:.7">${esc(catName(p.category))}</span></div>`;
    return `<div class="p-thumb${p.image ? ' has-img' : ''}" style="background:linear-gradient(160deg, ${b.color}22, ${b.color}55)">
      ${art}
      <span class="tag">${p.bestSeller ? '<span class="pill best">★ Best Seller</span>' : p.purchasable ? (p.ingredientsVerified ? '<span class="pill ok">info terverifikasi</span>' : '') : '<span class="pill grey">cek harga di toko</span>'}</span></div>`;
  }

  /** Tombol beli. Dropship: masuk keranjang SKINSPACE. Affiliate: ke official store (pembelian terjadi di sana). */
  function buyBtn(p, size = '') {
    if (DROP) {
      if (p.purchasable) return `<button class="btn ${size} primary" data-add="${p.id}">+ Keranjang</button>`;
      const l = S.contactLink(`Halo ${SHOP.shopName}, saya mau tanya harga ${p.name}`);
      return l ? `<a class="btn ${size} ghost" href="${esc(l)}" target="_blank" rel="noopener">Tanya harga via ${S.CONFIG.chat.short}</a>` : '';
    }
    return `<a class="btn ${size} primary" href="${esc(p.buyUrl)}" target="_blank" rel="noopener sponsored" data-buy="${p.id}">Beli di ${esc(p.buyStore)} ↗</a>`;
  }

  function productCard(p, extra = '') {
    return `<div class="card p-card">
      <a href="#/product/${p.id}" style="text-decoration:none">${thumb(p)}</a>
      <div class="small muted">${esc(brandOf(p.brand).name)} · ${esc(catName(p.category))}</div>
      <a class="p-name" href="#/product/${p.id}" style="text-decoration:none">${esc(p.name)}</a>
      <div>${p.purchasable ? `<span class="price">${fmt(p.price)}</span> <span class="price-note">harga ref.</span>` : '<span class="muted small">Cek harga di toko</span>'}</div>
      <div class="row">
        ${buyBtn(p, 'sm')}
        <button class="btn sm ghost" data-compare="${p.id}">${S.state.compare.includes(p.id) ? '✓ Dibandingkan' : '⇄ Bandingkan'}</button>
      </div>${extra}</div>`;
  }

  // Delegasi event global (add to cart, compare)
  document.addEventListener('click', e => {
    const buy = e.target.closest('[data-buy]');
    if (buy) S.trackClick(buy.dataset.buy);
    const add = e.target.closest('[data-add]');
    if (add) { const r = S.addToCart(add.dataset.add); toast(r === true ? 'Ditambahkan ke keranjang' : r === 'stock' ? 'Stok tidak mencukupi' : 'Produk belum bisa dibeli'); }
    const cmp = e.target.closest('[data-compare]');
    if (cmp) { S.toggleCompare(cmp.dataset.compare); cmp.textContent = S.state.compare.includes(cmp.dataset.compare) ? '✓ Dibandingkan' : '⇄ Bandingkan'; toast('Daftar perbandingan: ' + S.state.compare.length + '/3'); }
  });
  window.addEventListener('skinspace:change', () => { $('#cartCount').textContent = S.cartCount(); });

  /* ======================= PAGES ======================= */
  const pages = {};

  pages.home = () => {
    const best = S.products().filter(p => p.bestSeller);
    const active = D.brands.filter(b => b.status === 'aktif');
    const heroPicks = ['wrd-uv-essential40', 'emn-sunbattle60', 'khf-oac-fw100'].map(id => S.product(id)).filter(p => p && p.image && p.active !== false);
    return `
    <section class="hero">
      <div>
        <span class="pill">${DROP ? 'AI-powered · produk asli, dikirim dari official store' : 'AI-powered · beli langsung di official store'}</span>
        <h1>Skincare yang pas buat <span class="grad-text">kulitmu &amp; budgetmu</span> — dalam satu space.</h1>
        <p class="lead">Wardah, Emina, Kahf, LABORÉ, dan Crystallure di satu tempat. Jawab 8 pertanyaan singkat, AI kami susun rutinitas lengkap dari produk terverifikasi sesuai anggaranmu — ${DROP ? 'pesan lewat ' + CH + ', paket dikirim langsung dari official store brand ke alamatmu.' : 'lalu beli langsung di toko resmi.'}</p>
        <div class="row"><a class="btn primary" href="#/quiz">✨ Mulai AI Skin Quiz</a><a class="btn ghost" href="#/catalog">Jelajahi katalog</a></div>
        <div class="row" style="margin-top:22px;gap:28px">
          <div><div class="stat">${S.products().length}</div><div class="small muted">produk dikurasi</div></div>
          <div><div class="stat">${active.length}</div><div class="small muted">brand aktif</div></div>
          <div><div class="stat">&lt;2 mnt</div><div class="small muted">rutinitas personal</div></div>
        </div>
      </div>
      <div class="hero-art">
        <div class="bubble" style="left:18px;top:18px" aria-hidden="true">“Kulit kombinasi, sering jerawatan, budget 150rb…”</div>
        <div class="hero-prods">${heroPicks.map((p, i) => `<a href="#/product/${p.id}" style="--r:${[-4, 2, -1][i]}deg;${i === 1 ? 'margin-top:-26px' : ''}"><img src="${esc(p.image)}" alt="${esc(p.name)} (ilustrasi kemasan)" width="800" height="800"><span>${esc(p.name)}</span><b>${fmt(p.price)}</b></a>`).join('')}</div>
        <div class="bubble" style="right:18px;bottom:18px" aria-hidden="true">✨ 4 produk · total Rp142.500 · sesuai budget</div>
      </div>
    </section>

    <h2>★ Best Seller</h2>
    <p class="small muted">Produk berlabel "Best Seller" di situs resmi wardahbeauty.com (dicek 17 Des 2026).</p>
    <div class="grid g4">${best.map(p => productCard(p)).join('')}</div>

    <h2>Cara kerja</h2>
    <div class="grid g3">
      <div class="card"><h3>1 · Isi AI Skin Quiz</h3><p class="muted small">8 pertanyaan singkat soal jenis kulit, kebutuhan, dan budget.</p></div>
      <div class="card"><h3>2 · Dapat rutinitas personal</h3><p class="muted small">AI memilih produk yang cocok dan tidak melewati budget, lengkap dengan alasannya.</p></div>
      ${DROP ? '<div class="card"><h3>3 · Pesan via ' + CH + '</h3><p class="muted small">Checkout, pesan pesananmu disiapkan otomatis — tinggal kirim ke ' + CH + ' kami. Setelah kamu bayar, produk dibelikan di official store brand dan dikirim langsung ke alamatmu.</p></div>' : '<div class="card"><h3>3 · Klik Beli</h3><p class="muted small">Kamu diarahkan ke toko resmi. Pembayaran, pengiriman, dan retur ditangani toko tersebut — produk dijamin asli.</p></div>'}
    </div>

    <h2>Belanja per kategori</h2>
    <div class="chips">${D.categories.map(c => `<a class="chip" href="#/catalog?cat=${c.id}" style="text-decoration:none">${c.name}</a>`).join('')}</div>

    <h2>Brand di SKINSPACE</h2>
    <div class="grid g4">${active.map(b => `<a class="card" href="#/brand/${b.id}" style="text-decoration:none;border-top:4px solid ${b.color}"><h3>${esc(b.name)}</h3><div class="small muted">${esc(b.tagline)}</div></a>`).join('')}</div>

    <h2>${DROP ? 'Paket rekomendasi' : 'Bundle hemat (diskon 10% otomatis)'}</h2>
    <div class="grid g4">${D.bundles.map(bundleCard).join('')}</div>

    <h2>Kenapa SKINSPACE?</h2>
    <div class="grid g3">
      <div class="card"><h3>🧭 Bukan sekadar etalase</h3><p class="muted small">Marketplace menampilkan ribuan produk; SKINSPACE menyaring ke produk ParagonCorp yang relevan untuk kulit & budgetmu, lengkap dengan alasan.</p></div>
      <div class="card"><h3>✅ Data jujur</h3><p class="muted small">Kandungan &amp; harga diambil dari sumber yang bisa dicek. Yang belum terverifikasi kami tandai — bukan dikarang.</p></div>
      <div class="card"><h3>💸 Budget-first</h3><p class="muted small">AI Budget Matching menyusun rutinitas lengkap tanpa melewati anggaran, dan memprioritaskan langkah paling penting.</p></div>
    </div>`;
  };

  function bundleCard(b) {
    const items = b.items.map(id => S.product(id));
    const sum = items.reduce((a, p) => a + p.price, 0);
    return `<div class="card"><span class="pill">Bundle</span><h3 style="margin-top:8px">${esc(b.name)}</h3><div class="small muted">${esc(b.target)}</div>
      <div class="bundle-thumbs">${items.map(p => p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" width="800" height="800">` : '').join('')}</div>
      <ul class="small">${items.map(p => `<li>${esc(p.name)}</li>`).join('')}</ul>
      <div>${DROP ? `<span class="price">${fmt(sum)}</span> <span class="price-note">${items.length} produk</span>` : `<s class="muted small">${fmt(sum)}</s> <span class="price">${fmt(sum - Math.round(sum * b.discount))}</span>`}</div>
      <button class="btn sm primary" style="margin-top:8px" data-bundle="${b.id}">${DROP ? '+ Masukkan paket' : '+ Tambah bundle'}</button></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-bundle]'); if (!b) return;
    const bd = D.bundles.find(x => x.id === b.dataset.bundle);
    const res = bd.items.map(id => S.state.cart.find(l => l.id === id) ? true : S.addToCart(id));
    toast(res.every(r => r === true) ? (DROP ? 'Paket masuk keranjang' : 'Bundle ditambahkan — diskon dihitung di keranjang') : 'Sebagian item stoknya habis');
  });

  pages.catalog = (params) => {
    const f = { cat: params.get('cat') || '', brand: params.get('brand') || '', skin: params.get('skin') || '', concern: params.get('concern') || '', q: params.get('q') || '', avail: params.get('avail') || '', sort: params.get('sort') || 'rel', max: params.get('max') || '' };
    let list = S.products();
    if (f.cat) list = list.filter(p => p.category === f.cat);
    if (f.brand) list = list.filter(p => p.brand === f.brand);
    if (f.skin) list = list.filter(p => p.skinTypes.includes(f.skin));
    if (f.concern) list = list.filter(p => p.concerns.includes(f.concern));
    if (f.avail) list = list.filter(p => p.purchasable);
    if (f.max) list = list.filter(p => p.purchasable && p.price <= +f.max);
    if (f.q) { const q = f.q.toLowerCase(); list = list.filter(p => (p.name + ' ' + p.keyIngredients.join(' ') + ' ' + p.fn).toLowerCase().includes(q)); }
    if (f.sort === 'low') list.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    if (f.sort === 'high') list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (f.sort === 'rel') list.sort((a, b) => (b.purchasable - a.purchasable));
    const sel = (name, opts, val, all) => `<div class="field"><label>${all}</label><select data-f="${name}"><option value="">Semua</option>${opts.map(([v, l]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div>`;
    return `<h1>Katalog</h1><p class="muted">${list.length} produk · ${DROP ? 'harga mengikuti official store brand; total & ongkir dikonfirmasi admin via ' + CH + '.' : 'harga = referensi; harga final mengikuti toko tujuan saat klik Beli.'}</p>
    <div class="layout-side">
      <aside class="card" style="align-self:start">
        <div class="field"><label>Cari</label><input type="search" data-f="q" value="${esc(f.q)}" placeholder="niacinamide, sunscreen…"></div>
        ${sel('cat', D.categories.map(c => [c.id, c.name]), f.cat, 'Kategori')}
        ${sel('brand', D.brands.filter(b => b.status === 'aktif').map(b => [b.id, b.name]), f.brand, 'Brand')}
        ${sel('skin', Object.entries(D.labels.skinTypes), f.skin, 'Jenis kulit')}
        ${sel('concern', Object.entries(D.labels.concerns), f.concern, 'Kebutuhan')}
        <div class="field"><label>Harga maks.</label><select data-f="max"><option value="">Semua</option>${[50000, 100000, 150000, 250000].map(v => `<option value="${v}" ${String(v) === f.max ? 'selected' : ''}>≤ ${fmt(v)}</option>`).join('')}</select></div>
        <div class="field"><label>Urutkan</label><select data-f="sort">${[['rel', 'Relevan'], ['low', 'Harga terendah'], ['high', 'Harga tertinggi']].map(([v, l]) => `<option value="${v}" ${v === f.sort ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <label class="small"><input type="checkbox" data-f="avail" ${f.avail ? 'checked' : ''}> Hanya yang bisa dibeli</label>
      </aside>
      <div class="grid g3">${list.map(p => productCard(p)).join('') || '<p class="muted">Tidak ada produk yang cocok.</p>'}</div>
    </div>`;
  };
  function bindCatalog() {
    $$('[data-f]').forEach(el => el.addEventListener('change', () => {
      const p = new URLSearchParams();
      $$('[data-f]').forEach(x => { const v = x.type === 'checkbox' ? (x.checked ? '1' : '') : x.value; if (v) p.set(x.dataset.f, v); });
      go('#/catalog?' + p.toString());
    }));
  }

  pages.brands = () => `<h1>Brand Collection</h1><p class="muted">Seluruh brand berada di bawah ParagonCorp (PT Paragon Technology and Innovation).</p>
    <div class="grid g3">${D.brands.map(b => {
      const n = S.products().filter(p => p.brand === b.id).length;
      const st = b.status === 'aktif' ? '<span class="pill ok">Aktif</span>' : b.status === 'fase-2' ? '<span class="pill grey">Fase 2 (makeup)</span>' : '<span class="pill warn">Data produk diverifikasi</span>';
      return `<a class="card" href="#/brand/${b.id}" style="text-decoration:none;border-top:4px solid ${b.color}"><div class="row between"><h3>${esc(b.name)}</h3>${st}</div><p class="small muted">${esc(b.tagline)}${b.since ? ' · sejak ' + b.since : ''}</p><div class="small"><b>${n}</b> produk · ${esc(b.segment)}</div></a>`;
    }).join('')}</div>`;

  pages.brand = (params, id) => {
    const b = brandOf(id); const list = S.products().filter(p => p.brand === id);
    return `<a class="small muted" href="#/brands">← Semua brand</a><h1 style="margin-top:8px">${esc(b.name)}</h1><p class="muted">${esc(b.tagline || '')}</p>
      ${list.length ? `<div class="grid g4">${list.map(p => productCard(p)).join('')}</div>` : `<div class="notice">Belum ada produk ${esc(b.name)} di katalog. ${b.status === 'fase-2' ? 'Brand makeup direncanakan masuk pada fase 2 setelah lini skincare stabil.' : 'Data produk sedang diverifikasi dari sumber resmi sebelum ditampilkan.'}</div>`}`;
  };

  pages.product = (params, id) => {
    const p = S.product(id); if (!p) return '<p>Produk tidak ditemukan.</p>';
    const stock = S.stockOf(id);
    const similar = S.products().filter(x => x.id !== id && x.category === p.category && x.skinTypes.some(s => p.skinTypes.includes(s))).slice(0, 4);
    const prof = S.state.profile.skinProfile;
    let fit = '';
    if (prof) { const s = AI.scoreProduct(p, prof); fit = `<div class="notice info"><b>Kecocokan dengan profil kulitmu: ${s.score}%</b>${s.why.length ? ' — ' + esc(s.why.join(', ')) : ''}</div>`; }
    return `<a class="small muted" href="#/catalog?cat=${p.category}">← ${esc(catName(p.category))}</a>
    <div class="detail" style="margin-top:12px">
      <div>${thumb(p, true)}</div>
      <div>
        <div class="small muted">${esc(brandOf(p.brand).name)} · ${esc(catName(p.category))}</div>
        <h1 style="font-size:30px">${esc(p.name)}</h1>
        <div style="margin:10px 0">${p.purchasable ? `<span class="price" style="font-size:26px">${fmt(p.price)}</span><div class="price-note">${p.priceOfficial ? '<span class="pill ok">harga resmi brand</span> ' : 'Harga referensi indikatif · '}${esc(p.priceSource)}</div>` : '<span class="pill grey">Harga belum terverifikasi — cek harga terbaru di toko</span>'}</div>
        ${p.bestSeller ? `<div class="notice info small">★ <b>Best Seller</b> — ${esc(p.bestSellerSource)}</div>` : ''}
        ${fit}
        ${DROP ? `<div class="row" style="margin:14px 0 6px">${p.purchasable ? `<input type="number" id="qty" value="1" min="1" max="20" style="width:80px" aria-label="Jumlah"><button class="btn primary" id="addBtn">+ Keranjang</button><button class="btn" id="buyNow">Beli sekarang</button>` : buyBtn(p)}</div>
        <div class="small muted">Dikirim langsung dari official store brand ke alamatmu (dropship). Pesanan dikonfirmasi lewat ${CH}; bayar setelah admin mengirim total + ongkir.</div>
        ${p.officialUrl ? `<div class="row" style="margin-top:10px"><a class="btn ghost sm" href="${esc(p.officialUrl)}" target="_blank" rel="noopener">Halaman resmi Wardah ↗</a></div>` : ''}
        <div class="row" style="margin:14px 0">` : `<div class="row" style="margin:14px 0 6px">${buyBtn(p)}${p.officialUrl ? `<a class="btn ghost" href="${esc(p.officialUrl)}" target="_blank" rel="noopener">Halaman resmi Wardah ↗</a>` : ''}</div>
        <div class="small muted">Pembelian terjadi di toko tujuan; pembayaran, pengiriman, dan retur ditangani toko tersebut.</div>
        <div class="row" style="margin:14px 0">
          ${p.purchasable ? `<input type="number" id="qty" value="1" min="1" max="${stock}" style="width:80px"><button class="btn primary" id="addBtn" ${stock ? '' : 'disabled'}>+ Keranjang (simulasi)</button><span class="small ${stock <= S.CONFIG.lowStock ? 'muted' : 'muted'}">${stock ? (stock <= S.CONFIG.lowStock ? 'Sisa ' + stock + '!' : 'Stok tersedia') : 'Stok habis'}</span>` : ''}`}
          <button class="btn ghost" data-compare="${p.id}">${S.state.compare.includes(p.id) ? '✓ Dibandingkan' : '⇄ Bandingkan'}</button>
          <a class="btn ghost" href="#/chat?q=${encodeURIComponent('Ceritakan ' + p.name)}">💬 Tanya AI</a>
        </div>
        <dl class="spec">
          <dt>Fungsi utama</dt><dd>${esc(p.fn)}</dd>
          <dt>Kandungan utama</dt><dd>${p.keyIngredients.length ? esc(p.keyIngredients.join(', ')) : '<span class="muted">Belum tersedia di data terverifikasi</span>'} ${p.ingredientsVerified ? '<span class="pill ok">sesuai sumber</span>' : '<span class="pill warn">cek kemasan</span>'}</dd>
          <dt>Jenis kulit</dt><dd>${p.skinTypes.map(s => D.labels.skinTypes[s]).join(', ')}</dd>
          <dt>Kebutuhan</dt><dd>${p.concerns.map(c => D.labels.concerns[c]).join(', ')}</dd>
          <dt>Waktu pakai</dt><dd>${p.time.map(t => t === 'AM' ? 'Pagi' : 'Malam').join(' & ')}</dd>
          <dt>Cara pakai (umum)</dt><dd>${esc(p.usage)}</dd>
          <dt>Sumber data</dt><dd><a href="${esc(p.sourceUrl)}" target="_blank" rel="noopener">Lihat listing sumber ↗</a></dd>
          ${p.image ? '<dt>Gambar</dt><dd class="muted">Ilustrasi kemasan buatan SKINSPACE, bukan foto produk asli. Tampilan kemasan asli bisa berbeda.</dd>' : ''}
        </dl>
        <p class="small muted" style="margin-top:14px">Tag jenis kulit & kebutuhan disusun SKINSPACE berdasarkan nama/klaim produk, bukan klaim medis. Hentikan pemakaian bila terjadi iritasi.</p>
      </div>
    </div>
    ${similar.length ? `<h2>Produk serupa</h2><div class="grid g4">${similar.map(x => productCard(x)).join('')}</div>` : ''}`;
  };
  function bindProduct(id) {
    const btn = $('#addBtn'); if (!btn) return;
    btn.addEventListener('click', () => { const r = S.addToCart(id, Math.max(1, +$('#qty').value || 1)); toast(r === true ? 'Ditambahkan ke keranjang' : 'Stok tidak mencukupi'); });
    const bn = $('#buyNow'); if (bn) bn.addEventListener('click', () => { if (!S.state.cart.find(l => l.id === id)) S.addToCart(id, Math.max(1, Math.min(20, +$('#qty').value || 1))); go('#/checkout'); });
  }

  /* ---------- AI SKIN QUIZ ---------- */
  const quizSteps = [
    { key: 'gender', q: 'Rekomendasi ini untuk siapa?', type: 'single', opts: [['women', 'Perempuan', ''], ['men', 'Laki-laki', 'Termasuk lini Kahf'], ['any', 'Tidak ingin menyebut', '']] },
    { key: 'skinType', q: 'Bagaimana kondisi kulitmu ±2 jam setelah cuci muka tanpa skincare?', type: 'single', opts: [['oily', 'Berminyak', 'Mengkilap di seluruh wajah'], ['combination', 'Kombinasi', 'Berminyak di T-zone, normal/kering di pipi'], ['normal', 'Normal', 'Nyaman, tidak terlalu berminyak/kering'], ['dry', 'Kering', 'Terasa ketarik / bersisik'], ['sensitive', 'Sensitif', 'Mudah merah, perih, gatal']] },
    { key: 'sensitive', q: 'Apakah kulitmu mudah iritasi saat mencoba produk baru?', type: 'single', opts: [['yes', 'Ya, sering', 'Kami hindari bahan aktif kuat'], ['no', 'Jarang / tidak', '']] },
    { key: 'concerns', q: 'Apa 1–3 kebutuhan utama kulitmu?', type: 'multi', max: 3, opts: Object.entries(D.labels.concerns).filter(([k]) => k !== 'sun').map(([k, v]) => [k, v, '']) },
    { key: 'budget', q: 'Berapa budget untuk satu set rutinitas?', type: 'single', opts: [['100000', '≤ Rp100 rb', 'Hemat, langkah esensial'], ['150000', '≤ Rp150 rb', 'Paling populer'], ['250000', '≤ Rp250 rb', 'Rutinitas lebih lengkap'], ['400000', '≤ Rp400 rb', 'Termasuk opsi premium']] },
    { key: 'routine', q: 'Seberapa lengkap rutinitas yang kamu mau?', type: 'single', opts: [['basic', 'Simpel (3 langkah)', 'Pembersih, pelembap, sunscreen'], ['standard', 'Standar (5 langkah)', '+ toner & serum'], ['complete', 'Lengkap (6 langkah)', '+ eksfoliasi']] },
    { key: 'texture', q: 'Preferensi tekstur?', type: 'single', opts: [['light', 'Ringan / gel', 'Cocok iklim tropis'], ['rich', 'Lebih kaya / cream', ''], ['any', 'Bebas', '']] },
    { key: 'notes', q: 'Ada kondisi lain yang perlu kami tahu? (opsional)', type: 'text', placeholder: 'mis. sedang hamil, pakai obat dari dokter, jerawat meradang…' }
  ];
  let quiz = { i: 0, a: {} };

  pages.quiz = () => {
    quiz = { i: 0, a: { concerns: [] } };
    return `<div style="max-width:760px;margin:0 auto">
      <span class="pill">AI Skin Recommendation</span>
      <h1 style="margin-top:10px">Temukan rutinitas yang pas</h1>
      <p class="muted">8 pertanyaan singkat. Kami hanya merekomendasikan produk ParagonCorp dengan data terverifikasi & harga yang bisa dikonfirmasi.</p>
      <div class="progress"><div id="qprog" style="width:0%"></div></div>
      <div class="card" id="qbox"></div>
      <div class="row between" style="margin-top:14px"><button class="btn ghost" id="qback">← Kembali</button><button class="btn primary" id="qnext">Lanjut →</button></div>
      <p class="small muted" style="margin-top:16px">${esc(AI.MEDICAL_NOTE)}</p>
    </div>`;
  };
  function renderQuizStep() {
    const st = quizSteps[quiz.i]; const val = quiz.a[st.key];
    $('#qprog').style.width = Math.round(quiz.i / quizSteps.length * 100) + '%';
    let body = `<div class="small muted">Pertanyaan ${quiz.i + 1}/${quizSteps.length}</div><h3 style="font-size:20px;margin:6px 0 14px">${esc(st.q)}</h3>`;
    if (st.type === 'text') body += `<textarea id="qtext" placeholder="${esc(st.placeholder)}">${esc(val || '')}</textarea>`;
    else body += `<div class="options">${st.opts.map(([v, l, d]) => `<button class="opt ${(st.type === 'multi' ? (val || []).includes(v) : val === v) ? 'active' : ''}" data-v="${v}"><b>${esc(l)}</b><span class="small muted">${esc(d)}</span></button>`).join('')}</div>`;
    $('#qbox').innerHTML = body;
    $('#qback').style.visibility = quiz.i ? 'visible' : 'hidden';
    $('#qnext').textContent = quiz.i === quizSteps.length - 1 ? 'Lihat rekomendasi ✨' : 'Lanjut →';
    $$('.opt', $('#qbox')).forEach(b => b.addEventListener('click', () => {
      if (st.type === 'multi') {
        const arr = quiz.a[st.key] = quiz.a[st.key] || [];
        const k = arr.indexOf(b.dataset.v);
        if (k >= 0) arr.splice(k, 1); else if (arr.length < st.max) arr.push(b.dataset.v); else return toast('Maksimal ' + st.max + ' pilihan');
      } else { quiz.a[st.key] = b.dataset.v; }
      renderQuizStep();
      if (st.type === 'single') setTimeout(next, 180);
    }));
  }
  function next() {
    const st = quizSteps[quiz.i];
    if (st.type === 'text') quiz.a.notes = $('#qtext').value;
    else if (st.type === 'multi' ? !(quiz.a[st.key] || []).length : !quiz.a[st.key]) return toast('Pilih salah satu dulu ya');
    if (quiz.i < quizSteps.length - 1) { quiz.i++; renderQuizStep(); } else showResult();
  }
  function bindQuiz() {
    renderQuizStep();
    $('#qnext').addEventListener('click', next);
    $('#qback').addEventListener('click', () => { if (quiz.i) { quiz.i--; renderQuizStep(); } });
  }
  function showResult() {
    const a = quiz.a;
    const profile = { gender: a.gender, skinType: a.skinType, sensitive: a.sensitive === 'yes' || a.skinType === 'sensitive', concerns: [...a.concerns, 'sun'], budget: +a.budget, routine: a.routine, texture: a.texture, notes: a.notes || '' };
    S.setProfile({ skinProfile: profile });
    const r = AI.recommend(profile);
    window.__lastReco = r;
    const L = AI.STEP_LABEL;
    const routineList = arr => arr.length ? '<ol>' + arr.map(p => `<li><b>${L[p.step]}</b> — <a href="#/product/${p.id}">${esc(p.name)}</a></li>`).join('') + '</ol>' : '<p class="muted small">–</p>';
    app.innerHTML = `<div style="max-width:980px;margin:0 auto">
      <span class="pill">Hasil AI Skin Recommendation</span>
      <h1 style="margin-top:10px">Rutinitas ${r.level === 'basic' ? 'simpel' : r.level === 'standard' ? 'standar' : 'lengkap'} untuk kulit ${esc(D.labels.skinTypes[profile.skinType].toLowerCase())}</h1>
      <p class="muted">Fokus: ${profile.concerns.map(c => esc(D.labels.concerns[c].toLowerCase())).join(', ')} · Budget ${fmt(r.budget)}</p>
      ${r.redFlags.length ? `<div class="notice" style="margin:12px 0"><b>⚠️ Mohon konsultasi dokter dulu.</b> Kamu menyebut: <i>${esc(r.redFlags.join(', '))}</i>. ${esc(AI.MEDICAL_NOTE)}</div>` : ''}
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><div class="small muted">Total rutinitas</div><div class="stat">${fmt(r.total)}</div><div class="small">${r.withinBudget ? '<span class="pill ok">Sesuai budget</span>' : '<span class="pill warn">Melebihi budget</span>'} sisa ${fmt(Math.max(0, r.budget - r.total))}</div></div>
        <div class="card"><div class="small muted">Catatan AI</div>${r.notes.length ? '<ul class="small">' + r.notes.map(n => `<li>${esc(n)}</li>`).join('') + '</ul>' : '<p class="small">Rutinitas lengkap dalam budget 🎉</p>'}</div>
      </div>
      <h2>Produk yang direkomendasikan</h2>
      <div class="grid g3">${r.items.map(it => productCard(it.p, `<div class="score">Kecocokan ${it.score}% · ${esc(L[it.step])}</div><div class="small muted">${esc(it.why.join('; '))}</div>`)).join('') || '<p class="muted">Belum ada kombinasi yang pas — coba naikkan budget atau pilih rutinitas simpel.</p>'}</div>
      <div class="row" style="margin-top:16px"><button class="btn primary" id="addAll">+ Masukkan semua ke keranjang</button><a class="btn ghost" href="#/quiz">Ulangi quiz</a><a class="btn ghost" href="#/compare">Bandingkan alternatif</a></div>
      <h2>AI Skincare Routine Builder</h2>
      <div class="grid g2">
        <div class="card routine-col"><h3>☀️ Pagi</h3>${routineList(r.routine.am)}</div>
        <div class="card routine-col"><h3>🌙 Malam</h3>${routineList(r.routine.pm)}</div>
      </div>
      ${r.routine.tips.length ? `<div class="notice info" style="margin-top:12px">${r.routine.tips.map(esc).join('<br>')}</div>` : ''}
      <h2>Alternatif per langkah</h2>
      ${r.steps.map(s => r.alternatives[s] && r.alternatives[s].length ? `<h3 style="margin-top:16px">${L[s]}</h3><div class="grid g3">${r.alternatives[s].map(c => productCard(c.p, `<div class="score">Kecocokan ${c.score}%</div>`)).join('')}</div>` : '').join('')}
      <p class="small muted" style="margin-top:24px">${esc(AI.MEDICAL_NOTE)} Lakukan patch test sebelum memakai produk baru.</p>
    </div>`;
    $('#addAll').addEventListener('click', () => { const res = r.items.map(it => S.addToCart(it.p.id)); toast(res.every(x => x === true) ? 'Semua produk masuk keranjang' : 'Sebagian produk stoknya habis'); });
    window.scrollTo(0, 0);
  }

  /* ---------- AI CHAT ---------- */
  pages.chat = () => `<div style="max-width:820px;margin:0 auto">
    <span class="pill">AI Product Assistant</span><h1 style="margin-top:10px">Tanya apa saja soal produk</h1>
    <div class="card chat"><div class="chat-log" id="log"></div>
      <div><div class="suggest">${['Sunscreen untuk kulit berminyak', 'Bedanya Emina Ms. Pimple face wash vs Kahf Oil and Acne Care', 'Serum untuk kusam di bawah 100rb', 'Cara pakai exfoliating toner', 'Kulit sensitif cocok pakai apa?'].map(s => `<button class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>
      <form class="chat-form" id="chatForm"><input type="text" id="chatIn" placeholder="Tulis pertanyaan…" autocomplete="off"><button class="btn primary">Kirim</button></form></div>
    </div>
    <p class="small muted" style="margin-top:10px">Asisten menjawab hanya dari data katalog terverifikasi SKINSPACE. Bukan saran medis. Versi produksi memakai LLM (Claude) dengan retrieval katalog — lihat <code>api/chat.js</code>.</p></div>`;
  function bindChat(params) {
    const log = $('#log');
    const push = (who, html, products) => {
      const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html;
      if (products && products.length) d.innerHTML += '<div class="chips" style="margin-top:8px">' + products.map(p => `<a class="chip" href="#/product/${p.id}" style="text-decoration:none">${esc(p.name.length > 38 ? p.name.slice(0, 36) + '…' : p.name)}</a>`).join('') + '</div>';
      log.appendChild(d); log.scrollTop = log.scrollHeight;
    };
    // Mode LLM (produksi): set window.SKINSPACE_LLM = true saat di-deploy bersama /api/chat. Jika gagal → fallback engine lokal.
    const history = [];
    const ask = async q => {
      if (!q.trim()) return; push('user', esc(q)); history.push({ role: 'user', content: q });
      if (window.SKINSPACE_LLM) {
        try {
          const r = await fetch('api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history }) });
          if (r.ok) { const j = await r.json(); history.push({ role: 'assistant', content: j.text }); return push('bot', md(j.text), (j.productIds || []).map(id => S.product(id)).filter(Boolean)); }
        } catch (e) { /* fallback */ }
      }
      const r = AI.assistant.reply(q); history.push({ role: 'assistant', content: r.text });
      setTimeout(() => push('bot', md(r.text), r.products), 250);
    };
    push('bot', md(AI.assistant.greeting));
    $('#chatForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatIn').value; $('#chatIn').value = ''; ask(v); });
    $$('[data-s]').forEach(b => b.addEventListener('click', () => ask(b.dataset.s)));
    if (params.get('q')) ask(params.get('q'));
  }

  /* ---------- COMPARE ---------- */
  pages.compare = () => {
    const list = S.state.compare.map(id => S.product(id)).filter(Boolean);
    if (!list.length) return `<h1>Bandingkan produk</h1><div class="notice info">Belum ada produk. Klik <b>⇄ Bandingkan</b> pada kartu produk (maks. 3).</div>`;
    const row = (label, fn) => `<tr><th>${label}</th>${list.map(p => `<td>${fn(p)}</td>`).join('')}</tr>`;
    return `<h1>Bandingkan produk</h1><div class="card table-wrap"><table>
      <tr><th></th>${list.map(p => `<td><a href="#/product/${p.id}"><b>${esc(p.name)}</b></a><br><button class="btn sm ghost" data-compare="${p.id}" style="margin-top:6px">Hapus</button></td>`).join('')}</tr>
      ${row('Brand', p => esc(brandOf(p.brand).name))}${row('Kategori', p => esc(catName(p.category)))}${row('Harga ref.', p => p.purchasable ? fmt(p.price) : 'verifikasi')}
      ${row('Fungsi', p => esc(p.fn))}${row('Kandungan utama', p => esc(p.keyIngredients.join(', ') || '–') + (p.ingredientsVerified ? '' : ' <span class="pill warn">cek</span>'))}
      ${row('Jenis kulit', p => p.skinTypes.map(s => D.labels.skinTypes[s]).join(', '))}${row('Kebutuhan', p => p.concerns.map(c => D.labels.concerns[c]).join(', '))}
      ${row('Pemakaian', p => p.time.join(' / '))}
      ${S.state.profile.skinProfile ? row('Cocok dgn profilmu', p => '<b>' + AI.scoreProduct(p, S.state.profile.skinProfile).score + '%</b>') : ''}
      ${row('', p => buyBtn(p, 'sm'))}
    </table></div>`;
  };

  /* ---------- CART / CHECKOUT ---------- */
  function summaryHtml(pr) {
    if (DROP && 'shippingPending' in pr) return `<table>
      <tr><td>Subtotal produk</td><td style="text-align:right">${fmt(pr.subtotal)}</td></tr>
      <tr><td>Ongkir</td><td style="text-align:right">${pr.shippingPending ? '<span class="small muted">dikonfirmasi admin</span>' : fmt(pr.shipping)}</td></tr>
      <tr><th>${pr.shippingPending ? 'Total (belum ongkir)' : 'Total'}</th><th style="text-align:right;font-size:18px;color:var(--ink)">${fmt(pr.total)}</th></tr></table>
      ${pr.shippingPending ? '<p class="small muted">Ongkir mengikuti tarif official store ke alamatmu. Admin mengirim total akhir lewat ' + CH + ' sebelum kamu bayar.</p>' : ''}`;
    return `<table>
      <tr><td>Subtotal</td><td style="text-align:right">${fmt(pr.subtotal)}</td></tr>
      ${pr.bundleDiscount ? `<tr><td>Diskon bundle <span class="small muted">(${esc(pr.appliedBundles.join(', '))})</span></td><td style="text-align:right">−${fmt(pr.bundleDiscount)}</td></tr>` : ''}
      ${pr.voucherDiscount ? `<tr><td>Voucher ${esc(pr.voucher)}</td><td style="text-align:right">−${fmt(pr.voucherDiscount)}</td></tr>` : ''}
      <tr><td>Ongkir <span class="small muted">(est. ${esc(pr.eta)})</span></td><td style="text-align:right">${pr.shippingSubsidy ? `<s class="muted">${fmt(pr.shippingFee)}</s> ` : ''}${fmt(pr.shipping)}</td></tr>
      <tr><th>Total</th><th style="text-align:right;font-size:18px;color:var(--ink)">${fmt(pr.total)}</th></tr></table>
      ${pr.subtotal - pr.discount < S.CONFIG.freeShippingMin ? `<p class="small muted">Belanja ${fmt(S.CONFIG.freeShippingMin - (pr.subtotal - pr.discount))} lagi untuk subsidi ongkir s.d. ${fmt(S.CONFIG.freeShippingCap)}.</p>` : '<p class="small" style="color:var(--ok)">✓ Subsidi ongkir aktif</p>'}`;
  }

  pages.cart = () => {
    const lines = S.cartLines();
    if (!lines.length) return `<h1>Keranjang</h1><div class="notice info">Keranjang masih kosong. <a href="#/quiz">Coba AI Skin Quiz</a> atau <a href="#/catalog">jelajahi katalog</a>.</div>`;
    const pr = S.pricing(lines.map(l => ({ id: l.id, price: l.p.price, qty: l.qty })), S.state.profile.zone, 'qris', '');
    if (DROP) return `<h1>Keranjang</h1><div class="notice info small" style="margin-bottom:12px">Produk dikirim langsung dari official store brand ke alamatmu. Setelah checkout, pesan pesananmu disiapkan otomatis untuk dikirim ke ${CH} kami (konfirmasi ongkir &amp; pembayaran).</div><div class="detail">
      <div class="card"><table>${lines.map(l => `<tr><td><a href="#/product/${l.id}">${esc(l.p.name)}</a><div class="small muted">${fmt(l.p.price)} / pcs</div></td>
        <td style="width:90px"><input type="number" min="1" max="20" value="${l.qty}" data-qty="${l.id}" aria-label="Jumlah"></td>
        <td style="text-align:right">${fmt(l.p.price * l.qty)}<br><button class="btn sm ghost" data-rm="${l.id}">Hapus</button></td></tr>`).join('')}</table></div>
      <div class="card" style="align-self:start"><h3>Ringkasan</h3>${summaryHtml(pr)}<a class="btn primary" href="#/checkout" style="width:100%;justify-content:center;margin-top:8px">Checkout</a></div></div>
      <h2>Paket rekomendasi</h2><div class="grid g4">${D.bundles.map(bundleCard).join('')}</div>`;
    return `<h1>Keranjang</h1><div class="notice info small" style="margin-bottom:12px">Keranjang &amp; checkout di sini adalah <b>simulasi</b>. Untuk membeli sungguhan, klik <b>Beli</b> di tiap produk — pembayaran dan pengiriman dilakukan oleh toko resmi.</div><div class="detail">
      <div class="card"><table>${lines.map(l => `<tr><td><a href="#/product/${l.id}">${esc(l.p.name)}</a><div class="small muted">${fmt(l.p.price)} · stok ${S.stockOf(l.id)}</div></td>
        <td style="width:90px"><input type="number" min="1" max="${S.stockOf(l.id)}" value="${l.qty}" data-qty="${l.id}"></td>
        <td style="text-align:right">${fmt(l.p.price * l.qty)}<br><a class="btn sm primary" href="${esc(l.p.buyUrl)}" target="_blank" rel="noopener sponsored" data-buy="${l.id}">Beli ↗</a> <button class="btn sm ghost" data-rm="${l.id}">Hapus</button></td></tr>`).join('')}</table></div>
      <div class="card" style="align-self:start"><h3>Ringkasan</h3>${summaryHtml(pr)}<a class="btn primary" href="#/checkout" style="width:100%;justify-content:center;margin-top:8px">Checkout</a></div></div>
      <h2>Lengkapi dengan bundle</h2><div class="grid g4">${D.bundles.map(bundleCard).join('')}</div>`;
  };
  function bindCart() {
    $$('[data-qty]').forEach(i => i.addEventListener('change', () => { S.setQty(i.dataset.qty, Math.min(DROP ? 20 : 1e9, +i.value || 1)); route(); }));
    $$('[data-rm]').forEach(b => b.addEventListener('click', () => { S.removeFromCart(b.dataset.rm); route(); }));
  }

  pages.checkout = () => {
    const lines = S.cartLines(); if (!lines.length) return `<h1>Checkout</h1><div class="notice info">Keranjang kosong.</div>`;
    const pf = S.state.profile;
    if (DROP) return `<h1>Checkout</h1>
      ${S.contactReady() ? '' : `<div class="notice warn small" style="margin-bottom:12px">⚠️ ${IGM ? 'Username Instagram toko belum diatur (isi <b>instagram</b>' : 'Nomor WhatsApp toko belum diatur (isi <b>whatsapp</b>'} di <code>mvp/data/shop-config.js</code>). Pesanan tetap dibuat dan pesannya bisa disalin.</div>`}
      <form id="coForm" class="detail">
      <div class="card"><h3>Data pengiriman</h3>
        <div class="grid g2"><div class="field"><label>Nama penerima</label><input type="text" name="name" required maxlength="60" value="${esc(pf.name)}"></div>
        <div class="field"><label>${IGM ? 'No. HP penerima (untuk kurir)' : 'No. HP / WhatsApp'}</label><input type="tel" name="phone" required pattern="[0-9+ ]{9,16}" value="${esc(pf.phone)}" placeholder="08…"></div></div>
        <div class="field"><label>Alamat lengkap (jalan, no. rumah, RT/RW, patokan)</label><textarea name="address" required maxlength="300">${esc(pf.address)}</textarea></div>
        <div class="field"><label>Kota &amp; kecamatan</label><input type="text" name="city" required maxlength="80" value="${esc(pf.city)}" placeholder="mis. Kec. Tebet, Jakarta Selatan"></div>
        <div class="field"><label>Catatan (opsional)</label><input type="text" name="note" maxlength="140" placeholder="mis. titip ke satpam"></div>
        <label class="small"><input type="checkbox" required> Saya paham produk dikirim langsung dari official store brand, dan saya membayar setelah admin mengirim total + ongkir lewat ${CH}. Rekomendasi AI bukan saran medis.</label>
      </div>
      <div class="card" style="align-self:start"><h3>Pesanan (${lines.length} produk)</h3>
        <ul class="small">${lines.map(l => `<li>${l.qty}× ${esc(l.p.name)}</li>`).join('')}</ul>${summaryHtml(S.pricing(lines.map(l => ({ id: l.id, price: l.p.price, qty: l.qty })), '', 'transfer', ''))}
        <button class="btn primary" style="width:100%;justify-content:center;margin-top:8px">Kirim pesanan via ${CH}</button>
        <p class="small muted">${IGM ? 'Pesan pesanan otomatis tersalin, lalu DM Instagram kami terbuka — tinggal <b>tempel</b> (paste) dan kirim.' : 'WhatsApp terbuka dengan pesan pesanan yang sudah terisi — kamu tinggal tekan <b>Kirim</b>.'}</p></div></form>`;
    const zones = S.CONFIG.shippingZones, pms = S.CONFIG.paymentMethods;
    return `<h1>Checkout</h1><form id="coForm" class="detail">
      <div class="card"><h3>Data pengiriman</h3>
        <div class="grid g2"><div class="field"><label>Nama lengkap</label><input type="text" name="name" required value="${esc(pf.name)}"></div>
        <div class="field"><label>No. WhatsApp</label><input type="tel" name="phone" required pattern="[0-9+ ]{9,15}" value="${esc(pf.phone)}" placeholder="08…"></div></div>
        <div class="field"><label>Email</label><input type="email" name="email" required value="${esc(pf.email)}"></div>
        <div class="field"><label>Alamat lengkap</label><textarea name="address" required>${esc(pf.address)}</textarea></div>
        <div class="grid g2"><div class="field"><label>Kota/Kabupaten</label><input type="text" name="city" required value="${esc(pf.city)}"></div>
        <div class="field"><label>Zona pengiriman</label><select name="zone">${Object.entries(zones).map(([k, z]) => `<option value="${k}" ${k === pf.zone ? 'selected' : ''}>${z.label} — ${fmt(z.fee)}</option>`).join('')}</select></div></div>
        <h3 style="margin-top:10px">Pembayaran</h3>
        <div class="options">${Object.entries(pms).map(([k, m], i) => `<label class="opt"><input type="radio" name="pm" value="${k}" ${i === 0 ? 'checked' : ''}> <b style="display:inline">${m.label}</b></label>`).join('')}</div>
        <div class="field" style="margin-top:12px"><label>Kode voucher</label><input type="text" name="voucher" placeholder="coba: SKINSPACE10"></div>
        <label class="small"><input type="checkbox" required> Saya setuju dengan kebijakan retur & memahami rekomendasi bukan saran medis.</label>
      </div>
      <div class="card" style="align-self:start"><h3>Pesanan (${lines.length} produk)</h3>
        <ul class="small">${lines.map(l => `<li>${l.qty}× ${esc(l.p.name)}</li>`).join('')}</ul><div id="coSum"></div>
        <button class="btn primary" style="width:100%;justify-content:center;margin-top:8px">Buat pesanan & bayar</button>
        <p class="small muted">Pembayaran di MVP adalah simulasi (produksi: Midtrans/Xendit).</p></div></form>`;
  };
  function bindCheckout() {
    const form = $('#coForm'); if (!form) return;
    if (DROP) {
      form.addEventListener('submit', e => {
        e.preventDefault(); const fd = new FormData(form); const v = k => String(fd.get(k) || '').trim();
        const o = S.placeOrder({ name: v('name'), phone: v('phone'), email: '', address: v('address'), city: v('city'), zone: '', note: v('note') }, 'transfer');
        if (!o) return;
        const msg = S.orderMessage(o); const link = S.contactLink(msg);
        if (IGM) copyNow(msg);
        if (link) { try { window.open(link, '_blank', 'noopener'); } catch (err) { /* popup diblokir: tombol ada di halaman berikut */ } }
        go('#/order/' + o.id);
      });
      return;
    }
    const upd = () => { const fd = new FormData(form); const lines = S.cartLines(); $('#coSum').innerHTML = summaryHtml(S.pricing(lines.map(l => ({ id: l.id, price: l.p.price, qty: l.qty })), fd.get('zone'), fd.get('pm'), fd.get('voucher'))); };
    form.addEventListener('input', upd); upd();
    form.addEventListener('submit', e => {
      e.preventDefault(); const fd = new FormData(form);
      const o = S.placeOrder({ name: fd.get('name'), phone: fd.get('phone'), email: fd.get('email'), address: fd.get('address'), city: fd.get('city'), zone: fd.get('zone') }, fd.get('pm'), fd.get('voucher'));
      if (o) go('#/pay/' + o.id);
    });
  }

  /* ---------- KONFIRMASI PESANAN (dropship) ---------- */
  pages.order = (params, id) => {
    const o = S.order(id); if (!o) return `<h1>Pesanan</h1><div class="notice">Pesanan <b>${esc(id)}</b> tidak ditemukan di perangkat ini.</div>`;
    const msg = S.orderMessage(o); const link = S.contactLink(msg);
    return `<div style="max-width:640px;margin:0 auto" class="card"><span class="pill ok">Pesanan dibuat</span>
      <h1 style="font-size:28px;margin-top:8px">Satu langkah lagi: kirim ke ${CH}</h1>
      <p class="muted">Kode pesanan <b>${esc(o.id)}</b> · ${o.items.reduce((a, i) => a + i.qty, 0)} produk · ${fmt(o.subtotal)} ${o.shippingPending ? '+ ongkir' : ''}</p>
      ${link && IGM ? `<p>Pesan pesananmu sudah <b>tersalin otomatis</b>. Di DM Instagram ${esc(S.CONFIG.chat.handle)}, tekan lama kolom chat → <b>Tempel</b> → Kirim. Kalau DM belum terbuka, klik tombol ini:</p><a class="btn primary" id="waSend" data-copy="1" href="${esc(link)}" target="_blank" rel="noopener">Salin &amp; buka DM Instagram</a>`
        : link ? `<p>WhatsApp sudah dibuka dengan pesan pesananmu — tekan <b>Kirim</b> di sana. Kalau belum terbuka, klik tombol ini:</p><a class="btn primary" id="waSend" href="${esc(link)}" target="_blank" rel="noopener">Kirim pesanan via WhatsApp</a>`
        : '<div class="notice warn small">' + (IGM ? 'Username Instagram' : 'Nomor WhatsApp') + ' toko belum diatur, jadi pesan belum bisa dikirim otomatis. Salin pesan di bawah dan kirim ke admin SKINSPACE.</div>'}
      <button class="btn ghost" id="copyMsg">Salin pesan</button>
      <h3 style="margin-top:18px">Setelah itu</h3>
      <ol class="small"><li>Admin cek ketersediaan &amp; ongkir ke alamatmu, lalu mengirim total tagihan lewat ${CH}.</li><li>Kamu transfer sesuai tagihan &amp; kirim bukti bayar di chat.</li><li>Admin memesankan produkmu di official store brand dengan alamatmu.</li><li>Nomor resi dikirim lewat ${CH}. Paket datang langsung dari official store.</li></ol>
      <details style="margin-top:8px" ${IGM ? 'open' : ''}><summary class="small"><b>Lihat isi pesan</b></summary><pre class="small" id="waMsg" style="white-space:pre-wrap;background:var(--bg);padding:10px;border-radius:10px">${esc(msg)}</pre></details>
      <p class="small" style="margin-top:12px"><a href="#/track?id=${esc(o.id)}">Lacak pesanan</a> · <a href="#/catalog">Belanja lagi</a></p></div>`;
  };
  function bindOrder() {
    const c = $('#copyMsg'); if (!c) return;
    c.addEventListener('click', () => { if (copyNow($('#waMsg').textContent)) toast('Pesan disalin'); else { $('details').open = true; toast('Salin manual dari kotak pesan'); } });
    const w = $('#waSend[data-copy]'); if (w) w.addEventListener('click', () => { copyNow($('#waMsg').textContent); });
  }

  pages.pay = (params, id) => {
    if (DROP) return pages.order(params, id);
    const o = S.order(id); if (!o) return '<p>Pesanan tidak ditemukan.</p>';
    if (o.status !== 'PENDING_PAYMENT') return `<h1>Pembayaran</h1><div class="notice info">Pesanan ${esc(o.id)} berstatus <b>${esc(S.CONFIG.statusLabel[o.status])}</b>. <a href="#/track?id=${o.id}">Lacak pesanan</a></div>`;
    const m = S.CONFIG.paymentMethods[o.paymentMethod];
    const instr = o.paymentMethod === 'qris' ? `<div style="width:180px;height:180px;margin:10px auto;background:repeating-conic-gradient(#1d1a2b 0 25%, #fff 0 50%) 0 0/22px 22px;border:8px solid #fff;outline:1px solid var(--line)"></div><p class="small muted" style="text-align:center">QR simulasi — scan dengan aplikasi bank/e-wallet</p>`
      : o.paymentMethod === 'va' ? `<p>Nomor Virtual Account (simulasi):</p><div class="stat">8808 ${String(o.createdAt).slice(-8)}</div>` : `<p>Notifikasi pembayaran dikirim ke e-wallet ${esc(o.customer.phone)} (simulasi).</p>`;
    return `<div style="max-width:520px;margin:0 auto" class="card"><span class="pill">${esc(m.label)}</span><h1 style="font-size:28px;margin-top:8px">Selesaikan pembayaran</h1>
      <p class="muted">Pesanan <b>${esc(o.id)}</b> · total <b>${fmt(o.total)}</b></p>${instr}
      <button class="btn primary" id="paySim" style="width:100%;justify-content:center">Simulasikan pembayaran berhasil</button>
      <p class="small muted" style="margin-top:10px">Di produksi, status berubah otomatis lewat webhook payment gateway (validasi signature + nominal), lalu pesanan diteruskan ke supplier.</p></div>`;
  };
  function bindPay(id) {
    if (DROP) return bindOrder();
    const b = $('#paySim'); if (!b) return;
    b.addEventListener('click', () => { const r = S.markPaid(id); toast(r === true ? 'Pembayaran terverifikasi ✓' : r === 'stock' ? 'Stok habis — pesanan dibatalkan & refund' : 'Gagal'); go('#/track?id=' + id); });
  }

  /* ---------- TRACKING ---------- */
  pages.track = (params) => {
    const id = params.get('id') || ''; const o = id ? S.order(id) : null;
    const flow = S.CONFIG.statuses;
    let body = '';
    if (id && !o) body = `<div class="notice">Pesanan <b>${esc(id)}</b> tidak ditemukan.</div>`;
    if (o) {
      const cur = flow.indexOf(o.status);
      const at = st => (o.history.filter(h => h.status === st).pop() || {}).at;
      body = `<div class="detail"><div class="card"><h3>${esc(o.id)}</h3><p class="small muted">${dateFmt(o.createdAt)} · ${esc(o.customer.name)}</p>
        ${['CANCELLED', 'COMPLAINT'].includes(o.status) ? `<div class="notice">${esc(S.CONFIG.statusLabel[o.status])}: ${esc((o.history[o.history.length - 1] || {}).note || '')}</div>` : ''}
        <ul class="timeline" style="margin-top:14px">${flow.map((st, i) => `<li class="${i < cur ? 'done' : i === cur ? 'current' : ''}"><b>${S.CONFIG.statusLabel[st]}</b>${at(st) ? `<div class="small muted">${dateFmt(at(st))}</div>` : ''}${st === 'SHIPPED' && o.resi ? `<div class="small">${esc(o.courier)} · resi <b>${esc(o.resi)}</b></div>` : ''}</li>`).join('')}</ul>
        ${DROP ? `<p class="small muted">Status di halaman ini tersimpan di perangkat ini. Konfirmasi pembayaran &amp; nomor resi dikirim admin lewat ${CH}.</p>${o.status === 'PENDING_PAYMENT' ? `<a class="btn primary" href="#/order/${o.id}">Kirim ulang ke ${CH}</a>` : ''}` : o.status === 'PENDING_PAYMENT' ? `<a class="btn primary" href="#/pay/${o.id}">Bayar sekarang</a>` : ''}
        ${['DELIVERED', 'COMPLETED'].includes(o.status) ? `<details style="margin-top:12px"><summary class="small"><b>Ajukan komplain (maks. 2×24 jam)</b></summary><textarea id="cmpNote" placeholder="Jelaskan masalah & lampirkan link video unboxing"></textarea><button class="btn sm" id="cmpBtn" style="margin-top:6px">Kirim komplain</button></details>` : ''}
      </div><div class="card" style="align-self:start"><h3>Rincian</h3><ul class="small">${o.items.map(i => `<li>${i.qty}× ${esc(i.name)} — ${fmt(i.price * i.qty)}</li>`).join('')}</ul>${summaryHtml(o)}</div></div>`;
    }
    return `<h1>Lacak pesanan</h1><form id="trkForm" class="row" style="margin-bottom:18px"><input type="text" name="id" value="${esc(id)}" placeholder="Nomor pesanan, mis. SKS-2612-XXXXX" style="max-width:360px"><button class="btn primary">Lacak</button></form>${body}
      ${!id && S.state.orders.filter(x => !x.demo).length ? `<p class="small muted">Pesanan terakhirmu: ${S.state.orders.filter(x => !x.demo).slice(0, 3).map(x => `<a href="#/track?id=${x.id}">${x.id}</a>`).join(', ')}</p>` : ''}`;
  };
  function bindTrack(params) {
    $('#trkForm').addEventListener('submit', e => { e.preventDefault(); go('#/track?id=' + encodeURIComponent(new FormData(e.target).get('id').trim())); });
    const c = $('#cmpBtn'); if (c) c.addEventListener('click', () => { S.complain(params.get('id'), $('#cmpNote').value || 'Komplain customer'); toast(DROP ? `Komplain tercatat. Kirim juga video unboxing lewat ${CH} ya` : 'Komplain terkirim, CS akan menghubungi via WhatsApp'); route(); });
  }

  /* ---------- PROFILE ---------- */
  pages.profile = () => {
    const pf = S.state.profile; const mine = S.state.orders.filter(o => !o.demo);
    const tier = pf.points >= 100 ? 'Galaxy' : pf.points >= 40 ? 'Orbit' : 'Starter';
    const sp = pf.skinProfile;
    return `<h1>Profil</h1><div class="grid g3">
      <div class="card"><div class="small muted">Member tier</div><div class="stat">${tier}</div><div class="small">${pf.points} poin · 1 poin / Rp10.000</div><div class="bar" style="margin-top:8px"><div style="width:${Math.min(100, pf.points)}%"></div></div><p class="small muted">Starter → Orbit (40) → Galaxy (100)</p></div>
      <div class="card"><div class="small muted">Profil kulit</div>${sp ? `<div><b>${esc(D.labels.skinTypes[sp.skinType])}</b>${sp.sensitive ? ' · sensitif' : ''}</div><div class="small">${sp.concerns.map(c => esc(D.labels.concerns[c])).join(', ')}</div><div class="small muted">Budget ${fmt(sp.budget)}</div>` : '<p class="small muted">Belum ada.</p>'}<a class="btn sm ghost" href="#/quiz" style="margin-top:8px">${sp ? 'Perbarui' : 'Isi'} lewat AI Quiz</a></div>
      <div class="card"><div class="small muted">Pesanan</div><div class="stat">${mine.length}</div><div class="small">Total belanja ${fmt(mine.filter(o => o.status !== 'CANCELLED' && o.status !== 'PENDING_PAYMENT').reduce((a, o) => a + o.total, 0))}</div></div></div>
      <div class="detail" style="margin-top:18px">
      <form class="card" id="pfForm"><h3>Data diri</h3>
        <div class="field"><label>Nama</label><input type="text" name="name" value="${esc(pf.name)}"></div>
        <div class="field"><label>Email</label><input type="email" name="email" value="${esc(pf.email)}"></div>
        <div class="field"><label>No. HP</label><input type="tel" name="phone" value="${esc(pf.phone)}"></div>
        <div class="field"><label>Alamat</label><textarea name="address">${esc(pf.address)}</textarea></div>
        <button class="btn primary">Simpan</button></form>
      <div class="card" style="align-self:start"><h3>Riwayat pesanan</h3>${mine.length ? `<table>${mine.map(o => `<tr><td><a href="#/track?id=${o.id}">${o.id}</a><div class="small muted">${dateFmt(o.createdAt)}</div></td><td>${fmt(o.total)}</td><td><span class="pill ${o.status === 'COMPLETED' || o.status === 'DELIVERED' ? 'ok' : o.status === 'CANCELLED' ? 'danger' : ''}">${esc(S.CONFIG.statusLabel[o.status])}</span></td></tr>`).join('')}</table>` : '<p class="small muted">Belum ada pesanan.</p>'}</div></div>`;
  };
  function bindProfile() { $('#pfForm').addEventListener('submit', e => { e.preventDefault(); const fd = new FormData(e.target); S.setProfile(Object.fromEntries(fd.entries())); toast('Profil disimpan'); }); }

  /* ======================= ROUTER ======================= */
  // Router internal: tidak bergantung pada location.hash (frame tertanam bisa membatasi hash berbentuk #/path).
  let current = /^#\//.test(location.hash) ? location.hash : '#/';
  function go(href) {
    current = href; route();
    try { if (!window.claude) history.replaceState(null, '', href); } catch (e) { /* abaikan */ }
  }
  window.go = go;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#/"]'); if (!a || e.defaultPrevented) return;
    e.preventDefault(); go(a.getAttribute('href'));
  });
  function route() {
    const raw = current.replace(/^#\/?/, '');
    const [path, qs] = raw.split('?');
    const parts = path.split('/').filter(Boolean);
    const name = parts[0] || 'home'; const arg = decodeURIComponent(parts[1] || '');
    const params = new URLSearchParams(qs || '');
    const fn = pages[name] || pages.home;
    app.innerHTML = fn(params, arg);
    $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.r === name));
    $('#nav').classList.remove('open');
    ({ catalog: bindCatalog, product: () => bindProduct(arg), quiz: bindQuiz, chat: () => bindChat(params), cart: bindCart, checkout: bindCheckout, pay: () => bindPay(arg), order: bindOrder, track: () => bindTrack(params), profile: bindProfile, admin: () => window.Admin && window.Admin.bind() }[name] || (() => {}))();
    document.title = 'SKINSPACE — ' + ({ home: 'One-stop skincare ParagonCorp', catalog: 'Katalog', brands: 'Brand', quiz: 'AI Skin Quiz', chat: 'AI Assistant', cart: 'Keranjang', checkout: 'Checkout', order: 'Pesanan dibuat', track: 'Lacak Pesanan', profile: 'Profil', admin: 'Admin Dashboard' }[name] || 'Produk');
    if (!['quiz'].includes(name)) window.scrollTo(0, 0);
  }
  window.SkinApp = { pages, route, productCard, esc, fmt, brandOf, catName, dateFmt, toast, DROP, copyNow };
  $('#menuToggle').addEventListener('click', () => $('#nav').classList.toggle('open'));
  window.addEventListener('hashchange', () => { if (/^#\//.test(location.hash) && location.hash !== current) { current = location.hash; route(); } });
  const start = d => { if (d && d.route) current = d.route; $('#cartCount').textContent = S.cartCount(); route(); };
  window.claude?.hot?.snapshot?.(() => ({ route: current }));
  document.addEventListener('DOMContentLoaded', () => { window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {}); });
})();
