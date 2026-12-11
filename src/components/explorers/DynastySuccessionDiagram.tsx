"use client";

import { useState } from "react";
import Link from "next/link";

type EdgeKind = "biological_or_marital" | "political_succession" | "disputed_or_uncertain";

interface LineageNode {
  id: string;
  name: string;
  reign: string;
  note: string;
  href?: string;
  edgeFromPrev?: EdgeKind;
  edgeLabel?: string;
}

interface DynastyTreeSpec {
  key: string;
  title: string;
  span: string;
  regionLabel: string;
  epistemicNote: string;
  nodes: LineageNode[];
}

const DYNASTY_TREES: DynastyTreeSpec[] = [
  {
    key: "maurya",
    title: "Mauryan Imperial Line",
    span: "c. 322 – 185 BCE",
    regionLabel: "Magadha (Pataliputra) · Subcontinental",
    epistemicNote:
      "Distinguishes Ashokan Rock Edicts & Puranic king lists from later Buddhist/Jain chronicle legends; post-Ashokan fragmentation chronology remains partially uncertain.",
    nodes: [
      {
        id: "chandragupta",
        name: "Chandragupta Maurya",
        reign: "c. 322 – 298 BCE",
        note: "Founder of imperial administration centered at Pataliputra.",
        href: "/encyclopedia/chandragupta-maurya",
      },
      {
        id: "bindusara",
        name: "Bindusara",
        reign: "c. 298 – 272 BCE",
        note: "Retained Deccan and Seleucid diplomatic corridors (Amitrochates in Greek sources).",
        href: "/encyclopedia/mauryan-empire",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Biological father → son",
      },
      {
        id: "ashoka",
        name: "Ashoka Maurya",
        reign: "c. 268 – 232 BCE",
        note: "Coronation followed c. 4-year disputed succession interregnum after Bindusara.",
        href: "/encyclopedia/ashoka-maurya",
        edgeFromPrev: "disputed_or_uncertain",
        edgeLabel: "Disputed fraternal succession war (chronicle tradition)",
      },
      {
        id: "dasharatha",
        name: "Dasharatha & Later Branches",
        reign: "c. 232 – 185 BCE",
        note: "Barabar/Nagarjuni cave grants confirm Dasharatha; eastern/western imperial division inferred.",
        href: "/encyclopedia/pataliputra",
        edgeFromPrev: "disputed_or_uncertain",
        edgeLabel: "Branch split / uncertain lateral order",
      },
      {
        id: "shunga-transition",
        name: "Pushyamitra Shunga (Coup)",
        reign: "c. 185 BCE",
        note: "End of Mauryan dynasty recorded in Harshacharita & Puranic genealogies.",
        edgeFromPrev: "political_succession",
        edgeLabel: "Political coup / dynastic replacement",
      },
    ],
  },
  {
    key: "gupta-vakataka",
    title: "Gupta–Vakataka Imperial Alliance",
    span: "c. 320 – 500 CE",
    regionLabel: "Magadha · Vidarbha · Malwa",
    epistemicNote:
      "Demonstrates how Gupta power expanded not solely via war, but through key marital alliance uniting Prabhavatigupta with the Deccan Vakataka house.",
    nodes: [
      {
        id: "chandragupta-i",
        name: "Chandragupta I & Kumaradevi",
        reign: "c. 320 – 335 CE",
        note: "Lichchhavi marital alliance commemorated on joint gold coinage.",
        href: "/encyclopedia/gupta-empire",
      },
      {
        id: "samudragupta",
        name: "Samudragupta",
        reign: "c. 335 – 375 CE",
        note: "Named son of Lichchhavi-dauhitra in Allahabad Pillar inscription.",
        href: "/encyclopedia/gupta-empire",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Biological succession + Lichchhavi alliance",
      },
      {
        id: "chandragupta-ii",
        name: "Chandragupta II (Vikramaditya)",
        reign: "c. 375 – 415 CE",
        note: "Later Sanskrit tradition (Devichandraguptam) alleges intervening Ramagupta crisis.",
        href: "/encyclopedia/gupta-empire",
        edgeFromPrev: "disputed_or_uncertain",
        edgeLabel: "Possibly contested with elder Ramagupta",
      },
      {
        id: "prabhavatigupta",
        name: "Prabhavatigupta (Vakataka Regent)",
        reign: "c. 390 – 410 CE",
        note: "Daughter of Chandragupta II; ruled Vakataka kingdom from Nandivardhana after Rudrasena II's death.",
        href: "/archive/ashoka-major-rock-edict-xiii",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Marital & political alliance with Vakatakas",
      },
      {
        id: "kumaragupta",
        name: "Kumaragupta I (Nalanda Founder)",
        reign: "c. 415 – 455 CE",
        note: "Period associated with foundational monastic patronage at Nalanda.",
        href: "/encyclopedia/nalanda-mahavihara",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Parallel Gupta imperial succession",
      },
    ],
  },
  {
    key: "satavahana",
    title: "Satavahana Royal Lineage",
    span: "c. 1st c. BCE – 3rd c. CE",
    regionLabel: "Paithan (Pratishthana) · Nanaghat · Amaravati",
    epistemicNote:
      "Early Satavahana rulers frequently took metronymics (names tracing mothers such as Gautami Balashri) and alternated fraternal and filial inheritance.",
    nodes: [
      {
        id: "simuka",
        name: "Simuka Satavahana",
        reign: "c. 1st c. BCE",
        note: "Earliest relievo portrait statue attested at the Nanaghat cave shrine.",
        href: "/encyclopedia/satavahana-dynasty",
      },
      {
        id: "satakarni-naganika",
        name: "Satakarni I & Queen Naganika",
        reign: "c. late 1st c. BCE",
        note: "Naganika's long Prakrit/Brahmi Nanaghat inscription documents Ashvamedha sacrifices and royal donations.",
        href: "/encyclopedia/nanaghat-pass-inscription",
        edgeFromPrev: "political_succession",
        edgeLabel: "Succeeded brother Kanha; married Angiya princess Naganika",
      },
      {
        id: "gautamiputra",
        name: "Gautamiputra Satakarni",
        reign: "c. 2nd c. CE (uncertain exact regnal span)",
        note: "Defeated Western Kshatrapa Nahapana; overstruck silver coins confirmed by Jogalthembi hoard.",
        href: "/encyclopedia/satavahana-dynasty",
        edgeFromPrev: "disputed_or_uncertain",
        edgeLabel: "Interim Kshatrapa eclipse; chronological uncertainty",
      },
      {
        id: "pulumavi",
        name: "Vasisthiputra Pulumavi",
        reign: "c. mid 2nd c. CE",
        note: "Appears on Amaravati Buddhist stupa rail inscriptions and Nashik cave charters.",
        href: "/encyclopedia/amaravati-dharanikota-stupa",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Son · Patron of Dhanyakataka & Nashik",
      },
    ],
  },
  {
    key: "chola",
    title: "Imperial Cholas",
    span: "c. 848 – 1279 CE",
    regionLabel: "Kaveri Delta (Thanjavur & Gangaikondacholapuram)",
    epistemicNote:
      "Co-regency (yuvaraja association) reduced interregnum conflicts between Rajaraja I and Rajendra I; later Chalukya–Chola throne merged maternal lineages.",
    nodes: [
      {
        id: "vijayalaya",
        name: "Vijayalaya & Aditya I",
        reign: "c. 848 – 907 CE",
        note: "Seized Thanjavur from Muttaraiyars and established sovereign Kaveri power.",
        href: "/encyclopedia/chola-dynasty",
      },
      {
        id: "rajaraja-i",
        name: "Rajaraja Chola I",
        reign: "985 – 1014 CE",
        note: "Centralized cadastre surveys and built Thanjavur Brihadishvara temple.",
        href: "/encyclopedia/rajaraja-chola-i",
        edgeFromPrev: "disputed_or_uncertain",
        edgeLabel: "Succession followed Uttama Chola & Aditya II assassination crisis",
      },
      {
        id: "rajendra-i",
        name: "Rajendra Chola I",
        reign: "1012 – 1044 CE (co-regent from 1012)",
        note: "Led Gangetic and 1025 CE Srivijaya maritime campaigns; founded Gangaikondacholapuram.",
        href: "/encyclopedia/chola-dynasty",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Biological father → son + formal co-regency",
      },
      {
        id: "kulottunga-i",
        name: "Kulottunga I (Chalukya–Chola Line)",
        reign: "1070 – 1120 CE",
        note: "Maternal grandson of Rajendra I; unified Vengi Eastern Chalukya and Chola crowns after Athirajendra's death.",
        href: "/encyclopedia/chola-dynasty",
        edgeFromPrev: "political_succession",
        edgeLabel: "Maternal lineage & political succession merger",
      },
    ],
  },
  {
    key: "ahom",
    title: "Ahom Swargadeos (Brahmaputra Valley)",
    span: "1228 – 1826 CE",
    regionLabel: "Charaideo · Garhgaon · Rangpur (Assam)",
    epistemicNote:
      "Ahom succession was not strict primogeniture: three hereditary great ministers (Dangariyas) ratified royal candidates from collateral royal houses (khongs).",
    nodes: [
      {
        id: "sukaphaa",
        name: "Chao Lung Sukaphaa",
        reign: "1228 – 1268 CE",
        note: "Crossed Patkai hills and founded capital at Charaideo, initiating the Ahom polity.",
        href: "/encyclopedia/ahom-kingdom",
      },
      {
        id: "suhungmung",
        name: "Suhungmung (Dihingia Raja)",
        reign: "1497 – 1539 CE",
        note: "Expanded Ahom state across Dihing, Chutiya, and Kachari frontiers; adopted Saka reckoning.",
        href: "/encyclopedia/ahom-kingdom",
        edgeFromPrev: "political_succession",
        edgeLabel: "Collateral Dihingia khong endorsed by minister council",
      },
      {
        id: "gadadhar",
        name: "Gadadhar Singha (Tungkhungia)",
        reign: "1681 – 1696 CE",
        note: "Restored crown stability after 17th-century ministerial factionalism; completed Saraighat aftermath.",
        href: "/encyclopedia/ahom-kingdom",
        edgeFromPrev: "political_succession",
        edgeLabel: "Elective Dangariya consensus after 11-year succession crisis",
      },
      {
        id: "rudra-singha",
        name: "Swargadeo Rudra Singha",
        reign: "1696 – 1714 CE",
        note: "Constructed Rangpur masonry complexes and fostered extensive diplomatic correspondence.",
        href: "/encyclopedia/ahom-kingdom",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Biological father → son",
      },
    ],
  },
  {
    key: "mughal",
    title: "Mughal Imperial House",
    span: "1526 – 1857 CE",
    regionLabel: "Kabul · Agra · Lahore · Delhi",
    epistemicNote:
      "Timurid political theory recognized corporate appanage rights (padshah vs mirza) without fixed primogeniture, frequently generating open sibling wars of succession.",
    nodes: [
      {
        id: "babur-humayun",
        name: "Babur & Humayun",
        reign: "1526 – 1556 CE",
        note: "Included the 1540–1555 Sur interregnum under Sher Shah Suri.",
        href: "/encyclopedia/mughal-empire",
      },
      {
        id: "akbar",
        name: "Akbar",
        reign: "1556 – 1605 CE",
        note: "Established mansabdari hierarchy, Rajput marital alliances, and Sulh-i-Kul court doctrine.",
        href: "/encyclopedia/akbar-the-great",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Biological father → son (minority regency)",
      },
      {
        id: "jahangir-nurjahan",
        name: "Jahangir & Empress Nur Jahan",
        reign: "1605 – 1627 CE",
        note: "Co-sovereign coinage bearing both Jahangir and Nur Jahan Begum issued between 1611–1627.",
        href: "/encyclopedia/nur-jahan",
        edgeFromPrev: "biological_or_marital",
        edgeLabel: "Father → son; imperial spousal co-sovereignty",
      },
      {
        id: "shah-jahan",
        name: "Shah Jahan",
        reign: "1628 – 1658 CE",
        note: "Ascended after succession struggle against Shahryar and Dawar Bakhsh.",
        href: "/encyclopedia/mughal-empire",
        edgeFromPrev: "disputed_or_uncertain",
        edgeLabel: "Post-death succession struggle",
      },
      {
        id: "aurangzeb",
        name: "Aurangzeb (Alamgir I)",
        reign: "1658 – 1707 CE",
        note: "Prevailed over Dara Shikoh, Shah Shuja, and Murad Bakhsh during the 1657–1659 War of Succession.",
        href: "/encyclopedia/mughal-empire",
        edgeFromPrev: "disputed_or_uncertain",
        edgeLabel: "Military war of succession (Dara Shikoh defeated)",
      },
    ],
  },
];

function edgeStyle(kind?: EdgeKind): { badge: string; border: string; text: string } {
  switch (kind) {
    case "biological_or_marital":
      return {
        badge: "Biological / Marital",
        border: "border-l-2 border-solid border-[var(--accent-forest)]",
        text: "text-[var(--accent-forest)]",
      };
    case "political_succession":
      return {
        badge: "Political / Elective Succession",
        border: "border-l-2 border-dashed border-[#6B5A38]",
        text: "text-[#6B5A38]",
      };
    case "disputed_or_uncertain":
      return {
        badge: "Disputed / Uncertain Chronology",
        border: "border-l-2 border-dotted border-[var(--accent-terracotta)]",
        text: "text-[var(--accent-terracotta)]",
      };
    default:
      return {
        badge: "Dynastic Root",
        border: "border-l-2 border-solid border-[var(--border-strong)]",
        text: "text-[var(--text-ink-muted)]",
      };
  }
}

export function DynastySuccessionDiagram() {
  const [selectedKey, setSelectedKey] = useState(DYNASTY_TREES[0].key);
  const activeTree =
    DYNASTY_TREES.find((t) => t.key === selectedKey) ?? DYNASTY_TREES[0];

  return (
    <section className="archival-surface p-6 space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Dynastic &amp; Genealogical Explorer 2.0
          </p>
          <h2 className="mt-1 font-editorial text-2xl font-semibold">
            Succession Pathways, Marital Alliances &amp; Contested Claims
          </h2>
          <p className="mt-1 text-xs text-[var(--text-ink-muted)]">
            Visualizing biological parentage and marital alliances distinctly from elective succession, coups, and uncertain chronological breaks.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1">
            <span className="h-2.5 w-2.5 bg-[var(--accent-forest)]" /> Biological / Marital
          </span>
          <span className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1">
            <span className="h-2.5 w-2.5 bg-[#6B5A38]" /> Political Succession
          </span>
          <span className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1">
            <span className="h-2.5 w-2.5 bg-[var(--accent-terracotta)]" /> Disputed / Uncertain
          </span>
        </div>
      </div>

      {/* Dynasty selector pills */}
      <div className="flex flex-wrap gap-2">
        {DYNASTY_TREES.map((tree) => (
          <button
            key={tree.key}
            type="button"
            onClick={() => setSelectedKey(tree.key)}
            className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTree.key === tree.key
                ? "border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[#FAF8F3]"
                : "border-[var(--border-hairline)] bg-[var(--bg-parchment)] text-[var(--text-ink)] hover:border-[var(--accent-terracotta)]"
            }`}
          >
            {tree.title} ({tree.span})
          </button>
        ))}
      </div>

      <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-5 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-editorial text-2xl font-semibold">{activeTree.title}</h3>
            <p className="text-xs text-[var(--text-ink-muted)]">{activeTree.regionLabel}</p>
          </div>
          <span className="text-xs font-mono text-[var(--accent-terracotta)]">{activeTree.span}</span>
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-ink-muted)] border-l-2 border-[var(--accent-sandstone)] pl-3">
          {activeTree.epistemicNote}
        </p>

        <ol className="space-y-4">
          {activeTree.nodes.map((node, index) => {
            const style = edgeStyle(node.edgeFromPrev);
            return (
              <li key={node.id} className="space-y-2">
                {index > 0 && node.edgeLabel ? (
                  <div className={`ml-4 pl-3 py-0.5 text-[11px] ${style.border}`}>
                    <span className={`font-semibold uppercase tracking-wider ${style.text}`}>
                      {style.badge}:
                    </span>{" "}
                    <span className="text-[var(--text-ink-muted)]">{node.edgeLabel}</span>
                  </div>
                ) : null}

                <div className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-[var(--text-ink-muted)]">
                        #{index + 1}
                      </span>
                      <span className="font-editorial text-lg font-semibold text-[var(--text-ink)]">
                        {node.name}
                      </span>
                      <span className="text-xs font-medium text-[var(--accent-terracotta)]">
                        {node.reign}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-ink-muted)]">
                      {node.note}
                    </p>
                  </div>

                  {node.href ? (
                    <Link
                      href={node.href}
                      className="shrink-0 border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3 py-1.5 text-[11px] font-medium hover:border-[var(--accent-terracotta)]"
                    >
                      Open Record →
                    </Link>
                  ) : (
                    <span className="shrink-0 text-[11px] italic text-[var(--text-ink-muted)]">
                      Chronicle anchor
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
