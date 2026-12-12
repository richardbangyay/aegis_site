// Renders PNG icons and the Open Graph image from the official SVG logo.
// Run with: node scripts/make-images.cjs   (needs Playwright + Chromium; outputs are committed)
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const root = path.resolve(__dirname, '..'); const brand = path.join(root, 'static/assets/brand');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const shot = async (html, w, h, out) => {
    fs.writeFileSync('/tmp/_aegis_render.html', `<html><body style="margin:0">${html}</body></html>`);
    await p.setViewportSize({ width: w, height: h });
    await p.goto('file:///tmp/_aegis_render.html'); await p.waitForTimeout(150);
    await p.screenshot({ path: out, omitBackground: true });
  };
  const mark = `file://${brand}/aegis-mark.svg`, logo = `file://${brand}/aegis-logo.svg`, lockW = `file://${brand}/aegis-lockup-white.svg`;
  for (const s of [32, 180, 192, 512]) {
    const out = s === 180 ? path.join(root, 'static/apple-touch-icon.png') : path.join(brand, `aegis-icon-${s}.png`);
    await shot(`<img src="${mark}" width="${s}" height="${s}" style="display:block">`, s, s, out);
  }
  await shot(`<div style="width:512px;height:512px;background:#fff;display:grid;place-items:center"><img src="${logo}" width="440"></div>`, 512, 512, path.join(brand, 'aegis-logo-512.png'));
  await shot(`<div style="width:1200px;height:630px;background:linear-gradient(120deg,#0a152a,#0a2254 60%,#12407a);display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box;font-family:system-ui,sans-serif">
    <img src="${lockW}" style="height:120px;width:auto;align-self:flex-start">
    <div style="color:#fff;font-size:58px;font-weight:650;letter-spacing:-1px;margin-top:48px;line-height:1.1">AI agents that keep watch</div>
    <div style="color:#b9c5d8;font-size:28px;margin-top:20px">Aegis Sleep Tool · Aegis SOC · Ascend Aegis, Toronto</div></div>`, 1200, 630, path.join(root, 'static/assets/og-image.png'));
  await b.close();
})();
