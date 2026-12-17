// Render desain Instagram ke PNG: node instagram/source/render.js
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const out = path.join(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'posts.html'));
  await page.evaluate(() => document.fonts.ready);
  const shots = [['avatar', '00-foto-profil.png'], ['post1', '01-perkenalan.png'], ['post2', '02-best-seller-uv-shield.png'],
    ['post3', '03-best-seller-perfect-bright.png'], ['post4', '04-edukasi-rutinitas-pagi.png'], ['post5', '05-ai-skin-quiz.png'], ['post6', '06-kenapa-skinspace.png']];
  for (const [id, file] of shots) {
    await page.locator('#' + id).screenshot({ path: path.join(out, file) });
    console.log('saved', file);
  }
  await browser.close();
})();
