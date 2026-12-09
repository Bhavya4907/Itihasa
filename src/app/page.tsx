import Link from "next/link";
import { Compass, Layers, Map, Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HISTORICAL_ERAS } from "@/lib/chronology";
import { getAllEntities, getStaticCatalogData, REGION_LABELS } from "@/lib/data/repository";
import { HomepageTimelineRibbon } from "@/components/explorers/HomepageInteractivePreview";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import { EntityCard, resolveEntityHref } from "@/components/ui/EntityCard";

export const dynamic = "force-dynamic";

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

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-16">
      {/* 1. CINEMATIC HISTORICAL HERO SECTION + 2. UNIVERSAL SEARCH BAR */}
      <section className="archival-surface grid gap-8 p-7 sm:p-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
            {siteConfig.name} · Digital Humanities &amp; Civilization Archive
          </p>
          <h1 className="font-editorial text-4xl font-semibold leading-[1.06] sm:text-6xl">
            The Interconnected History of the Indian Subcontinent
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-ink-muted)] sm:text-lg">
            Explore Paleolithic rock shelters, Bronze Age hydraulic cities, epigraphic charters, vernacular literatures, oceanic trade networks, and contemporary constitutional history—anchored in traceable sources and explicit chronological certainty.
          </p>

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
                placeholder="Search civilizations, rulers, inscriptions, sites, years (e.g. -256 or Chola)..."
                aria-label="Search ITIHASA records"
                className="w-full border border-[var(--border-strong)] bg-[var(--bg-parchment)] py-3 pl-10 pr-4 text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-[var(--accent-forest)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] hover:opacity-95"
            >
              Explore Archive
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

        <div className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Corpus Overview
            </p>
            <dl className="grid grid-cols-2 gap-4">
              <div className="border-b border-[var(--border-hairline)] pb-2">
                <dt className="text-xs text-[var(--text-ink-muted)]">Verified Records</dt>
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
              Inspect in OpenSeadragon Museum →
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
            <div className="my-4 border border-[var(--border-hairline)] bg-[#E6DFCF] p-3">
              <svg viewBox="0 0 320 210" className="h-40 w-full" aria-hidden="true">
                <path
                  d="M75,40 L125,25 L190,45 L245,55 L230,95 L180,120 L155,180 L120,130 L85,95 Z"
                  fill="#F7F3EA"
                  stroke="#9E9279"
                  strokeWidth="1.5"
                />
                <path
                  d="M95,55 Q130,65 190,72"
                  fill="none"
                  stroke="#9C583E"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <path
                  d="M85,115 Q140,195 220,120"
                  fill="none"
                  stroke="#333F34"
                  strokeWidth="2"
                  strokeDasharray="6 3"
                />
                <circle cx="100" cy="60" r="4" fill="#9C583E" />
                <circle cx="185" cy="70" r="4" fill="#9C583E" />
                <circle cx="155" cy="152" r="4" fill="#333F34" />
              </svg>
            </div>
          </div>
          <Link
            href="/atlas"
            className="inline-block bg-[var(--accent-forest)] px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            Launch MapLibre Historical Atlas →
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
                  {art.articleType} · {art.readingTimeMinutes} min read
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
            <h2 className="font-editorial text-3xl font-semibold">Digital Museum Preview</h2>
            <Link href="/museum" className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline">
              Enter Museum →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {objects.map((obj) => (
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
                  <span className="ml-2 text-xs text-[var(--text-ink-muted)]">
                    ({rec.permanentId})
                  </span>
                </div>
                <span className="font-mono text-xs text-[var(--text-ink-muted)]">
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
              Contribute Citations &amp; Audit Evidence
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
              Historians, epigraphists, students, and archivists can propose source-backed updates, upload structured TEI-XML or GeoJSON datasets, explore the Knowledge Graph, or inspect historiographical debates.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/discussions"
              className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              Scholarly Discussions
            </Link>
            <Link
              href="/contribute"
              className="bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              Submit Correction / Entry
            </Link>
            <Link
              href="/education"
              className="border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold uppercase tracking-wider"
            >
              Learning Paths
            </Link>
            <Link
              href="/admin"
              className="border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold uppercase tracking-wider"
            >
              Editorial Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
