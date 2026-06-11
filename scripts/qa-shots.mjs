import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: "/home/sagar/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome",
});

async function pass(name, contextOpts, viewport, stops) {
  const ctx = await browser.newContext({ viewport, ...contextOpts });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log(`[${name} pageerror]`, String(e).slice(0, 300)));
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => sessionStorage.setItem("launched", "1"));
  await page.waitForTimeout(2800);
  for (const s of stops) {
    await page.evaluate((frac) => {
      const max = document.documentElement.scrollHeight - innerHeight;
      window.scrollTo({ top: max * frac, behavior: "instant" });
    }, s);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `/tmp/siteqa/${name}-${String(Math.round(s * 100)).padStart(3, "0")}.png` });
  }
  // Video state report
  const vids = await page.evaluate(() =>
    [...document.querySelectorAll("video")].map((v) => ({
      src: v.src.split("/").pop(),
      t: Math.round(v.currentTime * 10) / 10,
      paused: v.paused,
      ready: v.readyState,
    }))
  );
  console.log(name, JSON.stringify(vids));
  await ctx.close();
}

const desktopStops = [0, 0.08, 0.13, 0.18, 0.25, 0.32, 0.4, 0.48, 0.56, 0.66, 0.76, 0.86, 0.95, 1];
await pass("d", {}, { width: 1440, height: 900 }, desktopStops);
await pass("rm", { reducedMotion: "reduce" }, { width: 1440, height: 900 }, [0, 0.25, 0.5, 0.75, 1]);
await pass("m", {}, { width: 390, height: 844 }, [0, 0.25, 0.5, 0.75, 1]);

await browser.close();
console.log("shots done");
