import { mkdir, writeFile, rename, rm, mkdtemp, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ids = [...new Set(process.argv.slice(2))];
if (!ids.length || ids.some((id) => !/^[1-9]\d{0,8}$/.test(id))) {
  throw new Error("Usage: npm run import:cma -- 146000 [artwork IDs]");
}

const draftsDir = path.resolve("data/intake/cma");
const publicCollectionDir = path.resolve("public/collection");
await mkdir(draftsDir, { recursive: true });
await mkdir(publicCollectionDir, { recursive: true });

for (const id of ids) {
  const endpoint = `https://openaccess-api.clevelandart.org/api/artworks/${id}`;
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${endpoint} returned ${response.status}`);

  const payload = await response.json();
  const art = payload.data;
  if (
    !art ||
    art.id !== Number(id) ||
    art.share_license_status !== "CC0" ||
    !art.accession_number ||
    !art.title
  ) {
    throw new Error(`Missing identity, title, or CC0 open-access status for Cleveland artwork ${id}`);
  }

  const imageUrlRaw = art.images?.web?.url;
  if (!imageUrlRaw) {
    throw new Error(`No public web image URL recorded for Cleveland artwork ${id}`);
  }
  const imageUrl = new URL(imageUrlRaw);
  if (imageUrl.origin !== "https://openaccess-cdn.clevelandart.org") {
    throw new Error(`Unexpected Cleveland Open Access image host: ${imageUrl.origin}`);
  }

  const imgRes = await fetch(imageUrl, { redirect: "error", signal: AbortSignal.timeout(30000) });
  if (!imgRes.ok || !imgRes.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`Image unavailable for Cleveland artwork ${id}`);
  }

  const bytes = Buffer.from(await imgRes.arrayBuffer());
  const { data, info } = await sharp(bytes)
    .rotate()
    .resize({ width: 1280, withoutEnlargement: true })
    .webp({ quality: 88 })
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
    endpoint,
    sourceUpdated: art.updated_at || "",
    image: imageUrl.href,
    license: "CC0 · Cleveland Museum of Art Open Access",
    width: info.width,
    height: info.height,
  };

  const temp = await mkdtemp(path.join(draftsDir, ".import-"));
  try {
    await writeFile(path.join(temp, "catalogue.json"), JSON.stringify(snapshot, null, 2) + "\n");
    await writeFile(path.join(temp, "object.webp"), data);
    const targetDir = path.join(draftsDir, id);
    const publicTarget = path.join(publicCollectionDir, `cma-${id}.webp`);
    try {
      await rename(temp, targetDir);
      await copyFile(path.join(targetDir, "object.webp"), publicTarget);
      console.log(`Staged Cleveland Open Access object ${id} (${art.title})`);
    } catch (error) {
      if (!["EEXIST", "ENOTEMPTY", "EPERM"].includes(error.code)) throw error;
      const { readFile } = await import("node:fs/promises");
      if (
        !(await readFile(path.join(targetDir, "catalogue.json"))).equals(
          await readFile(path.join(temp, "catalogue.json"))
        ) ||
        !(await readFile(path.join(targetDir, "object.webp"))).equals(data)
      ) {
        throw new Error(`Existing Cleveland snapshot differs for ${id}. Review upstream change before overwriting.`);
      }
      await copyFile(path.join(targetDir, "object.webp"), publicTarget);
      console.log(`Snapshot unchanged for Cleveland object ${id}`);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
