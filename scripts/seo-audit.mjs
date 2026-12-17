#!/usr/bin/env node
// SEO audit for the prerendered pages in .next/server/app.
// Checks: title 50–60 chars, meta description 140–160 chars, exactly one <h1>,
// no skipped heading levels, canonical link, og:image and at least one JSON-LD block.
// Run after `npm run build`:  node scripts/seo-audit.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = ".next/server/app";
const TITLE = [50, 60];
const DESCRIPTION = [140, 160];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith(".html") ? [path] : [];
  });
}

const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "");
// Titles and descriptions may contain HTML entities (& → &amp;); measure the visible text.
const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");

const pages = walk(ROOT).filter((path) => !path.endsWith("_global-error.html"));
let problems = 0;
const rows = [];

for (const path of pages) {
  const html = readFileSync(path, "utf8");
  const body = strip(html);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "").trim();
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "").trim();
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const ogImage = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? "";
  const h1Count = (body.match(/<h1[\s>]/g) ?? []).length;
  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
  const jsonLd = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter((match) => match[1].includes("application/ld+json"))
    .map((match) => {
      try {
        return JSON.parse(match[2]);
      } catch {
        return null;
      }
    });
  const types = jsonLd.flatMap((block) => (block ? (block["@graph"] ?? block).map?.((n) => n["@type"]) ?? [block["@type"]] : []));

  const flags = [];
  if (!(title.length >= TITLE[0] && title.length <= TITLE[1])) flags.push("TITLE");
  if (!(description.length >= DESCRIPTION[0] && description.length <= DESCRIPTION[1])) flags.push("DESC");
  if (h1Count !== 1) flags.push(`H1x${h1Count}`);
  if (levels[0] !== 1) flags.push("FIRST-HEADING-NOT-H1");
  for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) flags.push(`HEADING-JUMP:${levels[i - 1]}->${levels[i]}`);
  if (!canonical) flags.push("NO-CANONICAL");
  if (!ogImage) flags.push("NO-OG-IMAGE");
  if (jsonLd.length === 0) flags.push("NO-JSONLD");
  if (jsonLd.includes(null)) flags.push("BAD-JSONLD");
  problems += flags.length;

  const route = "/" + relative(ROOT, path).replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "");
  rows.push(`${(route || "/").padEnd(52)} ${String(title.length).padStart(5)} ${String(description.length).padStart(4)} ${String(h1Count).padStart(2)}  ${types.join(",") || "-"}  [${flags.join(" ") || "ok"}]`);
}

console.log(`${"route".padEnd(52)} ${"title".padStart(5)} ${"desc".padStart(4)} ${"h1".padStart(2)}  json-ld / status`);
console.log(rows.join("\n"));
console.log(`\n${pages.length} pages checked, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
