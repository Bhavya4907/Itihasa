"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, BookmarkPlus } from "lucide-react";
import { REGION_LABELS } from "@/data/seed";
import { HISTORICAL_ERAS } from "@/lib/chronology";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";

interface SearchHitPayload {
  slug: string;
  permanentId: string;
  canonicalName: string;
  nativeName?: string;
  entityType: string;
  displayDate: string;
  certainty: "well_established" | "approximate" | "reconstructed" | "disputed" | "traditional";
  summary: string;
  score: number;
  matchedFields: string[];
}

export function SearchExplorerClient({
  initialQuery = "",
  initialType = "all",
  initialEra = "all",
  initialRegion = "all",
}: {
  initialQuery?: string;
  initialType?: string;
  initialEra?: string;
  initialRegion?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [entityType, setEntityType] = useState(initialType);
  const [eraKey, setEraKey] = useState(initialEra);
  const [region, setRegion] = useState(initialRegion);
  const [yearInput, setYearInput] = useState("");
  const [topicInput, setTopicInput] = useState("");
  const [languageInput, setLanguageInput] = useState("");
  const [hits, setHits] = useState<SearchHitPayload[]>([]);
  const [groupedCounts, setGroupedCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const runSearch = async (saveQuery = false) => {
    setLoading(true);
    setErrorMsg(null);
    setSavedFeedback(null);

    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (entityType !== "all") params.set("type", entityType);
      if (eraKey !== "all") params.set("era", eraKey);
      if (region !== "all") params.set("region", region);
      if (topicInput.trim()) params.set("topic", topicInput.trim());
      if (languageInput.trim()) params.set("language", languageInput.trim());
      if (yearInput.trim()) params.set("year", yearInput.trim());
      if (saveQuery) params.set("save", "true");

      const res = await fetch(`/api/search?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Search error");
        setHits([]);
      } else {
        setHits(data.hits ?? []);
        setGroupedCounts(data.groupedCounts ?? {});
        if (saveQuery && query.trim()) {
          setSavedFeedback(`Saved search "${query.trim()}" to Workspace`);
        }
      }
    } catch {
      setErrorMsg("Unable to execute search request.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (initialQuery.trim()) params.set("q", initialQuery.trim());
    if (entityType !== "all") params.set("type", entityType);
    if (eraKey !== "all") params.set("era", eraKey);
    if (region !== "all") params.set("region", region);

    fetch(`/api/search?${params.toString()}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        setHits(data.hits ?? []);
        setGroupedCounts(data.groupedCounts ?? {});
      })
      .catch(() => {});

    return () => controller.abort();
  }, [initialQuery, entityType, eraKey, region]);

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runSearch(false);
        }}
        className="archival-surface p-6 space-y-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--text-ink-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, alternate spelling (e.g. Asoka, Palibothra), dynasty, place, script..."
              aria-label="Universal search query"
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-parchment)] py-2.5 pl-10 pr-4 text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-[var(--accent-forest)] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F3] hover:opacity-95"
          >
            {loading ? "Searching..." : "Search Archive"}
          </button>
          <button
            type="button"
            onClick={() => runSearch(true)}
            className="inline-flex items-center justify-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-4 py-2.5 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            <BookmarkPlus className="h-3.5 w-3.5" />
            Save Search
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-xs">
            <span className="mb-1 block uppercase tracking-wider text-[var(--text-ink-muted)]">
              Entity Type
            </span>
            <select
              value={entityType}
              onChange={(e) => setEntityType(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            >
              <option value="all">All Entity Types</option>
              <option value="civilization">Civilizations</option>
              <option value="empire">Empires</option>
              <option value="kingdom">Kingdoms</option>
              <option value="polity">Polities</option>
              <option value="dynasty">Dynasties</option>
              <option value="person">People</option>
              <option value="place">Places &amp; Cities</option>
              <option value="archaeological_site">Archaeological Sites</option>
              <option value="event">Events</option>
              <option value="battle_treaty">Battles &amp; Treaties</option>
              <option value="object">Museum Objects</option>
              <option value="inscription">Inscriptions</option>
              <option value="manuscript">Manuscripts</option>
              <option value="document">Documents</option>
            </select>
          </label>

          <label className="text-xs">
            <span className="mb-1 block uppercase tracking-wider text-[var(--text-ink-muted)]">
              Historical Era
            </span>
            <select
              value={eraKey}
              onChange={(e) => setEraKey(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            >
              <option value="all">All Eras</option>
              {HISTORICAL_ERAS.map((era) => (
                <option key={era.key} value={era.key}>
                  {era.label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs">
            <span className="mb-1 block uppercase tracking-wider text-[var(--text-ink-muted)]">
              Region
            </span>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            >
              <option value="all">All Regions</option>
              {Object.entries(REGION_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs">
            <span className="mb-1 block uppercase tracking-wider text-[var(--text-ink-muted)]">
              Active Year (-BCE / +CE)
            </span>
            <input
              type="number"
              value={yearInput}
              onChange={(e) => setYearInput(e.target.value)}
              placeholder="e.g. -256 or 1010"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            />
          </label>

          <label className="text-xs">
            <span className="mb-1 block uppercase tracking-wider text-[var(--text-ink-muted)]">
              Topic or Language
            </span>
            <input
              type="text"
              value={topicInput || languageInput}
              onChange={(e) => {
                setTopicInput(e.target.value);
                setLanguageInput("");
              }}
              placeholder="e.g. Astronomy, Tamil..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            />
          </label>
        </div>

        {errorMsg ? (
          <p className="border border-[#8B3A2E]/40 bg-[#8B3A2E]/10 px-3 py-2 text-xs text-[#8B3A2E]">
            {errorMsg}
          </p>
        ) : null}
        {savedFeedback ? (
          <p className="text-xs font-medium text-[var(--accent-forest)]">{savedFeedback}</p>
        ) : null}
      </form>

      {/* Grouped Type Counts */}
      {Object.keys(groupedCounts).length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="uppercase tracking-widest text-[var(--text-ink-muted)]">
            Grouped ({hits.length} total):
          </span>
          {Object.entries(groupedCounts).map(([typeKey, count]) => (
            <button
              key={typeKey}
              type="button"
              onClick={() => setEntityType(typeKey)}
              className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-2.5 py-1 capitalize hover:border-[var(--accent-terracotta)]"
            >
              {typeKey.replaceAll("_", " ")} ({count})
            </button>
          ))}
        </div>
      ) : null}

      {/* Search Results */}
      {hits.length === 0 && !loading ? (
        <div className="archival-surface p-8 text-center">
          <p className="font-editorial text-2xl font-semibold">No matching records found</p>
          <p className="mt-2 text-sm text-[var(--text-ink-muted)]">
            Try clearing a regional or chronological filter, or searching an ancient name such as{" "}
            <em>Pataliputra</em>, <em>Meluhha</em>, or <em>Uttaramerur</em>.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {hits.map((hit) => (
            <article key={hit.slug} className="archival-surface p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[var(--text-ink-muted)]">
                  <span>
                    {hit.entityType.replaceAll("_", " ")} · {hit.permanentId}
                  </span>
                  <CertaintyBadge certainty={hit.certainty} />
                </div>
                <h2 className="mt-2 font-editorial text-2xl font-semibold">
                  <Link
                    href={
                      hit.entityType === "object"
                        ? `/museum/${hit.slug}`
                        : hit.entityType === "inscription" ||
                          hit.entityType === "manuscript" ||
                          hit.entityType === "document"
                        ? `/archive/${hit.slug}`
                        : `/encyclopedia/${hit.slug}`
                    }
                    className="hover:text-[var(--accent-terracotta)]"
                  >
                    {hit.canonicalName}
                  </Link>
                </h2>
                {hit.nativeName ? (
                  <p className="text-sm text-[var(--text-ink-muted)]">{hit.nativeName}</p>
                ) : null}
                <p className="mt-1 text-xs font-medium text-[var(--accent-terracotta)]">
                  {hit.displayDate}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-ink-muted)]">
                  {hit.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2 text-[11px] text-[var(--text-ink-muted)]">
                <span>Matched: {hit.matchedFields.join(", ")}</span>
                <Link
                  href={`/encyclopedia/${hit.slug}`}
                  className="font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
                >
                  Open Record →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
