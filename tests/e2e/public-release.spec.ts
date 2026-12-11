import { expect, test } from "@playwright/test";

test.skip(Boolean(process.env.ITIHASA_E2E_LOCAL_EDITORIAL), "Public release checks");

test("the public collection excludes private workspaces and editorial operations", async ({ request }) => {
  for (const path of ["/admin", "/contribute", "/discussions", "/api/admin/entities", "/api/workspace/bookmarks", "/api/contributions", "/api/discussions"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
  for (const path of ["/api/admin/review", "/api/admin/ingest", "/api/admin/fetch-external", "/api/admin/entities", "/api/contributions", "/api/discussions", "/api/workspace/bookmarks"]) {
    expect((await request.post(path)).status(), path).toBe(404);
  }
});

test("a reader can trace the Kalinga question to a citable source on mobile", async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.getByRole("link", { name: /Investigate Ashoka/ }).focus();
  await page.keyboard.press("Enter");
  await page.getByRole("link", { name: "Read the translated passage" }).click();
  await expect(page).toHaveURL(/#translation$/);
  await expect(page.getByText("Interpretive drawing · study plate")).toBeVisible();
  await page.getByRole("link", { name: "Cite the evidence" }).click();
  await expect(page.locator("#references")).toContainText("Hultzsch");
  await page.getByRole("button", { name: "Copy record citation" }).click();
  await expect(page.getByText("Citation copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("/id/ITH-DOC-0001");
});

test("cleveland museum objects, expanded histories, atlas place links, and public changelog/roadmap work", async ({
  page,
}) => {
  await page.goto("/search?q=Mathura+gold+coin", { waitUntil: "domcontentloaded" });
  const recordLink = page.getByRole("link", { name: /Open Record/i }).first();
  await expect(recordLink).toHaveAttribute("href", "/museum/cma-kushan-gold-coin");
  await recordLink.click();

  await expect(page).toHaveURL(/\/museum\/cma-kushan-gold-coin$/);
  await expect(page.getByText(/The Cleveland Museum of Art/i).first()).toBeVisible();
  await expect(page.getByText(/Source-checked/i).first()).toBeVisible();

  await page.goto("/encyclopedia/pala-empire-bengal-bihar", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Pala Empire of Bengal & Bihar/i })).toBeVisible();
  await expect(page.getByText(/Source-checked · awaiting peer review/i)).toBeVisible();

  await page.goto("/atlas?year=-256&place=pataliputra", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 3, name: "Pataliputra" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Pleiades Historical Gazetteer, place 59978/i }).first()).toBeVisible();

  await page.goto("/changelog", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Project Changelog/i })).toBeVisible();
  await expect(page.getByText(/Edition 0\.4/i)).toBeVisible();
  await page.goto("/roadmap", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Development Roadmap/i })).toBeVisible();
});

test("edition 0.4 connected records, search filters, regional archives, and spatial nearby API work", async ({
  page,
  request,
}) => {
  await page.goto("/museum/cma-kushan-gold-coin", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Connected Civilizations, Sites & Collections/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Kushan Empire/i }).first()).toBeVisible();

  await page.goto("/archive/isdhoo-loamaafaanu", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Isdhoo Loamaafaanu/i })).toBeVisible();
  await expect(page.getByText(/Eveyla Akuru/i).first()).toBeVisible();

  await page.goto("/search?hasMedia=true", { waitUntil: "domcontentloaded" });
  await expect(page.getByLabel(/With photographs & plates only/i)).toBeChecked();

  const nearbyRes = await request.get("/api/atlas/nearby?lat=25.6&lon=85.1&radiusKm=300");
  expect(nearbyRes.status()).toBe(200);
  const nearbyJson = await nearbyRes.json();
  expect(nearbyJson.results.some((r: { slug: string }) => r.slug === "pataliputra")).toBe(true);
});

test("edition 0.5 atlas comparison, city explorer, search 2.0, bibtex, media API, graph 2.0 & genealogy work", async ({
  page,
  request,
}) => {
  // 1. Historical City Explorer
  await page.goto("/cities", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Historical City Explorer/i })).toBeVisible();
  await page.goto("/cities/kochi-indian-ocean-port", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Kochi/i })).toBeVisible();
  await expect(page.getByText(/Chronological Strata/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /Locate on Interactive Atlas/i })).toBeVisible();

  // 2. Atlas 2.0 playback, comparison panel & boundary metadata
  await page.goto("/atlas?year=-256&place=pataliputra", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button", { name: /Play timeline playback/i })).toBeVisible();
  await page.getByRole("button", { name: /Compare Period/i }).click();
  await expect(page.getByText(/Synchronized Historical Comparison · Period Delta Analysis/i)).toBeVisible();
  await expect(page.getByText(/Settlement Activity Change/i)).toBeVisible();

  // 3. Search 2.0 NL query + BibTeX & Media Registry APIs
  await page.goto("/search?q=cities+around+300+BCE", { waitUntil: "domcontentloaded" });
  await expect(page.getByText(/Interpreted filters:.*300 BCE/i)).toBeVisible();
  await expect(page.getByRole("link", { name: "Pataliputra" }).first()).toBeVisible();

  const bibRes = await request.get("/api/archive/ashoka-major-rock-edict-xiii/citation?format=bibtex");
  expect(bibRes.status()).toBe(200);
  expect(await bibRes.text()).toContain("@misc{itihasa_ashoka_major_rock_edict_xiii");

  const mediaRes = await request.get("/api/media?onlyPhotographs=true");
  expect(mediaRes.status()).toBe(200);
  const mediaJson = await mediaRes.json();
  expect(mediaJson.photographsCount).toBeGreaterThan(200);

  // 4. Research Coverage Matrix + Knowledge Graph 2.0 + Dynasties 2.0 + World 2.0
  await page.goto("/research", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Subcontinental Historical Coverage Matrix/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /2-Hop Network/i })).toBeVisible();

  await page.goto("/dynasties", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /Gupta–Vakataka Imperial Alliance/i }).click();
  await expect(page.getByText("Prabhavatigupta (Vakataka Regent)")).toBeVisible();

  await page.goto("/world/roman-empire", { waitUntil: "domcontentloaded" });
  await expect(page.getByText(/Documented Trade Commodities/i)).toBeVisible();
  await expect(page.getByText(/Black pepper/i)).toBeVisible();
});
