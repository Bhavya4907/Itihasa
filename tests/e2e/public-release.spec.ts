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
  await page.goto("/roadmap", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Development Roadmap/i })).toBeVisible();
});
