/* SKINSPACE Admin Dashboard (MVP). Di produksi: dilindungi login + role (admin, ops, cs). */
(function () {
  const D = window.SKINSPACE_DATA, S = window.Store, A = window.SkinApp;
  const { esc, fmt, brandOf, catName, dateFmt } = A;
  const DROP = S.CONFIG.mode === 'dropship', SHOP = S.CONFIG.shop;
  const CH = S.CONFIG.chat.name, IGM = S.CONFIG.chat.channel === 'instagram';
  const $ = (s, el = document) => el.querySelector(s); const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  let tab = 'overview';
  const TABS = [['overview', '📊 Ringkasan'], ['orders', '📦 Pesanan'], ['products', '🧴 Produk'], ['stock', '📉 Stok supplier'], ['brands', '🏷️ Brand'], ['suppliers', '🤝 Supplier'], ['transactions', '💳 Transaksi'], ['reports', '📈 Laporan']];

  const valid = () => S.state.orders.filter(o => !['PENDING_PAYMENT', 'CANCELLED'].includes(o.status));
  // Dropship: modal per pesanan = total bayar di official store (diisi admin); bila belum diisi, estimasi harga produk + ongkir.
  const costOf = o => o.supplierCost ?? (o.items.reduce((s, i) => s + i.price * i.qty, 0) + (o.shipping || 0));
  function metrics(orders) {
    if (DROP) {
      const revenue = orders.reduce((a, o) => a + o.total, 0), cogs = orders.reduce((a, o) => a + costOf(o), 0);
      return { revenue, cogs, gross: revenue - cogs, fees: 0, contrib: revenue - cogs, n: orders.length, aov: orders.length ? revenue / orders.length : 0 };
    }
    const revenue = orders.reduce((a, o) => a + o.subtotal - o.discount, 0);
    const cogs = orders.reduce((a, o) => a + o.items.reduce((s, i) => s + (i.cost || i.price * 0.75) * i.qty, 0), 0);
    const fees = orders.reduce((a, o) => a + o.paymentFee + o.shippingSubsidy, 0);
    return { revenue, cogs, gross: revenue - cogs, fees, contrib: revenue - cogs - fees, n: orders.length, aov: orders.length ? revenue / orders.length : 0 };
  }
  function bestSellers() {
    const m = {}; valid().forEach(o => o.items.forEach(i => { m[i.id] = m[i.id] || { id: i.id, name: i.name, qty: 0, rev: 0 }; m[i.id].qty += i.qty; m[i.id].rev += i.qty * i.price; }));
    return Object.values(m).sort((a, b) => b.qty - a.qty);
  }
  const pill = st => `<span class="pill ${['COMPLETED', 'DELIVERED'].includes(st) ? 'ok' : st === 'CANCELLED' ? 'danger' : st === 'COMPLAINT' || st === 'PENDING_PAYMENT' ? 'warn' : ''}">${esc(S.CONFIG.statusLabel[st])}</span>`;

  const views = {
    overview() {
      const m = metrics(valid());
      const pending = S.state.orders.filter(o => ['PAID', 'FORWARDED', 'PACKED'].includes(o.status)).length;
      const low = S.products().filter(p => p.purchasable && S.stockOf(p.id) <= S.CONFIG.lowStock);
      const complaints = S.state.orders.filter(o => o.status === 'COMPLAINT').length;
      // penjualan 14 hari
      const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 13 + i); return d; });
      const perDay = days.map(d => valid().filter(o => o.createdAt >= d.getTime() && o.createdAt < d.getTime() + 86400000).reduce((a, o) => a + o.subtotal - o.discount, 0));
      const mx = Math.max(...perDay, 1);
      const clicks = S.state.clicks || []; const byId = {}; clicks.forEach(c => { byId[c.id] = (byId[c.id] || 0) + 1; });
      const topClicks = Object.entries(byId).sort((a, b) => b[1] - a[1]).slice(0, 5);
      return `${S.hasDemo() ? `<div class="notice warn small">⚠️ Dashboard sedang menampilkan <b>data demo (simulasi)</b>, bukan penjualan sungguhan. <button class="btn sm ghost" id="clearDemo">Hapus data demo</button></div>` : `<div class="notice info small">Tidak ada data demo. Angka di bawah hanya dari aktivitas di browser ini. <button class="btn sm ghost" id="loadDemo">Muat data demo (simulasi)</button></div>`}
      ${DROP ? `<div class="card" style="margin-top:14px"><div class="row between"><h3>Mode dropship</h3>${S.contactReady() ? `<span class="pill ok">${esc(CH)} toko: ${esc(S.CONFIG.chat.handle)}</span>` : `<span class="pill warn">${IGM ? 'Username Instagram' : 'Nomor WhatsApp'} toko belum diatur</span>`}</div>
        <p class="small muted">Pesanan pembeli masuk ke ${esc(CH)} toko. Tempel pesannya di <b>Pesanan → Impor pesanan</b>, lalu ikuti tombolnya: ongkir → tagihan → bayar diterima → beli di ${esc(SHOP.sourceStore)} dengan alamat pembeli → resi.</p>
        <div class="grid g3" style="margin-top:8px">${[['PENDING_PAYMENT', 'Menunggu ongkir / bayar'], ['PAID', 'Perlu dibelikan'], ['FORWARDED', 'Perlu input resi']].map(([st, l]) => `<div><div class="stat" style="font-size:26px">${S.state.orders.filter(o => o.status === st).length}</div><div class="small muted">${l}</div></div>`).join('')}</div>
        ${S.contactReady() ? '' : IGM ? '<p class="small">Isi username Instagram toko di <code>mvp/data/shop-config.js</code> (tanpa @).</p>' : '<p class="small">Isi nomor di <code>mvp/data/shop-config.js</code> (format 62…). Nomor ini akan terlihat publik di website.</p>'}</div>` : `<div class="card" style="margin-top:14px"><div class="row between"><h3>Mode affiliate · klik tombol Beli</h3><span class="v" style="font-size:26px;font-weight:700">${clicks.length}</span></div>
        <p class="small muted">Klik ke toko resmi yang tercatat di browser ini. Pesanan &amp; komisi sungguhan dipantau di dashboard program affiliate (mis. Shopee Affiliate).</p>
        ${topClicks.length ? `<table>${topClicks.map(([id, n]) => `<tr class="small"><td>${esc((S.product(id) || { name: id }).name)}</td><td style="text-align:right"><b>${n}</b></td></tr>`).join('')}</table>` : '<p class="small muted">Belum ada klik.</p>'}</div>`}
      <div class="grid g4" style="margin-top:14px">
        <div class="card kpi"><span class="small muted">${DROP ? 'Dana masuk (30 hr)' : 'Penjualan bersih (30 hr)'}</span><span class="v">${fmt(m.revenue)}</span><span class="small">${m.n} pesanan · AOV ${fmt(m.aov)}</span></div>
        <div class="card kpi"><span class="small muted">${DROP ? 'Untung (dana masuk − modal)' : 'Laba kotor (asumsi)'}</span><span class="v">${fmt(m.gross)}</span><span class="small">GPM ${m.revenue ? Math.round(m.gross / m.revenue * 100) : 0}%</span></div>
        <div class="card kpi"><span class="small muted">Perlu diproses</span><span class="v">${pending}</span><span class="small">${complaints} komplain</span></div>
        ${DROP ? `<div class="card kpi"><span class="small muted">Modal belanja di official store</span><span class="v">${fmt(m.cogs)}</span><span class="small">tanpa stok</span></div>` : `<div class="card kpi"><span class="small muted">Stok menipis</span><span class="v">${low.length}</span><span class="small">≤ ${S.CONFIG.lowStock} unit</span></div>`}
      </div>
      <div class="card" style="margin-top:16px"><h3>Penjualan 14 hari terakhir</h3>
        <div style="display:flex;align-items:flex-end;gap:6px;height:160px;margin-top:10px">${perDay.map((v, i) => `<div title="${days[i].toLocaleDateString('id-ID')}: ${fmt(v)}" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px"><div style="width:100%;max-width:28px;height:${Math.max(2, v / mx * 130)}px;background:var(--brand);border-radius:6px 6px 2px 2px"></div><span class="small muted" style="font-size:10px">${days[i].getDate()}</span></div>`).join('')}</div></div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>Top 5 produk terlaris</h3>${bestSellers().slice(0, 5).map((b, i, arr) => `<div style="margin:8px 0"><div class="row between small"><span>${esc(b.name)}</span><b>${b.qty}</b></div><div class="bar"><div style="width:${b.qty / arr[0].qty * 100}%"></div></div></div>`).join('')}</div>
        <div class="card"><h3>Pesanan terbaru</h3><table>${S.state.orders.slice(0, 6).map(o => `<tr><td class="small">${esc(o.id)}<br><span class="muted">${esc(o.customer.name)}</span></td><td class="small">${fmt(o.total)}</td><td>${pill(o.status)}</td></tr>`).join('')}</table></div>
      </div>`;
    },
    orders() {
      if (DROP) return dropshipOrders();
      const f = views._of || 'open';
      const list = S.state.orders.filter(o => f === 'all' ? true : f === 'open' ? ['PENDING_PAYMENT', 'PAID', 'FORWARDED', 'PACKED', 'SHIPPED', 'COMPLAINT'].includes(o.status) : o.status === f);
      const nextLabel = { PAID: 'Teruskan ke supplier', FORWARDED: 'Tandai dikemas', PACKED: 'Input resi & kirim', SHIPPED: 'Tandai diterima', DELIVERED: 'Selesaikan' };
      return `<div class="chips" style="margin-bottom:12px">${[['open', 'Perlu tindakan'], ['PAID', 'Baru dibayar'], ['SHIPPED', 'Dikirim'], ['COMPLAINT', 'Komplain'], ['all', 'Semua']].map(([k, l]) => `<button class="chip ${f === k ? 'active' : ''}" data-of="${k}">${l}</button>`).join('')}</div>
      <div class="card table-wrap"><table><tr><th>Pesanan</th><th>Customer</th><th>Item</th><th>Total</th><th>Status</th><th>Aksi</th></tr>
      ${list.map(o => `<tr><td><a href="#/track?id=${o.id}">${esc(o.id)}</a><div class="small muted">${dateFmt(o.createdAt)}</div></td><td class="small">${esc(o.customer.name)}<br><span class="muted">${esc(S.CONFIG.shippingZones[o.customer.zone]?.label || '')}</span></td>
        <td class="small">${o.items.map(i => `${i.qty}× ${esc(i.name)}`).join('<br>')}</td><td class="small">${fmt(o.total)}<br><span class="muted">${esc(S.CONFIG.paymentMethods[o.paymentMethod].label)}</span></td><td>${pill(o.status)}${o.resi ? `<div class="small muted">${esc(o.resi)}</div>` : ''}</td>
        <td>${nextLabel[o.status] ? `<button class="btn sm primary" data-adv="${o.id}">${nextLabel[o.status]}</button>` : ''}${o.status === 'PENDING_PAYMENT' ? `<button class="btn sm ghost" data-paid="${o.id}">Verifikasi bayar</button>` : ''}${['PENDING_PAYMENT', 'PAID', 'FORWARDED', 'COMPLAINT'].includes(o.status) ? ` <button class="btn sm ghost" data-cancel="${o.id}">${o.status === 'COMPLAINT' ? 'Refund' : 'Batalkan'}</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">Tidak ada pesanan.</td></tr>'}</table></div>
      <p class="small muted">Alur: Bayar → Verifikasi (webhook) → Teruskan ke supplier (email/WA template + PO) → Dikemas → Resi → Diterima → Selesai (auto 3 hari setelah diterima).</p>`;
    },
    products() {
      return `<div class="row between"><p class="muted small">${D.products.length} SKU · ${D.products.filter(p => p.purchasable).length} siap jual · ${D.products.filter(p => !p.purchasable).length} menunggu verifikasi harga</p><button class="btn sm ghost" id="exportCsv">⧉ Salin CSV</button></div>
      <div class="card table-wrap"><table><tr><th>Produk</th><th>Kategori</th><th>Harga ref.</th><th>HPP asumsi</th><th>Margin</th><th>Data</th><th>Aktif</th></tr>
      ${S.allProducts().map(p => `<tr><td class="small"><a href="#/product/${p.id}">${esc(p.name)}</a><div class="muted">${esc(brandOf(p.brand).name)} · ${esc(p.id)}</div></td><td class="small">${esc(catName(p.category))}</td>
        <td><input type="number" data-price="${p.id}" value="${p.price ?? ''}" placeholder="verifikasi" style="width:110px"></td><td class="small">${p.costAssumption ? fmt(p.costAssumption) : '–'}</td><td class="small">${p.price && p.costAssumption ? Math.round((p.price - p.costAssumption) / p.price * 100) + '%' : '–'}</td>
        <td>${p.priceOfficial ? '<span class="pill ok">harga resmi</span>' : p.priceStatus === 'indikatif' ? '<span class="pill ok">harga ref.</span>' : '<span class="pill warn">harga ?</span>'} ${p.ingredientsVerified ? '<span class="pill ok">INCI</span>' : '<span class="pill grey">INCI ?</span>'}</td>
        <td><input type="checkbox" data-active="${p.id}" ${p.active === false ? '' : 'checked'}></td></tr>`).join('')}</table></div>
      <p class="small muted">Mengisi harga pada produk berstatus "verifikasi" langsung membuatnya bisa dibeli (status harga → indikatif). Perubahan disimpan lokal di MVP.</p>`;
    },
    stock() {
      if (DROP) return `<div class="notice info small">Mode dropship: SKINSPACE tidak menyimpan stok. Ketersediaan mengikuti official store brand — cek saat membelikan pesanan (Pesanan → "Cari di ${esc(SHOP.sourceStore)}"). Bila produk habis, kabari pembeli lewat ${esc(CH)} dan tawarkan pengganti atau refund.</div>`;
      const list = S.products().filter(p => p.purchasable).sort((a, b) => S.stockOf(a.id) - S.stockOf(b.id));
      return `<div class="notice info small">MVP: stok = stok milik SKINSPACE / alokasi supplier. Produksi: sinkron harian dari price-list & stok supplier (Google Sheet/API) + alert WhatsApp bila ≤ ${S.CONFIG.lowStock}.</div>
      <div class="card table-wrap" style="margin-top:12px"><table><tr><th>Produk</th><th>Stok</th><th>Status</th><th>Terjual 30 hr</th><th>Perkiraan habis</th><th>Restock</th></tr>
      ${list.map(p => { const st = S.stockOf(p.id); const sold = (bestSellers().find(b => b.id === p.id) || {}).qty || 0; const days = sold ? Math.round(st / (sold / 30)) : '∞';
        return `<tr><td class="small">${esc(p.name)}</td><td><b>${st}</b></td><td>${st === 0 ? '<span class="pill danger">Habis</span>' : st <= S.CONFIG.lowStock ? '<span class="pill warn">Menipis</span>' : '<span class="pill ok">Aman</span>'}</td><td>${sold}</td><td class="small">${days} hari</td><td><button class="btn sm ghost" data-restock="${p.id}">+12</button></td></tr>`; }).join('')}</table></div>`;
    },
    brands() {
      return `<div class="card table-wrap"><table><tr><th>Brand</th><th>Status</th><th>Segmen</th><th>SKU</th><th>Siap jual</th></tr>${D.brands.map(b => `<tr><td><b style="color:${b.color}">●</b> ${esc(b.name)}</td><td>${esc(b.status)}</td><td class="small">${esc(b.segment)}</td><td>${D.products.filter(p => p.brand === b.id).length}</td><td>${D.products.filter(p => p.brand === b.id && p.purchasable).length}</td></tr>`).join('')}</table></div>
      <p class="small muted">Semua brand di bawah ParagonCorp. Putri (hair care) dan brand lain di luar skincare tidak dimasukkan katalog fase 1.</p>`;
    },
    suppliers() {
      return `<div class="card table-wrap"><table><tr><th>Supplier / jalur</th><th>Tipe</th><th>Status</th><th>Dropship</th><th>MOQ</th><th>Lead time</th><th>Catatan</th></tr>
      ${S.state.suppliers.map(s => `<tr><td class="small"><b>${esc(s.name)}</b></td><td class="small">${esc(s.type)}</td><td><span class="pill ${/siap/i.test(s.status) ? 'ok' : 'warn'}">${esc(s.status)}</span></td><td class="small">${esc(s.dropship)}</td><td class="small">${esc(s.moq)}</td><td class="small">${esc(s.leadTime)}</td><td class="small muted">${esc(s.notes)}</td></tr>`).join('')}</table></div>
      <form class="card" id="supForm" style="margin-top:14px"><h3>Tambah kandidat supplier</h3><div class="grid g3">
        <div class="field"><label>Nama</label><input type="text" name="name" required></div><div class="field"><label>Tipe</label><input type="text" name="type" placeholder="Distributor / grosir / toko"></div><div class="field"><label>Status</label><input type="text" name="status" value="Kandidat — perlu survei"></div>
        <div class="field"><label>Dropship?</label><input type="text" name="dropship" value="Negosiasi"></div><div class="field"><label>MOQ</label><input type="text" name="moq"></div><div class="field"><label>Lead time</label><input type="text" name="leadTime"></div></div>
        <div class="field"><label>Catatan (legalitas, bukti faktur resmi, retur)</label><input type="text" name="notes"></div><button class="btn primary">Simpan</button></form>`;
    },
    transactions() {
      const list = S.state.orders.filter(o => o.status !== 'PENDING_PAYMENT');
      const tot = list.filter(o => o.status !== 'CANCELLED').reduce((a, o) => ({ gross: a.gross + o.total, fee: a.fee + o.paymentFee }), { gross: 0, fee: 0 });
      return `<div class="grid g3"><div class="card kpi"><span class="small muted">Dana masuk</span><span class="v">${fmt(tot.gross)}</span></div><div class="card kpi"><span class="small muted">Biaya payment gateway</span><span class="v">${fmt(tot.fee)}</span></div><div class="card kpi"><span class="small muted">Net settlement</span><span class="v">${fmt(tot.gross - tot.fee)}</span></div></div>
      <div class="card table-wrap" style="margin-top:14px"><table><tr><th>Waktu</th><th>Pesanan</th><th>Metode</th><th>Nominal</th><th>Fee</th><th>Net</th><th>Status</th></tr>
      ${list.map(o => `<tr class="small"><td>${dateFmt((o.history.find(h => h.status === 'PAID') || o.history[0]).at)}</td><td>${esc(o.id)}</td><td>${esc(S.CONFIG.paymentMethods[o.paymentMethod].label)}</td><td>${fmt(o.total)}</td><td>${fmt(o.paymentFee)}</td><td>${fmt(o.total - o.paymentFee)}</td><td>${o.status === 'CANCELLED' ? '<span class="pill danger">Refund</span>' : '<span class="pill ok">Settled</span>'}</td></tr>`).join('')}</table></div>`;
    },
    reports() {
      const m = metrics(valid());
      const byBrand = {}, byCat = {};
      valid().forEach(o => o.items.forEach(i => { const p = S.product(i.id); if (!p) return; byBrand[p.brand] = (byBrand[p.brand] || 0) + i.qty * i.price; byCat[p.category] = (byCat[p.category] || 0) + i.qty * i.price; }));
      const bars = (obj, label) => { const mx = Math.max(...Object.values(obj), 1); return Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div style="margin:8px 0"><div class="row between small"><span>${esc(label(k))}</span><b>${fmt(v)}</b></div><div class="bar"><div style="width:${v / mx * 100}%"></div></div></div>`).join(''); };
      return `<div class="card"><h3>${DROP ? 'Laba-rugi dropship (30 hari)' : 'Laba-rugi kontribusi (30 hari, asumsi HPP 75%)'}</h3><table>
        <tr><td>${DROP ? 'Dana masuk dari pembeli (produk + ongkir)' : 'Penjualan bersih (setelah diskon)'}</td><td style="text-align:right">${fmt(m.revenue)}</td></tr><tr><td>${DROP ? 'Modal: total bayar di official store' : 'HPP (asumsi)'}</td><td style="text-align:right">−${fmt(m.cogs)}</td></tr>
        <tr><th>Laba kotor</th><th style="text-align:right">${fmt(m.gross)}</th></tr><tr><td>Biaya payment + subsidi ongkir</td><td style="text-align:right">−${fmt(m.fees)}</td></tr>
        <tr><th>Margin kontribusi</th><th style="text-align:right">${fmt(m.contrib)} (${m.revenue ? Math.round(m.contrib / m.revenue * 100) : 0}%)</th></tr></table>
        <p class="small muted">Belum termasuk biaya tetap (marketing, tools, gaji) — lihat proyeksi keuangan.</p></div>
      <div class="grid g2" style="margin-top:14px"><div class="card"><h3>Penjualan per brand</h3>${bars(byBrand, k => brandOf(k).name)}</div><div class="card"><h3>Penjualan per kategori</h3>${bars(byCat, catName)}</div></div>
      <div class="card table-wrap" style="margin-top:14px"><h3>Analisis produk terlaris</h3><table><tr><th>#</th><th>Produk</th><th>Unit</th><th>Omzet</th><th>Kontribusi</th></tr>${bestSellers().map((b, i) => `<tr class="small"><td>${i + 1}</td><td>${esc(b.name)}</td><td>${b.qty}</td><td>${fmt(b.rev)}</td><td>${m.revenue ? (b.rev / m.revenue * 100).toFixed(1) : 0}%</td></tr>`).join('')}</table></div>
      <div class="row" style="margin-top:14px"><button class="btn ghost sm" id="resetDemo">Reset semua data (browser ini)</button></div>`;
    }
  };

  function dropshipOrders() {
    const f = views._of || 'open';
    const list = S.state.orders.filter(o => f === 'all' ? true : f === 'open' ? ['PENDING_PAYMENT', 'PAID', 'FORWARDED', 'SHIPPED', 'DELIVERED', 'COMPLAINT'].includes(o.status) : o.status === f);
    const wa = (o, text, label) => { if (IGM) return `<button class="btn sm" data-copytext="${esc(text)}">${label.replace('Kirim', 'Salin').replace(' (WA)', '')}</button>`; const l = S.waLink(o.customer.phone, text); return l ? `<a class="btn sm" href="${esc(l)}" target="_blank" rel="noopener">${label}</a>` : `<span class="small muted">No. HP pembeli tidak valid</span>`; };
    const act = o => {
      if (o.status === 'PENDING_PAYMENT') return `<div class="row"><input type="number" min="0" step="500" data-shipin="${o.id}" value="${o.shippingPending ? '' : o.shipping}" placeholder="Ongkir" style="width:96px" aria-label="Ongkir"><button class="btn sm ghost" data-ship="${o.id}">Simpan ongkir</button></div>
        ${o.shippingPending ? '<div class="small muted">Cek ongkir: masukkan produk ke keranjang ' + esc(SHOP.sourceStore) + ' dengan alamat pembeli.</div>' : `<div class="row" style="margin-top:6px">${wa(o, S.billMessage(o), 'Kirim tagihan (WA)')}<button class="btn sm primary" data-paid="${o.id}">Pembayaran diterima</button></div>`}`;
      if (o.status === 'PAID') return `<div class="small">${o.items.map(i => { const p = S.product(i.id); return p ? `<a href="${esc(p.buyUrl)}" target="_blank" rel="noopener">Cari ${esc(i.name.slice(0, 28))}… di ${esc(SHOP.sourceStore)} ↗</a>` : ''; }).join('<br>')}</div>
        <div class="row" style="margin-top:6px"><input type="number" min="1" data-costin="${o.id}" placeholder="Total bayar di ${esc(SHOP.sourceStore)}" style="width:150px" aria-label="Total bayar"><button class="btn sm primary" data-fwd="${o.id}">Sudah dipesan</button></div>`;
      if (o.status === 'FORWARDED') return `<div class="row"><input type="text" data-courier="${o.id}" placeholder="Kurir (mis. SPX)" style="width:110px" aria-label="Kurir"><input type="text" data-resi="${o.id}" placeholder="No. resi" style="width:140px" aria-label="Nomor resi"><button class="btn sm primary" data-shipped="${o.id}">Simpan resi</button></div>`;
      if (o.status === 'SHIPPED') return `<div class="row">${wa(o, S.shipMessage(o), 'Kirim resi (WA)')}<button class="btn sm primary" data-adv="${o.id}">Tandai diterima</button></div>`;
      if (o.status === 'DELIVERED') return `<button class="btn sm primary" data-adv="${o.id}">Selesaikan</button>`;
      return '';
    };
    return `<div class="grid g2" style="margin-bottom:14px">
      <div class="card"><h3>📥 Impor pesanan dari ${esc(CH)}</h3><p class="small muted">${IGM ? 'Di DM Instagram pembeli: tekan lama pesan pesanan → Salin (di laptop: blok teksnya → Ctrl+C).' : 'Di chat WhatsApp pembeli: tekan lama pesan pesanan → Salin.'} Tempel di sini.</p>
        <textarea id="impText" rows="5" placeholder="Halo SKINSPACE, saya mau pesan:&#10;Kode pesanan: SKS-…"></textarea><button class="btn primary sm" id="impBtn" style="margin-top:6px">Impor pesanan</button></div>
      <div class="card"><h3>💳 Info pembayaran di tagihan</h3><p class="small muted">Rekening / e-wallet tujuan transfer. Tersimpan <b>hanya di browser ini</b>, tidak tampil di website.</p>
        <textarea id="payInfo" rows="3" placeholder="mis. BCA 123xxxx a.n. Nama Kamu / DANA 08xx">${esc(S.state.admin.paymentInfo || '')}</textarea><button class="btn sm ghost" id="payInfoSave" style="margin-top:6px">Simpan</button></div></div>
      <div class="chips" style="margin-bottom:12px">${[['open', 'Perlu tindakan'], ['PENDING_PAYMENT', 'Menunggu bayar'], ['PAID', 'Perlu dibelikan'], ['FORWARDED', 'Perlu resi'], ['COMPLAINT', 'Komplain'], ['all', 'Semua']].map(([k, l]) => `<button class="chip ${f === k ? 'active' : ''}" data-of="${k}">${l}</button>`).join('')}</div>
      <div class="card table-wrap"><table><tr><th>Pesanan</th><th>Pembeli &amp; alamat</th><th>Item</th><th>Total</th><th>Status</th><th>Langkah berikutnya</th></tr>
      ${list.map(o => `<tr><td><a href="#/track?id=${o.id}">${esc(o.id)}</a><div class="small muted">${dateFmt(o.createdAt)}</div>${o.demo ? '<span class="pill grey">demo</span>' : ''}</td>
        <td class="small"><b>${esc(o.customer.name)}</b><br>${esc(o.customer.phone)}<br><span class="muted">${esc(o.customer.address)}${o.customer.city ? ', ' + esc(o.customer.city) : ''}</span>${o.note ? `<br><i>Catatan: ${esc(o.note)}</i>` : ''}</td>
        <td class="small">${o.items.map(i => `${i.qty}× ${esc(i.name)}`).join('<br>')}${o.priceWarning ? `<div class="pill warn">${esc(o.priceWarning)}</div>` : ''}</td>
        <td class="small">${fmt(o.total)}${o.shippingPending ? '<br><span class="muted">+ ongkir?</span>' : ''}${o.supplierCost != null ? `<br><span class="muted">modal ${fmt(o.supplierCost)}</span><br><b style="color:${o.total - o.supplierCost >= 0 ? 'var(--ok)' : 'var(--danger, #c0392b)'}">untung ${fmt(o.total - o.supplierCost)}</b>` : ''}</td>
        <td>${pill(o.status)}${o.resi ? `<div class="small muted">${esc(o.courier || '')} ${esc(o.resi)}</div>` : ''}</td>
        <td>${act(o)}${['PENDING_PAYMENT', 'PAID', 'FORWARDED', 'COMPLAINT'].includes(o.status) ? ` <button class="btn sm ghost" data-cancel="${o.id}" style="margin-top:6px">${o.status === 'COMPLAINT' || o.status === 'PAID' || o.status === 'FORWARDED' ? 'Batalkan & refund' : 'Batalkan'}</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">Belum ada pesanan. Pesanan dari website masuk ke ${esc(CH)} toko — tempel pesannya di kotak impor di atas.</td></tr>'}</table></div>
      <p class="small muted">Alur dropship: pesan pesanan masuk di ${esc(CH)} → impor → isi ongkir → kirim tagihan → pembayaran diterima → beli di ${esc(SHOP.sourceStore)} (official store) dengan <b>alamat pembeli</b>, catat total bayar → input resi → kirim resi ke pembeli → diterima → selesai.</p>`;
  }

  A.pages.admin = () => `<div class="row between"><h1>Admin Dashboard</h1><span class="pill grey">MVP · tanpa login</span></div>
    <div class="admin"><nav class="admin-nav">${TABS.map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? 'active' : ''}">${l}</button>`).join('')}</nav><section id="adminView">${views[tab]()}</section></div>`;

  function rerender() { $('#adminView').innerHTML = views[tab](); $$('.admin-nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab)); bindView(); }
  function bindView() {
    $$('[data-of]').forEach(b => b.addEventListener('click', () => { views._of = b.dataset.of; rerender(); }));
    $$('[data-adv]').forEach(b => b.addEventListener('click', () => { S.advance(b.dataset.adv); A.toast('Status diperbarui'); rerender(); }));
    $$('[data-paid]').forEach(b => b.addEventListener('click', () => { const r = S.markPaid(b.dataset.paid); A.toast(r === true ? (DROP ? 'Pembayaran diterima — saatnya beli di official store' : 'Pembayaran diverifikasi') : r === 'shipping' ? 'Isi ongkir dulu' : 'Stok kurang — dibatalkan'); rerender(); }));
    const val = (attr, id) => { const el = $(`[${attr}="${id}"]`); return el ? el.value.trim() : ''; };
    $$('[data-ship]').forEach(b => b.addEventListener('click', () => { const v = val('data-shipin', b.dataset.ship); if (v === '') return A.toast('Isi ongkir (0 bila gratis ongkir)'); S.setShipping(b.dataset.ship, +v); A.toast('Ongkir disimpan — kirim tagihan ke pembeli'); rerender(); }));
    $$('[data-fwd]').forEach(b => b.addEventListener('click', () => { const r = S.advance(b.dataset.fwd, { supplierCost: +val('data-costin', b.dataset.fwd) }); A.toast(r === 'cost' ? 'Isi total bayar di official store dulu' : 'Tercatat: sudah dipesan ke official store'); rerender(); }));
    $$('[data-shipped]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.shipped; const r = S.advance(id, { courier: val('data-courier', id), resi: val('data-resi', id) }); A.toast(r === 'resi' ? 'Isi nomor resi dulu' : 'Resi disimpan — kirim ke pembeli lewat WA'); rerender(); }));
    $$('[data-copytext]').forEach(b => b.addEventListener('click', () => { A.toast(A.copyNow(b.dataset.copytext) ? 'Disalin — tempel di DM pembeli' : 'Gagal menyalin'); }));
    const ib = $('#impBtn'); if (ib) ib.addEventListener('click', () => { const r = S.importOrder($('#impText').value); if (r.error) { A.toast(r.error); return; } A.toast('Pesanan ' + r.order.id + ' diimpor'); views._of = 'open'; rerender(); });
    const ps = $('#payInfoSave'); if (ps) ps.addEventListener('click', () => { S.setAdmin({ paymentInfo: $('#payInfo').value.trim() }); A.toast('Info pembayaran disimpan di browser ini'); });
    // Konfirmasi dua langkah (dialog confirm() bisa diblokir di frame tertanam)
    const twoStep = (b, fn) => { if (b.dataset.armed) return fn(); b.dataset.armed = '1'; const t = b.textContent; b.textContent = 'Klik lagi untuk yakin'; setTimeout(() => { delete b.dataset.armed; b.textContent = t; }, 3000); };
    $$('[data-cancel]').forEach(b => b.addEventListener('click', () => twoStep(b, () => { S.cancel(b.dataset.cancel, 'Dibatalkan admin'); rerender(); })));
    $$('[data-restock]').forEach(b => b.addEventListener('click', () => { S.state.stock[b.dataset.restock] = S.stockOf(b.dataset.restock) + 12; S.save(); rerender(); }));
    $$('[data-price]').forEach(i => i.addEventListener('change', () => {
      const v = parseInt(i.value, 10); const id = i.dataset.price; const ov = S.state.productOverrides[id] = S.state.productOverrides[id] || {};
      if (v > 0) Object.assign(ov, { price: v, priceStatus: 'indikatif', purchasable: true, costAssumption: Math.round(v * 0.75 / 100) * 100, fulfillment: 'stock' });
      if (!(id in S.state.stock)) S.state.stock[id] = 10;
      S.save(); A.toast('Harga disimpan'); rerender();
    }));
    $$('[data-active]').forEach(c => c.addEventListener('change', () => { const ov = S.state.productOverrides[c.dataset.active] = S.state.productOverrides[c.dataset.active] || {}; ov.active = c.checked; S.save(); }));
    const ex = $('#exportCsv'); if (ex) ex.addEventListener('click', () => {
      const cols = ['id', 'brand', 'name', 'category', 'price', 'priceStatus', 'priceOfficial', 'priceSource', 'keyIngredients', 'ingredientsVerified', 'skinTypes', 'concerns', 'sourceUrl'];
      const csv = [cols.join(',')].concat(S.allProducts().map(p => cols.map(c => '"' + String(Array.isArray(p[c]) ? p[c].join('; ') : p[c] ?? '').replace(/"/g, '""') + '"').join(','))).join('\n');
      navigator.clipboard.writeText(csv).then(() => A.toast('CSV katalog disalin ke clipboard'), () => A.toast('Gagal menyalin, gunakan mvp/data/catalog.csv'));
    });
    const sf = $('#supForm'); if (sf) sf.addEventListener('submit', e => { e.preventDefault(); const o = Object.fromEntries(new FormData(sf).entries()); o.id = 'sup-' + Date.now(); S.state.suppliers.push(o); S.save(); rerender(); });
    const ld = $('#loadDemo'); if (ld) ld.addEventListener('click', () => { S.loadDemo(); A.toast('Data demo dimuat (simulasi)'); rerender(); });
    const cd = $('#clearDemo'); if (cd) cd.addEventListener('click', () => twoStep(cd, () => { S.clearDemo(); A.toast('Data demo dihapus'); rerender(); }));
    const rd = $('#resetDemo'); if (rd) rd.addEventListener('click', () => twoStep(rd, () => S.reset()));
  }
  window.Admin = { bind() { $$('.admin-nav button').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; rerender(); })); bindView(); } };
})();
