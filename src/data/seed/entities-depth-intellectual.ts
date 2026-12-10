import type { HistoricalEntity } from "@/types/historical";

export const DEPTH_INTELLECTUAL_ENTITIES: HistoricalEntity[] = [
  // =========================================================================
  // RELIGIONS & SPIRITUAL TRADITIONS
  // =========================================================================
  {
    permanentId: "ITH-REL-0001",
    entityType: "religion",
    slug: "buddhism-early-and-monastic-traditions",
    canonicalName: "Buddhism in the Indian Subcontinent",
    nativeName: "बौद्ध धर्म · 𑀩𑀼𑀤𑁆𑀥𑀥𑀫𑁆𑀫",
    nativeScript: "Devanagari / Brahmi",
    summary:
      "Sramana tradition founded by Siddhartha Gautama in the fifth century BCE that evolved monastic sanghas, Pali and Sanskrit canons, philosophical debate academies (Nalanda, Vikramashila), and pan-Asian transmission networks.",
    overview: [
      "Originating in the eastern Gangetic plain amidst fifth-century BCE urbanization, the Buddha's teachings centered on the Four Noble Truths, dependent origination (pratityasamutpada), non-harm (ahimsa), and ethical discipline open across social hierarchy.",
      "Supported initially by urban guilds, lay female donors, and monarchs such as Ashoka and Kanishka, Buddhist institutions transformed rock-cut caitya architecture, Gandhara-Mathura narrative relief sculpture, and logic at universities from Taxila and Nagarjunakonda to Nalanda.",
    ],
    historicalBackground: [
      "While institutionalized monastic complexes declined in parts of the Gangetic plain after 1200 CE due to shifting political patronage and monastic raids, living lineages continued vibrantly across Ladakh, Sikkim, Tawang, Nepal, Sri Lanka, Bangladesh's Chittagong Hill Tracts, and twentieth-century Navayana conversion led by B. R. Ambedkar.",
    ],
    date: {
      startYear: -500,
      endYear: 2026,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 5th century BCE – Present",
    },
    eraKey: "vedic-mahajanapada",
    regions: ["gangetic_plain", "indus_northwest", "himalayan_kashmir", "sri_lanka_maldives", "eastern_bengal_odisha"],
    timelineTrack: "religion_philosophy",
    topics: ["Religion and spirituality", "Philosophy", "Education", "India and the world"],
    alternateNames: [
      { name: "Buddhadharma", script: "Latin", languageCode: "pi", nameType: "endonym" },
      { name: "Navayana / Ambedkarite Buddhism (modern)", script: "Latin", languageCode: "en", nameType: "variant" },
    ],
    infobox: {
      CanonicalLanguages: "Pali (Theravada), Hybrid & Classical Sanskrit, Prakrit",
      MajorSchools: "Theravada, Mahasamghika, Sarvastivada, Madhyamaka, Yogacara, Vajrayana",
      KeySites: "Lumbini, Bodh Gaya, Sarnath, Sanchi, Ajanta, Nalanda, Anuradhapura",
    },
    claims: [
      {
        id: "clm-bud-1",
        claimText:
          "Votive donative inscriptions at Sanchi, Bharhut, and Amaravati record hundreds of ordinary merchants, artisans, nuns (bhikkhunis), and laywomen financing stupas independently of royal dynasties.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008", pageReference: "Ch. 6 & 8" }],
      },
    ],
    uncertaintyNotes: [
      "Scholars place Siddhartha Gautama's Parinirvana either in the 'long chronology' (486/483 BCE) or 'short chronology' (c. 410–380 BCE) depending on synchronisms.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-thapar-2002" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Sramana context, donative epigraphy, and chronological range verified against Singh (2008) & Thapar (2002).",
      sourceId: "src-singh-2008",
    },
    completenessScore: 90,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Religion & Ideas Desk",
        summary: "Added core subcontinental Buddhism entry spanning ancient to modern periods.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-REL-0002",
    entityType: "religion",
    slug: "jainism-shramana-tradition",
    canonicalName: "Jainism (Shramana Tradition & Anekantavada)",
    nativeName: "जैन धर्म · 𑀚𑀺𑀦𑀥𑀫𑁆𑀫",
    nativeScript: "Devanagari",
    summary:
      "Ancient renunciatory religion systematized by Vardhamana Mahavira in sixth-century BCE Bihar emphasizing ahimsa (non-violence), anekantavada pluralism, Ardhamagadhi manuscripts, and Gujarat–Karnataka stone and manuscript patronage.",
    overview: [
      "Representing an independent sramana lineage preceding and interacting closely with Vedic and Buddhist thought, Jainism centers on twenty-four Tirthankaras culminating in Parshvanatha and Vardhamana Mahavira.",
      "Across early historic Odisha (Kharavela's Hathigumpha cave inscriptions), Mathura Kusana donative ayagapatas, and medieval Solanki Gujarat and Ganga-Kadamba Karnataka, Jain lay communities (shravakas) sustained intricate bhandara libraries, marble Dilwara temples, and monumental rock-cut monoliths like Shravanabelagola.",
    ],
    historicalBackground: [
      "Following doctrinal emphasis on complete non-possession versus monastic robes, the tradition institutionalized into Digambara ('sky-clad') and Shvetambara ('white-clad') lineages while authoring foundational works in Ardhamagadhi Prakrit, Apabhramsha, Kannada, Tamil (such as epics linked with Jaina scholarship), and Sanskrit logic.",
    ],
    date: {
      startYear: -600,
      endYear: 2026,
      precision: "century",
      certainty: "approximate",
      displayLabel: "c. 6th century BCE – Present",
    },
    eraKey: "vedic-mahajanapada",
    regions: ["gangetic_plain", "western_gujarat_rajasthan", "deccan", "southern_peninsula"],
    timelineTrack: "religion_philosophy",
    topics: ["Religion and spirituality", "Philosophy", "Literature and poetry", "Art and sculpture"],
    alternateNames: [{ name: "Jaina Dharma", script: "Latin", languageCode: "sa", nameType: "endonym" }],
    infobox: {
      FoundationalPrinciples: "Ahimsa (non-violence), Anekantavada (many-sidedness), Aparigraha (non-attachment)",
      CanonicalPrakrits: "Ardhamagadhi, Jaina Maharashtri, Sauraseni",
      ManuscriptRepositories: "Patan, Jaisalmer, Khambhat Jnanabhandaras",
    },
    claims: [
      {
        id: "clm-jain-1",
        claimText:
          "Excavations at Kankali Tila in Mathura yielded dated Kushan-period stupa sculptures and votive tablets confirming vibrant urban lay Jaina patronage in northern India.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008", pageReference: "Ch. 8" }],
      },
    ],
    uncertaintyNotes: [
      "Earlier Tirthankara figures preceding the historicity of Parshvanatha (c. 8th century BCE) and Mahavira remain known solely through canonical hagiographies.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-thapar-2002" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Kankali Tila epigraphy and Shvetambara/Digambara manuscript heritage checked against Singh (2008).",
      sourceId: "src-singh-2008",
    },
    completenessScore: 88,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Religion & Ideas Desk",
        summary: "Added Jaina historical tradition linking CMA Kalpa-sutra manuscript collections.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-REL-0003",
    entityType: "religion",
    slug: "sufi-orders-chishti-subcontinent",
    canonicalName: "Chishti & Suhrawardi Sufi Lineages",
    nativeName: "چشتی سلسلہ · تصوف",
    nativeScript: "Perso-Arabic / Urdu",
    summary:
      "Mystical Islamic brotherhoods (tariqas) rooted in Delhi, Ajmer, Punjab, the Deccan, and Bengal from the twelfth century onward, pioneering Hindavi devotional poetry (sama) and inclusive community langars.",
    overview: [
      "Introduced notably by Khwaja Mu'in-ud-din Chishti at Ajmer (late 12th century) and consolidated in Delhi by Qutb-ud-din Bakhtiyar Kaki, Farid-ud-din Ganj-i Shakar (Pakpattan), and Nizam-ud-din Auliya, the Chishti silsila intentionally maintained independence from royal court salaries.",
      "Hospices (jama'at khanas / khanqahs) served as multi-caste civic spaces feeding visitors without hierarchy and nurturing early Hindavi and Punjabi mystical poetry—including Baba Farid's shlokas preserved inside the Guru Granth Sahib and Amir Khusrau's Persian-Hindavi compositions.",
    ],
    historicalBackground: [
      "As Chishti disciples like Gesu Daraz (Gulbarga) and Burhan-ud-din Gharib settled in the Deccan after 1300 CE, Sufi discourse catalyzed Dakhni Urdu prose and poetry while Suhrawardi centers in Multan mediated agrarian piety and Sultanate diplomacy.",
    ],
    date: {
      startYear: 1190,
      endYear: 2026,
      precision: "decade",
      certainty: "well_established",
      displayLabel: "c. 1190 CE – Present",
    },
    eraKey: "sultanate-regional-empires",
    regions: ["indus_northwest", "gangetic_plain", "deccan", "eastern_bengal_odisha"],
    timelineTrack: "religion_philosophy",
    topics: ["Religion and spirituality", "Music and dance", "Literature and poetry", "Social institutions"],
    alternateNames: [{ name: "Tasawwuf in South Asia", script: "Latin", languageCode: "fa", nameType: "variant" }],
    infobox: {
      MajorOrders: "Chishtiyya, Suhrawardiyya, Qadiriyya, Naqshbandiyya",
      Centers: "Ajmer, Delhi, Pakpattan, Multan, Gulbarga, Pandua",
      CorePractices: "Khanqah hospitality, Sama devotional audition, Malfuzat discourse records",
    },
    claims: [
      {
        id: "clm-sufi-1",
        claimText:
          "Contemporary malfuzat collections (recorded table-talk such as Fawa'id al-Fu'ad) document ordinary artisans, rural travelers, and yogis conversing inside Nizam-ud-din Auliya's Delhi hospice.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-eaton-2019", pageReference: "Ch. 2–3" }],
      },
    ],
    uncertaintyNotes: [
      "Sixteenth- and seventeenth-century later hagiographies (tadhkiras) sometimes retrojected later political conversions onto earlier twelfth-century pir shrines.",
    ],
    citations: [{ sourceId: "src-eaton-2019" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Chishti malfuzat authenticity and Dakhni/Punjabi synthesis checked against Eaton (2019).",
      sourceId: "src-eaton-2019",
    },
    completenessScore: 87,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Persianate & Medieval Desk",
        summary: "Added Sufi social institution record.",
        stage: "published",
      },
    ],
  },

  // =========================================================================
  // PHILOSOPHICAL SCHOOLS
  // =========================================================================
  {
    permanentId: "ITH-PHI-0001",
    entityType: "philosophical_school",
    slug: "nyaya-vaisheshika-logic",
    canonicalName: "Nyaya–Vaisheshika (Epistemology & Atomism)",
    nativeName: "न्याय–वैशेषिक दर्शन",
    nativeScript: "Devanagari",
    summary:
      "Classical Sanskrit philosophical school combining Vaisheshika natural atomism (paramanu) with Nyaya formal logic, debate rules (pramana-shastra), and inferential reasoning.",
    overview: [
      "Anchored in Aksapada Gautama's Nyaya Sutra and Kanada's Vaisheshika Sutra, this allied philosophical tradition analyzed reliable means of valid cognition (pramanas)—specifically perception (pratyaksa), inference (anumana), comparison (upamana), and credible testimony (shabda).",
      "In the thirteenth and fourteenth centuries, Gangesa Upadhyaya of Mithila revolutionized logical rigor with the Tattvacintamani, launching Navya-Nyaya ('New Logic') across Bihar and Nadia in Bengal—developing formal technical definitions studied closely alongside legal jurisprudence.",
    ],
    historicalBackground: [
      "Sustained centuries-long dialectical debates between Nyaya realists (Udayana, Uddyotakara) and Buddhist logicians (Dignaga, Dharmakirti) refined South Asian logic and philosophy of language across monastic and Brahmanical centers.",
    ],
    date: {
      startYear: -200,
      endYear: 1800,
      precision: "century",
      certainty: "approximate",
      displayLabel: "c. 2nd century BCE – 18th century CE",
    },
    eraKey: "classical-early-medieval",
    regions: ["gangetic_plain", "eastern_bengal_odisha", "deccan"],
    timelineTrack: "religion_philosophy",
    topics: ["Philosophy", "Education", "Science and technology"],
    alternateNames: [{ name: "Navya-Nyaya (Mithila–Nadia Logic)", script: "Latin", languageCode: "sa", nameType: "variant" }],
    infobox: {
      FoundationalSutras: "Nyaya Sutra (Gautama), Vaisheshika Sutra (Kanada)",
      NavyaNyayaTurn: "Tattvacintamani by Gangesa (c. 1320 CE, Mithila)",
      EpistemicMeans: "Perception, Inference, Comparison, Reliable Testimony",
    },
    claims: [
      {
        id: "clm-nyaya-1",
        claimText:
          "Vaisheshika metaphysics systematically argued that physical substances decompose into eternal indivisible atoms (paramanu) prior to combining into macroscopic compounds.",
        category: "interpretation",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-radhakrishnan-moore" }],
      },
    ],
    uncertaintyNotes: [
      "Early oral redactions of both the Nyaya Sutra and Vaisheshika Sutra predate surviving dated manuscripts by several centuries.",
    ],
    citations: [{ sourceId: "src-radhakrishnan-moore" }, { sourceId: "src-singh-2008" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Sutra chronology and Navya-Nyaya framework checked against Radhakrishnan & Moore (1957).",
      sourceId: "src-radhakrishnan-moore",
    },
    completenessScore: 86,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "History of Philosophy Desk",
        summary: "Added Nyaya-Vaisheshika classical school entry.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-PHI-0002",
    entityType: "philosophical_school",
    slug: "lokayata-carvaka-materialism",
    canonicalName: "Lokayata / Carvaka Materialist Philosophy",
    nativeName: "लोकायत · चार्वाक दर्शन",
    nativeScript: "Devanagari",
    summary:
      "Classical Indian skeptical and empirical school accepting direct sense perception alone, rejecting metaphysical soul (atman), Vedic sacrifice, rebirth, and supernatural causation.",
    overview: [
      "Documented paradoxically through surviving quotations inside works of its Vedanta, Nyaya, Jaina, and Buddhist critics (including the Brihaspati Sutra fragments and Madhava's fourteenth-century Sarvadarshanasamgraha), Lokayata ('that which rests among ordinary people') championed radical empiricism.",
      "Consciousness (caitanya), Carvaka thinkers argued, emerges materially when four primary elements (earth, water, fire, air) combine in living bodies—just as intoxicating potency arises naturally from fermented ingredients rather than from an external spiritual soul.",
    ],
    historicalBackground: [
      "Attested from Ajita Kesakambali in fifth-century BCE Pali dialogs onward, the sustained polemics required to refute materialist critiques reveal the enduring presence of secular skepticism across Indian intellectual history.",
    ],
    date: {
      startYear: -500,
      endYear: 1400,
      precision: "century",
      certainty: "approximate",
      displayLabel: "c. 5th century BCE – 14th century CE",
    },
    eraKey: "maurya-post-maurya",
    regions: ["gangetic_plain", "central_india"],
    timelineTrack: "religion_philosophy",
    topics: ["Philosophy", "Historiography"],
    alternateNames: [{ name: "Brihaspatya Philosophy", script: "Latin", languageCode: "sa", nameType: "variant" }],
    infobox: {
      AcceptedEpistemology: "Direct sensory perception (Pratyaksa); strict critique of unobservable inference",
      MaterialElements: "Earth, Water, Fire, Air (excluding Akasha/ether)",
      Transmission: "Reconstructed mainly via opponent compendia & Jayarasi Bhatta's Tattvopaplavasimha",
    },
    claims: [
      {
        id: "clm-carv-1",
        claimText:
          "Because primary Carvaka/Lokayata sutra treatises were lost except for Jayarasi Bhatta's 8th-century Tattvopaplavasimha and fragments in opponents' texts, scholars reconstruct its positions through careful source criticism.",
        category: "debate",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-radhakrishnan-moore" }, { sourceId: "src-singh-2008" }],
      },
    ],
    uncertaintyNotes: [
      "Whether hostile caricature exaggerated Lokayata ethical hedonism versus serious epistemological naturalism remains an active historiographical point.",
    ],
    citations: [{ sourceId: "src-radhakrishnan-moore" }, { sourceId: "src-singh-2008" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Fragment transmission caveat verified against Radhakrishnan & Moore (1957).",
      sourceId: "src-radhakrishnan-moore",
    },
    completenessScore: 86,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "History of Philosophy Desk",
        summary: "Added Lokayata materialist school entry with explicit preservation caveats.",
        stage: "published",
      },
    ],
  },

  // =========================================================================
  // LANGUAGES, SCRIPTS & LITERARY WORKS
  // =========================================================================
  {
    permanentId: "ITH-LNG-0001",
    entityType: "language",
    slug: "prakrit-and-apabhramsha-languages",
    canonicalName: "Prakrit & Apabhramsha Literary Languages",
    nativeName: "प्राकृत · अपभ्रंश",
    nativeScript: "Devanagari",
    summary:
      "Vernacular-rooted Middle Indo-Aryan languages spanning Ashokan rock edicts, Satavahana administrative charters, Hala's Gaha Sattasai poetry, Jaina Agamas, and Apabhramsha precursors of modern North Indian languages.",
    overview: [
      "Predating Sanskrit's formal use in public political stone inscriptions by nearly four centuries, Prakrits (literally 'natural/spoken tongues' contrasted with refined Sanskrit) carried the earliest deciphered royal edicts (Ashoka), cave charters (Satavahanas at Nasik/Karle), and lyric love poetry (Maharashtri Prakrit Gaha Sattasai).",
      "From c. 500 CE onward, regional late-Prakrit speech crystallized in literary Apabhramsha works (such as Svayambhu and Pushpadanta's epics), forming the direct grammatical and lexical bridge to modern Marathi, Gujarati, Hindi dialects, Bengali, Odia, and Assamese.",
    ],
    historicalBackground: [
      "Classical Sanskrit dramas routinely practiced deliberate linguistic realism (bhasa-samslesa), coding royal elites in Sanskrit while women and civic townsfolk spoke Shauraseni and Maharashtri Prakrit.",
    ],
    date: {
      startYear: -300,
      endYear: 1200,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 3rd century BCE – 1200 CE",
    },
    eraKey: "maurya-post-maurya",
    regions: ["gangetic_plain", "deccan", "western_gujarat_rajasthan", "indus_northwest"],
    timelineTrack: "language",
    topics: ["Languages and scripts", "Literature and poetry"],
    alternateNames: [
      { name: "Middle Indo-Aryan", script: "Latin", languageCode: "en", nameType: "variant" },
      { name: "प्राकृत", script: "Devanagari", languageCode: "pra", nameType: "endonym" },
    ],
    infobox: {
      MajorVarieties: "Magadhi, Ardhamagadhi, Shauraseni, Maharashtri, Paisachi, Gandhari",
      ScriptsUsed: "Brahmi, Kharosthi, Siddhamatrika, Sharada, Devanagari",
      Masterworks: "Ashokan Edicts, Gaha Sattasai, Karpuramanjari, Paumacariu",
    },
    claims: [
      {
        id: "clm-pra-1",
        claimText:
          "Sheldon Pollock demonstrates that Prakrit served as South Asia's first recorded transregional epigraphic and courtly poetic idiom for roughly four centuries before the Sanskrit cosmopolis took shape.",
        category: "chronology",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-pollock-2006" }],
      },
    ],
    uncertaintyNotes: [
      "Standardized literary Prakrits in extant dramas reflect grammarians' stylizations (Vararuci, Hemacandra) as much as regional vernacular speech.",
    ],
    citations: [{ sourceId: "src-pollock-2006" }, { sourceId: "src-singh-2008" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Epigraphic transition from Prakrit to Sanskrit checked against Pollock (2006).",
      sourceId: "src-pollock-2006",
    },
    completenessScore: 88,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Languages & Philology Desk",
        summary: "Added Middle Indo-Aryan / Prakrit historical record.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-LNG-0002",
    entityType: "language",
    slug: "classical-tamil-centamil",
    canonicalName: "Classical Tamil (Centamil) & Vatteluttu",
    nativeName: "செந்தமிழ் · தமிழ் பிராமி",
    nativeScript: "Tamil",
    summary:
      "Classical Dravidian language with an unbroken two-millennia literary and epigraphic corpus stretching from third-century BCE Tamil-Brahmi cave inscriptions and Tolkappiyam poetics through Sangam anthologies to Chola charters.",
    overview: [
      "Attested in the earliest historic graffiti on potsherds across Kodumanal, Keeladi, Arikamedu, and Red Sea Berenike alongside Madurai rock-bed Tamil-Brahmi inscriptions (c. 3rd–1st century BCE), Tamil preserved an autonomous grammar (Tolkappiyam) distinct from Sanskritic poetic conventions.",
      "Its five landscape aesthetics (tinai—kurinji mountain, mullai pastoral, marutam riverine, neytal coastal, palai arid) mapped ecological geography directly onto human emotion (akam) and martial/ethical public life (puram).",
    ],
    historicalBackground: [
      "By the mid-first millennium CE, Tamil inscriptions transitioned paleographically from Tamil-Brahmi through cursive Vatteluttu and Chola-era Tamil scripts—forming one of Eurasia's richest continuous epigraphic archives on stone temple walls and copper plates.",
    ],
    date: {
      startYear: -300,
      endYear: 2026,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 3rd century BCE – Present",
    },
    eraKey: "maurya-post-maurya",
    regions: ["southern_peninsula", "sri_lanka_maldives"],
    timelineTrack: "language",
    topics: ["Languages and scripts", "Literature and poetry", "Maritime history"],
    alternateNames: [{ name: "Tamil-Brahmi Epigraphic Tradition", script: "Latin", languageCode: "ta", nameType: "ancient" }],
    infobox: {
      ScriptEvolution: "Tamil-Brahmi (Tamili) -> Vatteluttu -> Imperial Tamil & Grantha",
      EarliestGrammar: "Tolkappiyam",
      KeyEpigraphicSites: "Mangulam, Jambai, Pugalur, Keeladi, Uttaramerur, Thanjavur",
    },
    claims: [
      {
        id: "clm-tam-1",
        claimText:
          "Tamil-Brahmi inscribed trade sherds recovered at Quseir al-Qadim and Berenike on Egypt's Red Sea coast confirm Tamil-literate merchants sailed directly across western Indian Ocean corridors.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-champakalakshmi-1996" }],
      },
    ],
    uncertaintyNotes: [
      "Stratigraphic dating debates around sixth-century BCE vs fourth-century BCE Tamil-Brahmi potsherds remain subject to ongoing AMS radiocarbon inter-calibration.",
    ],
    citations: [{ sourceId: "src-ramanujan-sangam" }, { sourceId: "src-champakalakshmi-1996" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Red Sea Tamil-Brahmi trade finds and tinai poetics checked against Champakalakshmi (1996) & Ramanujan.",
      sourceId: "src-champakalakshmi-1996",
    },
    completenessScore: 90,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Languages & Philology Desk",
        summary: "Added Classical Tamil linguistic history and epigraphic script lineage.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-LIT-0001",
    entityType: "literary_work",
    slug: "kautiliya-arthashastra",
    canonicalName: "The Arthashastra",
    nativeName: "कौटिलीय अर्थशास्त्र",
    nativeScript: "Devanagari",
    summary:
      "Encyclopedic fifteen-book Sanskrit treatise on statecraft, agrarian taxation, espionage, urban guilds, metallurgy, and interstate mandala diplomacy, redacted across c. 300 BCE – 3rd century CE.",
    overview: [
      "Rediscovered in a palm-leaf Grantha manuscript in Mysore in 1905 by R. Shamasastry and critically edited by R. P. Kangle, the Arthashastra analyzes an imagined territorial monarchy's administrative anatomy—covering superintendent offices (adhyakshas) over state mines, weaving workshops, forests, tolls, coinage, and judicial courts.",
      "Its famous saptanga theory of state elements and mandala theory of interstate strategy offer an analytical textbook of realpolitik rather than idealized royal panegyrics.",
    ],
    historicalBackground: [
      "Stylometric, linguistic, and institutional studies (such as Thomas Trautmann's statistical analyses) show that while core passages may descend from early Mauryan political experience linked traditionally to Kautilya (Chanakya), the surviving Sanskrit text experienced composite editorial compilation through the early centuries CE.",
    ],
    date: {
      startYear: -300,
      endYear: 250,
      precision: "century",
      certainty: "disputed",
      displayLabel: "c. 300 BCE – 250 CE (multi-layer redaction)",
      uncertaintyNote:
        "Attributed traditionally to 4th-century BCE minister Kautilya, though internal mentions (e.g., Cinabhumi silk, coral trade) suggest composite compilation into the early centuries CE.",
    },
    eraKey: "maurya-post-maurya",
    regions: ["gangetic_plain"],
    timelineTrack: "literature",
    topics: ["Law and governance", "Economics and trade", "Literature and poetry"],
    alternateNames: [{ name: "Kautilya's Arthasastra", script: "Latin", languageCode: "sa", nameType: "variant" }],
    infobox: {
      Structure: "15 Adhikaranas (Books), 150 Chapters, 180 Topics",
      CriticalEdition: "R. P. Kangle (University of Bombay, 1960–69)",
      CoreTheory: "Saptanga (Seven Limbs of State) & Rajamandala",
    },
    claims: [
      {
        id: "clm-arth-1",
        claimText:
          "Historians agree the Arthashastra is a theoretical normative treatise—not an archaeological administrative census exclusively reflecting Ashokan Maurya reality.",
        category: "interpretation",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-kangle-arthashastra" }, { sourceId: "src-thapar-2002" }],
      },
    ],
    uncertaintyNotes: [
      "Identifying which chapters belong to the oldest core vs post-Mauryan editorial strata remains an ongoing philological specialty.",
    ],
    citations: [{ sourceId: "src-kangle-arthashastra" }, { sourceId: "src-thapar-2002" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Multi-layer compilation date range checked against Kangle & Thapar (2002).",
      sourceId: "src-kangle-arthashastra",
    },
    completenessScore: 90,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Literature & Texts Desk",
        summary: "Added Arthashastra critical text dossier.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-LIT-0002",
    entityType: "literary_work",
    slug: "kalhana-rajatarangini",
    canonicalName: "Kalhana's Rajatarangini (1148–49 CE)",
    nativeName: "कल्हण राजतरंगिणी",
    nativeScript: "Devanagari",
    summary:
      "Eight-book Sanskrit verse chronicle of Kashmir completed in 1148–49 CE citing copper plates, royal edicts, coin legends, and hydraulic works in an explicit effort at critical regional historiography.",
    overview: [
      "Composed by Kashmiri poet-historian Kalhana amidst mid-twelfth century Lohara court turmoil, the Rajatarangini ('River of Kings') stands apart in medieval Sanskrit literature by explicitly declaring its documentary method: inspecting land grants, eulogies, coin series, and previous chronicles to separate verified fact from rumor.",
      "Its middle books illuminate Lalitaditya Muktapida's eighth-century expansion, Avantivarman's engineer Suyya who drained Vitasta (Jhelum) valley floods via river dredging, Queen Didda's regency, and Kashmiri architectural history.",
    ],
    historicalBackground: [
      "While its earliest mythological opening cantos repeat dubious early king-lists covering centuries, Books IV through VIII preserve indispensable, astronomically verifiable dates of Kashmiri political, economic, and temple history.",
    ],
    date: {
      startYear: 1148,
      endYear: 1150,
      precision: "exact",
      certainty: "well_established",
      displayLabel: "1148 – 1150 CE",
    },
    eraKey: "classical-early-medieval",
    regions: ["himalayan_kashmir"],
    timelineTrack: "literature",
    topics: ["Historiography", "Literature and poetry", "Architecture"],
    alternateNames: [{ name: "River of Kings", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      Author: "Kalhana (son of Kashmiri minister Champaka)",
      Language: "Sanskrit (8 Tarangas / 7,826 verses)",
      VerifiedFocus: "Karkota, Utpala, and Lohara dynasties of Kashmir",
    },
    claims: [
      {
        id: "clm-raj-1",
        claimText:
          "Modern archaeologists (starting with Aurel Stein) verified numerous Kashmir monuments—including Martand and Avantipur—directly against Kalhana's topographical descriptions.",
        category: "geography",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-thapar-2002" }],
      },
    ],
    uncertaintyNotes: [
      "Opening Books I–III project improbable multi-century reigns (such as Ranaditya's 300-year rule) and cannot be treated as literal chronology.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-thapar-2002" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Composition dates and archaeological corroboration caveat checked against Singh (2008).",
      sourceId: "src-singh-2008",
    },
    completenessScore: 88,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Himalayan History Desk",
        summary: "Added Kalhana's Rajatarangini entry representing pre-modern Indian historical writing.",
        stage: "published",
      },
    ],
  },

  // =========================================================================
  // SCIENTIFIC DISCOVERIES & TECHNOLOGIES
  // =========================================================================
  {
    permanentId: "ITH-SCI-0001",
    entityType: "scientific_discovery",
    slug: "madhava-kerala-school-infinite-series",
    canonicalName: "Madhava & the Kerala School Infinite Series",
    nativeName: "माधव संगमग्राम · ജ്യേഷ്ഠദേവൻ",
    nativeScript: "Malayalam / Devanagari",
    summary:
      "Fourteenth-to-sixteenth century mathematical breakthrough in northern Kerala deriving power-series expansions for sine, cosine, and pi-over-four centuries prior to European calculus.",
    overview: [
      "Founded by Madhava of Sangamagrama (c. 1340–1425 CE) near Irinjalakuda and carried forward along the Nila (Bharathapuzha) river by Paramesvara, Nilakantha Somayaji (Tantrasangraha), and Jyesthadeva (Yuktibhasa in Malayalam prose, c. 1530 CE), the Kerala school pursued astonishing precision for astronomical sine tables.",
      "To evaluate circular arcs without geometric approximations breaking down, Madhava derived infinite series now known as the Madhava–Gregory–Leibniz series for arctangent/pi, along with correction terms (antya-samskara) dramatically accelerating series convergence.",
    ],
    historicalBackground: [
      "Significantly, Jyesthadeva's Malayalam Yuktibhasa supplies explicit geometric and inductive finite-difference proofs rather than presenting verse rules without justification—demonstrating rigorous pre-modern proof culture in South India.",
    ],
    date: {
      startYear: 1380,
      endYear: 1600,
      precision: "decade",
      certainty: "well_established",
      displayLabel: "c. 1380 – 1600 CE",
    },
    eraKey: "sultanate-regional-empires",
    regions: ["southern_peninsula"],
    timelineTrack: "science",
    topics: ["Mathematics", "Astronomy", "Science and technology", "Education"],
    alternateNames: [{ name: "Sangamagrama Madhava", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      Founder: "Madhava of Sangamagrama (c. 1340–1425 CE)",
      KeyWorks: "Venvaroha, Tantrasangraha (Nilakantha), Yuktibhasa (Jyesthadeva)",
      Breakthroughs: "Power series for sin, cos, arctan, π/4, planetary quasi-heliocentric models",
    },
    claims: [
      {
        id: "clm-kerala-1",
        claimText:
          "Historians of mathematics confirm Madhava derived infinite power series expansions for circular functions and pi over two hundred years before James Gregory and Gottfried Wilhelm Leibniz.",
        category: "chronology",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-plofker-2009" }],
      },
      {
        id: "clm-kerala-2",
        claimText:
          "Whether Kerala mathematical manuscripts circulated directly into early modern Europe via Jesuit or Malabar contacts remains unproven by surviving archival manuscripts.",
        category: "debate",
        certainty: "disputed",
        consensusLevel: "contested",
        counterInterpretation:
          "Some scholars hypothesize Jesuit letters from Cochin transmitted ideas; most historians conclude there is currently no direct textual paper trail linking Kerala treatises to Newton or Leibniz.",
        citations: [{ sourceId: "src-plofker-2009" }],
      },
    ],
    uncertaintyNotes: [
      "Most of Madhava's original series verses survive embedded via commentaries like Yuktidipika and Kriyakramakari.",
    ],
    citations: [{ sourceId: "src-plofker-2009" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Madhava–Yuktibhasa proofs and transmission debate verified against Plofker (2009).",
      sourceId: "src-plofker-2009",
    },
    completenessScore: 91,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "History of Science Desk",
        summary: "Added Kerala mathematical school record including balanced European transmission note.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-SCI-0002",
    entityType: "scientific_discovery",
    slug: "decimal-place-value-and-zero",
    canonicalName: "Decimal Place-Value Notation & Symbol Zero",
    nativeName: "दशमलव स्थानमान व शून्य",
    nativeScript: "Devanagari",
    summary:
      "Positional base-ten arithmetic and explicit zero symbol (shunya) codified in South Asian manuscripts and epigraphy—including the Bakhshali manuscript and Gwalior Chaturbhuj temple inscription—reshaping global computation.",
    overview: [
      "While early Vedic and Brahmi numerals operated with separate symbols for tens and hundreds, South Asian mathematicians integrated nine positional digits with an empty-place dot or circle (shunya/kha), unlocking rapid written multiplication, fractions, and algebraic solvers.",
      "Epigraphic milestones track this progression from Sanskrit bhutasamkhya word-numerals in Lokavibhaga (458 CE), Aryabhata's decimal place extraction methods (499 CE), the birch-bark Bakhshali manuscript fragments (radiocarbon-dated to multi-century strata), and the dated 876 CE Gwalior Chaturbhuj inscription displaying the engraved circular zero '270'.",
    ],
    historicalBackground: [
      "Transmitted during the eighth and ninth centuries to Baghdad's House of Wisdom—where al-Khwarizmi wrote On the Calculation with Hindu Numerals (Kitab al-Hisab al-Hindi)—the Indian positional system spread across Islamic mathematics and medieval Europe.",
    ],
    date: {
      startYear: 200,
      endYear: 876,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 3rd – 9th century CE",
      uncertaintyNote:
        "Radiocarbon re-dating of differing leaves in the Bakhshali birch-bark manuscript (c. 3rd/4th through 10th century CE) continues to refine when the placeholder dot first consolidated.",
    },
    eraKey: "classical-early-medieval",
    regions: ["indus_northwest", "gangetic_plain", "central_india"],
    timelineTrack: "science",
    topics: ["Mathematics", "India and the world", "Languages and scripts"],
    alternateNames: [{ name: "Hindu–Arabic Positional Numerals", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      EpigraphicAnchor: "Gwalior Chaturbhuj Temple Inscription (876 CE: '270', '50')",
      ArithmeticRulebook: "Brahmagupta's Brahmasphutasiddhanta (628 CE zero rules)",
      GlobalTransmission: "Al-Khwarizmi's treatise on Hindu numerals (c. 820 CE)",
    },
    claims: [
      {
        id: "clm-zero-1",
        claimText:
          "Brahmagupta's Brahmasphutasiddhanta (628 CE) provides the earliest surviving systematic rules defining arithmetical operations with zero (including negative numbers as 'debts' and positive as 'fortunes').",
        category: "chronology",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-plofker-2009" }],
      },
    ],
    uncertaintyNotes: [
      "Exact date of the earliest Bakhshali zero-dot folio compared to early Southeast Asian Sambor/Kedukan Bukit (683 CE) inscriptions remains studied.",
    ],
    citations: [{ sourceId: "src-plofker-2009" }, { sourceId: "src-singh-2008" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Brahmagupta 628 CE rules, Gwalior 876 CE epigraphy, and Bakhshali caveat checked against Plofker (2009).",
      sourceId: "src-plofker-2009",
    },
    completenessScore: 90,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "History of Science Desk",
        summary: "Added decimal place-value and zero scientific milestone entry.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-TEC-0001",
    entityType: "technology",
    slug: "wootz-crucible-steel-metallurgy",
    canonicalName: "Wootz High-Carbon Crucible Steel",
    nativeName: "उक्कु · ഉരുക്ക്",
    nativeScript: "Devanagari / Tamil / Malayalam",
    summary:
      "South Asian liquid crucible metallurgy (ukku/urukku) attested from Early Historic Deccan and Tamilakam workshops, carburizing wrought iron with plant biomass to export ultra-high-carbon ingots across the Indian Ocean.",
    overview: [
      "Known in Kannada and Telugu as ukku and Tamil/Malayalam as urukku—rendered into European trade glossaries as 'wootz'—South Indian and Telangana crucible metallurgists sealed wrought iron pieces inside refractory clay crucibles packed with wood chips and leaves, firing them in forced-draft furnaces above ~1350°C.",
      "Slow cooling yielded ultrahigh-carbon (~1.3–1.8% C) steel cakes whose carbide banding enabled smiths from Golconda to Damascus and Persia to forge legendary watered-steel ('Damascus') blades and intricate koftgari arms.",
    ],
    historicalBackground: [
      "Archaeometallurgical excavations at Kodumanal (Tamil Nadu), Konasamudram, and Mel-siruvalur uncovered thousands of vitrified crucibles, tuyeres, and slag heaps proving specialized village-to-export production clusters.",
    ],
    date: {
      startYear: -300,
      endYear: 1850,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 3rd century BCE – 19th century CE",
    },
    eraKey: "maurya-post-maurya",
    regions: ["deccan", "southern_peninsula"],
    timelineTrack: "technology",
    topics: ["Science and technology", "Trade and commerce", "India and the world"],
    alternateNames: [{ name: "Ukku Crucible Steel", script: "Latin", languageCode: "kn", nameType: "endonym" }],
    infobox: {
      KeySites: "Kodumanal (Tamil Nadu), Konasamudram & Gatihosahalli (Telangana/Karnataka)",
      Process: "Sealed clay crucibles carburized with organic wood/leaf biomass",
      MaterialSignature: "Hypereutectoid (~1.5% C) spheroidized carbide banding",
    },
    claims: [
      {
        id: "clm-wootz-1",
        claimText:
          "Excavated vitrified crucibles and high-carbon iron slags at Kodumanal confirm specialized southern Indian iron and crucible steel production already functioned by the Sangam period.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-champakalakshmi-1996" }],
      },
    ],
    uncertaintyNotes: [
      "Colonial forest restrictions and British import tariffs under Crown rule contributed alongside industrial Bessemer steel to the nineteenth-century collapse of village crucible workshops.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-champakalakshmi-1996" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Early historic Kodumanal archaeometallurgical evidence checked against Singh (2008).",
      sourceId: "src-singh-2008",
    },
    completenessScore: 87,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Science & Technology Desk",
        summary: "Added Wootz crucible steel entry connecting museum blades/katar holdings.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-TEC-0002",
    entityType: "technology",
    slug: "stepwells-vav-baori-hydraulics",
    canonicalName: "Stepwells (Vav / Baori) & Subsurface Water Architecture",
    nativeName: "वाव · बावड़ी · पुष्करिणी",
    nativeScript: "Devanagari",
    summary:
      "Multi-story subterranean architectural wells engineered across semi-arid Gujarat, Rajasthan, and the Deccan (c. 6th–19th centuries CE) combining monsoon aquifer storage with cool civic sculpture galleries.",
    overview: [
      "Called vav in Gujarati and baori or jhalara across Rajasthan and Delhi, stone stepwells pierced monsoon-recharged water tables via deep excavated flights of steps flanked by pillared pavilions (kutas).",
      "Monumental examples such as eleventh-century Rani ki Vav at Patan (Solanki period) and Adalaj near Ahmedabad paired pragmatic civic water security for caravans and townspeople with subterranean thermal cooling and intricate stone sculpture shrines.",
    ],
    historicalBackground: [
      "Financed through charitable civic patronage by queens, merchants, and often women donors recorded in Sanskrit–Gujarati inscriptions, communal stepwells maintained reliable year-round drinking water where rivers ran dry outside monsoon months.",
    ],
    date: {
      startYear: 600,
      endYear: 1900,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 6th – 19th century CE",
    },
    eraKey: "classical-early-medieval",
    regions: ["western_gujarat_rajasthan", "deccan", "central_india"],
    timelineTrack: "technology",
    topics: ["Architecture", "Environment", "Science and technology", "Gender and women's history"],
    alternateNames: [{ name: "Subterranean Baori Architecture", script: "Latin", languageCode: "hi", nameType: "variant" }],
    infobox: {
      NotableMonuments: "Rani ki Vav (Patan), Chand Baori (Abhaneri), Adalaj Vav, Agrasen ki Baoli",
      Donors: "Frequently commissioned by queens & merchant women (Rudabai at Adalaj, Udayamati at Patan)",
    },
    claims: [
      {
        id: "clm-vav-1",
        claimText:
          "Epigraphic inscriptions on stepwells across Gujarat and Rajasthan frequently record female patrons commissioning public civic waterworks as lasting religious-civic charity (purta-dharma).",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-eaton-2019" }, { sourceId: "src-singh-2008" }],
      },
    ],
    uncertaintyNotes: [
      "Falling regional water tables under modern mechanized bore-well extraction have rendered many historic stepwells dry.",
    ],
    citations: [{ sourceId: "src-singh-2008" }, { sourceId: "src-eaton-2019" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Subterranean vav patronage and western India civic hydraulics checked against academic syntheses.",
      sourceId: "src-singh-2008",
    },
    completenessScore: 86,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Architecture & Environment Desk",
        summary: "Added stepwell hydraulic engineering record.",
        stage: "published",
      },
    ],
  },

  // =========================================================================
  // COMMUNITIES, CULTURAL TRADITIONS & TOPICS
  // =========================================================================
  {
    permanentId: "ITH-COM-0001",
    entityType: "community",
    slug: "ainnurruvar-and-manigramam-guilds",
    canonicalName: "Ainnurruvar & Manigramam Merchant Guilds",
    nativeName: "ஐந்நூற்றுவர் · மணிக்கிராமம்",
    nativeScript: "Tamil",
    summary:
      "Transregional corporate merchant associations across medieval South India and the Bay of Bengal (c. 9th–14th centuries CE) regulating fortified trade towns (erivirappattinam), maritime caravans, and temple endowments.",
    overview: [
      "Documented across Tamil, Kannada, Telugu, and Sanskrit stone inscriptions from Aihole in Karnataka to Takua Pa in Thailand and Quanzhou in southern China, guilds such as the Ainnurruvar ('The Five Hundred of Aihole'), Manigramam, and Nanadesis organized cross-regional commerce independently of a single kingdom.",
      "Operating armed security escorts across ghats and overseas shipping lanes, these guilds negotiated customs exemptions directly with kings, endowed irrigation tanks, and protected autonomous chartered market settlements.",
    ],
    historicalBackground: [
      "Guild prashastis proudly claimed trading connections spanning horses, elephants, spices (cardamom, pepper), camphor, silk, and gems across Chola, Pandya, Chalukya, and Hoysala realms as well as Sumatra and Sri Lanka.",
    ],
    date: {
      startYear: 850,
      endYear: 1350,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 9th – 14th century CE",
    },
    eraKey: "classical-early-medieval",
    regions: ["southern_peninsula", "deccan", "sri_lanka_maldives", "maritime_islands"],
    timelineTrack: "economics_trade",
    topics: ["Trade and commerce", "Maritime history", "Social institutions", "India and the world"],
    alternateNames: [{ name: "Five Hundred Swamis of Ayyavole", script: "Latin", languageCode: "kn", nameType: "variant" }],
    infobox: {
      MajorCorporateNames: "Ainnurruvar (Ayyavole 500), Manigramam, Anjuvannam, Nanadesi",
      OverseasInscriptions: "Takuapa (Thailand), Barus (Sumatra), Padaviya (Sri Lanka), Quanzhou (China)",
    },
    claims: [
      {
        id: "clm-guild-1",
        claimText:
          "Guild inscriptions found outside the Indian subcontinent—including the Barus inscription (1088 CE, Sumatra) and bilingual Tamil–Chinese temple records at Quanzhou—prove autonomous Indian merchant corporations stationed permanent agents abroad.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-champakalakshmi-1996" }, { sourceId: "src-sastri-1955" }],
      },
    ],
    uncertaintyNotes: [
      "The numerical label '500' in Ainnurruvar acted as an emblematic corporate charter name rather than a literal fixed headcount.",
    ],
    citations: [{ sourceId: "src-champakalakshmi-1996" }, { sourceId: "src-sastri-1955" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Barus and overseas guild inscriptions checked against Champakalakshmi (1996).",
      sourceId: "src-champakalakshmi-1996",
    },
    completenessScore: 89,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Economic & Maritime Desk",
        summary: "Added medieval southern trading guild community record.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-TRD-0001",
    entityType: "cultural_tradition",
    slug: "hindustani-dhrupad-and-khayal-music",
    canonicalName: "Dhrupad & Khayal Hindustani Music",
    nativeName: "ध्रुपद · ख़्याल · راگ",
    nativeScript: "Devanagari / Perso-Arabic",
    summary:
      "Classical vocal and instrumental raga tradition synthesizing Sanskrit sangita-shastra modal frameworks (Sangita Ratnakara), Raja Man Singh Tomar's Gwalior Dhrupad, and Indo-Persian courtly Khayal aesthetics.",
    overview: [
      "Tracing its theoretical architecture to Bharata's Natya Shastra and Sharngadeva's thirteenth-century Sangita Ratnakara, North Indian classical music flowered at Gwalior under Raja Man Singh Tomar (r. 1486–1516 CE), whose court shaped Braj Bhasha Dhrupad compositions.",
      "Under Mughal royal patronage—most famously Miyan Tansen in Akbar's court—alongside eighteenth-century Delhi court innovations under Sadarang and Adarang (Nimat Khan), more flexible lyrical Khayal singing flourished alongside hereditary gharana master-disciple lineages (Gwalior, Agra, Kirana, Jaipur-Atrauli).",
    ],
    historicalBackground: [
      "Persian treatises such as Faqirullah's seventeenth-century Rag Darpan and illustrated Ragamala miniature suites visually encoded musical modes into seasonal moods and twilight hours across both court and devotional spaces.",
    ],
    date: {
      startYear: 1200,
      endYear: 2026,
      precision: "century",
      certainty: "well_established",
      displayLabel: "c. 13th century – Present",
    },
    eraKey: "early-modern-mughal-maratha",
    regions: ["central_india", "gangetic_plain", "western_gujarat_rajasthan", "deccan"],
    timelineTrack: "art_culture",
    topics: ["Music and dance", "Art and sculpture", "Literature and poetry"],
    alternateNames: [{ name: "North Indian Raga Gharana System", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      TheoreticalFoundations: "Sangita Ratnakara (13th c.), Rag Darpan (17th c.)",
      KeyForms: "Dhrupad, Dhamar, Khayal, Thumri, Rudra Veena, Sitar, Sarod",
      VisualTradition: "Ragamala painted folio suites",
    },
    claims: [
      {
        id: "clm-mus-1",
        claimText:
          "Seventeenth- and eighteenth-century Ragamala paintings pair musical modes with seasonal and poetic imagery across Rajput, Pahari, and Deccani ateliers.",
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-eaton-2019" }],
      },
    ],
    uncertaintyNotes: [
      "Prior to early twentieth-century phonograph recordings and Vishnu Narayan Bhatkhande's notation standardization, melodic improvisation details exist solely in oral gharana pedagogy and sparse theoretical treatises.",
    ],
    citations: [{ sourceId: "src-eaton-2019" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Gwalior-Mughal synthesis and Ragamala tradition checked against Eaton (2019).",
      sourceId: "src-eaton-2019",
    },
    completenessScore: 86,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Arts & Music Desk",
        summary: "Added Hindustani raga & Ragamala cultural tradition linked to CMA Ragamala paintings.",
        stage: "published",
      },
    ],
  },
  {
    permanentId: "ITH-TOP-0001",
    entityType: "cultural_topic",
    slug: "south-asian-spice-and-culinary-exchange",
    canonicalName: "Subcontinental Agriculture & Global Culinary Exchange",
    nativeName: "कृषि व पाकशास्त्र इतिहास",
    nativeScript: "Devanagari",
    summary:
      "Archaeobotanical and early modern transformation of South Asian foodways—from indigenous millets, rice, black pepper, sesame, and sugarcane to sixteenth-century Columbian arrivals (chili peppers, potatoes, tomatoes).",
    overview: [
      "Excavations across Mehrgarh, Harappan Gujarat, and Neolithic Deccan ashmounds document indigenous South Asian domestication of sesame, cotton, pigeon pea (toor), urad/moong pulses, eggplant, cucumber, and black pepper long before overland Silk Road or Roman commerce.",
      "From the early sixteenth century onward, Portuguese ships via Goa and Gujarat rapidly introduced New World crops—especially Capsicum chili peppers, tomatoes, potatoes, cashews, and maize—which Indian cooks integrated within two centuries alongside West Asian cardamom, saffron, and Central Asian flatbreads and pilafs.",
    ],
    historicalBackground: [
      "Sanskrit dietary encyclopedias (Ksemakutuhala, Manasollasa), Sultanate recipe manuals (Ni'matnama of Mandu, c. 1500), and Mughal Ain-i-Akbari kitchen ledgers record shifts in spice blending, royal medicine, and regional harvest rhythms.",
    ],
    date: {
      startYear: -5000,
      endYear: 2026,
      precision: "millennium",
      certainty: "well_established",
      displayLabel: "c. 5000 BCE – Present",
    },
    eraKey: "early-modern-mughal-maratha",
    regions: ["indus_northwest", "southern_peninsula", "gangetic_plain", "deccan"],
    timelineTrack: "environment",
    topics: ["Food history", "Agriculture", "Trade and commerce", "Everyday life"],
    alternateNames: [{ name: "History of Foodways in South Asia", script: "Latin", languageCode: "en", nameType: "variant" }],
    infobox: {
      IndigenousDomesticates: "Black pepper, sesame, pulses, eggplant, mango, sugarcane",
      ColumbianArrivals_post1500: "Chili peppers (Capsicum), tomato, potato, cashew, pineapple, guava",
      PrimaryCulinaryTexts: "Manasollasa (12th c.), Ni'matnama of Mandu (c. 1500), Ain-i-Akbari",
    },
    claims: [
      {
        id: "clm-food-1",
        claimText:
          "Before sixteenth-century Atlantic–Indian Ocean maritime exchanges introduced Capsicum chilies from the Americas, pungency in South Asian cuisine depended strictly on black pepper (Piper nigrum) and long pepper (pippali).",
        category: "chronology",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations: [{ sourceId: "src-habib-1999" }, { sourceId: "src-subrahmanyam-1990" }],
      },
    ],
    uncertaintyNotes: [
      "Exact regional adoption pace of maize and potatoes across hill versus delta peasant diets prior to eighteenth-century revenue surveys varies.",
    ],
    citations: [{ sourceId: "src-habib-1999" }, { sourceId: "src-subrahmanyam-1990" }],
    media: [],
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Pre-modern spice domestication and post-1500 agricultural diffusion verified against Habib (1999).",
      sourceId: "src-habib-1999",
    },
    completenessScore: 86,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Social & Agrarian History Desk",
        summary: "Added culinary and agricultural history thematic dossier.",
        stage: "published",
      },
    ],
  },
];
