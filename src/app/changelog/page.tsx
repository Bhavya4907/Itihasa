import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Project Changelog",
  description:
    "Versioned release notes documenting newly ingested museum collections, gazetteer verification, historical coverage expansions, and editorial safeguards.",
  alternates: { canonical: "/changelog" },
  openGraph: {
    title: "Project Changelog | ITIHASA",
    description:
      "Track verified museum imports, gazetteer authority links, and public platform milestones.",
  },
};

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-[980px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Project Changelog" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Public Release History
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Project Changelog
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-ink-muted)]">
          Every major addition to the curated collection is versioned alongside its repository references, image licensing checks, and verification scope.
        </p>
      </div>

      <div className="space-y-8">
        <article className="archival-surface p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
            <span className="font-semibold text-[var(--accent-forest)]">
              Edition 0.3 · Subcontinental Expansion &amp; Institutional Open Access
            </span>
            <span>December 2026</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold">
            Cleveland Museum of Art Open Access Collection &amp; Gazetteer Provenance
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-ink)]">
            <li>
              Added 11 CC0 public-domain artifacts from <strong>The Cleveland Museum of Art</strong> via an automated open-access ingestion script, bringing museum holdings to coins (Kushan King Huvishka gold), sculptures (Kashmir Padmapani bronze, Kurkihar Pala Akshobhya), manuscripts (dated 1119 CE Vikramashila Prajnaparamita, Gujarat Kalpa-sutra, Allahabad <em>Mir&apos;at al-quds</em>), architectural sandstone reliefs (Bharhut), Shunga gold repoussé jewelry, arms, Kashmiri shawl weaving, and an 1878 Trichinopoly photograph.
            </li>
            <li>
              Expanded historical coverage across Mahajanapadas (Magadha, Vajji Confederation), Indo-Greeks (Menander I), Pallavas, Badami Chalukyas, Rashtrakutas &amp; Ellora, Palas, Pandyas, Bahmani &amp; Deccan Sultanates, Mewar Rajputs, Muziris (Pattanam), Birsa Munda&apos;s Ulgulan, and the 1951–56 democratic transition.
            </li>
            <li>
              Linked atlas coordinates across core sites (Pataliputra, Mehrgarh, Taxila, Mohenjo-daro, Nalanda, Ajanta, Muziris, Bhimbetka, Brihadisvara, Fatehpur Sikri, Raigad) directly to verified <strong>Pleiades Historical Gazetteer</strong>, <strong>UNESCO World Heritage</strong>, and <strong>Wikidata</strong> authority records, adding Pala, Delhi Sultanate, and Deccan territory overlays.
            </li>
            <li>
              Formalized public review-tier distinction between unreleased drafts, editorially source-checked records, and independently peer-reviewed dossiers across Encyclopedia pages and filters.
            </li>
          </ul>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            <Link href="/museum" className="hover:underline">Browse Digital Museum →</Link>
            <Link href="/encyclopedia?tier=source_checked" className="hover:underline">Inspect Source-Checked Entries →</Link>
            <Link href="/atlas?place=pataliputra&year=-256" className="hover:underline">Locate Pataliputra on Atlas →</Link>
          </div>
        </article>

        <article className="archival-surface p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
            <span className="font-semibold text-[var(--accent-terracotta)]">
              Edition 0.2 · Museum Catalogue Edition
            </span>
            <span>Curated Milestone</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold">
            Metropolitan Museum Open Access Plates &amp; Subcontinental UNESCO Sites
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-ink)]">
            Integrated five public-domain Indian art holdings from The Metropolitan Museum of Art (Chola Nataraja, Gandhara Standing Buddha, Shah Jahan album leaf, Jahangir painting folio, Kalighat Narasimha) with accession numbers, dimensions, and CC0 provenance, alongside eight site entries across Kashmir, Nepal, Gujarat, Bangladesh, Assam, Afghanistan, Sri Lanka, and the Maldives.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider text-[var(--accent-forest)]">
            <Link href="/museum/met-nataraja" className="hover:underline">Inspect Shiva as Lord of Dance →</Link>
            <Link href="/archive/ashoka-major-rock-edict-xiii" className="hover:underline">Read Rock Edict XIII →</Link>
          </div>
        </article>
      </div>

      <div className="flex flex-wrap gap-4 border-t border-[var(--border-hairline)] pt-6 text-sm">
        <Link href="/roadmap" className="font-semibold text-[var(--accent-forest)] underline">
          Read the Development Roadmap →
        </Link>
        <Link href="/about" className="text-[var(--text-ink-muted)] hover:underline">
          Editorial Policy &amp; Verification Tiers
        </Link>
      </div>
    </div>
  );
}
