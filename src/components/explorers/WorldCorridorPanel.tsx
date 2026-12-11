import Link from "next/link";
import { Anchor, ArrowUpRight, Compass, Coins, ScrollText } from "lucide-react";
import { getCanonicalEntityHref } from "@/lib/relations";
import { isCityExplorerEligible } from "@/lib/geo/distance";
import type { WorldCorridorMetadata } from "@/data/seed/world-connections";
import type { GeographicRouteFeature, HistoricalEntity } from "@/types/historical";

interface WorldCorridorPanelProps {
  meta: WorldCorridorMetadata;
  routes: GeographicRouteFeature[];
  allEntities: HistoricalEntity[];
  linkedEntities: HistoricalEntity[];
}

export function WorldCorridorPanel({
  meta,
  routes,
  allEntities,
  linkedEntities,
}: WorldCorridorPanelProps) {
  const bySlug = new Map(allEntities.map((e) => [e.slug, e]));
  const activeRoutes = routes.filter((r) => meta.connectedRouteIds.includes(r.id));

  // Discover museum coins, textiles, seals, or inscriptions across linked hubs or direct corridor links
  const materialEvidence = Array.from(
    new Map(
      [
        ...linkedEntities,
        ...meta.portsAndHubs
          .map((h) => (h.slug ? bySlug.get(h.slug) : undefined))
          .filter((e): e is HistoricalEntity => Boolean(e)),
        ...meta.primaryAccounts
          .map((a) => (a.slug ? bySlug.get(a.slug) : undefined))
          .filter((e): e is HistoricalEntity => Boolean(e)),
      ]
        .filter((e) => e.objectDetails || e.documentDetails)
        .map((e) => [e.slug, e])
    ).values()
  );

  return (
    <section className="space-y-6">
      <div className="archival-surface p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Trade Networks, Material Exchange &amp; Primary Accounts
            </p>
            <h2 className="mt-1 font-editorial text-2xl font-semibold">
              Corridor Infrastructure &amp; Verified Evidence
            </h2>
          </div>
          <Link
            href={`/atlas?year=${meta.atlasYear}`}
            className="inline-flex items-center gap-1.5 bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[var(--accent-terracotta)]"
          >
            <Compass className="h-3.5 w-3.5" /> Inspect Corridor on Atlas →
          </Link>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-ink)] border-l-2 border-[var(--accent-sandstone)] pl-3">
          {meta.diplomaticNote}
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Ports & Cities */}
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 space-y-2.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
              <Anchor className="h-3.5 w-3.5" /> Key Ports &amp; Urban Hubs
            </p>
            <ul className="space-y-1.5 text-xs">
              {meta.portsAndHubs.map((hub) => {
                const resolved = hub.slug ? bySlug.get(hub.slug) : undefined;
                const href = resolved
                  ? isCityExplorerEligible(resolved)
                    ? `/cities/${resolved.slug}`
                    : getCanonicalEntityHref(resolved)
                  : undefined;
                return (
                  <li key={hub.label} className="flex items-center justify-between gap-2">
                    {href ? (
                      <Link
                        href={href}
                        className="font-medium text-[var(--text-ink)] hover:text-[var(--accent-terracotta)] hover:underline"
                      >
                        {hub.label}
                      </Link>
                    ) : (
                      <span className="text-[var(--text-ink-muted)]">{hub.label}</span>
                    )}
                    {href ? <ArrowUpRight className="h-3 w-3 shrink-0 text-[var(--text-ink-muted)]" /> : null}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Commodities Traded */}
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 space-y-2.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-forest)]">
              <Coins className="h-3.5 w-3.5" /> Documented Trade Commodities
            </p>
            <ul className="space-y-1 text-xs text-[var(--text-ink)]">
              {meta.commodities.map((c) => (
                <li key={c}>· {c}</li>
              ))}
            </ul>
          </div>

          {/* Primary & Traveler Accounts */}
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 space-y-2.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B5A38]">
              <ScrollText className="h-3.5 w-3.5" /> Primary Texts &amp; Epigraphy
            </p>
            <ul className="space-y-1.5 text-xs">
              {meta.primaryAccounts.map((acc) => {
                const resolved = acc.slug ? bySlug.get(acc.slug) : undefined;
                return (
                  <li key={acc.label}>
                    {resolved ? (
                      <Link
                        href={getCanonicalEntityHref(resolved)}
                        className="font-medium text-[var(--text-ink)] hover:text-[var(--accent-terracotta)] hover:underline"
                      >
                        {acc.label} →
                      </Link>
                    ) : (
                      <span className="text-[var(--text-ink-muted)]">{acc.label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {activeRoutes.length > 0 ? (
          <div className="border-t border-[var(--border-hairline)] pt-4 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Associated Historical Corridors &amp; Monsoon Lanes
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {activeRoutes.map((route) => (
                <div
                  key={route.id}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-3 text-xs space-y-1"
                >
                  <p className="font-semibold text-[var(--text-ink)]">{route.name}</p>
                  <p className="text-[var(--text-ink-muted)] leading-relaxed">{route.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {materialEvidence.length > 0 ? (
          <div className="border-t border-[var(--border-hairline)] pt-4 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Museum Objects &amp; Documentary Records from this Corridor
            </p>
            <div className="flex flex-wrap gap-2">
              {materialEvidence.map((item) => (
                <Link
                  key={item.slug}
                  href={getCanonicalEntityHref(item)}
                  className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs font-medium hover:border-[var(--accent-terracotta)]"
                >
                  {item.canonicalName}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
