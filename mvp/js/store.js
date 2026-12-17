/* SKINSPACE store: state + persistence (localStorage, fallback in-memory). Di produksi diganti API + PostgreSQL. */
(function () {
  const D = window.SKINSPACE_DATA;
  const KEY = 'skinspace.v1';
  const mem = {};
  const storage = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return mem[k] ?? null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  };

  // Konstanta bisnis (ASUMSI — lihat docs/09-financial-projection.md)
  const CONFIG = {
    shippingZones: { jabodetabek: { label: 'Jabodetabek', fee: 10000, eta: '1–2 hari' }, jawa: { label: 'Jawa (luar Jabodetabek)', fee: 15000, eta: '2–3 hari' }, luar: { label: 'Luar Jawa', fee: 25000, eta: '3–7 hari' } },
    freeShippingMin: 150000, freeShippingCap: 10000,
    paymentMethods: { qris: { label: 'QRIS', feePct: 0.007, feeFlat: 0 }, va: { label: 'Virtual Account', feePct: 0, feeFlat: 4000 }, ewallet: { label: 'E-wallet (GoPay/OVO/DANA)', feePct: 0.02, feeFlat: 0 } },
    statuses: ['PENDING_PAYMENT', 'PAID', 'FORWARDED', 'PACKED', 'SHIPPED', 'DELIVERED', 'COMPLETED'],
    statusLabel: { PENDING_PAYMENT: 'Menunggu pembayaran', PAID: 'Pembayaran terverifikasi', FORWARDED: 'Diteruskan ke supplier/gudang', PACKED: 'Dikemas', SHIPPED: 'Dikirim', DELIVERED: 'Diterima', COMPLETED: 'Selesai', CANCELLED: 'Dibatalkan', COMPLAINT: 'Komplain diproses' },
    lowStock: 5,
    // 'affiliate' = pembelian sungguhan terjadi di official store (tanpa stok); checkout SKINSPACE hanya simulasi
    mode: 'affiliate'
  };

  // PRNG deterministik untuk data demo
  function rng(seed) { return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }

  function seedDemo() {
    const r = rng(42);
    const sellable = D.products.filter(p => p.purchasable);
    const stock = {}; sellable.forEach(p => { stock[p.id] = Math.floor(r() * 40) + 2; });
    const names = ['Nadia', 'Rizky', 'Salsa', 'Dimas', 'Ayu', 'Fikri', 'Putri', 'Bagas', 'Nabila', 'Raka', 'Intan', 'Yoga'];
    const zones = Object.keys(CONFIG.shippingZones);
    const orders = [];
    const now = Date.now();
    // bobot popularitas demo: sunscreen & cleanser affordable lebih laku
    const weighted = sellable.flatMap(p => Array((p.category === 'sunscreen' || p.category === 'cleanser') ? 3 : p.tier === 'premium' ? 1 : 2).fill(p));
    for (let i = 0; i < 46; i++) {
      const n = 1 + Math.floor(r() * 3);
      const items = [];
      for (let j = 0; j < n; j++) {
        const p = weighted[Math.floor(r() * weighted.length)];
        const ex = items.find(x => x.id === p.id);
        if (ex) ex.qty++; else items.push({ id: p.id, name: p.name, price: p.price, cost: p.costAssumption, qty: 1 });
      }
      const created = now - Math.floor(r() * 30) * 86400000 - Math.floor(r() * 86400000);
      const zone = zones[Math.floor(r() * 3)];
      const pm = ['qris', 'va', 'ewallet'][Math.floor(r() * 3)];
      const o = buildOrder({ items, customer: { name: names[Math.floor(r() * names.length)] + ' (demo)', phone: '08xx', email: 'demo@example.com', address: '-', city: '-', zone }, paymentMethod: pm, createdAt: created });
      const age = (now - created) / 86400000;
      const stage = age > 6 ? 6 : age > 3 ? 5 : age > 1 ? 4 : 2;
      for (let s = 1; s <= stage; s++) o.history.push({ status: CONFIG.statuses[s], at: created + s * 3600000 * 6 });
      o.status = CONFIG.statuses[stage];
      if (stage >= 4) { o.courier = 'JNE REG'; o.resi = 'DEMO' + (100000 + i); }
      o.demo = true;
      orders.push(o);
    }
    return { stock, orders };
  }

  /** Kalkulasi harga terpusat (dipakai keranjang, checkout, dan order). */
  function pricing(items, zoneKey, paymentMethod, voucher) {
    const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
    const ids = new Set(items.map(i => i.id));
    const appliedBundles = D.bundles.filter(b => b.items.every(id => ids.has(id)));
    const bundleDiscount = appliedBundles.reduce((a, b) => a + Math.round(b.items.reduce((s, id) => s + (items.find(i => i.id === id).price), 0) * b.discount), 0);
    const voucherOk = (voucher || '').trim().toUpperCase() === 'SKINSPACE10';
    const voucherDiscount = voucherOk ? Math.min(Math.round((subtotal - bundleDiscount) * 0.10), 25000) : 0;
    const discount = bundleDiscount + voucherDiscount;
    const zone = CONFIG.shippingZones[zoneKey] || CONFIG.shippingZones.jawa;
    const shippingSubsidy = subtotal - discount >= CONFIG.freeShippingMin ? Math.min(zone.fee, CONFIG.freeShippingCap) : 0;
    const shipping = zone.fee - shippingSubsidy;
    const total = subtotal - discount + shipping;
    const pmc = CONFIG.paymentMethods[paymentMethod] || CONFIG.paymentMethods.qris;
    const paymentFee = Math.round(total * pmc.feePct + pmc.feeFlat);
    return { subtotal, bundleDiscount, appliedBundles: appliedBundles.map(b => b.name), voucher: voucherOk ? 'SKINSPACE10' : null, voucherDiscount, discount, shippingFee: zone.fee, shippingSubsidy, shipping, total, paymentFee, eta: zone.eta };
  }

  function buildOrder({ items, customer, paymentMethod, createdAt, voucher }) {
    const pr = pricing(items, customer.zone, paymentMethod, voucher);
    const created = createdAt || Date.now();
    const d = new Date(created);
    const id = 'SKS-' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    return Object.assign({ id, createdAt: created, customer, items, paymentMethod }, pr,
      { status: 'PENDING_PAYMENT', history: [{ status: 'PENDING_PAYMENT', at: created }], supplierId: 'sup-pgi', courier: null, resi: null });
  }

  let state = storage.get(KEY);
  if (!state || !state.version) {
    const demo = seedDemo();
    // Data demo TIDAK dimuat otomatis: dashboard mulai dari nol agar tidak terlihat seperti penjualan sungguhan.
    state = { version: 2, cart: [], compare: [], orders: [], clicks: [], stock: demo.stock, profile: { name: '', email: '', phone: '', address: '', city: '', zone: 'jabodetabek', skinProfile: null, points: 0 }, productOverrides: {}, suppliers: D.suppliers.slice() };
    storage.set(KEY, state);
  }
  if (state.version === 1) { state.orders = state.orders.filter(o => !o.demo); state.version = 2; storage.set(KEY, state); }
  state.clicks = state.clicks || [];
  const save = () => { storage.set(KEY, state); window.dispatchEvent(new Event('skinspace:change')); };

  const Store = {
    CONFIG, get state() { return state; }, save, buildOrder, pricing,
    product(id) { const p = D.products.find(x => x.id === id); return p ? Object.assign({}, p, state.productOverrides[id] || {}) : null; },
    products() { return D.products.map(p => this.product(p.id)).filter(p => p.active !== false); },
    allProducts() { return D.products.map(p => this.product(p.id)); },
    stockOf(id) { return state.stock[id] ?? 0; },
    addToCart(id, qty = 1) {
      const p = this.product(id); if (!p || !p.purchasable) return false;
      const line = state.cart.find(l => l.id === id);
      const want = (line ? line.qty : 0) + qty;
      if (want > this.stockOf(id)) return 'stock';
      if (line) line.qty = want; else state.cart.push({ id, qty });
      save(); return true;
    },
    setQty(id, qty) { const l = state.cart.find(x => x.id === id); if (!l) return; l.qty = Math.max(1, Math.min(qty, this.stockOf(id))); save(); },
    removeFromCart(id) { state.cart = state.cart.filter(l => l.id !== id); save(); },
    cartLines() { return state.cart.map(l => ({ ...l, p: this.product(l.id) })).filter(l => l.p); },
    cartCount() { return state.cart.reduce((a, l) => a + l.qty, 0); },
    toggleCompare(id) { const i = state.compare.indexOf(id); if (i >= 0) state.compare.splice(i, 1); else { if (state.compare.length >= 3) state.compare.shift(); state.compare.push(id); } save(); },
    placeOrder(customer, paymentMethod, voucher) {
      const items = this.cartLines().map(l => ({ id: l.id, name: l.p.name, price: l.p.price, cost: l.p.costAssumption, qty: l.qty }));
      if (!items.length) return null;
      const o = buildOrder({ items, customer, paymentMethod, voucher });
      state.orders.unshift(o); state.cart = [];
      Object.assign(state.profile, { name: customer.name, email: customer.email, phone: customer.phone, address: customer.address, city: customer.city, zone: customer.zone });
      save(); return o;
    },
    order(id) { return state.orders.find(o => o.id.toUpperCase() === String(id).trim().toUpperCase()); },
    /** Validasi pembayaran (di produksi: webhook payment gateway + verifikasi signature). */
    markPaid(id) {
      const o = this.order(id); if (!o || o.status !== 'PENDING_PAYMENT') return false;
      for (const it of o.items) if (this.stockOf(it.id) < it.qty) { o.status = 'CANCELLED'; o.history.push({ status: 'CANCELLED', at: Date.now(), note: 'Stok tidak cukup — refund otomatis' }); save(); return 'stock'; }
      o.items.forEach(it => { state.stock[it.id] -= it.qty; });
      o.status = 'PAID'; o.history.push({ status: 'PAID', at: Date.now(), note: 'Pembayaran terverifikasi (simulasi)' });
      state.profile.points += Math.floor(o.total / 10000); // 1 poin / Rp10.000
      save(); return true;
    },
    advance(id, extra = {}) {
      const o = this.order(id); if (!o) return;
      const i = CONFIG.statuses.indexOf(o.status); if (i < 1 || i >= CONFIG.statuses.length - 1) return;
      const next = CONFIG.statuses[i + 1];
      if (next === 'SHIPPED') { o.courier = extra.courier || 'JNE REG'; o.resi = extra.resi || ('JP' + Math.floor(Math.random() * 1e10)); }
      o.status = next; o.history.push({ status: next, at: Date.now(), note: extra.note || '' }); save();
    },
    cancel(id, note) { const o = this.order(id); if (!o) return; if (o.status !== 'PENDING_PAYMENT' && o.status !== 'CANCELLED') o.items.forEach(it => { state.stock[it.id] = (state.stock[it.id] || 0) + it.qty; }); o.status = 'CANCELLED'; o.history.push({ status: 'CANCELLED', at: Date.now(), note }); save(); },
    complain(id, note) { const o = this.order(id); if (!o) return; o.status = 'COMPLAINT'; o.history.push({ status: 'COMPLAINT', at: Date.now(), note }); save(); },
    /** Catat klik tombol Beli (mode affiliate). Data pesanan & komisi asli ada di dashboard program affiliate. */
    trackClick(id) { state.clicks.push({ id, at: Date.now() }); if (state.clicks.length > 500) state.clicks.shift(); save(); },
    hasDemo() { return state.orders.some(o => o.demo); },
    loadDemo() { const d = seedDemo(); state.orders = state.orders.filter(o => !o.demo).concat(d.orders).sort((a, b) => b.createdAt - a.createdAt); save(); },
    clearDemo() { state.orders = state.orders.filter(o => !o.demo); save(); },
    setProfile(patch) { Object.assign(state.profile, patch); save(); },
    reset() { try { localStorage.removeItem(KEY); } catch (e) { /* abaikan */ } mem[KEY] = null; location.reload(); }
  };
  window.Store = Store;
})();
