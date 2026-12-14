// CI gate, run after build: size budgets (B1, B2) and internal links/anchors. Usage: node scripts/check.js [dir]
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] || "_site";
const HTML_CSS_MAX = 50 * 1024, JS_MAX = 2 * 1024;
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(join(d, e.name)) : [join(d, e.name)]);
const pages = files(root).filter((f) => f.endsWith(".html"));
const css = files(root).filter((f) => f.endsWith(".css")).reduce((n, f) => n + statSync(f).size, 0);
const errors = [];
const rel = (f) => f.slice(root.length);
const ids = {};
const html = Object.fromEntries(pages.map((f) => [f, readFileSync(f, "utf8")]));
for (const f of pages) ids[f] = new Set([...html[f].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

for (const f of pages) {
  const h = html[f], size = Buffer.byteLength(h) + css;
  if (size > HTML_CSS_MAX) errors.push(`${rel(f)}: HTML+CSS ${size} bytes > ${HTML_CSS_MAX}`);
  const js = [...h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].reduce((n, m) => n + Buffer.byteLength(m[1]), 0);
  if (js > JS_MAX) errors.push(`${rel(f)}: JS ${js} bytes > ${JS_MAX}`);

  for (const [, url] of h.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^([a-z][a-z0-9+.-]*:|\/\/|data:)/i.test(url)) continue; // external, mailto:, data:
    const [path, hash] = url.split("#");
    let target = f;
    if (path) {
      const abs = path.startsWith("/") ? join(root, path) : join(f, "..", path);
      target = [abs, join(abs, "index.html")].find((p) => existsSync(p) && statSync(p).isFile());
      if (!target) { errors.push(`${rel(f)}: broken link ${url}`); continue; }
    }
    if (hash && target.endsWith(".html") && !ids[target]?.has(hash)) errors.push(`${rel(f)}: broken anchor ${url}`);
  }
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`check ok: ${pages.length} pages`);
