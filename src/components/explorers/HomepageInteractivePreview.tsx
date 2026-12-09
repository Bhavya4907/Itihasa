"use client";

import { useState } from "react";
import Link from "next/link";
import { HISTORICAL_ERAS } from "@/lib/chronology";
import type { HistoricalEntity } from "@/types/historical";

export function HomepageTimelineRibbon({ entities }: { entities: HistoricalEntity[] }) {
  const [activeEra, setActiveEra] = useState(HISTORICAL_ERAS[3].key); // Mauryan era default
  const matched = entities.filter((e) => e.eraKey === activeEra).slice(0, 4);

  return (
    <div className="archival-surface p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Interactive Overview Timeline
          </p>
          <h2 className="font-editorial text-2xl font-semibold">
            Six Millennia Across Parallel Subcontinental Traditions
          </h2>
        </div>
        <Link
          href="/timeline"
          className="border border-[var(--border-strong)] px-3 py-1.5 text-xs uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
        >
          Open 12-Track D3 Timeline →
        </Link>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        {HISTORICAL_ERAS.map((era) => {
          const active = era.key === activeEra;
          return (
            <button
              key={era.key}
              type="button"
              onClick={() => setActiveEra(era.key)}
              className={`min-w-[205px] shrink-0 border p-3 text-left transition-colors ${
                active
                  ? "border-[var(--accent-terracotta)] bg-[var(--bg-sandstone-wash)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-parchment)] hover:border-[var(--accent-sandstone)]"
              }`}
            >
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {era.spanLabel}
              </span>
              <span className="mt-1 block font-editorial text-base font-semibold leading-snug">
                {era.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {matched.map((item) => (
          <Link
            key={item.slug}
            href={`/encyclopedia/${item.slug}`}
            className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 hover:border-[var(--accent-terracotta)]"
          >
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              {item.entityType.replaceAll("_", " ")} · {item.date.displayLabel}
            </span>
            <h3 className="mt-1 font-editorial text-xl font-semibold">{item.canonicalName}</h3>
            <p className="mt-1.5 line-clamp-3 text-xs text-[var(--text-ink-muted)]">
              {item.summary}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
