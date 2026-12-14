/**
 * Captures the project screenshots shown on the Projects page and case studies.
 *
 *   node scripts/capture-screenshots.mjs          # albergue (live site) + portfolio
 *
 * The portfolio shot needs the static build served on :4173 first
 * (`npm run build && npx serve out -l 4173`).
 *
 * Albergue: PUBLIC pages only. Never capture the staff back office (/admin):
 * it shows guest data.
 */
import { chromium, devices } from "@playwright/test";

const ALBERGUE = "https://albergue-das-veigas.vercel.app";
const PORTFOLIO = "http://localhost:4173";
const OUT = "public/projects";

const shots = [
  { file: "albergue-desktop.jpg", url: `${ALBERGUE}/`, device: { viewport: { width: 1280, height: 800 } } },
  { file: "albergue-mobile.jpg", url: `${ALBERGUE}/`, device: devices["Pixel 7"], scale: 2 },
  { file: "portfolio-desktop.jpg", url: `${PORTFOLIO}/`, device: { viewport: { width: 1280, height: 800 } } },
];

const browser = await chromium.launch();
for (const shot of shots) {
  if (shot.url.includes("/admin")) throw new Error("Never capture the albergue back office");
  const context = await browser.newContext({
    ...shot.device,
    ...(shot.scale ? { deviceScaleFactor: shot.scale } : {}),
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(shot.url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${OUT}/${shot.file}`, type: "jpeg", quality: 80 });
  console.log(`saved ${OUT}/${shot.file}`);
  await context.close();
}
await browser.close();
