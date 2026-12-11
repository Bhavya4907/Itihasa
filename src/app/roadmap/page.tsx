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
    phase: "Phase 2B · Completed Milestone (Edition 0.5)",
    title: "Historical Atlas 2.0, City Explorer, Ingestion Engine & Research Infrastructure",
    status: "Delivered",
    summary:
      "Scaled to 350 verified entities across underrepresented subcontinental regions, launched modular open-access ingestion staging, upgraded Atlas with boundary methodology & comparison deltas, added dedicated /cities dossiers, Knowledge Graph 2.0, Genealogy 2.0, Search 2.0, BibTeX/CSL-JSON exports, and transparent Coverage reporting.",
    milestones: [
      "7-connector modular ingestion engine + non-zero date/script/duplicate historical processor and SQL staging schema (0005)",
      "Interactive Historical Atlas 2.0 with playback controls, clustering, fine-grained layers, side-by-side comparison deltas, and Historical City Explorer (/cities)",
      "1-hop/2-hop Knowledge Graph filters, 6-lineage Dynastic Genealogy explorer, Media Registry JSON, and transparent Coverage Matrix dashboard on /research",
    ],
  },
  {
    phase: "Phase 2 · Completed Milestone (Edition 0.4)",
    title: "335-Record Corpus, Institutional Pipelines & Connected Discovery",
    status: "Delivered",
    summary:
      "Covered all 26 historical entity types and expanded Northeast, Deccan, Himalayan, Central Indian, coastal Tamilakam, Sri Lankan, and Maldivian holdings backed by open-license imagery and 204 knowledge-graph links.",
    milestones: [
      "Automated Cleveland Museum of Art CC0, Wikimedia Commons CC/PD, and Pleiades Historical Gazetteer pipelines",
      "Unified Connected Museum Objects, Sites & Records recommendations on Encyclopedia, Museum, and Archive pages",
      "Added live header search autocomplete, verification-tier filters, and PostgreSQL/PostGIS RLS + spatial RPC support",
    ],
  },
  {
    phase: "Phase 3 · Ongoing",
    title: "Toward 500 Verified Records & Epigraphia / DHARMA Adapters",
    status: "In Progress",
    summary:
      "Continue scaling toward 500 source-checked historical records across underrepresented regions, regional literatures, and primary inscriptions while preserving strict editorial checks.",
    milestones: [
      "Add dedicated TEI-XML ingestion adapters for open South Asian inscription series (Epigraphia Indica, DHARMA)",
      "Continue expanding Deccan Sultanates, Northeast polities, Punjab, Odisha, and island records",
      "Invite external specialist peer reviewers to populate independentReview verification tiers",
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
