import { mkdir, writeFile, readdir, copyFile, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DEFAULT_QUERIES = [
  "India sculpture",
  "India painting",
  "Mughal painting",
  "Rajput painting",
  "Pahari painting",
  "Chola",
  "Gandhara",
  "Kashmir bronze",
  "India coin",
  "India manuscript",
  "India textile",
  "Deccan",
  "Nepal bronze",
  "Sri Lanka",
  "India photograph",
  "Pala sculpture",
  "Mathura",
  "Gupta",
  "Kushan",
  "Jain manuscript",
  "Indian arms",
  "Indian jewelry",
  "Rajasthani",
  "Mewar",
  "Kangra",
  "Gujarat",
  "Odisha",
  "Tanjore",
  "Bharhut",
  "Shunga terracotta",
];

const SOUTH_ASIA_CULTURE_PATTERN =
  /india|indian|mughal|gandhara|kashmir|bengal|bihar|gujarat|rajasthan|deccan|chola|pallava|pala|gupta|kushan|shunga|maurya|vijayanagara|rajput|pahari|kangra|basholi|bundi|mewar|kota|marwar|golconda|bijapur|tanjore|kerala|tamil|odisha|orissa|assam|nepal|kathmandu|sri lanka|ceylon|pakistan|afghanistan|tibet|ladakh|himachal|mathura|sarnath|nalanda|kurkihar|bharhut/i;

const limitPerQuery = Number.parseInt(process.argv[2] || "8", 10);
const draftsDir = path.resolve("data/intake/cma");
const publicCollectionDir = path.resolve("public/collection");
await mkdir(draftsDir, { recursive: true });
await mkdir(publicCollectionDir, { recursive: true });

const existingEntries = new Set(
  (await readdir(draftsDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name)
);

const candidates = new Map();

for (const q of DEFAULT_QUERIES) {
  const url = `https://openaccess-api.clevelandart.org/api/artworks/?cc0=1&has_image=1&limit=${limitPerQuery}&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) continue;
  const json = await res.json();
  for (const art of json.data || []) {
    const idStr = String(art.id);
    if (!art.id || art.share_license_status !== "CC0" || !art.accession_number || !art.title) continue;
    if (!art.images?.web?.url?.startsWith("https://openaccess-cdn.clevelandart.org/")) continue;
    const cultureJoined = Array.isArray(art.culture) ? art.culture.join("; ") : String(art.culture || "");
    const combinedContext = `${cultureJoined} ${art.department || ""} ${art.title}`;
    if (!SOUTH_ASIA_CULTURE_PATTERN.test(combinedContext)) continue;
    // Avoid secondary parts (.b-.z) or numbered verso sheets so gallery items stay distinct
    if (/(?:\.[b-z]|verso)$/i.test(art.accession_number) || /\(verso\)/i.test(art.title)) continue;
    if (!candidates.has(idStr)) {
      candidates.set(idStr, art);
    }
  }
}

let stagedCount = 0;
for (const [id, art] of candidates) {
  const targetDir = path.join(draftsDir, id);
  const publicTarget = path.join(publicCollectionDir, `cma-${id}.webp`);
  if (existingEntries.has(id)) {
    try {
      await copyFile(path.join(targetDir, "object.webp"), publicTarget);
    } catch {
      // ignore if already synced
    }
    continue;
  }

  try {
    const imgUrl = new URL(art.images.web.url);
    const imgRes = await fetch(imgUrl, { redirect: "error", signal: AbortSignal.timeout(25000) });
    if (!imgRes.ok || !imgRes.headers.get("content-type")?.startsWith("image/")) continue;
    const bytes = Buffer.from(await imgRes.arrayBuffer());
    const { data, info } = await sharp(bytes)
      .rotate()
      .resize({ width: 960, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });

    const provenanceSummary = Array.isArray(art.provenance)
      ? art.provenance
          .map((p) => [p.date, p.description].filter(Boolean).join(": "))
          .filter(Boolean)
          .join(" -> ")
      : "";

    const snapshot = {
      artworkID: art.id,
      accession: art.accession_number,
      title: art.title,
      date: art.creation_date || "Date uncertain",
      begin:
        typeof art.creation_date_earliest === "number" && art.creation_date_earliest !== 0
          ? art.creation_date_earliest
          : null,
      end:
        typeof art.creation_date_latest === "number" && art.creation_date_latest !== 0
          ? art.creation_date_latest
          : null,
      culture: Array.isArray(art.culture) ? art.culture.join("; ") : String(art.culture || ""),
      artworkType: art.type || "",
      material: art.technique || "Unspecified medium",
      dimensions: art.measurements || "",
      credit: art.creditline || "",
      provenance: provenanceSummary,
      description: art.wall_description || art.fun_fact || "",
      institution: "The Cleveland Museum of Art",
      source: art.url || `https://www.clevelandart.org/art/${art.accession_number}`,
      endpoint: `https://openaccess-api.clevelandart.org/api/artworks/${id}`,
      sourceUpdated: art.updated_at || "",
      image: imgUrl.href,
      license: "CC0 · Cleveland Museum of Art Open Access",
      width: info.width,
      height: info.height,
    };

    await mkdir(targetDir, { recursive: true });
    await writeFile(path.join(targetDir, "catalogue.json"), JSON.stringify(snapshot, null, 2) + "\n");
    await writeFile(path.join(targetDir, "object.webp"), data);
    await copyFile(path.join(targetDir, "object.webp"), publicTarget);
    stagedCount += 1;
    console.log(`[${stagedCount}] Staged CMA ${id}: ${art.title} (${art.creation_date || "undated"})`);
  } catch (err) {
    console.warn(`Skipped CMA ${id}: ${(err).message}`);
  }
}

// Rebuild consolidated manifest of all staged Cleveland snapshots
const allIds = (await readdir(draftsDir, { withFileTypes: true }))
  .filter((d) => d.isDirectory() && /^\d+$/.test(d.name))
  .map((d) => d.name)
  .sort((a, b) => Number(a) - Number(b));

const manifest = [];
for (const id of allIds) {
  const snap = JSON.parse(await readFile(path.join(draftsDir, id, "catalogue.json"), "utf8"));
  manifest.push(snap);
}
await writeFile(path.resolve("data/intake/cma-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`CMA batch complete: staged ${stagedCount} new objects. Total staged CMA catalog: ${manifest.length}.`);
