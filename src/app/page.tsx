import Image from "next/image";
import Link from "next/link";
import { Compass, Layers, Map, Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HISTORICAL_ERAS } from "@/lib/chronology";
import { getAllEntities, getStaticCatalogData, REGION_LABELS } from "@/lib/data/repository";
import { HomepageTimelineRibbon } from "@/components/explorers/HomepageInteractivePreview";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import { EntityCard, resolveEntityHref } from "@/components/ui/EntityCard";

export default async function HomePage() {
  const entities = await getAllEntities();
  const catalog = getStaticCatalogData();

  const civilizations = entities.filter((e) =>
    ["civilization", "empire", "kingdom", "polity", "dynasty"].includes(e.entityType)
  );
  const people = entities.filter((e) => e.entityType === "person");
  const objects = entities.filter((e) => e.entityType === "object");
  const documents = entities.filter((e) =>
    ["inscription", "manuscript", "document"].includes(e.entityType)
  );
  const events = entities.filter((e) =>
    ["event", "battle_treaty"].includes(e.entityType)
  );
  const discoveries = entities.filter((e) => e.recentlyDiscovered);
  const recentlyUpdated = [...entities]
    .sort((a, b) => b.recentlyUpdatedAt.localeCompare(a.recentlyUpdatedAt))
    .slice(0, 6);

  const objectOfTheDay =
    objects.find((o) => o.objectDetails?.isObjectOfTheDay) ?? objects[0];
  const eventOfTheDay = events[0];

  const curatedGallerySlugs = [
    "met-standing-buddha",
    "cma-kushan-gold-coin",
    "cma-bharhut-railing-crossbar",
    "cma-kashmir-padmapani-lokeshvara",
    "cma-vikramashila-prajnaparamita-manuscript",
    "met-shah-jahan-album",
    "cma-kashmir-shawl-border",
    "cma-trichinopoly-rock-photograph-1878",
  ];
  const galleryObjects = curatedGallerySlugs
    .map((slug) => objects.find((o) => o.slug === slug))
    .filter((o): o is NonNullable<typeof o> => Boolean(o && o.media[0]));

  // Project true GeoJSON coastline & trade routes into mini SVG viewport (60E..98E, 5N..37N)
  const projectMini = ([lng, lat]: [number, number]): [number, number] => [
    ((lng - 58) / (98 - 58)) * 340 + 10,
    ((37 - lat) / (37 - 4)) * 220 + 10,
  ];
  const miniLandFeatures = (
    catalog.landmassGeoJson as {
      features: Array<{ geometry: { coordinates: number[][][] } }>;
    }
  ).features;
  const miniRoutes = catalog.routes.filter(
    (r) => r.featureType === "trade_route" || r.featureType === "maritime_network"
  );

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-16">
      {/* 1. CINEMATIC HISTORICAL HERO SECTION + 2. UNIVERSAL SEARCH BAR */}
      <section className="museum-intro grid overflow-hidden lg:grid-cols-12">
        <div className="space-y-5 p-6 sm:p-10 lg:col-span-7 lg:self-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
            {siteConfig.name} · The reading room
          </p>
          <h1 className="font-editorial max-w-[16ch] text-5xl font-medium leading-[0.99] tracking-tight sm:text-7xl">
            The Interconnected History of the Indian Subcontinent
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-ink-muted)] sm:text-lg">
            What does Ashoka’s Rock Edict XIII tell us about Kalinga? Read the inscription in translation and compare the emperor’s account with its historical interpretation.
          </p>
          <Link className="inline-block font-semibold text-[var(--accent-terracotta)] underline" href="/archive/ashoka-major-rock-edict-xiii">Investigate Ashoka’s Rock Edict XIII →</Link>

          {/* 2. Universal Historical Search Bar */}
          <form
            action="/search"
            method="get"
            role="search"
            aria-label="Homepage universal historical search"
            className="flex flex-col gap-2 pt-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[var(--text-ink-muted)]" />
              <input
                type="search"
                name="q"
                placeholder="Try a person, place or inscription"
                aria-label="Search ITIHASA records"
                className="w-full border border-[var(--border-strong)] bg-[var(--bg-parchment)] py-3 pl-10 pr-4 text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-[var(--accent-forest)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] hover:opacity-95"
            >
              Search the collection
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-ink-muted)]">
            <span className="uppercase tracking-wider">Quick queries:</span>
            {["Ashoka", "Dholavira", "Uttaramerur", "Aryabhata", "Ahom", "Savitribai"].map(
              (term) => (
                <Link
                  key={term}
                  href={`/search?q=${encodeURIComponent(term)}`}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-0.5 hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)]"
                >
                  {term}
                </Link>
              )
            )}
          </div>
        </div>

        <figure className="museum-hero-object lg:col-span-5">
          <Link href="/museum/met-nataraja" aria-label="Explore Shiva as Lord of Dance"><Image src="/collection/met-39328.webp" alt="Shiva dancing within a circle of flames" width={468} height={624} loading="eager" className="mx-auto h-[320px] w-full object-contain sm:h-[450px]" /></Link>
          <figcaption className="px-6 pb-5 pt-3 text-sm"><Link href="/museum/met-nataraja" className="font-editorial text-2xl hover:underline">Shiva as Lord of Dance</Link><p>Tamil Nadu · Late 11th century</p><a href="https://www.metmuseum.org/art/collection/search/39328" className="text-xs underline">The Met · 1987.80.1 · Public domain</a></figcaption>
        </figure>
        <div className="flex flex-col justify-between border-t border-[var(--border-hairline)] p-6 lg:col-span-12 lg:flex-row lg:items-center lg:gap-8">
          <div className="space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Inside the collection
            </p>
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="border-b border-[var(--border-hairline)] pb-2">
                <dt className="text-xs text-[var(--text-ink-muted)]">Published records</dt>
                <dd className="font-editorial text-3xl font-semibold">{entities.length}</dd>
              </div>
              <div className="border-b border-[var(--border-hairline)] pb-2">
                <dt className="text-xs text-[var(--text-ink-muted)]">Cited Sources</dt>
                <dd className="font-editorial text-3xl font-semibold">{catalog.sources.length}</dd>
              </div>
              <div className="border-b border-[var(--border-hairline)] pb-2">
                <dt className="text-xs text-[var(--text-ink-muted)]">Mapped Polities</dt>
                <dd className="font-editorial text-3xl font-semibold">{catalog.territories.length}</dd>
              </div>
              <div className="border-b border-[var(--border-hairline)] pb-2">
                <dt className="text-xs text-[var(--text-ink-muted)]">Thematic Guides</dt>
                <dd className="font-editorial text-3xl font-semibold">{catalog.cultureTopics.length}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/atlas"
              className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3.5 py-2 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
            >
              <Map className="h-3.5 w-3.5" /> Interactive Atlas
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3.5 py-2 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
            >
              <Layers className="h-3.5 w-3.5" /> Knowledge Graph
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="museum-selections" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Open Access Collection Plates
            </p>
            <h2 id="museum-selections" className="font-editorial text-4xl font-semibold">
              From the Museum Galleries
            </h2>
          </div>
          <Link href="/museum" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
            Explore All {objects.length} Objects →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryObjects.map((o) => (
            <Link
              key={o.slug}
              href={`/museum/${o.slug}`}
              className="archival-surface group flex flex-col justify-between p-4 transition-colors hover:border-[var(--accent-terracotta)]"
            >
              <div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-sandstone-wash)] p-2">
                  <Image
                    src={o.media[0].assetUrl}
                    width={o.media[0].width}
                    height={o.media[0].height}
                    alt={o.media[0].altText}
                    className="h-52 w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  {o.objectDetails?.objectType.replaceAll("_", " ")} · {o.date.displayLabel}
                </p>
                <h3 className="mt-1 font-editorial text-xl font-semibold leading-snug group-hover:text-[var(--accent-terracotta)]">
                  {o.canonicalName}
                </h3>
              </div>
              <p className="mt-3 border-t border-[var(--border-hairline)] pt-2 text-[11px] text-[var(--text-ink-muted)]">
                {o.objectDetails?.currentRepository} · {o.objectDetails?.accessionNumber}
              </p>
            </Link>
          ))}
        </div>
      </section>
      {/* 3. INTERACTIVE OVERVIEW TIMELINE */}
      <section aria-label="Interactive Overview Timeline">
        <HomepageTimelineRibbon entities={entities} />
      </section>

      {/* 4. EXPLORE BY ERA & 5. EXPLORE BY REGION */}
      <section className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
            <h2 className="font-editorial text-3xl font-semibold">Explore by Historical Era</h2>
            <Link href="/timeline" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
              Full Chronology →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {HISTORICAL_ERAS.map((era) => (
              <Link
                key={era.key}
                href={`/search?era=${era.key}`}
                className="archival-surface p-4 transition-colors hover:border-[var(--accent-terracotta)]"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  {era.spanLabel}
                </span>
                <h3 className="mt-1 font-editorial text-xl font-semibold">{era.label}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--text-ink-muted)]">
                  {era.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
            <h2 className="font-editorial text-3xl font-semibold">Explore by Region</h2>
            <Link href="/places" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
              Places Gazetteer →
            </Link>
          </div>
          <p className="text-xs text-[var(--text-ink-muted)]">
            Subcontinental coverage spanning present-day India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, Afghanistan, and Maldives without projecting modern borders onto antiquity.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {Object.entries(REGION_LABELS).map(([key, label]) => (
              <Link
                key={key}
                href={`/search?region=${key}`}
                className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2.5 text-xs font-medium hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)]"
              >
                <span>{label}</span>
                <Compass className="h-3.5 w-3.5 shrink-0 opacity-60" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OBJECT OF THE DAY & 9. HISTORICAL EVENT OF THE DAY + 10. INTERACTIVE MAP PREVIEW */}
      <section className="grid gap-6 lg:grid-cols-12">
        {objectOfTheDay ? (
          <div className="archival-surface flex flex-col justify-between p-6 lg:col-span-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                Object of the Day
              </p>
              <h2 className="mt-1 font-editorial text-2xl font-semibold">
                {objectOfTheDay.canonicalName}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-ink-muted)]">
                {objectOfTheDay.date.displayLabel} · {objectOfTheDay.objectDetails?.currentRepository}
              </p>
              {objectOfTheDay.media[0] ? (
                <div className="my-4 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={objectOfTheDay.media[0].assetUrl}
                    alt={objectOfTheDay.media[0].altText}
                    className="h-44 w-full object-contain"
                  />
                </div>
              ) : null}
              <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
                {objectOfTheDay.summary}
              </p>
            </div>
            <Link
              href={`/museum/${objectOfTheDay.slug}`}
              className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
            >
              Examine Plate &amp; Provenance →
            </Link>
          </div>
        ) : null}

        {eventOfTheDay ? (
          <div className="archival-surface flex flex-col justify-between p-6 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  Historical Event Spotlight
                </p>
                <CertaintyBadge certainty={eventOfTheDay.date.certainty} />
              </div>
              <h2 className="font-editorial text-2xl font-semibold">
                {eventOfTheDay.canonicalName}
              </h2>
              <p className="text-xs font-medium text-[var(--accent-terracotta)]">
                {eventOfTheDay.date.displayLabel}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
                {eventOfTheDay.summary}
              </p>
              {eventOfTheDay.overview[0] ? (
                <p className="border-l-2 border-[var(--accent-sandstone)] pl-3 text-xs leading-relaxed text-[var(--text-ink-muted)]">
                  {eventOfTheDay.overview[0]}
                </p>
              ) : null}
            </div>
            <Link
              href={`/encyclopedia/${eventOfTheDay.slug}`}
              className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
            >
              Read Primary Evidence &amp; Sources →
            </Link>
          </div>
        ) : null}

        {/* 10. Interactive Map Preview */}
        <div className="archival-surface flex flex-col justify-between p-6 lg:col-span-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
              Historical Cartography Preview
            </p>
            <h2 className="mt-1 font-editorial text-2xl font-semibold">
              Interactive Subcontinental Atlas
            </h2>
            <p className="mt-2 text-xs text-[var(--text-ink-muted)]">
              Scrub BCE–CE chronologies, overlay Uttarapatha &amp; monsoon sea lanes, and compare periods with explicit certainty boundary coding.
            </p>
            <div className="my-4 border border-[var(--border-hairline)] bg-[#E4DEC9] p-2">
              <svg viewBox="0 0 360 240" className="h-44 w-full" aria-hidden="true">
                {miniLandFeatures.map((feat, idx) => (
                  <polygon
                    key={idx}
                    points={feat.geometry.coordinates[0]
                      .map(([lng, lat]) => projectMini([lng, lat]).join(","))
                      .join(" ")}
                    fill="#F7F3EA"
                    stroke="#8F826A"
                    strokeWidth="1"
                  />
                ))}
                {miniRoutes.map((route) => (
                  <polyline
                    key={route.id}
                    points={route.coordinates
                      .map(([lng, lat]) => projectMini([lng, lat]).join(","))
                      .join(" ")}
                    fill="none"
                    stroke={route.featureType === "trade_route" ? "#9C583E" : "#333F34"}
                    strokeWidth="1.6"
                    strokeDasharray={route.featureType === "trade_route" ? "3 2" : "5 3"}
                  />
                ))}
                {[
                  [70.21, 23.89],
                  [72.79, 33.75],
                  [85.18, 25.6],
                  [76.21, 10.15],
                  [79.13, 10.78],
                ].map(([lng, lat], i) => {
                  const [x, y] = projectMini([lng, lat]);
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="3"
                      fill="#9C583E"
                      stroke="#FAF8F3"
                      strokeWidth="1"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
          <Link
            href="/atlas"
            className="inline-block bg-[var(--accent-forest)] px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            Explore Interactive Historical Atlas →
          </Link>
        </div>
      </section>

      {/* 6. FEATURED CIVILIZATIONS & POLITIES */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
          <h2 className="font-editorial text-3xl font-semibold">
            Featured Civilizations, Empires &amp; Regional Kingdoms
          </h2>
          <Link href="/civilizations" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
            View All Polities →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {civilizations.slice(0, 6).map((c) => (
            <EntityCard key={c.slug} entity={c} />
          ))}
        </div>
      </section>

      {/* 7. FEATURED HISTORICAL FIGURES */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
          <h2 className="font-editorial text-3xl font-semibold">
            Featured Historical Figures
          </h2>
          <Link href="/people" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
            People &amp; Biographies →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {people.slice(0, 6).map((p) => (
            <EntityCard key={p.slug} entity={p} />
          ))}
        </div>
      </section>

      {/* 11. RECENTLY DOCUMENTED DISCOVERIES & 12. FEATURED HISTORICAL ESSAYS */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
            <h2 className="font-editorial text-3xl font-semibold">
              Recently Documented Discoveries
            </h2>
            <Link href="/places" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
              Archaeology →
            </Link>
          </div>
          <div className="space-y-4">
            {discoveries.map((d) => (
              <EntityCard key={d.slug} entity={d} />
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
            <h2 className="font-editorial text-3xl font-semibold">
              Featured Historical Essays &amp; Debates
            </h2>
            <Link href="/stories" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
              All Stories →
            </Link>
          </div>
          <div className="space-y-4">
            {catalog.articles.slice(0, 3).map((art) => (
              <article key={art.slug} className="archival-surface p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  {art.articleType === "debate"
                    ? "Historiography Dossier"
                    : art.articleType === "story"
                    ? "Visual Story"
                    : "Historical Essay"}{" "}
                  · {art.readingTimeMinutes} min read
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-semibold">
                  <Link
                    href={art.articleType === "debate" ? `/debates/${art.slug}` : `/stories/${art.slug}`}
                    className="hover:text-[var(--accent-terracotta)]"
                  >
                    {art.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-ink-muted)]">{art.standfirst}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. DIGITAL MUSEUM PREVIEW & 15. PRIMARY SOURCE COLLECTIONS */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
            <h2 className="font-editorial text-3xl font-semibold">Digital Museum Highlights</h2>
            <Link href="/museum" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
              Enter Museum ({objects.length}) →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {objects.slice(0, 4).map((obj) => (
              <EntityCard key={obj.slug} entity={obj} />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
            <h2 className="font-editorial text-3xl font-semibold">Primary Source Archive</h2>
            <Link href="/archive" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
              Open Archive →
            </Link>
          </div>
          <div className="space-y-3">
            {documents.map((doc) => (
              <article key={doc.slug} className="archival-surface p-4">
                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[var(--text-ink-muted)]">
                  <span>
                    {doc.documentDetails?.scriptName} · {doc.documentDetails?.languageName}
                  </span>
                  <span>{doc.date.displayLabel}</span>
                </div>
                <h3 className="mt-1 font-editorial text-xl font-semibold">
                  <Link href={`/archive/${doc.slug}`} className="hover:text-[var(--accent-terracotta)]">
                    {doc.canonicalName}
                  </Link>
                </h3>
                <p className="mt-1 text-xs text-[var(--text-ink-muted)]">{doc.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. EXPLORE BY TOPIC */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
          <h2 className="font-editorial text-3xl font-semibold">
            Explore by Cultural &amp; Civilizational Topic
          </h2>
          <Link href="/culture" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
            All 24 Thematic Sections →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {catalog.cultureTopics.slice(0, 8).map((topic) => (
            <Link
              key={topic.slug}
              href={`/culture/${topic.slug}`}
              className="archival-surface p-4 hover:border-[var(--accent-terracotta)]"
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {topic.domain}
              </span>
              <h3 className="mt-1 font-editorial text-xl font-semibold">{topic.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-[var(--text-ink-muted)]">
                {topic.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 16. RECENTLY UPDATED RECORDS & 17. CONTRIBUTION AND RESEARCH SECTION */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="archival-surface p-6 lg:col-span-7">
          <h2 className="mb-4 font-editorial text-2xl font-semibold">
            Recently Updated Historical Records
          </h2>
          <ul className="divide-y divide-[var(--border-hairline)]">
            {recentlyUpdated.map((rec) => (
              <li key={rec.slug} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                <div>
                  <Link
                    href={resolveEntityHref(rec)}
                    className="font-medium hover:text-[var(--accent-terracotta)]"
                  >
                    {rec.canonicalName}
                  </Link>
                  <span className="ml-2 text-xs capitalize text-[var(--text-ink-muted)]">
                    · {rec.entityType.replaceAll("_", " ")}
                    {rec.sourceCheck ? " · Source-checked" : ""}
                  </span>
                </div>
                <span className="text-xs text-[var(--text-ink-muted)]">
                  Updated {rec.recentlyUpdatedAt}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="archival-surface flex flex-col justify-between p-6 lg:col-span-5">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
              Open Research Infrastructure
            </p>
            <h2 className="font-editorial text-3xl font-semibold">
              Explore the evidence
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
              Follow cited relationships in the knowledge graph or compare scholarly interpretations.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/debates"
              className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              Historical Debates
            </Link>
            <Link
              href="/research"
              className="bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              Knowledge Graph
            </Link>
            <Link
              href="/education"
              className="border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold uppercase tracking-wider"
            >
              Learning Paths
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
