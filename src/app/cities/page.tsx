import type { Metadata } from "next";
import Link from "next/link";
import { getAllEntities } from "@/lib/data/repository";
import { isCityExplorerEligible } from "@/lib/geo/distance";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CityDirectoryClient } from "@/components/explorers/CityDirectoryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Historical City & Settlement Explorer",
  description:
    "Explore layered histories of South Asian cities, river capitals, coastal emporia, and abandoned archaeological urban centers across millennia.",
  alternates: { canonical: "/cities" },
};

export default async function CitiesDirectoryPage() {
  const entities = await getAllEntities();
  const cities = entities.filter((e) => isCityExplorerEligible(e));

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-strong)] pb-6 lg:flex-row lg:items-end">
        <div>
          <Breadcrumbs items={[{ label: "Historical Cities & Settlements" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
            Urban Stratigraphy · Toponyms · Trade Hubs
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
            Historical City Explorer
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-ink-muted)]">
            Trace how cities, ports, and abandoned urban mounds across the subcontinent evolved through successive dynasties, shifting names, trade corridors, monuments, and excavated material remains.
          </p>
        </div>

        <Link
          href="/atlas"
          className="shrink-0 bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[var(--accent-terracotta)]"
        >
          Open Subcontinental Atlas →
        </Link>
      </div>

      <CityDirectoryClient cities={cities} />
    </div>
  );
}
