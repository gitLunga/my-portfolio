/**
 * Writes a real HTML document for every route, so search engines and link
 * previews get each page's text, title and structured data without having to
 * run JavaScript. Also writes 404.html and sitemap.xml.
 *
 * Runs as the last step of `npm run build`.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { render, ROUTES, NOT_FOUND, canonicalFor, imageFor } from "../build-ssr/entry-server.mjs";

const OUT = "build";

const escape = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function headFor(meta) {
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
  ];
  if (meta.noindex) {
    tags.push(`<meta name="robots" content="noindex" />`);
  } else {
    tags.push(
      `<meta name="robots" content="index, follow, max-image-preview:large" />`,
      `<link rel="canonical" href="${canonicalFor(meta)}" />`,
      `<meta property="og:title" content="${escape(meta.title)}" />`,
      `<meta property="og:description" content="${escape(meta.description)}" />`,
      `<meta property="og:url" content="${canonicalFor(meta)}" />`,
      `<meta property="og:image" content="${imageFor(meta)}" />`
    );
  }
  if (meta.jsonLd) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
}

const template = await readFile(join(OUT, "index.html"), "utf8");

for (const marker of ["<!--seo:start-->", "<!--seo:end-->", '<div id="root"><!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`build/index.html is missing ${marker}`);
}

// Replacement callbacks, so "$" in page text is never read as a pattern.
const page = (meta) =>
  template
    .replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, () => headFor(meta))
    // data-path tells the client which page this markup is, see src/main.jsx.
    .replace('<div id="root"><!--app-html-->', () => `<div id="root" data-path="${meta.path}">${render(meta.path)}`);

async function write(file, html) {
  const target = join(OUT, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}

const paths = ROUTES.map((r) => r.path);

for (const meta of ROUTES) {
  const html = page(meta);
  if (meta.path === "/") {
    await write("index.html", html);
    continue;
  }
  const name = meta.path.slice(1);
  await write(`${name}.html`, html);
  // A page that has child pages also needs to answer for its folder.
  if (paths.some((p) => p.startsWith(`${meta.path}/`))) await write(`${name}/index.html`, html);
}

await write("404.html", page(NOT_FOUND));

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map(
  (r) =>
    `  <url>\n    <loc>${canonicalFor(r)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`
).join("\n");

await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

await rm("build-ssr", { recursive: true, force: true });

console.log(`Prerendered ${ROUTES.length} pages, 404.html and sitemap.xml.`);
