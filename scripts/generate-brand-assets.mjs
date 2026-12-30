/**
 * Renders the share cards and icons the site serves:
 *
 *   public/og-image.png          1200x630  portfolio share card
 *   public/og-ost.png            1200x630  OST case study share card
 *   public/og-studio.png         1200x630  Lungas Web Lab share card
 *   public/icon-512.png, icon-192.png, apple-touch-icon.png, favicon.png
 *
 * Run: npm run brand
 *
 * Needs a Chrome or Chromium. Set CHROME_PATH if it isn't found.
 */
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { existsSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (file) => resolve(root, "public", file);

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

const data = (file, type) => `data:${type};base64,${readFileSync(resolve(root, file)).toString("base64")}`;
const webp = (file) => data(`src/Assets/${file}`, "image/webp");

const FONTS = `
@font-face { font-family: Archivo; font-weight: 100 900; font-stretch: 62% 125%;
  src: url(${data("node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2", "font/woff2")}); }
@font-face { font-family: Bricolage; font-weight: 200 800;
  src: url(${data("node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2", "font/woff2")}); }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { overflow: hidden; }
`;

const portfolioCard = `
<style>
  body { width: 1200px; height: 630px; background: #0a1f4a; color: #fff; font-family: Archivo; display: grid;
    grid-template-columns: 1fr 340px; gap: 56px; padding: 72px; align-items: center; }
  h1 { font-size: 70px; line-height: 1.04; font-weight: 780; font-stretch: 116%; letter-spacing: -1px; }
  .role { margin-top: 24px; font-size: 30px; color: #c5d0e8; }
  .ost { margin-top: 44px; padding-top: 28px; border-top: 5px solid #f2b705; font-size: 27px; line-height: 1.4; font-weight: 560; }
  img { width: 340px; height: 430px; object-fit: cover; border-radius: 12px; }
</style>
<div>
  <h1>Lunga Nhlakanipho Ntshingila</h1>
  <p class="role">Full-stack developer in Pretoria</p>
  <p class="ost">Sole developer of the Osizweni Soccer Tournament web app</p>
</div>
<img src="${webp("lunga-ntshingila.webp")}" alt="">`;

const ostCard = `
<style>
  body { width: 1200px; height: 630px; background: #0a1f4a; color: #fff; font-family: Archivo; padding: 40px 48px 0; }
  h1 { font-size: 50px; font-weight: 780; font-stretch: 112%; }
  p { margin: 8px 0 26px; font-size: 27px; color: #c5d0e8; }
  p strong { color: #f2b705; font-weight: 700; }
  img { display: block; width: 1104px; border-radius: 10px 10px 0 0; }
</style>
<h1>Osizweni Soccer Tournament</h1>
<p><strong>Built by Lunga Ntshingila</strong>, sole developer: live scores, squads and match control</p>
<img src="${webp("ost/bracket-2400.webp")}" alt="">`;

const studioCard = `
<style>
  body { width: 1200px; height: 630px; background: #2b0f63; color: #fff; font-family: Bricolage; display: grid;
    grid-template-columns: 540px 1fr; gap: 48px; padding: 0 0 0 72px; align-items: center; }
  .logo { font-size: 36px; font-weight: 800; letter-spacing: -1px; }
  .logo span { background: #ff7a1f; color: #1d0a3d; padding: 0 12px; }
  h1 { margin-top: 36px; font-size: 62px; line-height: 1.06; font-weight: 800; letter-spacing: -1.5px; }
  .price { margin-top: 36px; font-size: 32px; font-weight: 700; color: #ffa25e; }
  .devices { position: relative; height: 420px; }
  .desk { position: absolute; left: 0; top: 20px; width: 560px; border-radius: 10px; }
  .phone { position: absolute; left: 360px; top: 90px; width: 170px; border: 6px solid #10141d; border-radius: 24px; }
</style>
<div>
  <p class="logo">Lungas <span>Web Lab</span></p>
  <h1>Websites and web apps from Pretoria</h1>
  <p class="price">Websites from R600</p>
</div>
<div class="devices">
  <img class="desk" src="${webp("ost/home-desktop.webp")}" alt="">
  <img class="phone" src="${webp("ost/home-phone.webp")}" alt="">
</div>`;

const icon = (size, rounded) => `
<style>
  body { width: ${size}px; height: ${size}px; background: transparent; }
  div { width: 100%; height: 100%; display: grid; place-content: center; justify-items: center; background: #0a1f4a;
    color: #fff; font-family: Archivo; border-radius: ${rounded ? size * 0.18 : 0}px; }
  b { font-size: ${size * 0.46}px; line-height: 1; font-weight: 820; font-stretch: 110%; }
  i { width: ${size * 0.5}px; height: ${Math.max(3, size * 0.06)}px; margin-top: ${size * 0.06}px; background: #f2b705; }
</style>
<div><b>LN</b><i></i></div>`;

const targets = [
  ["og-image.png", 1200, 630, portfolioCard],
  ["og-ost.png", 1200, 630, ostCard],
  ["og-studio.png", 1200, 630, studioCard],
  ["icon-512.png", 512, 512, icon(512, true)],
  ["icon-192.png", 192, 192, icon(192, true)],
  ["apple-touch-icon.png", 180, 180, icon(180, false)],
  ["favicon.png", 64, 64, icon(64, true)],
];

const browser = await puppeteer.launch({ executablePath, args: ["--no-sandbox"] });
try {
  const page = await browser.newPage();
  for (const [name, width, height, body] of targets) {
    await page.setViewport({ width, height });
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${FONTS}</style><body>${body}</body>`, {
      waitUntil: "load",
    });
    await page.evaluate(() => document.fonts.ready);
    const shot = await page.screenshot({ omitBackground: true });
    // Palette PNG keeps the share cards small enough for chat apps to preview.
    await sharp(shot).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(pub(name));
    console.log(`  ${name.padEnd(22)} ${width}x${height}  ${(statSync(pub(name)).size / 1024).toFixed(1)} kB`);
  }
} finally {
  await browser.close();
}
