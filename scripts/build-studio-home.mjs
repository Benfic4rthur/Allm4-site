// Replaces the exported Next.js home with the approved studio home.
// Run after `next build`: the studio renderer reuses product artwork from the
// Next.js home, and the Next.js SEO tags replace the preview's noindex tag.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const home = join(root, "out", "index.html");
const source = join(root, ".next", "studio-source-home.html");

const nextHome = readFileSync(home, "utf8");
if (nextHome.includes('id="theme-switch"')) {
  throw new Error("out/index.html is already the studio home. Run the full static build first.");
}
mkdirSync(dirname(source), { recursive: true });
copyFileSync(home, source);
process.env.STUDIO_SOURCE_HOME = source;

const { html } = await import("../sites/studio-home/render.mjs");
const noindex = '<meta name="robots" content="noindex,nofollow">';
if (!html.includes(noindex)) throw new Error("Studio home is missing the robots tag to replace.");

const seo = (nextHome.match(/<meta name="description"[^>]*>|<meta property="og:[^>]*>|<meta name="twitter:[^>]*>/g) ?? []).join("");
if (!seo.includes('og:url')) throw new Error("Could not read the SEO tags from the Next.js home.");

writeFileSync(home, html.replace(noindex, seo));
console.log("Home do estúdio gerada em out/index.html.");
