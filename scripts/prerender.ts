/**
 * Prerenders every public route to static HTML (crawlable, one H1 per page,
 * route-specific head tags), writes a 404.html, robots.txt and sitemap.xml.
 * Draft routes are included only when they are visible in this build.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const repo = process.cwd();
const publicDir = path.resolve(repo, "dist/public");
const serverEntry = path.resolve(repo, "client/dist/server/entry-server.js");
const publicBuild = process.env.VITE_PUBLIC_BUILD === "1";
const siteUrl = "https://mdpritsker.com";

type Server = {
  render: (url: string) => { html: string; head: string };
  prerenderPaths: () => string[];
};

const mod = (await import(pathToFileURL(serverEntry).href)) as Server;
const template = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");

// Inline the stylesheet and preload the two Latin fonts to cut render-blocking round trips.
const assetsDir = path.join(publicDir, "assets");
const assetFiles = fs.readdirSync(assetsDir);
const cssMatch = template.match(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/);
const cssText = cssMatch ? fs.readFileSync(path.join(assetsDir, cssMatch[1]), "utf8") : "";
const latin = (prefix: string) =>
  assetFiles.find((f) => f.startsWith(`${prefix}-latin-wght-normal`) && f.endsWith(".woff2"));
const preloads = ["source-serif-4", "source-sans-3"]
  .map(latin)
  .filter((f): f is string => !!f)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join("\n    ");

const heroPreload =
  '<link rel="preload" as="image" href="/images/editorial/hero-coast-1200.webp" imagesrcset="/images/editorial/hero-coast-1200.webp 1200w, /images/editorial/hero-coast.webp 2400w" imagesizes="100vw" fetchpriority="high" />';

function fill(url: string): string {
  const { html, head } = mod.render(url);
  let out = template;
  if (url === "/") out = out.replace("</title>", "</title>\n    " + heroPreload);
  if (out.includes("<!--app-head-->")) out = out.replace("<!--app-head-->", head);
  else out = out.replace(/<title>[^<]*<\/title>/, head);
  if (cssMatch && cssText) {
    out = out.replace(cssMatch[0], `<style>${cssText}</style>\n    ${preloads}`);
  }
  if (out.includes("<!--app-root-->")) out = out.replace("<!--app-root-->", html);
  else out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return out;
}

const paths = mod.prerenderPaths();
for (const p of paths) {
  const out = fill(p);
  const dir = p === "/" ? publicDir : path.join(publicDir, p);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), out);
  console.log(`prerendered ${p}`);
}

fs.writeFileSync(path.join(publicDir, "404.html"), fill("/__not-found"));
console.log("prerendered 404.html");

const indexable = paths.filter((p) => p !== "/__not-found");
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map((p) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap);

// Private prototype: block every crawler. Public build: allow and point to the sitemap.
const robots = publicBuild
  ? `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`
  : `# Private prototype build. Not for publication.\nUser-agent: *\nDisallow: /\n`;
fs.writeFileSync(path.join(publicDir, "robots.txt"), robots);
console.log(`wrote sitemap.xml (${indexable.length} urls) and robots.txt (public=${publicBuild})`);
