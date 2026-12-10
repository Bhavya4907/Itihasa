import { expect, test } from "@playwright/test";

test.describe("ITIHASA End-to-End Platform Verification", () => {
  test("homepage renders core encyclopedia discovery modules and supports theme toggle", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("heading", { name: /The Interconnected History of the Indian Subcontinent/i })
    ).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/Object of the Day/i)).toBeVisible();
    await expect(page.getByText(/Historical Event Spotlight/i)).toBeVisible();

    const themeBtn = page.getByRole("button", { name: /Switch to dark reading mode/i });
    await themeBtn.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: /Switch to light archival mode/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });

  test("universal search matches ancient aliases and navigates to encyclopedia & permanent ID", async ({
    page,
  }) => {
    await page.goto("/search?q=Palibothra", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("link", { name: /Pataliputra/i }).first()).toBeVisible();
    await page.getByRole("link", { name: /Pataliputra/i }).first().click();

    await expect(page).toHaveURL(/\/encyclopedia\/pataliputra/);
    await expect(page.getByText(/Permanent ID: ITH-PLC-0004/i)).toBeVisible();

    await page.goto("/id/ITH-PER-0002", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/encyclopedia\/ashoka-maurya/);
    await expect(page.getByRole("heading", { level: 1, name: "Ashoka Maurya" })).toBeVisible();
  });

  test("atlas and timeline load visualizations without page errors and support interaction", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/atlas", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: /Interactive Historical Atlas/i })).toBeVisible();
    await expect(page.getByText(/Accessible Geographic Gazetteer/i)).toBeVisible();
    await page.getByRole("button", { name: /1025 CE · Imperial Cholas/i }).click();
    await expect(page.getByRole("button", { name: /Imperial Chola Polity/i })).toBeVisible();

    // Ensure no MapLibre style/glyph errors occurred
    expect(errors.filter((e) => e.toLowerCase().includes("glyph") || e.toLowerCase().includes("places-label"))).toEqual([]);

    await page.goto("/timeline", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: /Master Historical Timeline/i })).toBeVisible();
    await expect(page.getByLabel("Master Multi-Track Historical Timeline powered by D3")).toBeVisible();
    await expect(page.getByText(/Synchronized Global Comparison/i)).toBeVisible();
  });

  test("digital museum, archive multi-script reader, stories, debates, culture & world routes load", async ({
    page,
    request,
  }) => {
    await page.goto("/museum/harappan-steatite-unicorn-seal", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: /Harappan Steatite/i })).toBeVisible();

    const iiifRes = await request.get("/api/iiif/harappan-steatite-unicorn-seal/manifest.json");
    expect(iiifRes.ok()).toBe(true);

    await page.goto("/archive/al-biruni-kitab-al-hind", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: /Al-Biruni/i })).toBeVisible();
    await expect(page.locator("[dir='rtl']")).toBeVisible();

    const teiRes = await request.get("/api/archive/ashoka-major-rock-edict-xiii/tei");
    expect(teiRes.ok()).toBe(true);
    expect(await teiRes.text()).toContain("<TEI");

    for (const route of [
      "/explore",
      "/encyclopedia",
      "/civilizations",
      "/dynasties",
      "/people",
      "/places",
      "/events",
      "/museum",
      "/archive",
      "/stories",
      "/stories/how-monsoon-winds-shaped-indian-ocean-cities",
      "/exhibitions",
      "/exhibitions/inscribed-sovereignty-and-civic-craft",
      "/debates",
      "/debates/indus-civilization-decline-and-continuity",
      "/culture",
      "/culture/mathematics",
      "/world",
      "/world/ancient-greece",
      "/collections",
      "/about",
    ]) {
      const res = await request.get(route);
      expect(res.status(), route).toBe(200);
    }
  });

  test("research, education quiz and public dataset export work end-to-end", async ({
    page,
    request,
  }) => {
    await page.goto("/research", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/AI Historical Research Assistant \(Intentionally Disabled\)/i)).toBeVisible();

    await page.goto("/education", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /By synchronizing five contemporary Hellenistic kings/i }).click();
    await expect(page.getByText(/Verified:/i)).toBeVisible();

    const exportRes = await request.get("/api/export?format=json");
    expect(exportRes.ok()).toBe(true);
  });

  test("local editorial submission reaches the review queue", async ({ page }) => {
    test.skip(!process.env.ITIHASA_E2E_LOCAL_EDITORIAL, "Local development prototype");
    const uniqueTitle = `E2E Epigraphic Note ${Date.now()}`;
    await page.goto("/contribute", { waitUntil: "domcontentloaded" });
    await page.getByPlaceholder("e.g. Dr. Meera Sen").fill("Dr. E2E Historian");
    await page.getByPlaceholder("Concise summary of proposed addition or correction").fill(uniqueTitle);
    await page
      .getByPlaceholder(/Provide verifiable evidence/i)
      .fill("Demonstrates verifiable archaeological cross-checking across ASI reports and inscriptions.");
    await page
      .getByPlaceholder(/Author, Title, Publisher/i)
      .fill("Upinder Singh, A History of Ancient and Early Medieval India (2008), p. 345.");
    await page.getByRole("button", { name: /Submit for Source Verification/i }).click();
    await expect(page.getByText(uniqueTitle)).toBeVisible();

    await page.goto("/admin", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(uniqueTitle)).toBeVisible();

  });

  test("scholarly discussions hub, entity discussion replies, and dynamic admin entity creation work end-to-end", async ({
    page,
  }) => {
    test.skip(!process.env.ITIHASA_E2E_LOCAL_EDITORIAL, "Local development prototype");
    // 1. Verify entity-embedded discussion thread exists on Satavahana Dynasty page
    await page.goto("/encyclopedia/satavahana-dynasty", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/Long vs\. Short Chronology for the Early Satavahanas/i)).toBeVisible();

    // 2. Create a new seminar thread & reply on /discussions
    const threadTitle = `E2E Seminar Thread ${Date.now()}`;
    await page.goto("/discussions", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /New Seminar Thread/i }).click();
    await page.getByPlaceholder("e.g. Priya Nair").fill("Dr. E2E Epigraphist");
    await page.getByPlaceholder("Clear historical question or seminar topic").fill(threadTitle);
    await page
      .getByPlaceholder(/Describe primary sources/i)
      .fill("Cross-checking copper plate paleography across early Deccan lineages.");
    await page.getByRole("button", { name: /Publish Seminar Thread/i }).click();
    await expect(page.getByRole("link", { name: threadTitle })).toBeVisible();

    await page.getByRole("link", { name: threadTitle }).click();
    await page.getByPlaceholder("e.g. Dr. Ramesh Iyer").fill("R. Deshpande");
    await page
      .getByPlaceholder(/Provide primary sources/i)
      .fill("Nanaghat cave inscriptions corroborate early Prakrit donative formulae.");
    await page.getByRole("button", { name: /Post Reply/i }).click();
    await expect(page.getByText(/Nanaghat cave inscriptions corroborate/i)).toBeVisible();

    // 3. Create a brand new entity dynamically in /admin and visit it live
    const dynName = `Dynamic Test Site ${Date.now()}`;
    await page.goto("/admin", { waitUntil: "domcontentloaded" });
    await page.getByPlaceholder("e.g. Malik Ambar").fill(dynName);
    await page.getByPlaceholder("1548 – 1626 CE").fill("c. 200 BCE – 100 CE");
    await page
      .getByPlaceholder(/Concise 1-sentence encyclopedic summary/i)
      .fill("Dynamically created archaeological benchmark verifying live storage.");
    await page
      .getByPlaceholder(/Full overview paragraph/i)
      .fill("Created directly through the ITIHASA dynamic editorial interface.");
    await page
      .getByPlaceholder("Author, Title, Publisher, Year, Pages")
      .fill("ASI Excavation Bulletin (2024), p. 12.");
    await page.getByRole("button", { name: /Create & Publish Record/i }).click();
    await expect(page.getByText(new RegExp(`Published dynamic record: ${dynName}`))).toBeVisible();
  });
});
