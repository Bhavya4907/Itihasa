"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Search } from "lucide-react";
import { HISTORICAL_ERAS } from "@/lib/chronology";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import type { HistoricalEntity } from "@/types/historical";

interface CityDirectoryClientProps {
  cities: HistoricalEntity[];
}

export function CityDirectoryClient({ cities }: CityDirectoryClientProps) {
  const [query, setQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");
  const [kindFilter, setKindFilter] = useState<"all" | "living_city" | "abandoned_site" | "port">("all");
  const [eraFilter, setEraFilter] = useState("all");

  const countries = useMemo(() => {
    const set = new Set<string>();
    cities.forEach((c) => {
      if (c.placeDetails?.modernCountry) set.add(c.placeDetails.modernCountry);
    });
    return Array.from(set).sort();
  }, [cities]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cities.filter((c) => {
      const pd = c.placeDetails;
      if (!pd) return false;
      if (countryFilter !== "all" && pd.modernCountry !== countryFilter) return false;
      if (eraFilter !== "all" && c.eraKey !== eraFilter) return false;

      if (kindFilter === "port" && pd.placeType !== "port") return false;
      if (kindFilter === "abandoned_site" && pd.placeType !== "archaeological_site") return false;
      if (kindFilter === "living_city" && pd.placeType !== "city" && pd.placeType !== "settlement") {
        return false;
      }

      if (!q) return true;
      return (
        c.canonicalName.toLowerCase().includes(q) ||
        pd.modernAdminArea.toLowerCase().includes(q) ||
        pd.modernCountry.toLowerCase().includes(q) ||
        pd.historicalNames.some((n) => n.toLowerCase().includes(q)) ||
        c.summary.toLowerCase().includes(q)
      );
    });
  }, [cities, query, countryFilter, kindFilter, eraFilter]);

  return (
    <div className="space-y-6">
      <div className="archival-surface grid gap-4 p-5 md:grid-cols-12">
        <label className="md:col-span-5 text-xs">
          <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Search City or Ancient Name
          </span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--text-ink-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Pataliputra, Muziris, Kochi, Lahore, Mahasthangarh..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] py-2 pl-8 pr-3 text-xs"
            />
          </div>
        </label>

        <label className="md:col-span-2 text-xs">
          <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Urban Category
          </span>
          <select
            value={kindFilter}
            onChange={(e) =>
              setKindFilter(e.target.value as "all" | "living_city" | "abandoned_site" | "port")
            }
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2 text-xs"
          >
            <option value="all">All Urban Centers ({cities.length})</option>
            <option value="living_city">Historic Cities &amp; Towns</option>
            <option value="port">Maritime Ports &amp; Emporia</option>
            <option value="abandoned_site">Archaeological Mounds</option>
          </select>
        </label>

        <label className="md:col-span-2 text-xs">
          <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Modern Region / Country
          </span>
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2 text-xs"
          >
            <option value="all">All Subcontinent</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </label>

        <label className="md:col-span-3 text-xs">
          <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Founding / Primary Era
          </span>
          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value)}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2 text-xs"
          >
            <option value="all">All Eras</option>
            {HISTORICAL_ERAS.map((era) => (
              <option key={era.key} value={era.key}>
                {era.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
        Showing {filtered.length} documented settlements, cities, and abandoned archaeological centers
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((city) => {
          const pd = city.placeDetails!;
          const thumb = city.media.find((m) => !m.isDiagrammaticPlate) ?? city.media[0];
          return (
            <article
              key={city.slug}
              className="archival-surface flex flex-col justify-between p-5 transition-colors hover:border-[var(--accent-terracotta)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider">
                  <span className="font-semibold text-[var(--accent-terracotta)]">
                    {pd.placeType.replaceAll("_", " ")} · {pd.modernCountry}
                  </span>
                  <CertaintyBadge certainty={city.date.certainty} />
                </div>

                {thumb ? (
                  <div className="relative mt-3 h-40 w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-parchment)]">
                    <Image
                      src={thumb.assetUrl}
                      alt={thumb.altText}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <h2 className="mt-3 font-editorial text-2xl font-semibold">
                  <Link href={`/cities/${city.slug}`} className="hover:text-[var(--accent-terracotta)]">
                    {city.canonicalName}
                  </Link>
                </h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-[var(--text-ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  {pd.modernAdminArea} · {city.date.displayLabel}
                </p>

                {pd.historicalNames.length > 0 ? (
                  <p className="mt-2 text-xs text-[var(--text-ink-muted)]">
                    Historical names: <strong className="font-medium text-[var(--text-ink)]">{pd.historicalNames.join(", ")}</strong>
                  </p>
                ) : null}

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-ink)] line-clamp-3">
                  {city.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
                <Link
                  href={`/cities/${city.slug}`}
                  className="font-semibold text-[var(--accent-forest)] hover:text-[var(--accent-terracotta)]"
                >
                  Open City Explorer →
                </Link>
                <Link
                  href={`/atlas?year=${city.date.startYear ?? -256}&place=${city.slug}`}
                  className="text-[var(--text-ink-muted)] hover:underline"
                >
                  View on Atlas
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
