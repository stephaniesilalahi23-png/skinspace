// Render ilustrasi produk ke JPEG: python3 mvp/img/source/products.py && node mvp/img/source/render.cjs
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const ids = JSON.parse(fs.readFileSync(path.join(__dirname, 'ids.json'), 'utf8'));
  const out = path.join(__dirname, '..', 'products');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'products.html'));
  await page.evaluate(() => document.fonts.ready);
  for (const id of ids) {
    await page.locator(`[id="${id}"]`).screenshot({ path: path.join(out, id + '.jpg'), type: 'jpeg', quality: 84 });
  }
  console.log('rendered', ids.length);
  await browser.close();
})();
