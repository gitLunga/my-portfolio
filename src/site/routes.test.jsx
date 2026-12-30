import { ROUTES, getMeta, canonicalFor, imageFor } from "./routes";
import { render } from "../entry-server";

test("every indexable page has its own title and description", () => {
  expect(new Set(ROUTES.map((r) => r.title)).size).toBe(ROUTES.length);
  expect(new Set(ROUTES.map((r) => r.description)).size).toBe(ROUTES.length);
});

test("canonical addresses and share images point at the Netlify site", () => {
  expect(canonicalFor(getMeta("/"))).toBe("https://lunga-ntshingila-portfolio.netlify.app/");
  expect(canonicalFor(getMeta("/about/"))).toBe("https://lunga-ntshingila-portfolio.netlify.app/about");
  expect(imageFor(getMeta("/project/ost"))).toBe("https://lunga-ntshingila-portfolio.netlify.app/og-ost.png");
});

test("the OST page tells search engines who built it", () => {
  const meta = getMeta("/project/ost");
  const app = meta.jsonLd["@graph"].find((node) => node["@type"] === "WebApplication");
  const person = meta.jsonLd["@graph"].find((node) => node["@type"] === "Person");

  expect(meta.title).toContain("Lunga Ntshingila");
  expect(meta.description).toContain("sole developer");
  expect(app.author).toEqual({ "@id": person["@id"] });
  expect(person.name).toBe("Lunga Nhlakanipho Ntshingila");
});

test("unknown addresses are kept out of search results", () => {
  expect(getMeta("/nope").noindex).toBe(true);
});

// The prerender step relies on every page rendering without a browser.
test.each(ROUTES.map((r) => r.path))("%s renders to markup with one heading", (path) => {
  const html = render(path);
  expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
});
