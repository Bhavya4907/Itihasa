export interface WorldCorridorMetadata {
  slug: string;
  commodities: string[];
  portsAndHubs: Array<{ label: string; slug?: string }>;
  primaryAccounts: Array<{ label: string; slug?: string }>;
  connectedRouteIds: string[];
  atlasYear: number;
  diplomaticNote: string;
}

export const WORLD_CORRIDOR_DETAILS: Record<string, WorldCorridorMetadata> = {
  "ancient-greece": {
    slug: "ancient-greece",
    commodities: ["Attic & Indo-Greek silver tetradrachms", "Ebony, ivory & peacock diplomacy", "Philosophical treatises & bilingual edicts"],
    portsAndHubs: [
      { label: "Takshashila (Taxila)", slug: "takshashila-taxila" },
      { label: "Pataliputra", slug: "pataliputra" },
      { label: "Kandahar / Alexandria in Arachosia" },
    ],
    primaryAccounts: [
      { label: "Ashoka's Major Rock Edict XIII (naming Antiochus, Ptolemy & Antigonus)", slug: "ashoka-major-rock-edict-xiii" },
      { label: "Megasthenes' Indika (preserved in Strabo & Arrian fragments)" },
    ],
    connectedRouteIds: ["route-uttarapatha"],
    atlasYear: -256,
    diplomaticNote:
      "Bilingual Greek–Aramaic inscriptions at Kandahar and Rock Edict XIII record formal Mauryan–Hellenistic royal embassies across Syria, Egypt, Macedonia, and Cyrene.",
  },
  "roman-empire": {
    slug: "roman-empire",
    commodities: ["Black pepper (yavanapriya)", "Malabar malabathrum cinnamon & ivory", "Mediterranean terracotta amphorae, glass & gold aurei", "Beryl gemstones"],
    portsAndHubs: [
      { label: "Pattanam (Muziris region)", slug: "pattanam-muziris" },
      { label: "Arikamedu (Poduke)", slug: "arikamedu" },
      { label: "Naneghat Konkan Trade Pass", slug: "nanaghat-pass-inscription" },
    ],
    primaryAccounts: [
      { label: "Periplus of the Erythraean Sea (1st century CE shipping manual)" },
      { label: "Akananuru 149 (Sangam Yavana wine/pepper exchange)", slug: "sangam-era" },
    ],
    connectedRouteIds: ["route-indian-ocean-monsoon", "route-dakshinapatha"],
    atlasYear: 100,
    diplomaticNote:
      "Southwest monsoon navigation enabled annual voyages between Red Sea ports (Berenike/Myos Hormos) and Muziris, corroborated by Sangam Tamil verse and Mediterranean ware.",
  },
  persia: {
    slug: "persia",
    commodities: ["Carpets & miniature manuscripts", "Lapis lazuli & turquoise pigment", "Cavalry steeds & silver punch/imperial coinage", "Chaturanga/Shatranj board games"],
    portsAndHubs: [
      { label: "Lahore Royal Citadel", slug: "lahore-urban-citadel" },
      { label: "Banbhore / Debal Port", slug: "bhambore-debal-port" },
      { label: "Takshashila (Gandhara Satrapy)", slug: "takshashila-taxila" },
    ],
    primaryAccounts: [
      { label: "Al-Biruni's Kitab al-Hind (11th c.)", slug: "al-biruni-kitab-al-hind" },
      { label: "Abu'l-Fazl's Ain-i-Akbari & Persian court chronicles", slug: "mughal-empire" },
    ],
    connectedRouteIds: ["route-uttarapatha"],
    atlasYear: 1600,
    diplomaticNote:
      "From Achaemenid Kharosthi Chancery origins in Gandhara to Mughal-Safavid painter exchanges, Persian served across centuries as an administrative and literary bridge.",
  },
  mesopotamia: {
    slug: "mesopotamia",
    commodities: ["Etched carnelian beads", "Lothal & Harappan steatite seals", "Teak timber & copper", "Mesopotamian woolens & cylinder seals"],
    portsAndHubs: [
      { label: "Lothal Tidal Dockyard", slug: "lothal-harappan-port" },
      { label: "Dholavira", slug: "dholavira" },
      { label: "Mohenjo-daro", slug: "mohenjo-daro" },
    ],
    primaryAccounts: [
      { label: "Akkadian Sargonid records naming ships of 'Meluhha'", slug: "indus-valley-civilization" },
      { label: "Harappan Unicorn Stamp Seal", slug: "harappan-steatite-unicorn-seal" },
    ],
    connectedRouteIds: ["route-indus", "route-indian-ocean-monsoon"],
    atlasYear: -2200,
    diplomaticNote:
      "Archaeological recovery of Indus cubical weights and Meluhhan etched beads in Royal Graves of Ur demonstrates maritime Bronze Age integration.",
  },
  "central-asia": {
    slug: "central-asia",
    commodities: ["Khwarazm & Fergana horses", "Raw silk & Bactrian gold dinaras", "Birch-bark Kharosthi Dhammapada manuscripts", "Saffron & jade"],
    portsAndHubs: [
      { label: "Takshashila", slug: "takshashila-taxila" },
      { label: "Lahore", slug: "lahore-urban-citadel" },
    ],
    primaryAccounts: [
      { label: "Rabatak Bactrian Inscription & Kushan numismatics", slug: "cma-kushan-gold-coin" },
      { label: "Al-Biruni's Kitab al-Hind", slug: "al-biruni-kitab-al-hind" },
    ],
    connectedRouteIds: ["route-uttarapatha"],
    atlasYear: 120,
    diplomaticNote:
      "Caravan networks across Hindu Kush passes linked Gandhara and the Oxus basin into Silk Road oasis kingdoms of Kashgar, Khotan, and Turfan.",
  },
  china: {
    slug: "china",
    commodities: ["Ming blue-and-white porcelain", "Raw silk", "Cotton textiles", "Sanskrit & Buddhist palm-leaf manuscripts"],
    portsAndHubs: [
      { label: "Nalanda Mahavihara", slug: "nalanda-mahavihara" },
      { label: "Kochi Port", slug: "kochi-indian-ocean-port" },
      { label: "Sonargaon River Port", slug: "sonargaon-bengal-delta" },
    ],
    primaryAccounts: [
      { label: "Xuanzang's Great Tang Records on the Western Regions (7th c.)", slug: "nalanda-mahavihara" },
      { label: "Mahuan's Yingya Shenglan accounts of Bengal & Calicut/Kochi", slug: "sonargaon-bengal-delta" },
    ],
    connectedRouteIds: ["route-indian-ocean-monsoon", "route-uttarapatha"],
    atlasYear: 1025,
    diplomaticNote:
      "Sustained maritime diplomacy linked Chola embassies at the Song court and Bengal Sultanate missions during Zheng He's early 15th-century Indian Ocean voyages.",
  },
  tibet: {
    slug: "tibet",
    commodities: ["Translated Tengyur & Kangyur woodblock canons", "Salt, wool & musk", "Himalayan borax & medicinal herbs", "Ashtadhatu ritual bronzes"],
    portsAndHubs: [
      { label: "Nalanda Mahavihara", slug: "nalanda-mahavihara" },
      { label: "Kathmandu Valley (Licchavi–Malla Entrepot)", slug: "kathmandu-valley-licchavi-malla" },
    ],
    primaryAccounts: [
      { label: "Kathmandu Changunarayan Pillar & Licchavi–Tibetan links", slug: "kathmandu-valley-licchavi-malla" },
    ],
    connectedRouteIds: ["route-himalayas", "route-ganga"],
    atlasYear: 1025,
    diplomaticNote:
      "Licchavi and early Malla Nepal Mandala passes served as vital winter translation corridors where Bengali and Magadhan scholars preserved Sanskrit works in Tibetan.",
  },
  japan: {
    slug: "japan",
    commodities: ["Cotton & dyed chintz textiles (sarasa)", "Siddham liturgical calligraphy manuals", "lacquerware & copper"],
    portsAndHubs: [
      { label: "Nalanda Mahavihara (doctrinal source)", slug: "nalanda-mahavihara" },
      { label: "Kanchipuram", slug: "kanchipuram" },
    ],
    primaryAccounts: [
      { label: "Todai-ji eye-opening records (752 CE, Bodhisena)" },
      { label: "Japanese Shingon Siddham (Bonji) palaeography archives" },
    ],
    connectedRouteIds: ["route-indian-ocean-monsoon"],
    atlasYear: 800,
    diplomaticNote:
      "Monastic scholars carried Indic Siddham scripts overland and by sea from Tang China to Nara temples, surviving continuously in Shingon ritual practice.",
  },
  "southeast-asia": {
    slug: "southeast-asia",
    commodities: ["Coromandel mordant-dyed cotton chintz (kalamkari)", "Cloves, nutmeg & tin", "Camphor & temple bronzes"],
    portsAndHubs: [
      { label: "Dhauli / Kalinga Coast", slug: "dhauli-tosali-rock-edict" },
      { label: "Kanchipuram / Mamallapuram", slug: "kanchipuram" },
      { label: "Amaravati & Krishna Delta", slug: "amaravati-dharanikota-stupa" },
    ],
    primaryAccounts: [
      { label: "Nagapattinam & Nalanda Devapala Srivijaya copper plates", slug: "nalanda-mahavihara" },
      { label: "Coromandel Trade Chintz", slug: "coromandel-kalamkari-chintz-textile" },
    ],
    connectedRouteIds: ["route-indian-ocean-monsoon"],
    atlasYear: 1025,
    diplomaticNote:
      "South Asian Brahmi-derived Grantha scripts, Amaravati-inspired Buddha icons, and Bay of Bengal mercantile guilds shaped courtly cities from Dvaravati to Srivijaya.",
  },
  "arabian-peninsula": {
    slug: "arabian-peninsula",
    commodities: ["Malabar black pepper, cardamom & teak shipbuilding timber", "Arabian horses", "Coir rope (Lakshadweep/Malabar)", "Pearls & frankincense"],
    portsAndHubs: [
      { label: "Kochi Port", slug: "kochi-indian-ocean-port" },
      { label: "Banbhore / Debal", slug: "bhambore-debal-port" },
      { label: "Kavaratti (Lakshadweep)", slug: "lakshadweep-maritime-atolls" },
    ],
    primaryAccounts: [
      { label: "Ibn Battuta's Rihla & Sulayman al-Tajir reports" },
      { label: "Al-Biruni's Kitab al-Hind", slug: "al-biruni-kitab-al-hind" },
    ],
    connectedRouteIds: ["route-indian-ocean-monsoon"],
    atlasYear: 1350,
    diplomaticNote:
      "Seasonally timed dhow fleets anchored Jewish, Mapilla Muslim, Syrian Christian, and Omani merchant diasporas along Gujarat, Malabar, Lakshadweep, and Sindh.",
  },
  "east-africa": {
    slug: "east-africa",
    commodities: ["Cambay agate & Indo-Pacific trade beads", "Gujarati dyed muslins", "East African gold, mangrove poles & ivory"],
    portsAndHubs: [
      { label: "Patan / Gujarat Corridor", slug: "patan-rani-ki-vav" },
      { label: "Kochi Port", slug: "kochi-indian-ocean-port" },
      { label: "Kilwa & Sofala (Swahili Littoral)" },
    ],
    primaryAccounts: [
      { label: "Deccan Sultanate court chronicles (Malik Ambar in Ahmadnagar)", slug: "bahmani-deccan-sultanates" },
    ],
    connectedRouteIds: ["route-indian-ocean-monsoon"],
    atlasYear: 1600,
    diplomaticNote:
      "Monsoon currents carried Swahili merchants, East African mercenaries/statesmen (Siddi/Habshi lineages), and Gujarati bankers into interlocking Indian Ocean ports.",
  },
  europe: {
    slug: "europe",
    commodities: ["Saltpetre (Bihar/Bengal)", "Mordant-dyed chintz, Dhaka muslin & indigo", "Malabar spices", "Bullion & industrial machinery imports"],
    portsAndHubs: [
      { label: "Kochi (Cochin)", slug: "kochi-indian-ocean-port" },
      { label: "Sonargaon & Dhaka Delta", slug: "sonargaon-bengal-delta" },
    ],
    primaryAccounts: [
      { label: "Imperial Gazetteer of India & Dutch/English Factory Records" },
      { label: "Dandi Salt March 1930 Records", slug: "dandi-salt-march-1930" },
    ],
    connectedRouteIds: ["route-indian-ocean-monsoon"],
    atlasYear: 1760,
    diplomaticNote:
      "From Portuguese spice cartazes at Kochi (1500) to East India Company monopoly struggles, early modern Asian textile dominance pivoted into nineteenth-century colonial extraction.",
  },
};
