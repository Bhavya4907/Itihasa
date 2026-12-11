import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const APPROVED_LICENSE_PATTERN = /^(cc0|public\s*domain|pd-|cc[\s-]by(?:-sa)?\s*[1-4]\.\d)/i;

function stripHtml(input = "") {
  return String(input)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

const WIKI_ARTICLE_BY_SLUG = {
  "bhimbetka-rock-shelters": "Bhimbetka rock shelters",
  "mohenjo-daro": "Mohenjo-daro",
  "dholavira": "Dholavira",
  "mehrgarh": "Mehrgarh",
  "ajanta-caves": "Ajanta Caves",
  "nalanda-mahavihara": "Nalanda mahavihara",
  "thanjavur-brihadisvara": "Brihadisvara Temple",
  "fatehpur-sikri": "Fatehpur Sikri",
  "raigad-fort": "Raigad Fort",
  "vijayanagara-empire": "Hampi",
  "pallava-dynasty-mamallapuram": "Group of Monuments at Mahabalipuram",
  "rashtrakuta-dynasty-ellora": "Kailasa Temple, Ellora",
  "lumbini-pillar": "Lumbini",
  "sigiriya": "Sigiriya",
  "charaideo-moidams": "Charaideo",
  "takshashila-taxila": "Taxila",
  "paharpur": "Somapura Mahavihara",
  "bamiyan-cliff": "Buddhas of Bamiyan",
  "male-friday-mosque": "Malé Friday Mosque",
  "burzahom": "Burzahom archaeological site",
  "lothal": "Lothal",
  "br-ambedkar": "B. R. Ambedkar",
  "savitribai-phule": "Savitribai Phule",
  "razia-sultana": "Razia Sultana",
  "sikh-empire": "Ranjit Singh",
  "chalukyas-of-badami": "Pattadakal",
  "mewar-rajput-polities": "Chittor Fort",
  "ashoka-major-rock-edict-xiii": "Major Rock Edicts",
  "attirampakkam-paleolithic": "Attirampakkam",
  "sanchi-great-stupa": "Sanchi Stupa",
  "khajuraho-chandela-polity": "Khajuraho Group of Monuments",
  "polonnaruwa-kingdom": "Polonnaruwa",
  "sarnath-lion-capital": "Lion Capital of Ashoka",
  "kanchipuram-kailasanatha": "Kailasanathar Temple, Kanchipuram",
  "kamakhya-nilachala-assam": "Kamakhya Temple",
  "tabo-monastery-spiti": "Tabo Monastery",
  "martand-sun-temple": "Martand Sun Temple",
  "konark-sun-temple": "Konark Sun Temple",
  "rabindranath-tagore": "Rabindranath Tagore",
  "birsa-munda-ulgulan": "Birsa Munda",
  "bodh-gaya-mahabodhi": "Mahabodhi Temple",
  "elephanta-caves": "Elephanta Caves",
  "rakhigarhi-indus-city": "Rakhigarhi",
  "shravanabelagola-gommateshwara": "Gommateshwara statue",
  "amaravati-dharanikota-stupa": "Amaravati Stupa",
  "warangal-kakatiya-fortress": "Warangal Fort",
  "nanaghat-pass-inscription": "Naneghat",
  "patan-rani-ki-vav": "Rani ki vav",
  "gondwana-garha-mandla-durgavati": "Rani Durgavati",
  "dhauli-tosali-rock-edict": "Dhauli",
  "kochi-indian-ocean-port": "Mattancherry Palace",
  "lahore-urban-citadel": "Lahore Fort",
  "bhambore-debal-port": "Banbhore",
  "mahasthangarh-pundranagara": "Mahasthangarh",
  "sonargaon-bengal-delta": "Goaldi Mosque",
  "kathmandu-valley-licchavi-malla": "Changu Narayan",
  "kangla-manipur-meitei-polity": "Kangla Fort",
  "lakshadweep-maritime-atolls": "Kavaratti",
  "kandy-kingdom-sri-lanka": "Temple of the Tooth",
};

const outDir = path.resolve("data/intake/wikimedia");
const publicCollectionDir = path.resolve("public/collection");
await mkdir(outDir, { recursive: true });
await mkdir(publicCollectionDir, { recursive: true });

const manifestPath = path.resolve("data/intake/wikimedia-manifest.json");
let existingManifest = {};
try {
  existingManifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
  existingManifest = {};
}

const pendingEntries = Object.entries(WIKI_ARTICLE_BY_SLUG).filter(
  ([slug]) => !existingManifest[slug]
);

if (pendingEntries.length === 0) {
  console.log(`All ${Object.keys(WIKI_ARTICLE_BY_SLUG).length} Wikimedia targets already staged.`);
  process.exit(0);
}

// 1. Batch-resolve official page image filenames from English Wikipedia (new targets only)
const titles = pendingEntries.map(([, title]) => title);
const fileToSlugs = new Map();
const wpUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
  titles.join("|")
)}&prop=pageimages&piprop=name|original&redirects=1&format=json`;

const wpRes = await fetch(wpUrl, {
  headers: { "User-Agent": "ITIHASA/0.4 (historical-encyclopedia-open-media; https://it1hasa.vercel.app)" },
  signal: AbortSignal.timeout(20000),
});
if (!wpRes.ok) throw new Error(`Wikipedia pageimages lookup returned ${wpRes.status}`);
const wpJson = await wpRes.json();

// Map normalized/redirected titles back to our slugs
const titleRedirectMap = new Map();
for (const n of wpJson.query?.normalized || []) titleRedirectMap.set(n.from, n.to);
for (const r of wpJson.query?.redirects || []) titleRedirectMap.set(r.from, r.to);

const resolvedPageImages = new Map();
for (const p of Object.values(wpJson.query?.pages || {})) {
  if (p.pageimage) {
    resolvedPageImages.set(p.title, `File:${p.pageimage}`);
  }
}

for (const [slug, origTitle] of pendingEntries) {
  let targetTitle = origTitle;
  if (titleRedirectMap.has(targetTitle)) targetTitle = titleRedirectMap.get(targetTitle);
  if (titleRedirectMap.has(targetTitle)) targetTitle = titleRedirectMap.get(targetTitle);
  const fileName = resolvedPageImages.get(targetTitle);
  if (fileName) {
    fileToSlugs.set(fileName, [...(fileToSlugs.get(fileName) || []), slug]);
  } else {
    console.warn(`No Wikipedia lead pageimage found for ${slug} (${origTitle})`);
  }
}

// 2. Batch-fetch Commons metadata + license info in 1 API request
const fileTitles = [...fileToSlugs.keys()];
if (fileTitles.length > 0) {
  const commonsUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    fileTitles.join("|")
  )}&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=960&format=json`;

  const commonsRes = await fetch(commonsUrl, {
    headers: { "User-Agent": "ITIHASA/0.4 (historical-encyclopedia-open-media; https://it1hasa.vercel.app)" },
    signal: AbortSignal.timeout(20000),
  });
  if (!commonsRes.ok) throw new Error(`Wikimedia Commons batch imageinfo returned ${commonsRes.status}`);
  const commonsJson = await commonsRes.json();

  const fileNormMap = new Map();
  for (const n of commonsJson.query?.normalized || []) fileNormMap.set(n.from, n.to);

  for (const page of Object.values(commonsJson.query?.pages || {})) {
    const info = page?.imageinfo?.[0];
    if (!page || page.missing !== undefined || !info?.url) continue;

    // Find matching slugs
    const matchingSlugs = [];
    for (const [reqFile, slugs] of fileToSlugs.entries()) {
      const normalized = fileNormMap.get(reqFile) || reqFile;
      if (normalized === page.title || reqFile === page.title) {
        matchingSlugs.push(...slugs);
      }
    }
    if (matchingSlugs.length === 0) continue;

    const ext = info.extmetadata || {};
    const license = stripHtml(ext.LicenseShortName?.value || ext.License?.value || "");
    if (!APPROVED_LICENSE_PATTERN.test(license)) {
      console.warn(`Rejected ${page.title} (${matchingSlugs.join(", ")}): license '${license}'`);
      continue;
    }

    const artist = stripHtml(ext.Artist?.value || ext.Credit?.value || "Wikimedia Commons contributor");
    const description = stripHtml(ext.ImageDescription?.value || ext.ObjectName?.value || page.title);
    const licenseUrl = stripHtml(ext.LicenseUrl?.value || "");
    const sourceUrl = info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`;
    const downloadUrl = info.thumburl || info.url;

    try {
      await new Promise((r) => setTimeout(r, 900));
      const imgRes = await fetch(downloadUrl, {
        headers: { "User-Agent": "ITIHASA/0.4 (historical-encyclopedia-open-media; https://it1hasa.vercel.app)" },
        signal: AbortSignal.timeout(25000),
      });
      if (!imgRes.ok) {
        console.warn(`Failed image fetch for ${page.title}: ${imgRes.status}`);
        continue;
      }
      const bytes = Buffer.from(await imgRes.arrayBuffer());
      const { data, info: sharpInfo } = await sharp(bytes)
        .rotate()
        .resize({ width: 960, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer({ resolveWithObject: true });

      for (const slug of matchingSlugs) {
        const assetPath = `/collection/wm-${slug}.webp`;
        await writeFile(path.join(publicCollectionDir, `wm-${slug}.webp`), data);
        const record = {
          slug,
          fileTitle: page.title,
          assetUrl: assetPath,
          width: sharpInfo.width,
          height: sharpInfo.height,
          artist: artist.slice(0, 140),
          license,
          licenseUrl,
          sourceUrl,
          description: description.slice(0, 260),
          capturedAt: new Date().toISOString().slice(0, 10),
        };
        await writeFile(path.join(outDir, `${slug}.json`), JSON.stringify(record, null, 2) + "\n");
        existingManifest[slug] = record;
        console.log(`Staged Wikimedia CC/PD photo: ${slug} <- ${page.title} (${license} · ${sharpInfo.width}x${sharpInfo.height})`);
      }
    } catch (err) {
      console.warn(`Error downloading ${page.title}: ${(err).message}`);
    }
  }
}

await writeFile(manifestPath, JSON.stringify(existingManifest, null, 2) + "\n");
console.log(`Wikimedia manifest complete: ${Object.keys(existingManifest).length} verified plates.`);
