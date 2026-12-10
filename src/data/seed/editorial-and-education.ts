import type {
  CollectionRecord,
  EditorialArticle,
  EducationModule,
  ExhibitionRecord,
  GlobalComparisonEvent,
  RelationshipEdge,
} from "@/types/historical";

export const KNOWLEDGE_GRAPH_RELATIONSHIPS: RelationshipEdge[] = [
  {
    id: "rel-1",
    sourceSlug: "ashoka-maurya",
    targetSlug: "mauryan-empire",
    relationshipType: "ruled",
    dateLabel: "c. 268–232 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-hultzsch-1925", pageReference: "pp. xxix–xli" }],
    notes: "Third sovereign of the Mauryan dynasty.",
  },
  {
    id: "rel-2",
    sourceSlug: "mauryan-empire",
    targetSlug: "pataliputra",
    relationshipType: "located_in",
    dateLabel: "c. 322–185 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-thapar-2002", pageReference: "pp. 176–180" }],
    notes: "Imperial metropolitan capital.",
  },
  {
    id: "rel-3",
    sourceSlug: "ashoka-maurya",
    targetSlug: "kalinga-war",
    relationshipType: "participated_in",
    dateLabel: "c. 261 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-hultzsch-1925", pageReference: "pp. 43–49" }],
  },
  {
    id: "rel-4",
    sourceSlug: "ashoka-maurya",
    targetSlug: "ashoka-major-rock-edict-xiii",
    relationshipType: "authored",
    dateLabel: "c. 256 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-hultzsch-1925", pageReference: "pp. 43–49" }],
  },
  {
    id: "rel-5",
    sourceSlug: "ashoka-major-rock-edict-xiii",
    targetSlug: "kalinga-war",
    relationshipType: "commemorates",
    dateLabel: "c. 256 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-hultzsch-1925", pageReference: "p. 46" }],
  },
  {
    id: "rel-6",
    sourceSlug: "mauryan-silver-karshapana-coin",
    targetSlug: "mauryan-empire",
    relationshipType: "located_in",
    dateLabel: "c. 320–185 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-singh-2008", pageReference: "p. 355" }],
  },
  {
    id: "rel-7",
    sourceSlug: "dholavira",
    targetSlug: "indus-valley-civilization",
    relationshipType: "located_in",
    dateLabel: "c. 3000–1500 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-singh-2008", pageReference: "pp. 151–156" }],
  },
  {
    id: "rel-8",
    sourceSlug: "mohenjo-daro",
    targetSlug: "indus-valley-civilization",
    relationshipType: "located_in",
    dateLabel: "c. 2500–1900 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-possehl-2002", pageReference: "pp. 101–115" }],
  },
  {
    id: "rel-9",
    sourceSlug: "harappan-steatite-unicorn-seal",
    targetSlug: "mohenjo-daro",
    relationshipType: "discovered_at",
    dateLabel: "c. 2500–1900 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-possehl-2002", pageReference: "pp. 127–132" }],
  },
  {
    id: "rel-10",
    sourceSlug: "aryabhata",
    targetSlug: "pataliputra",
    relationshipType: "located_in",
    dateLabel: "c. 499 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-singh-2008", pageReference: "p. 542" }],
  },
  {
    id: "rel-11",
    sourceSlug: "aryabhata",
    targetSlug: "gupta-empire",
    relationshipType: "contemporaneous_with",
    dateLabel: "476–550 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-singh-2008", pageReference: "pp. 541–545" }],
  },
  {
    id: "rel-12",
    sourceSlug: "al-biruni-kitab-al-hind",
    targetSlug: "aryabhata",
    relationshipType: "influenced",
    dateLabel: "1030 CE commentary",
    certainty: "well_established",
    citations: [{ sourceId: "src-sachau-albiruni", pageReference: "Vol. I, pp. 156, 276" }],
  },
  {
    id: "rel-13",
    sourceSlug: "chola-dynasty",
    targetSlug: "thanjavur-brihadisvara",
    relationshipType: "patronized",
    dateLabel: "1003–1010 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-sastri-1955", pageReference: "pp. 694–716" }],
  },
  {
    id: "rel-14",
    sourceSlug: "chola-bronze-nataraja",
    targetSlug: "chola-dynasty",
    relationshipType: "patronized",
    dateLabel: "c. 11th century CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-sastri-1955", pageReference: "pp. 724–731" }],
  },
  {
    id: "rel-15",
    sourceSlug: "uttaramerur-sabha-inscription",
    targetSlug: "chola-dynasty",
    relationshipType: "belongs_to_dynasty",
    dateLabel: "919–921 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-epigraphia-uttaramerur", pageReference: "pp. 131–145" }],
  },
  {
    id: "rel-16",
    sourceSlug: "nur-jahan",
    targetSlug: "mughal-empire",
    relationshipType: "ruled",
    dateLabel: "1611–1627 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-eaton-2019", pageReference: "pp. 270–274" }],
  },
  {
    id: "rel-17",
    sourceSlug: "mughal-empire",
    targetSlug: "fatehpur-sikri",
    relationshipType: "patronized",
    dateLabel: "1571–1585 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-eaton-2019", pageReference: "pp. 235–242" }],
  },
  {
    id: "rel-18",
    sourceSlug: "maratha-confederacy",
    targetSlug: "raigad-fort",
    relationshipType: "located_in",
    dateLabel: "1674–1818 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-gordon-1993", pageReference: "pp. 80–91" }],
  },
  {
    id: "rel-19",
    sourceSlug: "br-ambedkar",
    targetSlug: "constitution-of-india-1950",
    relationshipType: "authored",
    dateLabel: "1947–1949 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-cad-1949", pageReference: "Vols. VII–XI" }],
  },
  {
    id: "rel-20",
    sourceSlug: "purananuru-192-kaniyan-pungundranar",
    targetSlug: "sangam-era",
    relationshipType: "authored",
    dateLabel: "c. 1st c. BCE – 3rd c. CE",
    certainty: "approximate",
    citations: [{ sourceId: "src-ramanujan-sangam", pageReference: "p. 114" }],
  },
  {
    id: "rel-21",
    sourceSlug: "magadha-mahajanapada",
    targetSlug: "mauryan-empire",
    relationshipType: "succeeded_by",
    dateLabel: "c. 322 BCE",
    certainty: "well_established",
    citations: [{ sourceId: "src-singh-2008" }],
    notes: "Nanda Magadha formed the territorial core inherited by Chandragupta Maurya.",
  },
  {
    id: "rel-22",
    sourceSlug: "pala-empire-bengal-bihar",
    targetSlug: "nalanda-mahavihara",
    relationshipType: "patronized",
    dateLabel: "c. 750–1150 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-singh-2008" }],
  },
  {
    id: "rel-23",
    sourceSlug: "cma-pala-kurkihar-akshobhya",
    targetSlug: "pala-empire-bengal-bihar",
    relationshipType: "discovered_at",
    dateLabel: "late 9th century CE",
    certainty: "approximate",
    citations: [{ sourceId: "cma-144882" }],
  },
  {
    id: "rel-24",
    sourceSlug: "cma-vikramashila-prajnaparamita-manuscript",
    targetSlug: "pala-empire-bengal-bihar",
    relationshipType: "authored",
    dateLabel: "1119 CE",
    certainty: "well_established",
    citations: [{ sourceId: "cma-117657" }],
  },
  {
    id: "rel-25",
    sourceSlug: "cma-kushan-gold-coin",
    targetSlug: "kushan-empire",
    relationshipType: "belongs_to_dynasty",
    dateLabel: "c. 106–149 CE",
    certainty: "well_established",
    citations: [{ sourceId: "cma-160964" }],
  },
  {
    id: "rel-26",
    sourceSlug: "muziris-pattanam-maritime",
    targetSlug: "sangam-era",
    relationshipType: "contemporaneous_with",
    dateLabel: "c. 1st c. BCE – 3rd c. CE",
    certainty: "approximate",
    citations: [{ sourceId: "src-ramanujan-sangam" }],
  },
  {
    id: "rel-27",
    sourceSlug: "constitution-of-india-1950",
    targetSlug: "first-general-election-1951",
    relationshipType: "preceded_by",
    dateLabel: "1950–1952 CE",
    certainty: "well_established",
    citations: [{ sourceId: "src-guha-2007" }],
  },
];

export const GLOBAL_COMPARISON_EVENTS: GlobalComparisonEvent[] = [
  {
    id: "glob-1",
    title: "Early Dynasty / Ur III & Old Kingdom Egypt",
    region: "Mesopotamia & Egypt",
    yearStart: -2600,
    yearEnd: -2000,
    displayDate: "c. 2600 – 2000 BCE",
    summary:
      "Cuneiform tablets of Ur III explicitly record sea-borne trade goods (carnelian, lapis, ivory, timber) arriving from 'Meluhha' via Dilmun.",
    subcontinentLink: "indus-valley-civilization",
  },
  {
    id: "glob-2",
    title: "Hellenistic Kingdoms & Roman Republic Expansion",
    region: "Mediterranean & West Asia",
    yearStart: -323,
    yearEnd: -150,
    displayDate: "c. 323 – 150 BCE",
    summary:
      "Seleucid diplomacy with Chandragupta Maurya and Ashoka's documented envoys to Antiochus II, Ptolemy II, Antigonus Gonatas, Magas, and Alexander.",
    subcontinentLink: "mauryan-empire",
  },
  {
    id: "glob-3",
    title: "Han Dynasty & Roman Imperial Maritime Trade",
    region: "China & Roman Mediterranean",
    yearStart: -20,
    yearEnd: 220,
    displayDate: "c. 20 BCE – 220 CE",
    summary:
      "Periplus of the Erythraean Sea records direct monsoon shipping from Roman Red Sea ports to Barygaza and Muziris while Kushan caravans connect Gandhara to Chang'an.",
    subcontinentLink: "kushan-empire",
  },
  {
    id: "glob-4",
    title: "Tang Dynasty & Srivijaya Thalassocracy",
    region: "East & Southeast Asia",
    yearStart: 618,
    yearEnd: 1050,
    displayDate: "c. 618 – 1050 CE",
    summary:
      "Pilgrim scholars (Xuanzang, Yijing) study at Nalanda; Srivijaya endows monasteries in Bihar and Nagapattinam before Chola maritime tension in 1025 CE.",
    subcontinentLink: "chola-dynasty",
  },
  {
    id: "glob-5",
    title: "Gunpowder Empires & Early Atlantic Trade",
    region: "Safavid, Ottoman, Ming & Europe",
    yearStart: 1500,
    yearEnd: 1750,
    displayDate: "1500 – 1750 CE",
    summary:
      "Mughal South Asia absorbs American and Japanese silver while exporting dyed cottons across Indian Ocean, Eurasian steppe, and European markets.",
    subcontinentLink: "mughal-empire",
  },
  {
    id: "glob-6",
    title: "Post-WWII Global Decolonization",
    region: "Asia & Africa",
    yearStart: 1945,
    yearEnd: 1965,
    displayDate: "1945 – 1965 CE",
    summary:
      "1947 Partition and the 1950 Indian constitutional republic mark an early landmark in postwar Afro-Asian decolonization.",
    subcontinentLink: "constitution-of-india-1950",
  },
];

export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    id: "art-story-1",
    slug: "how-monsoon-winds-shaped-indian-ocean-cities",
    articleType: "story",
    title: "Monsoon Highways: How Seasonal Winds Built Maritime Cities from Lothal to Muziris and Nagapattinam",
    subtitle: "Reading coastal archaeology, Roman ship logs, and Tamil Sangam verse alongside sea-lane cartography.",
    standfirst:
      "Long before steamships, Indian Ocean sailors transformed predictable southwest and northeast monsoon reversals into an interconnected transregional marketplace.",
    author: "ITIHASA Maritime Editorial Collective",
    publishedAt: "2026-11-25",
    readingTimeMinutes: 9,
    topics: ["Maritime history", "Trade and commerce", "Urbanization"],
    regions: ["western_gujarat_rajasthan", "southern_peninsula", "maritime_islands"],
    linkedEntitySlugs: [
      "indus-valley-civilization",
      "dholavira",
      "sangam-era",
      "satavahana-dynasty",
      "chola-dynasty",
      "coromandel-kalamkari-chintz-textile",
    ],
    sections: [
      {
        id: "sec-1",
        heading: "Bronze Age Harbours: Meluhha and the Gulf",
        body: [
          "Along the Makran, Sindh, and Kutch littoral, Bronze Age settlements such as Lothal, Sutkagen-dor, and Dholavira anchored coastal craft carrying etched carnelian beads, ivory inlays, and hardwood toward Oman (Magan) and Mesopotamia.",
          "Mesopotamian cuneiform dock receipts refer to cargo arriving from 'Meluhha', corroborated by Harappan square stamp seals and cubical weights discovered at Persian Gulf entrepots.",
        ],
        linkedSlugs: ["indus-valley-civilization", "harappan-steatite-unicorn-seal"],
        mapFocus: {
          year: -2200,
          center: [69.2, 22.8],
          zoom: 4.5,
          caption: "Harappan coastal network connecting Kutch and the Indus delta toward the Persian Gulf.",
        },
      },
      {
        id: "sec-2",
        heading: "The Periplus, Muziris, and Pepper-Gold Exchange",
        body: [
          "By the 1st century CE, an anonymous Greek-speaking Egyptian merchant authored the Periplus of the Erythraean Sea, detailing port logistics from Barygaza (Bharuch) on the Narmada down to Muziris (Pattanam) on the Malabar Coast.",
          "Excavations at Pattanam in Kerala and Arikamedu near Puducherry confirm dense deposits of Mediterranean amphorae, Roman gold aurei hoards, and local black-and-red ware alongside Sangam Tamil poetry describing Yavana vessels returning laden with black pepper.",
        ],
        quote: {
          text: "The thriving port of Muziris, where the large ships of the Yavanas arrive bearing gold and return laden with pepper.",
          attribution: "Adapted scholarly paraphrase of Akananuru 149 (Sangam Corpus)",
        },
        linkedSlugs: ["sangam-era", "satavahana-dynasty"],
        mapFocus: {
          year: 100,
          center: [76.2, 11.5],
          zoom: 4.8,
          caption: "1st-century CE Malabar and Coromandel maritime nodes during the Sangam & Satavahana era.",
        },
      },
      {
        id: "sec-3",
        heading: "Chola Guilds & Textile Currents",
        body: [
          "A millennium later, merchant corporations such as the Ainnurruvar ('Five Hundred Lords of Ayyavole') and Manigramam erected Tamil inscriptions in Sumatra and Pagan while Coromandel workshops exported mordant-dyed chintz textiles across Southeast Asia and Europe.",
        ],
        linkedSlugs: ["chola-dynasty", "coromandel-kalamkari-chintz-textile"],
        comparisonPlate: {
          title: "Continuity Across Two Maritime Epochs",
          leftLabel: "1st Century CE (Muziris & Arikamedu)",
          leftDetail: "Monsoon pepper, gemstones, Mediterranean wine amphorae, Tamil-Brahmi merchant sherds.",
          rightLabel: "11th–17th Century CE (Nagapattinam & Masulipatnam)",
          rightDetail: "Merchant guild charters, Srivijaya diplomatic endowments, colorfast mordant-dyed cotton chintz.",
        },
      },
    ],
    citations: [
      { sourceId: "src-singh-2008", pageReference: "pp. 162–165, 400–416" },
      { sourceId: "src-subrahmanyam-1990", pageReference: "pp. 91–138" },
    ],
  },
  {
    id: "art-story-2",
    slug: "stone-and-ink-voices-from-ashoka-to-uttaramerur",
    articleType: "essay",
    title: "Voices in Stone and Palm Leaf: How Epigraphy Rewrote Indian Political History",
    subtitle: "From James Prinsep's 1837 Brahmi key to Chola village assembly charters and Ahom Buranjis.",
    standfirst:
      "Unlike imperial chronicles written centuries after the events they describe, contemporary stone and copper-plate inscriptions preserve the exact institutional language of donors, kings, guilds, and village councils.",
    author: "ITIHASA Epigraphy Desk",
    publishedAt: "2026-12-01",
    readingTimeMinutes: 7,
    topics: ["Languages and scripts", "Law and governance", "Historiography"],
    regions: ["gangetic_plain", "southern_peninsula", "northeast_india"],
    linkedEntitySlugs: [
      "ashoka-major-rock-edict-xiii",
      "uttaramerur-sabha-inscription",
      "ahom-kingdom",
      "ashoka-maurya",
    ],
    sections: [
      {
        id: "epi-1",
        heading: "Why Epigraphy Counters Dynastic Mythmaking",
        body: [
          "Epigraphy provides contemporary dated checkpoints. When Ashoka carved his edicts in local Prakrits, Greek, and Aramaic, he left direct records of royal administration without later editorial embellishment.",
          "Similarly, Chola temple walls and Ahom Buranjis record taxes, irrigation disputes, water reservoirs, and treaties—revealing women donors, merchants, and artisan guilds invisible in purely royal chronicles.",
        ],
        linkedSlugs: ["ashoka-major-rock-edict-xiii", "uttaramerur-sabha-inscription"],
      },
    ],
    citations: [
      { sourceId: "src-hultzsch-1925", pageReference: "pp. i–xxviii" },
      { sourceId: "src-epigraphia-uttaramerur", pageReference: "pp. 131–145" },
    ],
  },
  // HISTORIANS DEBATES & HISTORIOGRAPHY
  {
    id: "art-debate-1",
    slug: "indus-civilization-decline-and-continuity",
    articleType: "debate",
    title: "Why Did Mature Harappan Cities De-Urbanize Around 1900 BCE?",
    subtitle: "Evaluating climate-hydrology models, urban trade contraction, and the refutation of the single-invasion thesis.",
    standfirst:
      "Archaeological stratigraphy over the past century decisively overturned early 20th-century 'Aryan massacre' narratives in favor of multi-causal ecological, hydrological, and economic explanations.",
    author: "Historiography & Archaeology Editorial Panel",
    publishedAt: "2026-12-02",
    readingTimeMinutes: 8,
    topics: ["Historiography", "Environment", "Urbanization"],
    regions: ["indus_northwest", "western_gujarat_rajasthan"],
    linkedEntitySlugs: ["indus-valley-civilization", "mohenjo-daro", "dholavira"],
    sections: [
      {
        id: "deb-1",
        heading: "From Wheeler's Citadel Theory to Stratified Bioarchaeology",
        body: [
          "In the 1940s, Mortimer Wheeler suggested unburied skeletons in Mohenjo-daro's upper levels testified to a sudden military sack. Subsequent stratigraphic reanalysis by George Dales and Kenneth Kennedy proved those burials belonged to distinct stratigraphic phases lacking widespread weapon trauma or burnt destruction layers.",
          "Contemporary research points toward a convergence of shifting river systems (particularly drying along segments of the Ghaggar-Hakra paleochannel), weaker monsoon regimes around 4.2 ka BP, and disruption of Mesopotamian long-distance exchange—leading populations to shift toward smaller agrarian villages in Haryana, western Uttar Pradesh, and Gujarat.",
        ],
      },
    ],
    citations: [
      { sourceId: "src-possehl-2002", pageReference: "pp. 237–245" },
      { sourceId: "src-singh-2008", pageReference: "pp. 176–182" },
    ],
    consensusSpectrum: {
      consensusSummary:
        "Overwhelming archaeological consensus rejects a sudden empire-wide military invasion and instead recognizes gradual regional de-urbanization driven by hydrological shifts, climate aridity, and trade contraction.",
      positions: [
        {
          label: "Multi-Causal Hydrological & Climate Shift Model",
          status: "consensus",
          summary:
            "Weakening Indian Summer Monsoon (~2200–1900 BCE), river avulsions, and declining Mesopotamian trade reduced urban grain surpluses, shifting populations eastward and southward.",
          evidenceBase: "Speleothem/lake sediment records, fluvial geomorphology, Late Harappan settlement surveys in Haryana/Gujarat.",
        },
        {
          label: "Civic Infrastructure Breakdown & Epidemic Stress",
          status: "supported_hypothesis",
          summary:
            "Bioarchaeological markers in late Mohenjo-daro levels show rising infectious stress alongside crowded unplanned housing inside declining neighborhoods.",
          evidenceBase: "Human osteological studies (Gwen Robbins Schug et al.) and late DK-G architectural modifications.",
        },
        {
          label: "Single Violent Invasion ('Aryan Massacre') Hypothesis",
          status: "contested",
          summary:
            "Proposed mid-20th century by Wheeler; now overwhelmingly rejected because skeletons belong to different layers without defensive burn strata.",
          evidenceBase: "Stratigraphic reassessment by Dales (1964) and Kennedy (1984).",
        },
      ],
      evidenceGaps: [
        "Lack of deciphered Harappan administrative texts prevents observing internal civic conflict or migration policy directly.",
        "Uneven radiocarbon calibration density across Sindh compared to recent Gujarat and Haryana excavations.",
      ],
    },
  },
  {
    id: "art-debate-2",
    slug: "nature-of-early-medieval-indian-state",
    articleType: "debate",
    title: "Feudalism, Segmentary State, or Integrative Polity? Debating Early Medieval Kingdoms",
    subtitle: "Comparing R. S. Sharma, Burton Stein, and B. D. Chattopadhyaya on how regional Indian polities functioned (c. 600–1300 CE).",
    standfirst:
      "How did kingdoms like the Palas, Rashtrakutas, and Cholas govern vast agrarian plains without modern standing bureaucracies? Three major historiographical frameworks offer distinct lenses.",
    author: "Historiography Editorial Panel",
    publishedAt: "2026-12-04",
    readingTimeMinutes: 7,
    topics: ["Historiography", "Law and governance", "Economics and trade"],
    regions: ["gangetic_plain", "deccan", "southern_peninsula", "eastern_bengal_odisha"],
    linkedEntitySlugs: ["chola-dynasty", "gupta-empire", "uttaramerur-sabha-inscription"],
    sections: [
      {
        id: "deb-2-1",
        heading: "Three Competing Models in Indian Historiography",
        body: [
          "During the 1960s–1980s, R. S. Sharma's 'Indian Feudalism' thesis argued that post-Gupta royal land grants (brahmadeya) ceded fiscal and judicial authority to intermediaries, fragmenting central power and depressing urban commerce.",
          "Burton Stein alternatively proposed the 'Segmentary State' for Chola South India, arguing real fiscal authority stayed localized within nadu assemblies while the monarch exercised ritual sovereignty at the center. In response, B. D. Chattopadhyaya, Hermann Kulke, and Noboru Karashima developed the 'Integrative Polity' model—demonstrating how state formation expanded organically through agrarian reclamation, temple networks, and guild integration.",
        ],
      },
    ],
    citations: [
      { sourceId: "src-singh-2008", pageReference: "pp. 546–592" },
      { sourceId: "src-sastri-1955", pageReference: "pp. 446–518" },
    ],
    consensusSpectrum: {
      consensusSummary:
        "Most contemporary historians avoid rigid European-feudal analogies and treat early medieval India as regionally diverse—integrating local assemblies, temples, and mercantile guilds rather than collapsing uniformly into stagnation.",
      positions: [
        {
          label: "Integrative / Processual State Formation",
          status: "consensus",
          summary:
            "Emphasizes active agrarian expansion, integration of forest/tribal lineages, and monetization variations rather than uniform urban decay.",
          evidenceBase: "Regional copper-plate spatial mapping in Odisha, Bengal, Rajasthan, and Tamil Nadu.",
        },
        {
          label: "Indian Feudalism Thesis (R. S. Sharma)",
          status: "supported_hypothesis",
          summary:
            "Highlights genuine decentralization of fiscal immunities via land grants and emergence of samanta vassal hierarchies.",
          evidenceBase: "Gupta/Pala/Vakataka copper-plate immunity clauses (parihara).",
        },
        {
          label: "Segmentary State Model (Burton Stein)",
          status: "contested",
          summary:
            "Distinguishes ritual sovereignty from localized political power; critiqued by Chola epigraphists for underestimating Rajaraja I's revenue surveys.",
          evidenceBase: "Thanjavur and Gangaikondacholapuram revenue officer titles.",
        },
      ],
      evidenceGaps: [
        "Survival bias: durable copper-plate land grants survive disproportionately compared to perishable palm-leaf merchant ledgers.",
      ],
    },
  },
];

export const EXHIBITIONS: ExhibitionRecord[] = [
  {
    id: "exh-1",
    slug: "inscribed-sovereignty-and-civic-craft",
    title: "Inscribed Authority & Civic Craft: Four Millennia in Four Objects",
    subtitle: "A curated digital museum exhibition tracing administration, trade, ritual art, and global cotton networks.",
    curatorNote:
      "Rather than organizing artifacts chronologically inside isolated glass cases, this exhibition places a Harappan seal, a Mauryan silver punch-marked coin, a Chola festival bronze, and an 18th-century Coromandel cotton palampore into dialogue.",
    periodLabel: "c. 2500 BCE – 1780 CE",
    objectSlugs: [
      "harappan-steatite-unicorn-seal",
      "mauryan-silver-karshapana-coin",
      "chola-bronze-nataraja",
      "coromandel-kalamkari-chintz-textile",
    ],
    chapters: [
      {
        title: "Chapter I: Sealing Goods at Mohenjo-daro",
        narrative:
          "Long before coins existed, baked steatite stamp seals pressed into wet clay secured storerooms and trade shipments linking the Indus to Oman and Mesopotamia.",
        objectSlug: "harappan-steatite-unicorn-seal",
        placeSlug: "mohenjo-daro",
      },
      {
        title: "Chapter II: Counting Silver Across the Uttarapatha",
        narrative:
          "Clipped to a strict 32-ratti weight standard, five-punch imperial karshapanas lubricated caravan and river commerce from Takshashila through Pataliputra.",
        objectSlug: "mauryan-silver-karshapana-coin",
        placeSlug: "pataliputra",
      },
      {
        title: "Chapter III: Kinetic Bronze in the Kaveri Delta",
        narrative:
          "Lost-wax bronze casting transformed sacred iconometry and metallurgical craft into portable civic processional art across Chola temples.",
        objectSlug: "chola-bronze-nataraja",
        placeSlug: "thanjavur-brihadisvara",
      },
      {
        title: "Chapter IV: Indigo, Mordants & the Indian Ocean World",
        narrative:
          "Hand-painted kalamkari chintz anchored Coromandel weavers at the heart of global early modern textile demand.",
        objectSlug: "coromandel-kalamkari-chintz-textile",
      },
    ],
  },
];

export const COLLECTIONS: CollectionRecord[] = [
  {
    id: "col-epigraphy",
    slug: "subcontinental-epigraphic-charters",
    title: "Subcontinental Epigraphic Charters & Constitutions",
    description:
      "Primary stone inscriptions and constitutional texts spanning Mauryan Prakrit edicts, Chola local assembly rules, and modern democratic charters.",
    collectionType: "archive",
    curator: "ITIHASA Epigraphy Desk",
    entitySlugs: [
      "ashoka-major-rock-edict-xiii",
      "uttaramerur-sabha-inscription",
      "constitution-of-india-1950",
    ],
    visibility: "public",
  },
  {
    id: "col-museum-highlights",
    slug: "material-culture-across-four-eras",
    title: "Material Culture Across Four Eras",
    description:
      "Representative museum holdings spanning Harappan seals, Mauryan coinage, Chola metallurgy, and Coromandel textiles.",
    collectionType: "museum",
    curator: "ITIHASA Curatorial Team",
    entitySlugs: [
      "harappan-steatite-unicorn-seal",
      "mauryan-silver-karshapana-coin",
      "chola-bronze-nataraja",
      "coromandel-kalamkari-chintz-textile",
    ],
    visibility: "public",
  },
  {
    id: "col-women-and-reform",
    slug: "women-sovereignty-and-social-transformation",
    title: "Women, Sovereignty & Social Transformation",
    description:
      "Tracing women's agency across royal decrees, Sultanate coinage, Satavahana inscriptions, and anti-caste educational reform.",
    collectionType: "educational",
    curator: "Social & Gender History Desk",
    entitySlugs: ["razia-sultana", "nur-jahan", "savitribai-phule", "satavahana-dynasty"],
    visibility: "public",
  },
];

export const EDUCATION_MODULES: EducationModule[] = [
  {
    id: "edu-1",
    slug: "reading-primary-inscriptions-critically",
    title: "Pathway I: Reading Primary Inscriptions Critically",
    level: "Introductory",
    estimatedMinutes: 35,
    summary:
      "Learn how historians extract chronology, geographic networks, and administrative limits from royal edicts and village temple inscriptions without anachronism.",
    entitySlugs: [
      "ashoka-major-rock-edict-xiii",
      "uttaramerur-sabha-inscription",
      "ashoka-maurya",
      "chola-dynasty",
    ],
    sourceExercise: {
      documentSlug: "ashoka-major-rock-edict-xiii",
      prompt:
        "Examine Ashoka's Major Rock Edict XIII alongside the geographic distribution of edicts: why did Ashoka omit Rock Edict XIII at Dhauli and Jaugada inside Kalinga itself?",
      guidingQuestions: [
        "Who was the intended local audience of the Dhauli and Jaugada rock carvings?",
        "How does comparing Rock Edict XIII (frontier sites) with Separate Edict I (Kalinga sites) alter our view of Mauryan diplomacy?",
        "What modern assumptions must we avoid when translating 'Dhamma'?",
      ],
      modelCommentary:
        "Omitting vivid descriptions of the Kalinga conquest's 100,000 casualties inside Kalinga itself while substituting instructions for impartial judicial governance reveals pragmatic imperial statecraft aimed at stabilizing a newly annexed province.",
    },
    quizQuestions: [
      {
        id: "q1",
        question:
          "How do historians fix the reign of Ashoka Maurya independently of later literary chronicles?",
        options: [
          "By radiocarbon dating of burnt timber at Pataliputra alone",
          "By synchronizing five contemporary Hellenistic kings named in Major Rock Edict XIII",
          "By relying exclusively on medieval Puranic king lists",
          "By coin portraits minted in gold by Ashoka",
        ],
        correctIndex: 1,
        explanation:
          "Major Rock Edict XIII names Antiochus II, Ptolemy II, Antigonus Gonatas, Magas, and Alexander—anchoring Ashoka's mid-3rd-century BCE chronology.",
        sourceSlug: "ashoka-major-rock-edict-xiii",
      },
      {
        id: "q2",
        question:
          "What qualification must historians note when discussing the 921 CE Uttaramerur kudavolai assembly?",
        options: [
          "It granted universal adult franchise regardless of caste or land ownership",
          "It functioned inside a brahmadeya settlement with strict land, age, and Vedic learning requirements alongside strict anti-corruption rules",
          "It operated under British colonial municipal regulations",
          "No written rules survive on stone walls",
        ],
        correctIndex: 1,
        explanation:
          "Uttaramerur documents rigorous procedural accountability and term limits, while restricting eligibility to qualified property-holding brahmadeya residents.",
        sourceSlug: "uttaramerur-sabha-inscription",
      },
    ],
    flashcards: [
      {
        term: "Epigraphy",
        nativeScript: "अभिलेखशास्त्र",
        definition: "The study and interpretation of inscriptions engraved on stone, metal plates, pillars, or seals.",
        period: "All historical eras",
      },
      {
        term: "Kudavolai",
        nativeScript: "குடவோலை",
        definition: "Palm-leaf ballot system drawn from an earthen pot to select village sabha committee members in Chola-era Uttaramerur.",
        period: "10th century CE",
      },
      {
        term: "Karshapana",
        nativeScript: "कार्षापण",
        definition: "Standardized 32-ratti (~3.4g) silver punch-marked coin circulating widely across Magadhan and Mauryan trade corridors.",
        period: "c. 5th–2nd century BCE",
      },
      {
        term: "Buranji",
        nativeScript: "বুৰঞ্জী",
        definition: "Secular historical prose chronicles compiled continuously by the Ahom court in Tai-Ahom and Assamese.",
        period: "13th–19th century CE",
      },
    ],
    readingList: [
      "Hultzsch, Eugen. Corpus Inscriptionum Indicarum Vol. I (1925)",
      "Singh, Upinder. A History of Ancient and Early Medieval India (2008)",
      "Nilakanta Sastri, K. A. The Colas (1955)",
    ],
  },
  {
    id: "edu-2",
    slug: "urban-ecosystems-and-global-connections",
    title: "Pathway II: Bronze Age Urbanism to Early Modern Oceanic Trade",
    level: "Intermediate",
    estimatedMinutes: 40,
    summary:
      "Compare hydraulic civic design in Dholavira and Mohenjo-daro with Coromandel textile exports and scientific exchange in Aryabhata and Al-Biruni.",
    entitySlugs: [
      "indus-valley-civilization",
      "dholavira",
      "aryabhata",
      "al-biruni-kitab-al-hind",
      "coromandel-kalamkari-chintz-textile",
    ],
    sourceExercise: {
      documentSlug: "al-biruni-kitab-al-hind",
      prompt:
        "Analyze Al-Biruni's methodological preface in Kitab al-Hind (1030 CE): what intellectual strengths and geographical constraints shaped his account of Indian mathematics and religion?",
      guidingQuestions: [
        "How does Al-Biruni distinguish direct Sanskrit textual evidence from secondhand hearsay?",
        "Which regions of the subcontinent were inaccessible to him in the early 11th century?",
      ],
      modelCommentary:
        "Al-Biruni intentionally avoided polemic and studied primary Sanskrit treatises like Brahmasphutasiddhanta, yet candidly acknowledged that political hostility confined him largely to Punjab and northwestern archives.",
    },
    quizQuestions: [
      {
        id: "q3",
        question:
          "Which archaeological innovation sets Dholavira apart within the Mature Harappan urban world?",
        options: [
          "Exclusive use of unfired clay bricks without stonework",
          "Dressed sandstone/limestone architecture with cascading rock-cut rainwater reservoirs occupying ~1/3 of the fortified area",
          "Absence of civic fortifications",
          "Iron-framed multi-story granaries",
        ],
        correctIndex: 1,
        explanation:
          "Situated in arid Kutch, Dholavira engineered stone-lined reservoirs fed by seasonal check-dams across the Manhar and Mansar streams.",
        sourceSlug: "dholavira",
      },
    ],
    flashcards: [
      {
        term: "Meluhha",
        definition: "Mesopotamian cuneiform geographic name widely linked by archaeologists to the Indus civilization's maritime trade sphere.",
        period: "c. 2500–1900 BCE",
      },
      {
        term: "Kuttaka",
        nativeScript: "कुट्टक",
        definition: "Aryabhata's 'pulverizer' algorithm solving linear Diophantine (indeterminate) equations in astronomy and calendar computation.",
        period: "499 CE",
      },
      {
        term: "Zabt / Dahsala",
        definition: "Mughal agrarian land measurement and ten-year average crop yield revenue system institutionalized under Akbar and Todar Mal.",
        period: "Late 16th century CE",
      },
    ],
    readingList: [
      "Possehl, Gregory. The Indus Civilization: A Contemporary Perspective (2002)",
      "Subrahmanyam, Sanjay. The Political Economy of Commerce (1990)",
      "Al-Biruni (trans. Sachau). Alberuni's India (1888)",
    ],
  },
];

export const CULTURE_TOPICS_CATALOG = [
  { slug: "religion-and-spirituality", title: "Religion & Spirituality", domain: "Belief & Practice", summary: "Vedic, Shramana (Buddhist, Jain, Ajivika), Shaiva-Vaishnava-Shakta Bhakti, Indo-Islamic Sufism, Sikhism, and indigenous traditions." },
  { slug: "philosophy", title: "Philosophy", domain: "Intellectual Traditions", summary: "Upanishads, Carvaka materialism, Nyaya logic, Samkhya-Yoga, Madhyamaka, Advaita/Dvaita Vedanta, and modern social philosophy." },
  { slug: "mathematics", title: "Mathematics", domain: "Exact Sciences", summary: "Shulba Sutra geometry, decimal positional place-value, zero, Aryabhata's kuttaka, Brahmagupta's negative numbers, and Kerala Madhava series." },
  { slug: "astronomy", title: "Astronomy", domain: "Exact Sciences", summary: "Siddhantic planetary models, diurnal rotation, eclipse geometry, Jai Singh's masonry Yantra Mandirs, and Indo-Persian zij tables." },
  { slug: "medicine", title: "Medicine", domain: "Sciences & Healing", summary: "Caraka and Sushruta Samhitas, Unani tibb synthesis, botanical pharmacopoeias, surgical instruments, and colonial public-health history." },
  { slug: "science-and-technology", title: "Science & Technology", domain: "Material Innovation", summary: "Harappan hydraulic engineering, Wootz crucible steel, Delhi iron pillar corrosion resistance, zinc distillation at Zawar, and modern labs." },
  { slug: "architecture", title: "Architecture", domain: "Built Heritage", summary: "Stupas, rock-cut viharas, Nagara-Vesara-Dravida temples, Sultanate-Mughal arches and gardens, stepwells (vav/baori), and hill forts." },
  { slug: "art-and-sculpture", title: "Art & Sculpture", domain: "Visual Culture", summary: "Bhimbetka ochre art, Gandhara-Mathura stone, Ajanta tempera murals, Chola bronzes, Deccan/Mughal/Pahari miniatures, and Bengal School." },
  { slug: "music-and-dance", title: "Music & Dance", domain: "Performing Arts", summary: "Natyashastra aesthetics, Hindustani and Carnatic raga-tala lineages, Satriya, Bharatanatyam, Kathak, Odissi, and folk oral genres." },
  { slug: "literature-and-poetry", title: "Literature & Poetry", domain: "Textual Heritage", summary: "Sanskrit kavya, Sangam Tamil, Pali/Prakrit gathas, Bhakti-Sufi dohars and vachanas, Persian masnavis, Urdu ghazal, and modern novels." },
  { slug: "languages-and-scripts", title: "Languages & Scripts", domain: "Linguistic Diversity", summary: "Indus signs, Brahmi, Kharosthi, Siddham, Sharada, Grantha, Modi, Devanagari, Dravidian/Tibeto-Burman/Austroasiatic families, and Nastaliq." },
  { slug: "food-history", title: "Food History", domain: "Material & Everyday Life", summary: "Harappan barley-millet diets, spice trade, Mughal-Awadhi kitchens, Columbian exchange crops (chili, potato, tomato), and regional cuisines." },
  { slug: "clothing-and-textiles", title: "Clothing & Textiles", domain: "Craft & Commerce", summary: "Dhaka muslin, Coromandel chintz, Patola double ikat, Banarasi brocades, Naga handlooms, and khadi anti-colonial politics." },
  { slug: "agriculture", title: "Agriculture", domain: "Ecology & Economy", summary: "Mehrgarh barley, Gangetic wet-rice transplanting, Chola/Kallanai tank irrigation, zabt land surveys, and agrarian famines." },
  { slug: "trade-and-commerce", title: "Trade & Commerce", domain: "Economic History", summary: "Shreni craft guilds, punch-marked silver coinage, hundi promissory notes, Banjaras, oceanic ports, and global textile balance of payments." },
  { slug: "education", title: "Education", domain: "Institutions & Pedagogy", summary: "Takshashila acharya households, Nalanda and Vikramashila mahaviharas, madrasas, pathshalas, Savitribai Phule's schools, and universities." },
  { slug: "law-and-governance", title: "Law & Governance", domain: "State & Civic Institutions", summary: "Gana-sangha republics, Dharmashastra commentaries, Chola sabha charters, Mughal mansabdari, and India's 1950 Constitution." },
  { slug: "social-institutions", title: "Social Institutions", domain: "Society & Community", summary: "Kinship lineages, monastic sanghas, temple economy networks, artisanal karkhanas, panchayats, and civic associations." },
  { slug: "caste-and-class", title: "Caste & Class", domain: "Social Stratification", summary: "Historical evolution of varna and jati, Bhakti/anti-caste critiques (Basava, Kabir, Ravidas, Phule, Ambedkar), and labor histories." },
  { slug: "gender-and-womens-history", title: "Gender & Women's History", domain: "Social History", summary: "Therigatha nuns, Satavahana/Ikshvaku queens, Akka Mahadevi, Razia Sultana, Nur Jahan, Savitribai Phule, and women in freedom struggles." },
  { slug: "tribal-and-indigenous-history", title: "Tribal & Indigenous History", domain: "Regional & Forest Histories", summary: "Atavika forest polities, Gondwana kingdoms, Bhil, Santhal Hul (1855), Birsa Munda Ulgulan, and Northeast autonomous traditions." },
  { slug: "maritime-history", title: "Maritime History", domain: "Oceanic World", summary: "Harappan coastal craft, Malabar pepper ports, Chola Bay of Bengal navies, Maratha coastal fleets (Kanhoji Angre), and lascar sailors." },
  { slug: "environmental-history", title: "Environmental History", domain: "Ecology & Climate", summary: "Holocene monsoon shifts, Ashokan wildlife edicts, forest clearance frontiers, colonial forestry acts, and Himalayan watersheds." },
  { slug: "everyday-life", title: "Everyday Life", domain: "Social History", summary: "Weights, terracotta toys, domestic wells, village tanks, stepwell travelers, and urban bazaar sociability across eras." },
];

export const INDIA_AND_THE_WORLD_REGIONS = [
  { slug: "ancient-greece", region: "Ancient Greece & Hellenistic World", period: "c. 500 BCE – 100 CE", summary: "Achaemenid-Greek contacts, Alexander's Indus campaign, Megasthenes in Pataliputra, Ashoka's RE XIII envoys, and Indo-Greek bilingual coinage.", linkedSlugs: ["mauryan-empire", "takshashila-taxila", "ashoka-major-rock-edict-xiii"] },
  { slug: "roman-empire", region: "Roman Empire", period: "c. 1st c. BCE – 4th c. CE", summary: "Red Sea monsoon trade via Berenike and Muziris documented in the Periplus; Mediterranean amphorae, gold aurei hoards, and Indian ivory figurines at Pompeii.", linkedSlugs: ["sangam-era", "satavahana-dynasty"] },
  { slug: "persia", region: "Persia (Achaemenid, Sasanian, Safavid)", period: "c. 520 BCE – 18th c. CE", summary: "Kharosthi administrative scripts, Gandharan satrapies, chess (chaturanga-shatranj), Persianate court idioms, and Safavid-Mughal artistic dialogue.", linkedSlugs: ["takshashila-taxila", "mughal-empire", "nur-jahan"] },
  { slug: "mesopotamia", region: "Mesopotamia", period: "c. 2600 – 1800 BCE", summary: "Sea-borne commerce connecting Harappan 'Meluhha' ports with Ur and Akkad via Dilmun, sharing etched carnelian beads and Indus weights.", linkedSlugs: ["indus-valley-civilization", "harappan-steatite-unicorn-seal"] },
  { slug: "central-asia", region: "Central Asia", period: "c. 200 BCE – 18th c. CE", summary: "Kushan trans-Pamir synthesis, Gandhari Dhammapada manuscripts along the Tarim Basin, Sogdian merchants, and Timurid-Mughal heritage.", linkedSlugs: ["kushan-empire", "al-biruni-kitab-al-hind"] },
  { slug: "china", region: "China", period: "c. 1st – 15th c. CE", summary: "Buddhist translation bureaus (Kumarajiva), pilgrims Faxian, Xuanzang, and Yijing at Nalanda, Song-Chola diplomatic missions, and Ming Zheng He voyages to Calicut.", linkedSlugs: ["nalanda-mahavihara", "chola-dynasty"] },
  { slug: "tibet", region: "Tibet", period: "c. 7th – 16th c. CE", summary: "Tibetan script derived from Indic Gupta/Siddham models, Shantarakshita and Atisha Dipankara from Bengal/Nalanda, and preservation of lost Sanskrit treatises in Tengyur/Kangyur.", linkedSlugs: ["nalanda-mahavihara"] },
  { slug: "japan", region: "Japan", period: "c. 6th – 20th c. CE", summary: "Bodhisena officiating at Todai-ji (Nara, 752 CE), preservation of Siddham calligraphy in Shingon temples, and 20th-century Tagore-Okakura artistic exchanges.", linkedSlugs: ["nalanda-mahavihara"] },
  { slug: "southeast-asia", region: "Southeast Asia", period: "c. 2nd – 17th c. CE", summary: "Early Pallava/Grantha inscriptions in Champa and Java, Nalanda Srivijaya endowments, Chola maritime expeditions, and Coromandel textile imports.", linkedSlugs: ["chola-dynasty", "nalanda-mahavihara", "coromandel-kalamkari-chintz-textile"] },
  { slug: "arabian-peninsula", region: "Arabian Peninsula", period: "c. 1st – 18th c. CE", summary: "Dhow maritime links across Gujarat, Konkan, and Malabar, Sindhi numerals and astronomical translations (Siddhanta / Sindhind) in Baghdad, and spice commerce.", linkedSlugs: ["aryabhata", "al-biruni-kitab-al-hind"] },
  { slug: "east-africa", region: "East Africa", period: "c. 1st – 19th c. CE", summary: "Swahili coast beads and Gujarat-Cambay textile trade, Ethiopian Habshi/Siddi generals and rulers in the Deccan (Malik Ambar in Ahmadnagar), and monsoon diaspora.", linkedSlugs: ["coromandel-kalamkari-chintz-textile", "maratha-confederacy"] },
  { slug: "europe", region: "Europe", period: "c. 15th – 20th c. CE", summary: "Portuguese, Dutch, French, and British trading companies, botanical gardens, print/philological exchanges, anti-colonial networks, and independence.", linkedSlugs: ["coromandel-kalamkari-chintz-textile", "dandi-salt-march-1930"] },
];
