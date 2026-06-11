import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath: "/home/sagar/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome",
});
const page = await browser.newPage({ viewportSize: { width: 1440, height: 900 } });

page.on("console", (m) => {
  if (["error", "warning"].includes(m.type())) console.log(`[${m.type()}]`, m.text().slice(0, 300));
});
page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 400)));
page.on("requestfailed", (r) => console.log("[reqfail]", r.url(), r.failure()?.errorText));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(3500);

// Video states
const vids = await page.evaluate(() =>
  [...document.querySelectorAll("video")].map((v) => ({
    src: v.src.split("/").pop(),
    readyState: v.readyState,
    paused: v.paused,
    error: v.error?.code ?? null,
    networkState: v.networkState,
  }))
);
console.log(JSON.stringify(vids, null, 1));

// Page scroll metrics
const metrics = await page.evaluate(() => ({
  scrollHeight: document.documentElement.scrollHeight,
  innerHeight: innerHeight,
  pinSpacers: document.querySelectorAll(".pin-spacer").length,
}));
console.log(JSON.stringify(metrics));

await browser.close();
