import type { Metadata } from "next";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MasterTimelineClient } from "@/components/explorers/MasterTimelineClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Master Historical Timeline",
  description:
    "Compare political, social, religious, scientific, architectural, economic, and global events across parallel historical tracks from prehistory to present.",
  alternates: { canonical: "/timeline" },
  openGraph: {
    title: "Master Historical Timeline | ITIHASA",
    description:
      "Twelve parallel historical tracks synchronizing South Asian and global events across millennia.",
  },
};

export default async function TimelinePage() {
  const entities = await getAllEntities();
  const catalog = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Master Timeline" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          India and the wider world
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Master Historical Timeline
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Compare political, social, philosophical, scientific, architectural, literary, economic, artistic, linguistic, technological, environmental, and global historical currents across parallel tracks.
        </p>
      </div>

      <MasterTimelineClient entities={entities} globalEvents={catalog.globalEvents} />
    </div>
  );
}
