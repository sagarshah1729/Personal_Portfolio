// Captures real above-the-fold screenshots of the live project sites into public/media/shot-*.webp.
// Usage: node scripts/shot-projects.mjs   (set CHROME_PATH to use another Chrome build)
import { chromium } from "playwright";
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "media");
const sites = [
  ["cosmic-os", "https://cosmic-os.github.io"],
  ["prochamps", "https://prochamps.tech"],
  ["dharmatex", "https://dharmatex.in"],
  ["vetpro", "https://vetpronavigator.com"],
  ["vitimcloud", "https://vitimcloud.com"],
];

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);
await Promise.all(
  sites.map(async ([name, url]) => {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      userAgent:
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    });
    const page = await ctx.newPage();
    try {
      const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(2500);
      const png = await page.screenshot();
      await sharp(png).resize({ width: 1440 }).webp({ quality: 82 }).toFile(path.join(out, `shot-${name}.webp`));
      console.log("ok  ", name, res?.status(), await page.title());
    } catch (e) {
      console.log("fail", name, String(e).split("\n")[0].slice(0, 140));
    }
    await ctx.close();
  }),
);
await browser.close();
