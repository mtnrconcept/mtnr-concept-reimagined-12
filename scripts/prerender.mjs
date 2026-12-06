import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getPageSeo, indexablePaths, render, renderSeoHead, SITE_URL } from "../dist-ssr/entry-server.js";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const outputDirectory = path.join(projectRoot, "dist");
const template = await readFile(path.join(outputDirectory, "index.html"), "utf8");
const routes = [...new Set(indexablePaths)];

if (!template.includes("<!--seo-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("The client HTML template is missing its pre-render placeholders.");
}
if (!routes.includes("/") || routes.includes("/404") || routes.length !== indexablePaths.length) {
  throw new Error("The indexable route manifest must contain the homepage, no error page and no duplicates.");
}

const xmlEscape = value => value.replace(/[<>&"']/g, char => ({
  "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
})[char]);

const sitemapUrls = [];
for (const route of [...routes, "/404"]) {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(route)) {
    throw new Error(`Invalid static route: ${route}`);
  }
  const body = await render(route);
  const head = renderSeoHead(route);
  const seo = getPageSeo(route);
  if (!/<main(?:\s|>)/.test(body) || !/<h1(?:\s|>)/.test(body)) {
    throw new Error(`Pre-rendered route lacks its main content: ${route}`);
  }
  if (route === "/404") {
    if (!/\bnoindex\b/.test(head)) throw new Error("The static 404 page must be noindex.");
  } else {
    if (!seo.canonical || seo.canonical !== new URL(route, SITE_URL).href || /\bnoindex\b/.test(head)) {
      throw new Error(`Invalid canonical/indexability for ${route}`);
    }
    sitemapUrls.push(seo.canonical);
  }

  const html = template.replace("<!--seo-head-->", () => head).replace("<!--app-html-->", () => body);
  const filename = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  const destination = path.join(outputDirectory, filename);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html, "utf8");
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(url => `  <url><loc>${xmlEscape(url)}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap, "utf8");
await writeFile(path.join(outputDirectory, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", SITE_URL).href}\n`, "utf8");
console.log(`Pre-rendered ${routes.length} indexable routes and a noindex 404; generated sitemap.xml and robots.txt.`);
