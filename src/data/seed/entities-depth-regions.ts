import type { HistoricalEntity } from "@/types/historical";

export const DEPTH_REGIONAL_ENTITIES: HistoricalEntity[] = [
  // =========================================================================
  // PREHISTORIC, CHALCOLITHIC & SETTLEMENT COVERAGE
  // =========================================================================
  {
    permanentId: "ITH-SET-0001",
    entityType: "settlement",
    slug: "inamgaon-jorwe-settlement",
    canonicalName: "Inamgaon Chalcolithic Village (Jorwe Culture)",
    nativeName: "इनामगाव ताम्रपाषाण वसाहत",
    nativeScript: "Devanagari",
    summary:
      "Thoroughly excavated agrarian and pastoral Chalcolithic village on the Ghod River in Pune district (c. 1600–700 BCE), revealing mud-walled circular/rectangular homes, copper-smithing, irrigation embankments, and pot burials.",
    overview: [
      "Excavated extensively over twelve seasons by H. D. Sankalia, Z. D. Ansari, and M. K. Dhavalikar of Deccan College, Pune, Inamgaon provides the clearest micro-historical window into everyday non-urban life in Malwa, Early Jorwe, and Late Jorwe Maharashtra.",
      "Archaeobotanical recovery revealed crop rotation of wheat, barley, lentils, peas, and millets watered by an engineered stone diversion wall and feeder canal along the Ghod river bank.",
    ],
    historicalBackground: [
      "Between 1000 and 700 BCE (Late Jorwe), increasing regional aridity prompted villagers to shift from permanent rectangular mud houses and barley cropping toward circular huts and higher pastoral sheep-goat herding.",
    ],
    date: {
      startYear: -1600,
      endYear: -700,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 1600 – 700 BCE",
    },
    eraKey: "indus-chalcolithic",
    regions: ["deccan", "central_india"],
    timelineTrack: "social",
    topics: ["Agriculture", "Everyday life", "Environment", "Archaeology"],
    alternateNames: [{ name: "Jorwe Culture Settlement at Inamgaon", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      Location: "Shirur Taluka, Pune District, Maharashtra",
      CulturalPhases: "Malwa (c. 1600–1400 BCE), Early Jorwe (c. 1400–1000 BCE), Late Jorwe (c. 1000–700 BCE)",
      ExcavatorInstitution: "Deccan College, Pune (1968–1983)",
    },
    claims: [
      {
        id: "clm-inam-1",
        claimText:
          "Horizontal excavations demonstrated climatic drying after 1000 BCE transformed settled farming house plans into smaller semi-nomadic round dwellings prioritizing goat/sheep pastoralism.",
        category: "geography",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008", pageReference: "Ch. 5 (Chalcolithic Deccan)" }],
      },
    ],
    uncertaintyNotes: [
      "Interpretations identifying a single five-roomed house as a 'chieftain's residence' with clay 'mother goddesses' remain inferences from spatial artifact clustering.",
    ],
    citations: [{ sourceId: "src-singh-2008" }],
    media: [],
    placeDetails: {
      placeType: "settlement",
      historicalNames: ["Inamgaon"],
      modernCountry: "India",
      modernAdminArea: "Pune District, Maharashtra",
      latitude: 18.5889,
      longitude: 74.5389,
      coordinateSource: {
        title: "Wikidata Item Q6013487 (Inamgaon Archaeological Site)",
        url: "https://www.wikidata.org/wiki/Q6013487",
      },
      archaeologicalFindings: "Painted black-on-red Jorwe ware, stone blades, copper ornaments, grain silos, diversion channel.",
    },
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Jorwe subsistence transition checked against Upinder Singh (2008) Chalcolithic chapter.",
      sourceId: "src-singh-2008",
    },
    completenessScore: 86,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Deccan Prehistory Desk",
        summary: "Added Inamgaon Deccan Chalcolithic village record.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-SET-0002",
    entityType: "settlement",
    slug: "arikamedu-podouke-port",
    canonicalName: "Arikamedu (Podouke) Coastal Craft Settlement",
    nativeName: "அரிக்கமேடு · பொதுகே",
    nativeScript: "Tamil",
    summary:
      "Coromandel artisanal and maritime trading settlement near Puducherry attested in Sangam commerce and the Periplus as Podouke, exporting glass, semiprecious stone beads, and dyed textiles.",
    overview: [
      "Excavated between the 1940s (Mortimer Wheeler, Jean-Marie Casal) and the 1990s (Vimala Begley), Arikamedu occupies a lagoon bank along the Ariyankuppam River opening into the Bay of Bengal.",
      "Archaeological strata preserve Indo-Pacific drawn glass bead-making waste, brick dye-vats, Tamil-Brahmi inscribed sherds alongside Mediterranean Koan and Rhodian wine amphorae and terra sigillata tableware.",
    ],
    historicalBackground: [
      "Re-evaluations by Vimala Begley established that Arikamedu began as a vibrant Tamil artisanal fishing-and-craft settlement during the pre-Roman Iron Age–Early Historic period rather than as a purely external Roman 'colony'.",
    ],
    date: {
      startYear: -200,
      endYear: 200,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 2nd century BCE – 2nd century CE",
    },
    eraKey: "maurya-post-maurya",
    regions: ["southern_peninsula", "maritime_islands"],
    timelineTrack: "economics_trade",
    topics: ["Maritime history", "Trade and commerce", "India and the world"],
    alternateNames: [{ name: "Podouke (Periplus)", script: "Latin", languageCode: "el", nameType: "exonym" }],
    infobox: {
      ModernLocation: "Ariyankuppam, Puducherry, India",
      CraftIndustries: "Glass micro-beads, chalcedony, textile dyeing tanks",
      VerifiedCoordinateBasis: "Pleiades Historical Gazetteer Place 50221",
    },
    claims: [
      {
        id: "clm-arik-1",
        claimText:
          "Vimala Begley's re-excavations confirmed indigenous Coromandel occupation preceded Mediterranean amphora imports, overturning older colonial assumptions of a Roman-founded emporium.",
        category: "debate",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-champakalakshmi-1996" }],
      },
    ],
    uncertaintyNotes: [
      "Coastal erosion along the Ariyankuppam river bend has washed away portions of the northern wharf sector.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-pleiades-gazetteer" }],
    media: [],
    placeDetails: {
      placeType: "settlement",
      historicalNames: ["Podouke", "Virampattinam"],
      modernCountry: "India",
      modernAdminArea: "Puducherry",
      latitude: 11.9023,
      longitude: 79.8198,
      coordinateSource: {
        title: "Pleiades Historical Gazetteer, place 50221",
        url: "https://pleiades.stoa.org/places/50221",
      },
      conservationStatus: "ASI Protected Site.",
    },
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Pleiades 50221 coordinates and Begley chronology checked against Singh (2008).",
      sourceId: "src-pleiades-gazetteer",
    },
    completenessScore: 88,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Indian Ocean Desk",
        summary: "Added Arikamedu (Podouke) settlement record verified via Pleiades 50221.",
        stage: "published",
      },
    ],
  },

  // =========================================================================
  // NORTHEAST, SRI LANKA, MALDIVES, HIMALAYAS & ISLAND REGIONS
  // =========================================================================
  {
    permanentId: "ITH-KNG-0003",
    entityType: "kingdom",
    slug: "kamarupa-varman-dynasty",
    canonicalName: "Kamarupa (Varman Dynasty & Nidhanpur Grants)",
    nativeName: "কামৰূপ · বৰ্মন বংশ",
    nativeScript: "Assamese / Bengali",
    summary:
      "Earliest epigraphically attested historic kingdom of Assam and the eastern Brahmaputra basin (c. 350–650 CE), linked to Pushyavarman and Bhaskaravarman's alliances with Harshavardhana.",
    overview: [
      "Named as a northern/eastern frontier kingdom ('Davaka' and 'Kamarupa') paying tribute in Samudragupta's Allahabad Pillar inscription, Kamarupa coalesced under the Varman dynasty centered around Pragjyotishapura (Guwahati) in the lower Brahmaputra valley.",
      "Under Bhaskaravarman (r. c. 600–650 CE)—detailed vividly in Xuanzang's Si-Yu-Ki and Bana's Harshacharita—Kamarupa maintained active diplomatic embassies with Kanauj, Bengal, and Tang China while issuing the famous Nidhanpur copper plates granting lands in present-day Sylhet.",
    ],
    historicalBackground: [
      "Succeeded later by the Mlechchha (Salastambha) and Pala dynasties of Kamarupa, the kingdom pioneered Brahmaputra wet-rice expansion, Sanskrit–Assamese epigraphic continuity, and overland trade routes bridging Bengal with Yunnan and Burma.",
    ],
    date: {
      startYear: 350,
      endYear: 650,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 350 – 650 CE (Varman Line)",
    },
    eraKey: "classical-early-medieval",
    regions: ["northeast_india", "eastern_bengal_odisha"],
    timelineTrack: "political",
    topics: ["Law and governance", "India and the world", "Languages and scripts"],
    alternateNames: [{ name: "Pragjyotisha-Kamarupa", script: "Latin", languageCode: "sa", nameType: "ancient" }],
    infobox: {
      Capital: "Pragjyotishapura (Guwahati)",
      KeyRulers: "Pushyavarman, Mahendravarman, Bhutivarman, Bhaskaravarman",
      PrimaryEvidence: "Nidhanpur Copper Plates, Dubi Plates, Doobi, Xuanzang Si-Yu-Ki",
    },
    claims: [
      {
        id: "clm-kam-1",
        claimText:
          "The Nidhanpur copper-plate charter re-issued by Bhaskaravarman provides verifiable sixth–seventh century evidence of multi-caste agrarian settlement and land-measurement units across the eastern Barak–Surma valley.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-baruah-1985" }, { sourceId: "src-singh-2008" }],
      },
    ],
    uncertaintyNotes: [
      "Dates for pre-sixth century Varman kings rely on backward generation counting from Bhaskaravarman.",
    ],
    citations: [{ sourceId: "src-baruah-1985" }, { sourceId: "src-singh-2008" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Varman dynasty chronology and Nidhanpur plates checked against S. L. Baruah (1985).",
      sourceId: "src-baruah-1985",
    },
    completenessScore: 87,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Northeast India History Desk",
        summary: "Added early historic Kamarupa kingdom to bridge pre-Ahom Assam.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-KNG-0004",
    entityType: "kingdom",
    slug: "anuradhapura-kingdom-sri-lanka",
    canonicalName: "Anuradhapura Kingdom & Hydraulic Civilization",
    nativeName: "අනුරාධපුර රාජධානිය",
    nativeScript: "Sinhala",
    summary:
      "Enduring Sri Lankan kingdom (c. 4th century BCE – 1017 CE) combining massive rock-wall tank irrigation (wewa), Early Brahmi drip-ledge cave inscriptions, and Mahavihara–Abhayagiri Buddhist centers.",
    overview: [
      "Centered in Sri Lanka's northern dry zone, Anuradhapura flourished for over a millennium through sophisticated interconnected tank-cascade reservoirs (Abhayawewa, Nuwara Wewa, Kala Wewa) engineered to store seasonal monsoon rain for paddy cultivation.",
      "Closely intertwined with Indian Ocean commerce and Mauryan cultural links—recorded in Devanampiya Tissa's mid-third century BCE exchange with Ashoka and centuries of Pallava, Pandya, and Chola diplomacy and conflict—Anuradhapura became an international headquarters of Pali monastic scholarship visited by Faxian and Buddhaghosa.",
    ],
    historicalBackground: [
      "Thousands of early Brahmi rock-shelter inscriptions from Mihintale, Situlpawwa, and Vessagiriya corroborate early village headmen (parumakas), female donors, and guild exchanges prior to imperial Chola conquest of Rajarata in 1017 CE.",
    ],
    date: {
      startYear: -377,
      endYear: 1017,
      precision: "year",
      certainty: "approximate",
      displayLabel: "c. 4th century BCE – 1017 CE",
    },
    eraKey: "maurya-post-maurya",
    regions: ["sri_lanka_maldives", "southern_peninsula"],
    timelineTrack: "architecture",
    topics: ["Environment", "Religion and spirituality", "Architecture", "India and the world"],
    alternateNames: [{ name: "Rajarata Polities (Anuradhapura Era)", script: "Latin", languageCode: "si", nameType: "variant" }],
    infobox: {
      HydraulicEngineering: "Wewa cascade reservoirs & bisokotuwa sluice valve towers",
      MonasticCenters: "Mahavihara, Abhayagiri Vihara, Jetavanaramaya",
      ChronicularRecord: "Dipavamsa, Mahavamsa, plus thousands of Early Brahmi cave inscriptions",
    },
    claims: [
      {
        id: "clm-anu-1",
        claimText:
          "The bisokotuwa sluice-pit mechanism engineered at Anuradhapura allowed controlled pressurized irrigation releases from massive earthen dam embankments.",
        category: "interpretation",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-de-silva-2005" }],
      },
    ],
    uncertaintyNotes: [
      "Radiocarbon excavations at Anuradhapura Gedige push pre-Mauryan urban and early Brahmi potsherd strata earlier than traditional chronicle dates of Vijaya.",
    ],
    citations: [{ sourceId: "src-de-silva-2005" }, { sourceId: "src-sastri-1955" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Hydraulic bisokotuwa innovation and Mahavamsa/epigraphic overlap checked against de Silva (2005).",
      sourceId: "src-de-silva-2005",
    },
    completenessScore: 88,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Sri Lanka & Island History Desk",
        summary: "Added Anuradhapura kingdom covering dry-zone hydraulics and Brahmi epigraphy.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-DOC-0006",
    entityType: "inscription",
    slug: "aihole-prashasti-ravikirti",
    canonicalName: "Aihole Prashasti of Ravikirti (634–35 CE)",
    nativeName: "ಐಹೊಳೆ ಶಾಸನ · प्रशस्ति",
    nativeScript: "Kannada / Devanagari",
    summary:
      "Classical 37-verse Sanskrit rock inscription incised on the Meguti Jain Temple wall at Aihole by poet Ravikirti during Chalukya sovereign Pulakeshin II's reign, dating events jointly by Kaliyuga and Saka eras.",
    overview: [
      "Carved cleanly in southern Siddhamatrika-style Chalukya script along the eastern wall of the Meguti hilltop shrine at Aihole, Karnataka, the inscription commemorates Ravikirti's patronage of a stone Jinalaya while recounting Pulakeshin II's military victories—most famously defeating northern Emperor Harshavardhana along the Narmada river.",
      "Notably, Ravikirti places himself explicitly alongside classical Sanskrit master poets Kalidasa and Bharavi (verse 37), supplying an invaluable mid-seventh century terminus ante quem for both authors.",
    ],
    historicalBackground: [
      "Edited in Epigraphia Indica Vol. VI by Franz Kielhorn, the dual chronological anchor ('when thirty-seven hundred and thirty-five years of the Bharata war [Kaliyuga] and 556 years of the Saka kings had elapsed' = 634–635 CE) serves as an anchor point of medieval South Asian epigraphy.",
    ],
    date: {
      startYear: 634,
      endYear: 635,
      precision: "exact",
      certainty: "well_established",
      displayLabel: "634 – 635 CE (Saka 556)",
    },
    eraKey: "classical-early-medieval",
    regions: ["deccan", "central_india"],
    timelineTrack: "literature",
    topics: ["Literature and poetry", "Law and governance", "Historiography"],
    alternateNames: [{ name: "Meguti Temple Inscription of Pulakeshin II", script: "Latin", languageCode: "sa", nameType: "variant" }],
    infobox: {
      Repository: "Meguti Temple, Aihole, Karnataka (Archaeological Survey of India)",
      Composer: "Poet Ravikirti",
      CalendarsCited: "Saka Samvat 556 & Mahabharata/Kaliyuga Era 3735",
    },
    claims: [
      {
        id: "clm-aih-1",
        claimText:
          "Because Ravikirti invokes Kalidasa and Bharavi as canonical predecessors in 634–635 CE, the Aihole Prashasti furnishes solid external chronological dating before mid-seventh century CE for both poets.",
        category: "chronology",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-pollock-2006" }],
      },
    ],
    uncertaintyNotes: [
      "As a royal prashasti (panegyric), battle victory rhetoric requires cross-checking against Harshavardhana's own Madhuban/Banskhera records.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-pollock-2006" }],
    media: [],
    documentDetails: {
      documentType: "stone_inscription",
      repositoryName: "Meguti Temple Wall, Aihole (ASI Conservation)",
      collectionRef: "Epigraphia Indica Vol. VI (1900–01)",
      license: "Public Domain (Epigraphia Indica Edition)",
      scriptName: "Early Western Chalukya / Southern Class Script",
      languageName: "Classical Sanskrit",
      originalText: "स जयति रविकीर्तिः कविताश्रितकालिदासभारविकीर्तिः ॥",
      transliteration:
        "Triṁśatsu trisahasreṣu bhāratādāhavāditaḥ / saptābdaśatayukteṣu śateṣvabdeṣu pañcasu / pañcāśatsu kalau kāle ṣaṭsu pañcaśatāsu ca / samāsu samatītāsu śakānāmapi bhūbhujām // Sa jayati Ravikīrtiḥ kavitāśrita-Kālidāsa-Bhāravikīrtiḥ.",
      translation:
        "When 3,735 years after the Bharata War and 556 years of the Saka kings had elapsed... May that Ravikirti be victorious, who through poetic skill has attained the fame of Kalidasa and Bharavi.",
      historicalCommentary:
        "By combining dual era dates with architectural patronage of a hilltop stone Jinalaya, Ravikirti illustrates the intertwined patronage of Sanskrit literary prestige, Deccan kingship, and Jaina monastic builders.",
      findspotPlaceSlug: "chalukyas-of-badami",
    },
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Saka 556 synchronization and verse 37 literary terminus checked against Singh (2008) & Pollock (2006).",
      sourceId: "src-pollock-2006",
    },
    completenessScore: 90,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Epigraphy Archive Desk",
        summary: "Added primary epigraphic dossier for Aihole Prashasti (634 CE).",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-DOC-0007",
    entityType: "inscription",
    slug: "hathigumpha-inscription-kharavela",
    canonicalName: "Hathigumpha Inscription of Kharavela",
    nativeName: "हाथीगुम्फा शिलालेख · 𑀳𑀸𑀣𑀻𑀕𑀼𑀫𑁆𑀨𑀸",
    nativeScript: "Devanagari / Brahmi",
    summary:
      "Seventeen-line first-century BCE Prakrit inscription carved above the Udayagiri Hathi Gumpha cave near Bhubaneswar, narrating year-by-year civic works, festivals, and campaigns of Kalinga king Kharavela.",
    overview: [
      "Inscribed into weathered sandstone rock above Cave 14 at Udayagiri hills in Odisha by King Kharavela of the Mahameghavahana Chedi dynasty, the text stands out in ancient Indian epigraphy as an annalistic regnal biography detailing years 1 through 13 of his reign.",
      "Its opening lines begin with the early Jaina Pancha-Namaskara salutation ('Namo arihantanam namo savasidhanam') before detailing repaired cyclone-damaged Kalinga capital walls, restored irrigation canals originally excavated by a 'Nanda king', and public music and dance performances.",
    ],
    historicalBackground: [
      "Weathering across lines 11–16 has sparked persistent scholarly debate over the exact paleographic reading of chronological passages mentioning 'Satakani', a 'Yavana' ruler retreating toward Mathura, and a 'Nanda king' interval.",
    ],
    date: {
      startYear: -100,
      endYear: 25,
      precision: "century",
      certainty: "approximate",
      displayLabel: "c. 1st century BCE (chronology debated)",
      uncertaintyNote:
        "Debated between late 2nd century BCE (Nanda interval reading) and late 1st century BCE / early 1st century CE based on paleographic comparison with Nanaghat and Sanchi inscriptions.",
    },
    eraKey: "maurya-post-maurya",
    regions: ["eastern_bengal_odisha", "deccan"],
    timelineTrack: "political",
    topics: ["Law and governance", "Languages and scripts", "Religion and spirituality"],
    alternateNames: [{ name: "Udayagiri Elephant Cave Inscription", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      Repository: "Udayagiri Caves, Bhubaneswar, Odisha (ASI Protected)",
      Script: "Middle Brahmi",
      Language: "Prakrit",
    },
    claims: [
      {
        id: "clm-hath-1",
        claimText:
          "Kharavela explicitly mentions extending an ancient irrigation canal (tanasuli) originally dug by a Nanda ruler into Kalinganagari during his fifth regnal year.",
        category: "chronology",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008", pageReference: "Ch. 7 (Chedis of Kalinga)" }],
      },
    ],
    uncertaintyNotes: [
      "Severely abraded characters in line 16 render proposed absolute chronological eras (Maurya vs Nanda reckoning) non-definitive.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-thapar-2002" }],
    media: [],
    documentDetails: {
      documentType: "stone_inscription",
      repositoryName: "Udayagiri Caves, Khordha District, Odisha (ASI)",
      collectionRef: "Epigraphia Indica Vol. XX (K. P. Jayaswal & R. D. Banerji edition)",
      license: "Public Domain (Epigraphia Indica / In Situ Rock Monument)",
      scriptName: "Middle Brahmi",
      languageName: "Kalinga Prakrit",
      originalText: "𑀦𑀫𑁄 𑀅𑀭𑀺𑀳𑀁𑀢𑀸𑀦𑀁 𑀦𑀫𑁄 𑀲𑀯𑀲𑀺𑀥𑀸𑀦𑀁",
      transliteration:
        "Namo arihantānaṁ namo savasidhānaṁ. Aireṇa mahārājena mahāmeghavāhanena cetirāja-vasa-vadhanena pasatha-subha-lakhaṇena caturanta-luṭhana-guṇopetena kāliṅgādhipatinā sirī-Khāravelena...",
      translation:
        "Salutation to the Arhats; salutation to all the Siddhas. By His Grace the Maharaja Mahameghavahana Sirikharavela, increaser of the Chedi royal house, endowed with auspicious signs and sovereign lord of Kalinga...",
      historicalCommentary:
        "Notice the inscription's dual significance: early Prakrit Jaina liturgical formula alongside rare pre-Common Era annalistic recounting of public flood repairs, tax remissions, and civic music assemblies.",
    },
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Kalinga chronology uncertainties and line readings checked against Singh (2008).",
      sourceId: "src-singh-2008",
    },
    completenessScore: 89,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Epigraphy Archive Desk",
        summary: "Added Hathigumpha Prakrit inscription dossier.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-PER-0009",
    entityType: "person",
    slug: "pandita-ramabai",
    canonicalName: "Pandita Ramabai Sarasvati",
    nativeName: "पंडिता रमाबाई सरस्वती",
    nativeScript: "Devanagari",
    summary:
      "Sanskrit scholar, pioneering women's rights advocate, and educator (1858–1922 CE) who authored The High-Caste Hindu Woman, founded Arya Mahila Samaj and Sharada Sadan in Pune, and built the Kedgaon Mukti Mission.",
    overview: [
      "Taught Sanskrit grammar and philosophy orally by her father Anant Shastri Dongre amidst familial persecution, Ramabai earned the unprecedented academic honorifics 'Pandita' and 'Sarasvati' from Calcutta University scholars in 1878 after mastering classical texts by memory.",
      "Returning to Maharashtra, she established the Arya Mahila Samaj (1882) and Sharada Sadan (1889) to educate high-caste widows and young women, later expanding during the devastating 1896–1900 western Indian famines to rescue and school thousands of marginalized rural girls at Mukti Mission in Kedgaon.",
    ],
    historicalBackground: [
      "Advocating female education and critique of patriarchal caste orthodoxy simultaneously against colonial missionary paternalism and conservative Hindu nationalism, Ramabai translated sacred texts, published Marathi travelogues on the United States, and established vocational printing presses operated by women.",
    ],
    date: {
      startYear: 1858,
      endYear: 1922,
      precision: "exact",
      certainty: "well_established",
      displayLabel: "1858 – 1922 CE",
    },
    eraKey: "colonial-independence-contemporary",
    regions: ["deccan", "eastern_bengal_odisha"],
    timelineTrack: "social",
    topics: ["Gender and women's history", "Education", "Social institutions"],
    alternateNames: [{ name: "Ramabai Dongre Medhavi", script: "Latin", languageCode: "mr", nameType: "variant" }],
    infobox: {
      Born: "1858 CE (Ganga Mul, Dakshina Kannada)",
      Honors: "Title 'Pandita' & 'Sarasvati' (Calcutta, 1878); Kaisar-i-Hind Medal (1919)",
      MajorWorks: "Stri Dharma Niti (1882), The High-Caste Hindu Woman (1887)",
    },
    claims: [
      {
        id: "clm-rama-1",
        claimText:
          "Testifying before the 1882 Hunter Education Commission in Pune, Pandita Ramabai forcefully argued for training women physicians and vernacular female teachers across India.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-sarkar-1983" }, { sourceId: "src-mani-2012" }],
      },
    ],
    uncertaintyNotes: [],
    citations: [{ sourceId: "src-sarkar-1983" }, { sourceId: "src-mani-2012" }],
    media: [],
    personDetails: {
      roles: ["Scholar", "Social Reformer", "Educator", "Author"],
      gender: "Female",
      majorWorks: ["Stri Dharma Niti", "The High-Caste Hindu Woman"],
      contributionsSummary:
        "Institutionalized independent widows' education, vocational women's presses, famine orphan relief, and feminist critique of caste orthodoxy.",
    },
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "1878 Calcutta honors and 1882 Hunter Commission testimony verified against Sarkar (1983).",
      sourceId: "src-sarkar-1983",
    },
    completenessScore: 90,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Modern Social History Desk",
        summary: "Added Pandita Ramabai biographical record.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-EVT-0006",
    entityType: "battle_treaty",
    slug: "treaty-of-allahabad-diwani-1765",
    canonicalName: "Treaty of Allahabad & Diwani of Bengal (1765)",
    nativeName: "इलाहाबाद की संधि · دیوانی بنگال (1765)",
    nativeScript: "Devanagari / Perso-Arabic",
    summary:
      "August 1765 imperial firman granted by Mughal Emperor Shah Alam II transferring fiscal revenue collection (diwani) of Bengal, Bihar, and Orissa to the English East India Company—marking the decisive shift from coastal merchant enclave to territorial colonial power.",
    overview: [
      "Following Company victories at Plassey (1757) and Buxar (1764) against the allied forces of Mir Qasim, Shuja-ud-Daula of Awadh, and Shah Alam II, Robert Clive negotiated two separate instruments at Allahabad in August 1765.",
      "In exchange for an annual tribute of twenty-six lakh rupees and the districts of Kora and Allahabad, the imperial Mughal farman legally appointed the East India Company Diwan of Bengal, Bihar, and Orissa—leaving nominal policing (nizamat) to the Nawab of Murshidabad under a disastrous 'Dual System' preceding the catastrophic 1770 Bengal Famine.",
    ],
    historicalBackground: [
      "Economic historians document how turning Bengal's local agrarian tax surplus directly into Company investment capital halted bullion imports from London and permanently altered global textile, saltpeter, and opium networks.",
    ],
    date: {
      startYear: 1765,
      endYear: 1765,
      precision: "exact",
      certainty: "well_established",
      displayLabel: "August 12–16, 1765 CE",
    },
    eraKey: "early-modern-mughal-maratha",
    regions: ["eastern_bengal_odisha", "gangetic_plain"],
    timelineTrack: "economics_trade",
    topics: ["Law and governance", "Economics and trade", "India and the world"],
    alternateNames: [{ name: "Grant of Diwani (1765)", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      Signatories: "Shah Alam II, Shuja-ud-Daula, Robert Clive (East India Company)",
      FiscalScope: "Subahs of Bengal, Bihar, and Orissa",
      ImmediateEffect: "Ending of London silver bullion imports; extraction of Bengal surplus",
    },
    claims: [
      {
        id: "clm-diw-1",
        claimText:
          "After the 1765 Diwani grant, the East India Company financed its China tea purchases and Indian textile exports directly out of Bengal agrarian revenue rather than importing silver bullion from Europe.",
        category: "interpretation",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-bayly-1988" }, { sourceId: "src-eaton-2019" }],
      },
    ],
    uncertaintyNotes: [],
    citations: [{ sourceId: "src-bayly-1988" }, { sourceId: "src-kulke-rothermund" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Dual System mechanism and bullion shift checked against C. A. Bayly (1988).",
      sourceId: "src-bayly-1988",
    },
    completenessScore: 89,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Early Modern Colonial Desk",
        summary: "Added 1765 Diwani treaty milestone closing Company-state transition gap.",
        stage: "published",
      },
    ],
  },
];
