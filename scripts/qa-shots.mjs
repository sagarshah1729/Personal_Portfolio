// Scrolls the running site and saves viewport screenshots for desktop and mobile.
// Usage: node scripts/qa-shots.mjs [outDir] [baseUrl]   (set CHROME_PATH to use another Chrome build)
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";

const outDir = process.argv[2] ?? "/tmp/siteqa";
const base = process.argv[3] ?? "http://localhost:3000";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  args: ["--font-render-hinting=none"],
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
});

async function pass(name, viewport, extra = {}) {
  const ctx = await browser.newContext({ viewport, ...extra });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log(`[${name} pageerror]`, String(e).slice(0, 300)));
  page.on("console", (m) => m.type() === "error" && console.log(`[${name} console]`, m.text().slice(0, 300)));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = Math.round(viewport.height * 0.9);
  let i = 0;
  for (let y = 0; y < total; y += step) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(1300);
    await page.screenshot({ path: path.join(outDir, `${name}-${String(i++).padStart(2, "0")}.png`) });
  }
  const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log(name, { shots: i, pageHeight: total, horizontalOverflow: overflowX });
  await ctx.close();
}

await pass("desktop", { width: 1440, height: 900 });
await pass("mobile", { width: 390, height: 844 }, { deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await browser.close();
