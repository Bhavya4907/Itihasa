"use client";

import { useState } from "react";
import { formatHistoricalYear } from "@/lib/chronology";
import { computePeriodDelta } from "@/lib/geo/distance";
import type { HistoricalEntity, TerritoryFeature } from "@/types/historical";

interface AtlasComparisonPanelProps {
  yearA: number;
  yearB: number;
  territories: TerritoryFeature[];
  places: HistoricalEntity[];
  landmassGeoJson: {
    features: Array<{
      properties: { name: string };
      geometry: { coordinates: number[][][] };
    }>;
  };
  onSwapYears?: () => void;
}

function projectSvgCoord(lon: number, lat: number): [number, number] {
  const minLon = 58;
  const maxLon = 99;
  const minLat = 5;
  const maxLat = 39;
  const x = ((lon - minLon) / (maxLon - minLon)) * 480;
  const y = 340 - ((lat - minLat) / (maxLat - minLat)) * 340;
  return [x, y];
}

function ringToPath(ring: number[][]): string {
  return (
    ring
      .map(([lon, lat], idx) => {
        const [x, y] = projectSvgCoord(lon, lat);
        return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ") + " Z"
  );
}

function MiniComparisonSvg({
  label,
  year,
  territories,
  places,
  landmassGeoJson,
}: {
  label: string;
  year: number;
  territories: TerritoryFeature[];
  places: HistoricalEntity[];
  landmassGeoJson: AtlasComparisonPanelProps["landmassGeoJson"];
}) {
  const activeTerrs = territories.filter(
    (t) => year >= t.startYear && year <= t.endYear
  );
  const activePlaces = places.filter((p) => {
    const start = p.date.startYear ?? -300000;
    const end = p.date.endYear ?? p.date.startYear ?? 2026;
    return year >= start && year <= end;
  });

  return (
    <div className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-3 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
          {label}
        </span>
        <span className="font-editorial text-base font-semibold text-[var(--accent-terracotta)]">
          {formatHistoricalYear(year)}
        </span>
      </div>
      <svg
        viewBox="0 0 480 340"
        className="h-56 w-full border border-[var(--border-hairline)] bg-[#EAE3D2]"
        role="img"
        aria-label={`Cartographic horizon comparison for ${formatHistoricalYear(year)}`}
      >
        {landmassGeoJson.features.map((f, i) => (
          <path
            key={`${f.properties.name}-${i}`}
            d={ringToPath(f.geometry.coordinates[0])}
            fill="#F6F1E6"
            stroke="#C7BA9D"
            strokeWidth={0.8}
          />
        ))}
        {activeTerrs.map((t) => (
          <path
            key={t.id}
            d={ringToPath(t.coordinates[0])}
            fill={t.fillColor}
            fillOpacity={0.3}
            stroke={t.strokeColor}
            strokeWidth={t.certainty === "well_established" ? 1.5 : 1.1}
            strokeDasharray={t.certainty === "well_established" ? undefined : "4 3"}
          />
        ))}
        {activePlaces.map((p) => {
          const [x, y] = projectSvgCoord(
            p.placeDetails!.longitude,
            p.placeDetails!.latitude
          );
          return (
            <circle
              key={p.slug}
              cx={x}
              cy={y}
              r={2.8}
              fill="#9C583E"
              stroke="#FAF8F3"
              strokeWidth={0.7}
            />
          );
        })}
      </svg>
      <p className="text-[11px] text-[var(--text-ink-muted)]">
        Active polities: {activeTerrs.length} · Documented active sites: {activePlaces.length}
      </p>
    </div>
  );
}

export function AtlasComparisonPanel({
  yearA,
  yearB,
  territories,
  places,
  landmassGeoJson,
}: AtlasComparisonPanelProps) {
  const [swipePercent, setSwipePercent] = useState(50);
  const [viewLayout, setViewLayout] = useState<"side_by_side" | "swipe">("side_by_side");
  const delta = computePeriodDelta(yearA, yearB, territories, places);

  return (
    <div className="archival-surface p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Synchronized Historical Comparison · Period Delta Analysis
          </p>
          <h3 className="font-editorial text-2xl font-semibold">
            {formatHistoricalYear(delta.yearA)} vs. {formatHistoricalYear(delta.yearB)}
          </h3>
        </div>

        <div className="flex gap-1 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-1 text-xs">
          <button
            type="button"
            onClick={() => setViewLayout("side_by_side")}
            className={`px-3 py-1 font-medium ${
              viewLayout === "side_by_side"
                ? "bg-[var(--accent-forest)] text-[#FAF8F3]"
                : "text-[var(--text-ink)]"
            }`}
          >
            Side-by-Side Maps
          </button>
          <button
            type="button"
            onClick={() => setViewLayout("swipe")}
            className={`px-3 py-1 font-medium ${
              viewLayout === "swipe"
                ? "bg-[var(--accent-forest)] text-[#FAF8F3]"
                : "text-[var(--text-ink)]"
            }`}
          >
            Swipe Curtains
          </button>
        </div>
      </div>

      {viewLayout === "side_by_side" ? (
        <div className="grid gap-4 md:grid-cols-2">
          <MiniComparisonSvg
            label="Primary Horizon"
            year={delta.yearA}
            territories={territories}
            places={places}
            landmassGeoJson={landmassGeoJson}
          />
          <MiniComparisonSvg
            label="Comparison Horizon"
            year={delta.yearB}
            territories={territories}
            places={places}
            landmassGeoJson={landmassGeoJson}
          />
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative mx-auto h-72 w-full overflow-hidden border border-[var(--border-hairline)] bg-[#EAE3D2]">
            {/* Base (Year B) */}
            <svg viewBox="0 0 480 340" className="h-full w-full">
              {landmassGeoJson.features.map((f, i) => (
                <path
                  key={`b-${f.properties.name}-${i}`}
                  d={ringToPath(f.geometry.coordinates[0])}
                  fill="#F6F1E6"
                  stroke="#C7BA9D"
                  strokeWidth={0.8}
                />
              ))}
              {territories
                .filter((t) => delta.yearB >= t.startYear && delta.yearB <= t.endYear)
                .map((t) => (
                  <path
                    key={`b-${t.id}`}
                    d={ringToPath(t.coordinates[0])}
                    fill={t.fillColor}
                    fillOpacity={0.34}
                    stroke={t.strokeColor}
                    strokeWidth={1.6}
                  />
                ))}
            </svg>
            {/* Clipped Overlay (Year A) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - swipePercent}% 0 0)` }}
            >
              <svg viewBox="0 0 480 340" className="h-full w-full bg-[#EAE3D2]">
                {landmassGeoJson.features.map((f, i) => (
                  <path
                    key={`a-${f.properties.name}-${i}`}
                    d={ringToPath(f.geometry.coordinates[0])}
                    fill="#EFE9D8"
                    stroke="#B6A888"
                    strokeWidth={0.8}
                  />
                ))}
                {territories
                  .filter((t) => delta.yearA >= t.startYear && delta.yearA <= t.endYear)
                  .map((t) => (
                    <path
                      key={`a-${t.id}`}
                      d={ringToPath(t.coordinates[0])}
                      fill={t.fillColor}
                      fillOpacity={0.34}
                      stroke={t.strokeColor}
                      strokeWidth={1.6}
                    />
                  ))}
              </svg>
            </div>
            <div
              className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-[var(--accent-terracotta)]"
              style={{ left: `${swipePercent}%` }}
            />
          </div>
          <label className="flex items-center gap-3 text-xs">
            <span className="font-medium">{formatHistoricalYear(delta.yearA)}</span>
            <input
              type="range"
              min={5}
              max={95}
              value={swipePercent}
              onChange={(e) => setSwipePercent(Number.parseInt(e.target.value, 10))}
              className="w-full accent-[var(--accent-terracotta)]"
              aria-label="Comparison wipe curtain slider"
            />
            <span className="font-medium">{formatHistoricalYear(delta.yearB)}</span>
          </label>
        </div>
      )}

      {/* Historical Delta Summary */}
      <div className="grid gap-3 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-3 text-xs">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3 space-y-1">
          <p className="font-semibold uppercase tracking-wider text-[var(--accent-forest)]">
            Polities Active in {formatHistoricalYear(delta.yearB)} Only ({delta.territoriesGained.length})
          </p>
          {delta.territoriesGained.length > 0 ? (
            <ul className="space-y-1">
              {delta.territoriesGained.map((t) => (
                <li key={t.id}>· {t.name}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[var(--text-ink-muted)]">No newly emerged mapped polities between horizons.</p>
          )}
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3 space-y-1">
          <p className="font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            Polities Active in {formatHistoricalYear(delta.yearA)} Only ({delta.territoriesEnded.length})
          </p>
          {delta.territoriesEnded.length > 0 ? (
            <ul className="space-y-1">
              {delta.territoriesEnded.map((t) => (
                <li key={t.id}>· {t.name}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[var(--text-ink-muted)]">None ended or absent between horizons.</p>
          )}
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3 space-y-1">
          <p className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Settlement Activity Change
          </p>
          <p>
            {formatHistoricalYear(delta.yearA)}: <strong>{delta.placesActiveA}</strong> sites
            <br />
            {formatHistoricalYear(delta.yearB)}: <strong>{delta.placesActiveB}</strong> sites
          </p>
          {delta.placesNewlyActive.length > 0 ? (
            <p className="text-[11px] text-[var(--text-ink-muted)]">
              Newly active in {formatHistoricalYear(delta.yearB)}: {delta.placesNewlyActive.map((p) => p.canonicalName).join(", ")}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
