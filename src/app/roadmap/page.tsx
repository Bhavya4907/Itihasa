import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Development Roadmap",
  description:
    "Public engineering and historical curation roadmap covering peer review workflows, regional depth, primary source transcription, and hosted editorial infrastructure.",
  alternates: { canonical: "/roadmap" },
  openGraph: {
    title: "Development Roadmap | ITIHASA",
    description:
      "Current progress and upcoming priorities for evidence verification, regional expansion, and collaborative scholarship.",
  },
};

const ROADMAP_STAGES = [
  {
    phase: "Phase 1 · Active Priority",
    title: "Evidence Verification & Peer Review Tiers",
    status: "In Progress",
    summary:
      "Every historical claim and museum object record separates unpublished drafts from internal source checking and external independent specialist review.",
    milestones: [
      "Audit remaining core encyclopedia narratives for claim-by-claim page citations",
      "Launch external specialist peer review dossiers for pre-1200 CE epigraphic and Harappan entries",
      "Preserve transparent counter-interpretations without false equivalence",
    ],
  },
  {
    phase: "Phase 2 · Active Priority",
    title: "Institutional Open-Access & Regional Collections",
    status: "Ongoing",
    summary:
      "Expand representation for underrepresented historical regions—especially the Northeast, Himalayan valleys, central tribal belts, Deccan courts, and Indian Ocean islands.",
    milestones: [
      "Replicable ingestion pipelines for The Met Open Access, Cleveland Museum of Art CC0, and Pleiades",
      "Upcoming adapters for Epigraphia Indica / DHARMA TEI-XML corpora and museum textile/numismatic archives",
      "Prioritize vernacular and original-script documentation alongside scholarly translations",
    ],
  },
  {
    phase: "Phase 3 · Planned",
    title: "Precision Cartography & Gazetteer Cross-Linking",
    status: "Iterative",
    summary:
      "Attach documented geographical authorities to every mapped site and distinguish speculative or administrative envelopes from surveyed archaeo-historical landscapes.",
    milestones: [
      "Integrate additional regional riverine, overland pass, and coastal harbour coordinates",
      "Support side-by-side chronological period overlays anchored in cited primary surveys",
    ],
  },
  {
    phase: "Phase 4 · Infrastructure Milestone",
    title: "Hosted Authenticated Submissions & Multilingual Expansion",
    status: "Scheduled",
    summary:
      "Introduce community contributions, scholarly discussions, and regional language localization backed by role-based access control and verified database recovery.",
    milestones: [
      "Complete authenticated PostgreSQL + PostGIS editorial persistence with row-level permissions and backup testing",
      "Publish translated reference entries across Devanagari, Tamil, Bengali, Urdu/Nastaliq, and regional scripts",
      "Enable guided research assistance only after deterministic primary-source retrieval passes accuracy evaluation",
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-[980px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Development Roadmap" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Public Infrastructure Plan
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Development Roadmap
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-ink-muted)]">
          ITIHASA prioritizes historical accuracy, traceable museum provenance, and regional breadth before scaling interactive community workflows.
        </p>
      </div>

      <div className="space-y-6">
        {ROADMAP_STAGES.map((stage) => (
          <section key={stage.title} className="archival-surface p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 text-xs uppercase tracking-widest">
              <span className="font-semibold text-[var(--accent-terracotta)]">
                {stage.phase}
              </span>
              <span className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-2.5 py-0.5 text-[11px]">
                {stage.status}
              </span>
            </div>
            <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
              {stage.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
              {stage.summary}
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
              {stage.milestones.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 border-t border-[var(--border-hairline)] pt-6 text-sm">
        <Link href="/changelog" className="font-semibold text-[var(--accent-forest)] underline">
          View Recent Releases in Changelog →
        </Link>
        <Link href="/about" className="text-[var(--text-ink-muted)] hover:underline">
          Read Editorial Policy
        </Link>
      </div>
    </div>
  );
}
