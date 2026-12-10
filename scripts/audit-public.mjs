// Read-only route audit. Supply a base origin; output is JSON for comparison between builds.
import { readdir } from "node:fs/promises";
const origin = new URL(process.argv[2] || "http://127.0.0.1:3010").origin;
const routes = new Set(["/", "/robots.txt", "/sitemap.xml", "/api/search?q=Ashoka", "/api/entities?limit=1", "/api/atlas/geojson?year=-256", "/api/archive/ashoka-major-rock-edict-xiii/tei", "/api/iiif/harappan-steatite-unicorn-seal/manifest.json", "/id/ITH-DOC-0001"]);
const privatePaths = /^\/(admin|contribute|discussions)(\/|$)/;
async function collect(dir, prefix) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    if (item.name === "page.tsx" && !privatePaths.test(prefix)) routes.add(prefix || "/");
    if (item.isDirectory() && !item.name.includes("[") && item.name !== "api") await collect(dir + "/" + item.name, prefix + "/" + item.name);
  }
}
await collect("src/app", "");
const results = [];
const seen = new Set();
for (const route of routes) {
  if (seen.has(route)) continue;
  seen.add(route);
  try {
    const response = await fetch(origin + route, { signal: AbortSignal.timeout(30000) });
    const content = await response.text();
    const html = response.headers.get("content-type")?.includes("text/html");
    const heading = html ? content.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g,"").trim() : undefined;
    results.push({ route, status: response.status, heading });
    if (html && response.ok) {
      for (const [,href] of content.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
        if (!href.startsWith("/") || href.startsWith("//")) continue;
        const dest = new URL(href, origin);
        if (dest.origin === origin && !privatePaths.test(dest.pathname) && !dest.pathname.startsWith("/api/") && !dest.pathname.startsWith("/_next/")) routes.add(dest.pathname);
      }
    }
  } catch (e) {
    results.push({ route, error: e.message });
  }
}
console.log(JSON.stringify(results, null, 2));
if (results.some(r => r.error || r.status >= 400)) process.exitCode = 1;

