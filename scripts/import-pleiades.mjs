import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const DEFAULT_IDS = [
  "50146", // Muziris
  "50221", // Podouke / Arikamedu
  "60083", // Taxila
  "59978", // Pataliputra
  "154636892", // Nalanda
  "308085066", // Ajanta
  "902113570", // Mohenjo-daro
  "304475334", // Mehrgarh
];

const ids = process.argv.slice(2).length > 0 ? process.argv.slice(2) : DEFAULT_IDS;
const outDir = path.resolve("data/intake/pleiades");
await mkdir(outDir, { recursive: true });

const manifestPath = path.resolve("data/intake/pleiades-manifest.json");
let manifest = {};
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
  manifest = {};
}

for (const rawId of ids) {
  const id = rawId.replace(/^\D+/, "");
  if (!/^\d+$/.test(id)) continue;
  const endpoint = `https://pleiades.stoa.org/places/${id}/json`;
  try {
    const res = await fetch(endpoint, {
      headers: { "User-Agent": "ITIHASA/0.4 (historical-gazetteer)" },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.warn(`Pleiades ${id} returned ${res.status}`);
      continue;
    }
    const d = await res.json();
    const record = {
      id,
      uri: d.uri || `https://pleiades.stoa.org/places/${id}`,
      title: d.title,
      description: d.description || "",
      placeTypes: d.placeTypes || [],
      reprPoint: Array.isArray(d.reprPoint) ? { longitude: d.reprPoint[0], latitude: d.reprPoint[1] } : null,
      names: Array.isArray(d.names)
        ? d.names.map((n) => ({ name: n.attested || n.romanized, language: n.language || "", start: n.start, end: n.end })).filter((n) => n.name)
        : [],
      bbox: d.bbox || null,
      license: "CC BY 3.0 · Pleiades Historical Gazetteer",
      fetchedAt: new Date().toISOString().slice(0, 10),
    };
    await writeFile(path.join(outDir, `${id}.json`), JSON.stringify(record, null, 2) + "\n");
    manifest[id] = record;
    console.log(`Staged Pleiades ${id}: ${record.title} -> ${JSON.stringify(record.reprPoint)}`);
  } catch (err) {
    console.warn(`Failed Pleiades ${id}: ${(err).message}`);
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Pleiades gazetteer manifest updated (${Object.keys(manifest).length} entries).`);
