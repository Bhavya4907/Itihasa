"use client";

import { localEditorialEnabled } from "@/config/release";
import { useEffect, useRef, useState } from "react";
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
  initialResults,
  initialQuery = "",
  initialType = "all",
  initialEra = "all",
  initialRegion = "all",
  initialYear = "",
  initialTopic = "",
  initialLanguage = "",
}: {
  initialResults: { hits: SearchHitPayload[]; groupedCounts: Record<string, number> };
  initialQuery?: string;
  initialType?: string;
  initialEra?: string;
  initialRegion?: string;
  initialYear?: string;
  initialTopic?: string;
  initialLanguage?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [entityType, setEntityType] = useState(initialType);
  const [eraKey, setEraKey] = useState(initialEra);
  const [region, setRegion] = useState(initialRegion);
  const [yearInput, setYearInput] = useState(initialYear);
  const [topicInput, setTopicInput] = useState(initialTopic);
  const [languageInput, setLanguageInput] = useState(initialLanguage);
  const [hits, setHits] = useState<SearchHitPayload[]>(initialResults.hits);
  const [groupedCounts, setGroupedCounts] = useState<Record<string, number>>(initialResults.groupedCounts);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);

  function resolveHitHref(hit: SearchHitPayload) {
    if (hit.entityType === "object") return `/museum/${hit.slug}`;
    if (
      hit.entityType === "inscription" ||
      hit.entityType === "manuscript" ||
      hit.entityType === "document"
    ) {
      return `/archive/${hit.slug}`;
    }
    return `/encyclopedia/${hit.slug}`;
  }

  const runSearch = async (
    saveQuery = false,
    overrides?: Partial<{
      q: string;
      entityType: string;
      eraKey: string;
      region: string;
      topic: string;
      language: string;
      year: string;
    }>
  ) => {
    const effectiveQ = (overrides?.q ?? query).trim();
    const effectiveType = overrides?.entityType ?? entityType;
    const effectiveEra = overrides?.eraKey ?? eraKey;
    const effectiveRegion = overrides?.region ?? region;
    const effectiveTopic = (overrides?.topic ?? topicInput).trim();
    const effectiveLanguage = (overrides?.language ?? languageInput).trim();
    const effectiveYear = (overrides?.year ?? yearInput).trim();

    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    setErrorMsg(null);
    setSavedFeedback(null);

    try {
      const urlParams = new URLSearchParams();
      if (effectiveQ) urlParams.set("q", effectiveQ);
      if (effectiveType !== "all") urlParams.set("type", effectiveType);
      if (effectiveEra !== "all") urlParams.set("era", effectiveEra);
      if (effectiveRegion !== "all") urlParams.set("region", effectiveRegion);
      if (effectiveTopic) urlParams.set("topic", effectiveTopic);
      if (effectiveLanguage) urlParams.set("language", effectiveLanguage);
      if (effectiveYear) urlParams.set("year", effectiveYear);

      const apiParams = new URLSearchParams(urlParams);
      if (saveQuery) apiParams.set("save", "true");

      if (typeof window !== "undefined") {
        const nextUrl = urlParams.toString() ? `/search?${urlParams.toString()}` : "/search";
        window.history.replaceState(null, "", nextUrl);
      }

      const res = await fetch(`/api/search?${apiParams.toString()}`, { signal: controller.signal });
      const data = await res.json();
      if (controller.signal.aborted) return;
      if (!res.ok) {
        setErrorMsg(data.error || "Search error");
        setHits([]);
      } else {
        setHits(data.hits ?? []);
        setGroupedCounts(data.groupedCounts ?? {});
        if (saveQuery && effectiveQ) {
          setSavedFeedback(`Saved query "${effectiveQ}" to local workspace`);
        }
      }
    } catch {
      if (controller.signal.aborted) return;
      setErrorMsg("Unable to execute search request.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  };

  const resetAllFilters = () => {
    setQuery("");
    setEntityType("all");
    setEraKey("all");
    setRegion("all");
    setYearInput("");
    setTopicInput("");
    setLanguageInput("");
    runSearch(false, {
      q: "",
      entityType: "all",
      eraKey: "all",
      region: "all",
      year: "",
      topic: "",
      language: "",
    });
  };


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
          {localEditorialEnabled && (
            <button
              type="button"
              onClick={() => runSearch(true)}
              className="inline-flex items-center justify-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-4 py-2.5 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              Save Search
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <label className="text-xs">
            <span className="mb-1 block uppercase tracking-wider text-[var(--text-ink-muted)]">
              Record Category
            </span>
            <select
              value={entityType}
              onChange={(e) => { setEntityType(e.target.value); runSearch(false, { entityType: e.target.value }); }}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            >
              <option value="all">All Record Categories</option>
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
              onChange={(e) => { setEraKey(e.target.value); runSearch(false, { eraKey: e.target.value }); }}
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
              onChange={(e) => { setRegion(e.target.value); runSearch(false, { region: e.target.value }); }}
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
              Topic
            </span>
            <input
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="e.g. Astronomy"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            />
          </label>

          <label className="text-xs">
            <span className="mb-1 block uppercase tracking-wider text-[var(--text-ink-muted)]">
              Language / Script
            </span>
            <input
              type="text"
              value={languageInput}
              onChange={(e) => setLanguageInput(e.target.value)}
              placeholder="e.g. Tamil or Pali"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
            />
          </label>
        </div>

        {(query || entityType !== "all" || eraKey !== "all" || region !== "all" || yearInput || topicInput || languageInput) ? (
          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="text-[var(--text-ink-muted)]">
              Showing {hits.length} matching record{hits.length === 1 ? "" : "s"}
            </span>
            <button
              type="button"
              onClick={resetAllFilters}
              className="underline text-[var(--accent-terracotta)] hover:opacity-80"
            >
              Clear all filters
            </button>
          </div>
        ) : null}

        {errorMsg ? (
          <p role="alert" className="border border-[#8B3A2E]/40 bg-[#8B3A2E]/10 px-3 py-2 text-xs text-[#8B3A2E]">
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
              onClick={() => { setEntityType(typeKey); runSearch(false, { entityType: typeKey, eraKey, region }); }}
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
                    href={resolveHitHref(hit)}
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
                  href={resolveHitHref(hit)}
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
