import Link from "next/link";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";

interface SuccessionNode {
  name: string;
  reign: string;
  slug?: string;
  note?: string;
}

const DYNASTIC_SEQUENCES: Array<{
  dynasty: string;
  slug: string;
  certainty: "well_established" | "approximate";
  sourceNote: string;
  nodes: SuccessionNode[];
}> = [
  {
    dynasty: "Mauryan Imperial Line (c. 322 – 185 BCE)",
    slug: "mauryan-empire",
    certainty: "well_established",
    sourceNote: "Synchronized via Puranic lists, Buddhist chronicles, and Ashokan inscriptions.",
    nodes: [
      { name: "Chandragupta Maurya", reign: "c. 322 – 297 BCE", note: "Founder; Seleucid treaty" },
      { name: "Bindusara", reign: "c. 297 – 273 BCE", note: "Amitrochates in Greek sources" },
      { name: "Ashoka Maurya", reign: "c. 268 – 232 BCE", slug: "ashoka-maurya", note: "Rock & Pillar Edicts" },
      { name: "Dasharatha & Later Mauryas", reign: "c. 232 – 185 BCE", note: "Barabar cave inscriptions" },
    ],
  },
  {
    dynasty: "Imperial Cholas of Thanjavur (c. 850 – 1070 CE core line)",
    slug: "chola-dynasty",
    certainty: "well_established",
    sourceNote: "Verified through Leyden & Tiruvalangadu copper plates and temple wall prasastis.",
    nodes: [
      { name: "Vijayalaya & Aditya I", reign: "c. 850 – 907 CE", note: "Captured Thanjavur" },
      { name: "Parantaka Chola I", reign: "907 – 955 CE", slug: "uttaramerur-sabha-inscription", note: "Uttaramerur charters" },
      { name: "Rajaraja Chola I", reign: "985 – 1014 CE", slug: "thanjavur-brihadisvara", note: "Brihadisvara & surveys" },
      { name: "Rajendra Chola I", reign: "1014 – 1044 CE", note: "Gangaikondacholapuram & 1025 naval expedition" },
    ],
  },
  {
    dynasty: "Mughal Imperial Succession (1526 – 1707 CE core)",
    slug: "mughal-empire",
    certainty: "well_established",
    sourceNote: "Documented by imperial chronicles (Baburnama, Akbarnama, Tuzuk-i-Jahangiri) & numismatics.",
    nodes: [
      { name: "Babur & Humayun", reign: "1526 – 1556 CE", note: "Founding & Sur interregnum" },
      { name: "Akbar", reign: "1556 – 1605 CE", slug: "fatehpur-sikri", note: "Mansabdari & Zabti synthesis" },
      { name: "Jahangir & Co-Sovereign Nur Jahan", reign: "1605 – 1627 CE", slug: "nur-jahan", note: "Coinage & royal farmans" },
      { name: "Shah Jahan & Aurangzeb", reign: "1628 – 1707 CE", note: "Shahjahanabad & Deccan expansion" },
    ],
  },
];

export function DynastySuccessionDiagram() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <h2 className="font-editorial text-2xl font-semibold">
            Evidence-Verified Dynastic Succession Diagrams
          </h2>
          <p className="text-xs text-[var(--text-ink-muted)]">
            Successions are charted only where epigraphic, numismatic, or contemporary chronicle evidence confirms lineages.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {DYNASTIC_SEQUENCES.map((seq) => (
          <div key={seq.slug} className="archival-surface p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-editorial text-xl font-semibold">
                  <Link href={`/encyclopedia/${seq.slug}`} className="hover:text-[var(--accent-terracotta)]">
                    {seq.dynasty}
                  </Link>
                </h3>
                <p className="text-xs text-[var(--text-ink-muted)]">{seq.sourceNote}</p>
              </div>
              <CertaintyBadge certainty={seq.certainty} />
            </div>

            <div className="grid gap-3 md:grid-cols-4">
              {seq.nodes.map((node, idx) => (
                <div
                  key={node.name}
                  className="relative border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    Stage {idx + 1}
                  </span>
                  <p className="mt-1 font-editorial text-lg font-semibold">
                    {node.slug ? (
                      <Link href={`/encyclopedia/${node.slug}`} className="hover:text-[var(--accent-terracotta)] underline-offset-4 hover:underline">
                        {node.name}
                      </Link>
                    ) : (
                      node.name
                    )}
                  </p>
                  <p className="text-xs font-medium text-[var(--text-ink)]">{node.reign}</p>
                  {node.note ? (
                    <p className="mt-1 text-[11px] text-[var(--text-ink-muted)]">{node.note}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
