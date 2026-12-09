"use client";

import * as d3 from "d3";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { REGION_LABELS } from "@/data/seed";
import { formatHistoricalYear, HISTORICAL_ERAS } from "@/lib/chronology";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import type {
  GlobalComparisonEvent,
  HistoricalEntity,
  SubcontinentRegion,
  TimelineTrack,
} from "@/types/historical";

interface MasterTimelineClientProps {
  entities: HistoricalEntity[];
  globalEvents: GlobalComparisonEvent[];
}

const TIMELINE_TRACKS: Array<{ key: TimelineTrack; label: string; color: string }> = [
  { key: "political", label: "Political History", color: "#333F34" },
  { key: "social", label: "Social History", color: "#9C583E" },
  { key: "religion_philosophy", label: "Religion & Philosophy", color: "#7F6A45" },
  { key: "science", label: "Scientific Developments", color: "#3D5B6B" },
  { key: "architecture", label: "Architecture", color: "#8C653D" },
  { key: "literature", label: "Literature", color: "#6E4A5E" },
  { key: "economics_trade", label: "Economics & Trade", color: "#4B684E" },
  { key: "art_culture", label: "Art & Culture", color: "#A35D43" },
  { key: "language", label: "Language Development", color: "#635C52" },
  { key: "technology", label: "Technological Developments", color: "#52666B" },
  { key: "environment", label: "Environmental History", color: "#4A6741" },
  { key: "global_context", label: "Global Historical Events", color: "#7D7057" },
];

export function MasterTimelineClient({ entities, globalEvents }: MasterTimelineClientProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [selectedEra, setSelectedEra] = useState<string>("all");
  const [selectedRegion, setSelectedRegion] = useState<SubcontinentRegion | "all">("all");
  const [selectedTrack, setSelectedTrack] = useState<TimelineTrack | "all">("all");
  const [showGlobalComparison, setShowGlobalComparison] = useState(true);
  const [windowRange, setWindowRange] = useState<[number, number]>([-3300, 2026]);
  const [activeEntity, setActiveEntity] = useState<HistoricalEntity | null>(entities[0] ?? null);

  const filteredEntities = useMemo(() => {
    return entities
      .filter((e) => {
        if (selectedEra !== "all" && e.eraKey !== selectedEra) return false;
        if (selectedRegion !== "all" && !e.regions.includes(selectedRegion)) return false;
        if (selectedTrack !== "all" && e.timelineTrack !== selectedTrack) return false;
        const start = e.date.startYear ?? -3000;
        const end = e.date.endYear ?? start;
        return start <= windowRange[1] && end >= windowRange[0];
      })
      .sort((a, b) => (a.date.startYear ?? -3000) - (b.date.startYear ?? -3000));
  }, [entities, selectedEra, selectedRegion, selectedTrack, windowRange]);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 1040;
    const margin = { top: 40, right: 32, bottom: 32, left: 195 };
    const trackList =
      selectedTrack === "all"
        ? TIMELINE_TRACKS
        : TIMELINE_TRACKS.filter((t) => t.key === selectedTrack || t.key === "global_context");
    const rowHeight = 46;
    const height = margin.top + margin.bottom + trackList.length * rowHeight;

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    const xScale = d3
      .scaleLinear()
      .domain(windowRange)
      .range([margin.left, width - margin.right])
      .clamp(true);

    // Horizontal track lanes & labels
    trackList.forEach((track, idx) => {
      const y = margin.top + idx * rowHeight;
      svg
        .append("rect")
        .attr("x", margin.left)
        .attr("y", y)
        .attr("width", width - margin.left - margin.right)
        .attr("height", rowHeight)
        .attr("fill", idx % 2 === 0 ? "rgba(204,183,141,0.10)" : "transparent")
        .attr("stroke", "rgba(36,35,33,0.12)")
        .attr("stroke-width", 0.5);

      svg
        .append("text")
        .attr("x", 10)
        .attr("y", y + rowHeight / 2 + 4)
        .attr("font-size", 11)
        .attr("font-weight", 600)
        .attr("fill", "currentColor")
        .text(track.label);
    });

    // Top axis ticks
    const tickValues = xScale.ticks(8).filter((v) => v !== 0);
    const axisGroup = svg.append("g").attr("transform", `translate(0, ${margin.top - 8})`);
    tickValues.forEach((tick) => {
      const x = xScale(tick);
      axisGroup
        .append("line")
        .attr("x1", x)
        .attr("x2", x)
        .attr("y1", 0)
        .attr("y2", trackList.length * rowHeight + 8)
        .attr("stroke", "rgba(36,35,33,0.14)")
        .attr("stroke-dasharray", "2,3");

      axisGroup
        .append("text")
        .attr("x", x)
        .attr("y", -6)
        .attr("text-anchor", "middle")
        .attr("font-size", 10)
        .attr("fill", "#565249")
        .text(tick < 0 ? `${Math.abs(Math.round(tick))} BCE` : `${Math.round(tick)} CE`);
    });

    // Render entity chronological bars
    filteredEntities.forEach((entity) => {
      const trackKey = entity.timelineTrack ?? "political";
      const trackIndex = trackList.findIndex((t) => t.key === trackKey);
      if (trackIndex === -1) return;

      const startRaw = Math.max(windowRange[0], entity.date.startYear ?? windowRange[0]);
      const endRaw = Math.min(windowRange[1], entity.date.endYear ?? startRaw + 40);
      const x1 = xScale(startRaw);
      const x2 = Math.max(x1 + 10, xScale(endRaw));
      const y = margin.top + trackIndex * rowHeight + 11;
      const trackMeta = trackList[trackIndex];

      const group = svg
        .append("g")
        .style("cursor", "pointer")
        .on("click", () => setActiveEntity(entity));

      group
        .append("rect")
        .attr("x", x1)
        .attr("y", y)
        .attr("width", x2 - x1)
        .attr("height", 22)
        .attr("fill", trackMeta.color)
        .attr("fill-opacity", entity.date.certainty === "well_established" ? 0.88 : 0.58)
        .attr("stroke", entity.slug === activeEntity?.slug ? "#242321" : trackMeta.color)
        .attr("stroke-width", entity.slug === activeEntity?.slug ? 2 : 1)
        .attr("stroke-dasharray", entity.date.certainty === "well_established" ? "none" : "3,2");

      if (x2 - x1 > 75) {
        group
          .append("text")
          .attr("x", x1 + 6)
          .attr("y", y + 14)
          .attr("font-size", 10)
          .attr("fill", "#FAF8F3")
          .text(entity.canonicalName.slice(0, Math.floor((x2 - x1) / 6.5)));
      }
    });

    // Global comparison events track
    if (showGlobalComparison) {
      const globalIdx = trackList.findIndex((t) => t.key === "global_context");
      if (globalIdx !== -1) {
        globalEvents.forEach((ev) => {
          const x1 = xScale(Math.max(windowRange[0], ev.yearStart));
          const x2 = Math.max(x1 + 12, xScale(Math.min(windowRange[1], ev.yearEnd ?? ev.yearStart)));
          const y = margin.top + globalIdx * rowHeight + 11;

          svg
            .append("rect")
            .attr("x", x1)
            .attr("y", y)
            .attr("width", x2 - x1)
            .attr("height", 22)
            .attr("fill", "#7D7057")
            .attr("stroke", "#4C4435");

          if (x2 - x1 > 70) {
            svg
              .append("text")
              .attr("x", x1 + 5)
              .attr("y", y + 14)
              .attr("font-size", 10)
              .attr("fill", "#FAF8F3")
              .text(ev.region.slice(0, 18));
          }
        });
      }
    }
  }, [filteredEntities, globalEvents, selectedTrack, showGlobalComparison, windowRange, activeEntity]);

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <section className="archival-surface p-5">
        <div className="grid gap-4 md:grid-cols-4">
          <label className="text-xs">
            <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Era Window
            </span>
            <select
              value={selectedEra}
              onChange={(e) => {
                const key = e.target.value;
                setSelectedEra(key);
                if (key === "all") {
                  setWindowRange([-3300, 2026]);
                } else {
                  const found = HISTORICAL_ERAS.find((er) => er.key === key);
                  if (found) {
                    setWindowRange([Math.max(-10000, found.startYear), found.endYear]);
                  }
                }
              }}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2 text-xs"
            >
              <option value="all">All Eras (3300 BCE – Present)</option>
              {HISTORICAL_ERAS.map((era) => (
                <option key={era.key} value={era.key}>
                  {era.label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs">
            <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Historical Region
            </span>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value as SubcontinentRegion | "all")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2 text-xs"
            >
              <option value="all">All Subcontinental Regions</option>
              {Object.entries(REGION_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs">
            <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Parallel Track (12 Disciplines)
            </span>
            <select
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value as TimelineTrack | "all")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2 text-xs"
            >
              <option value="all">All 12 Parallel Tracks</option>
              {TIMELINE_TRACKS.map((t) => (
                <option key={t.key} value={t.key}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col justify-end text-xs">
            <label className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showGlobalComparison}
                onChange={() => setShowGlobalComparison((v) => !v)}
              />
              <span>Compare with Global Civilizations</span>
            </label>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
          <span className="text-[var(--text-ink-muted)]">Zoom span:</span>
          {[
            { label: "3300 BCE – Present", range: [-3300, 2026] as [number, number] },
            { label: "600 BCE – 600 CE", range: [-600, 600] as [number, number] },
            { label: "600 – 1600 CE", range: [600, 1600] as [number, number] },
            { label: "1500 – 2026 CE", range: [1500, 2026] as [number, number] },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => setWindowRange(btn.range)}
              className={`border px-2.5 py-1 ${
                windowRange[0] === btn.range[0] && windowRange[1] === btn.range[1]
                  ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-parchment)]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </section>

      {/* D3 SVG Timeline Canvas + Selected Record Drawer */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="archival-surface overflow-x-auto p-4 lg:col-span-8">
          <svg
            ref={svgRef}
            className="w-full min-w-[780px]"
            role="img"
            aria-label="Master Multi-Track Historical Timeline powered by D3"
          />
          <p className="mt-2 text-[11px] text-[var(--text-ink-muted)]">
            Solid bars indicate well-established date bounds; dashed translucent bars indicate approximate or debated chronology. Note: Paleolithic sites older than 3300 BCE (e.g. Bhimbetka, Mehrgarh) appear in the table below.
          </p>
        </div>

        <aside className="archival-surface p-5 lg:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            Selected Timeline Record
          </p>
          {activeEntity ? (
            <div className="mt-3 space-y-3">
              <CertaintyBadge certainty={activeEntity.date.certainty} />
              <h2 className="font-editorial text-2xl font-semibold">{activeEntity.canonicalName}</h2>
              <p className="text-xs font-medium text-[var(--accent-terracotta)]">
                {activeEntity.date.displayLabel}
              </p>
              <p className="text-sm leading-relaxed">{activeEntity.summary}</p>
              <Link
                href={`/encyclopedia/${activeEntity.slug}`}
                className="inline-block bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[#FAF8F3]"
              >
                Read Encyclopedia Entry
              </Link>
            </div>
          ) : (
            <p className="mt-2 text-sm text-[var(--text-ink-muted)]">
              Click any chronological bar to inspect its primary evidence and certainty register.
            </p>
          )}
        </aside>
      </div>

      {/* Synchronized India vs. World Comparison Table */}
      {showGlobalComparison ? (
        <section className="archival-surface p-6">
          <h2 className="mb-3 font-editorial text-2xl font-semibold">
            Synchronized Global Comparison
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {globalEvents.map((g) => (
              <div key={g.id} className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
                  {g.region} · {g.displayDate}
                </p>
                <h3 className="mt-1 font-editorial text-lg font-semibold">{g.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-ink-muted)]">
                  {g.summary}
                </p>
                <Link
                  href={`/encyclopedia/${g.subcontinentLink}`}
                  className="mt-3 inline-block text-xs font-medium text-[var(--accent-forest)] underline-offset-4 hover:underline"
                >
                  Compare Subcontinental Record →
                </Link>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Accessible Tabular Chronology */}
      <section className="archival-surface p-6">
        <h2 className="mb-3 font-editorial text-2xl font-semibold">
          Chronological Index ({filteredEntities.length} matching records)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-strong)] uppercase tracking-wider text-[var(--text-ink-muted)]">
                <th className="py-2 pr-4">Date Span</th>
                <th className="py-2 pr-4">Entity</th>
                <th className="py-2 pr-4">Track</th>
                <th className="py-2 pr-4">Certainty</th>
                <th className="py-2">Summary</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntities.map((e) => (
                <tr key={e.slug} className="border-b border-[var(--border-hairline)]">
                  <td className="py-2.5 pr-4 whitespace-nowrap font-medium">
                    {e.date.startYear ? formatHistoricalYear(e.date.startYear) : e.date.displayLabel}
                  </td>
                  <td className="py-2.5 pr-4 font-medium">
                    <Link href={`/encyclopedia/${e.slug}`} className="hover:text-[var(--accent-terracotta)]">
                      {e.canonicalName}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-4 capitalize">{(e.timelineTrack ?? "political").replace("_", " ")}</td>
                  <td className="py-2.5 pr-4">
                    <CertaintyBadge certainty={e.date.certainty} />
                  </td>
                  <td className="py-2.5 text-[var(--text-ink-muted)]">{e.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
