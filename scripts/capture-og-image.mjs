/**
 * Renders the Open Graph / Twitter card image (public/og-image.png, 1200×630)
 * from the site's own art: the netted ghost, the colour tokens and the hero line.
 *
 *   node scripts/capture-og-image.mjs
 */
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";

const dataUrl = (file) => `data:image/png;base64,${readFileSync(file).toString("base64")}`;

const html = `<!doctype html>
<html><head>
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Inter:wght@400;600&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: #2C0734 radial-gradient(#5B0E6B 1.5px, transparent 1.5px) 0 0 / 24px 24px;
    border-bottom: 12px solid #912D9B;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 80px; gap: 40px;
    font-family: Inter, sans-serif; color: #F4E8F5;
  }
  .text { display: flex; flex-direction: column; gap: 28px; }
  .kicker, h1, .footer { font-family: 'Press Start 2P', monospace; }
  .kicker { font-size: 18px; color: #D975DB; }
  h1 { font-size: 46px; line-height: 1.45; color: #fff; font-weight: 400; }
  h1 span { color: #D975DB; }
  .footer { font-size: 16px; color: #EBD9EE; line-height: 1.8; }
  .footer b { color: #7CF29A; font-weight: 400; }
  .ghost { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: none; }
  .ghost img { width: 340px; height: 270px; image-rendering: pixelated; display: block; }
  .shadow { width: 200px; height: 18px; background: #12021A; border-radius: 50%; opacity: .7; }
</style></head>
<body>
  <div class="text">
    <p class="kicker">AFONSO RODRIGUES · QA ANALYST</p>
    <h1>I find bugs<br><span>before users</span><br>do.</h1>
    <p class="footer">PORTO, PORTUGAL<br><b>✓</b> TESTED WITH PLAYWRIGHT</p>
  </div>
  <div class="ghost">
    <img src="${dataUrl("public/ghost-net.png")}" alt="">
    <div class="shadow"></div>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og-image.png" });
await browser.close();
console.log("saved public/og-image.png");
