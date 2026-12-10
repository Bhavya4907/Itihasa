import { mkdir, writeFile, rename, rm, mkdtemp, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ids = [...new Set(process.argv.slice(2))];
if (!ids.length || ids.some(id => !/^[1-9]\d{0,8}$/.test(id))) {
  throw new Error("Usage: npm run import:met -- 39328 [object IDs]");
}
const drafts = path.resolve("data/intake/met");
const publicCollection = path.resolve("public/collection");
await mkdir(drafts, { recursive: true });
await mkdir(publicCollection, { recursive: true });
for (const id of ids) {
  const endpoint = "https://collectionapi.metmuseum.org/public/collection/v1/objects/" + id;
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(endpoint + " returned " + response.status);
  const object = await response.json();
  if (object.objectID !== Number(id) || !object.isPublicDomain || !object.accessionNumber || !object.title) {
    throw new Error("Missing identity, catalogue title or public-domain permission for " + id);
  }
  const image = new URL(object.primaryImageSmall);
  if (image.origin !== "https://images.metmuseum.org") throw new Error("Unexpected image provider");
  const download = await fetch(image, { redirect: "error", signal: AbortSignal.timeout(30000) });
  if (!download.ok || !download.headers.get("content-type")?.startsWith("image/")) throw new Error("Image unavailable for " + id);
  const bytes = Buffer.from(await download.arrayBuffer());
  const { data, info } = await sharp(bytes).rotate().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 88 }).toBuffer({ resolveWithObject: true });
  const snapshot = { objectID: object.objectID, accession: object.accessionNumber, title: object.title, date: object.objectDate, begin: object.objectBeginDate, end: object.objectEndDate, culture: object.culture, geography: [object.geographyType, object.country, object.region].filter(Boolean).join(" "), material: object.medium, dimensions: object.dimensions, credit: object.creditLine, institution: object.repository, source: object.objectURL, endpoint, sourceUpdated: object.metadataDate, image: image.href, isPublicDomain: true, width: info.width, height: info.height };
  const temp = await mkdtemp(path.join(drafts, ".import-"));
  try {
    await writeFile(path.join(temp, "catalogue.json"), JSON.stringify(snapshot, null, 2) + "\n");
    await writeFile(path.join(temp, "object.webp"), data);
    try {
      await rename(temp, path.join(drafts, id));
      await copyFile(path.join(drafts, id, "object.webp"), path.join(publicCollection, `met-${id}.webp`));
      console.log("Staged object " + id);
    } catch (error) {
      if (!["EEXIST", "ENOTEMPTY", "EPERM"].includes(error.code)) throw error;
      const { readFile } = await import("node:fs/promises");
      if (!(await readFile(path.join(drafts, id, "catalogue.json"))).equals(await readFile(path.join(temp, "catalogue.json"))) ||
          !(await readFile(path.join(drafts, id, "object.webp"))).equals(data)) throw new Error("Existing snapshot differs for " + id + ". Review the upstream change before replacing it.");
      await copyFile(path.join(drafts, id, "object.webp"), path.join(publicCollection, `met-${id}.webp`));
      console.log("Snapshot unchanged for " + id);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
