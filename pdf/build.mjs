// Renders pdf/portfolio.html into public/Jaeyoung_Park_Portfolio_EN.pdf with Playwright (Chromium).
// Usage: npm run pdf
// Needs Playwright with Chromium installed locally (npx playwright install chromium). Not used by the site build.
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const src = pathToFileURL(path.join(here, "portfolio.html")).href;
const out = path.join(here, "..", "public", "Jaeyoung_Park_Portfolio_EN.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(src, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

// Fail loudly if anything spills past a page's bottom margin, so nothing gets cut off silently.
const problems = await page.evaluate(() => {
  const mm = 96 / 25.4; const out = [];
  document.querySelectorAll(".page").forEach((pg, i) => {
    const r = pg.getBoundingClientRect(); const limit = r.bottom - 18 * mm + 1;
    pg.querySelectorAll("*").forEach((el) => {
      if (el.closest(".foot") || el.closest("svg") && el.tagName !== "svg") return;
      const b = el.getBoundingClientRect();
      if (b.height && b.bottom > limit) out.push(`page ${i + 1}: <${el.tagName.toLowerCase()} class="${el.className}"> ends ${((b.bottom - limit) / mm).toFixed(1)}mm too low`);
    });
    const imgs = [...pg.querySelectorAll("img")].filter((im) => !im.complete || !im.naturalWidth);
    imgs.forEach((im) => out.push(`page ${i + 1}: image failed to load ${im.getAttribute("src")}`));
  });
  return out;
});
if (problems.length) { console.error(problems.slice(0, 30).join("\n")); process.exitCode = 1; }

await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
await browser.close();
console.log(`Wrote ${path.relative(process.cwd(), out)}`);
