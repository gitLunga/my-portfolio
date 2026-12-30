/**
 * Checks the WCAG AA contrast of every piece of text, and of every form
 * control border, on each route in both themes.
 *
 *   npm run build && npm run preview      (in one terminal)
 *   node scripts/contrast-audit.mjs       (in another)
 *
 * Pass a base URL to audit somewhere else. Set CHROME_PATH if Chrome isn't
 * found. Exits with an error when anything fails.
 */
import puppeteer from "puppeteer-core";
import { existsSync } from "node:fs";

const executablePath = [
  process.env.CHROME_PATH,
  "/opt/pw-browsers/chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((p) => p && existsSync(p));
if (!executablePath) throw new Error("No Chrome found. Set CHROME_PATH.");

const BASE = (process.argv[2] || "http://localhost:4173").replace(/\/$/, "");
const ROUTES = [
  "/", "/project", "/project/ost", "/project/dojcd-connect", "/project/indigent-register", "/about", "/resume", "/contact", "/no-such-page",
  "/studio", "/studio/services", "/studio/work", "/studio/process", "/studio/quote",
];

const browser = await puppeteer.launch({ executablePath, args: ["--no-sandbox"] });
let failures = 0;
let checked = 0;

try {
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
    await page.goto(BASE, { waitUntil: "load" });
    await page.evaluate((t) => localStorage.setItem("portfolio-theme", t), theme);

    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: "load" });
      const result = await page.evaluate(() => {
        const parse = (value) => {
          const [r, g, b, a = 1] = value.match(/[\d.]+/g).map(Number);
          return { r, g, b, a };
        };
        const luminance = ({ r, g, b }) => {
          const [x, y, z] = [r, g, b].map((c) => {
            const s = c / 255;
            return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * x + 0.7152 * y + 0.0722 * z;
        };
        const ratio = (a, b) => {
          const [hi, lo] = [luminance(a), luminance(b)].sort((m, n) => n - m);
          return (hi + 0.05) / (lo + 0.05);
        };
        const backgroundOf = (element) => {
          for (let node = element; node; node = node.parentElement) {
            const colour = parse(getComputedStyle(node).backgroundColor);
            if (colour.a > 0.99) return colour;
          }
          return { r: 255, g: 255, b: 255, a: 1 };
        };

        const bad = [];
        let count = 0;
        for (const element of document.querySelectorAll("body *")) {
          const style = getComputedStyle(element);
          if (!element.getClientRects().length || style.visibility === "hidden") continue;

          const text = [...element.childNodes]
            .filter((n) => n.nodeType === 3)
            .map((n) => n.textContent.trim())
            .join(" ")
            .trim();
          if (text) {
            count += 1;
            const size = parseFloat(style.fontSize);
            const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
            const got = ratio(parse(style.color), backgroundOf(element));
            if (got < (large ? 3 : 4.5)) bad.push(`text "${text.slice(0, 40)}" ${got.toFixed(2)}:1`);
          }

          if (element.matches('input[type="text"], input[type="email"], textarea')) {
            count += 1;
            const got = ratio(parse(style.borderTopColor), backgroundOf(element.parentElement));
            if (got < 3) bad.push(`border of ${element.name || element.type} ${got.toFixed(2)}:1`);
          }
        }
        return { bad, count };
      });

      checked += result.count;
      failures += result.bad.length;
      for (const line of result.bad) console.log(`${theme.padEnd(5)} ${route.padEnd(18)} ${line}`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}

console.log(`${checked} items checked, ${failures} below the WCAG AA minimum.`);
process.exitCode = failures ? 1 : 0;
