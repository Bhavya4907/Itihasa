import { CMA_SOURCES } from "./cma-collection";
import { CMA_GENERATED_SOURCES } from "./cma-generated";
import { HERITAGE_SOURCES } from "./heritage-places";
import { MET_SOURCES } from "./met-collection";
import type { SourceRecord } from "@/types/historical";

export const VERIFIED_SOURCES: SourceRecord[] = [
  ...MET_SOURCES,
  ...CMA_SOURCES,
  ...CMA_GENERATED_SOURCES,
  ...HERITAGE_SOURCES,
  {
    id: "src-singh-2008",
    sourceKind: "secondary",
    title: "A History of Ancient and Early Medieval India: From the Stone Age to the 12th Century",
    authors: ["Upinder Singh"],
    publicationYear: 2008,
    publisher: "Pearson Longman",
    citationFormatted:
      "Singh, Upinder. A History of Ancient and Early Medieval India: From the Stone Age to the 12th Century. New Delhi: Pearson Longman, 2008.",
  },
  {
    id: "src-thapar-2002",
    sourceKind: "secondary",
    title: "Early India: From the Origins to AD 1300",
    authors: ["Romila Thapar"],
    publicationYear: 2002,
    publisher: "Penguin / University of California Press",
    citationFormatted:
      "Thapar, Romila. Early India: From the Origins to AD 1300. London: Allen Lane / Penguin, 2002.",
  },
  {
    id: "src-possehl-2002",
    sourceKind: "archaeological_report",
    title: "The Indus Civilization: A Contemporary Perspective",
    authors: ["Gregory L. Possehl"],
    publicationYear: 2002,
    publisher: "AltaMira Press",
    citationFormatted:
      "Possehl, Gregory L. The Indus Civilization: A Contemporary Perspective. Walnut Creek: AltaMira Press, 2002.",
  },
  {
    id: "src-hultzsch-1925",
    sourceKind: "primary",
    title: "Corpus Inscriptionum Indicarum Vol. I: Inscriptions of Asoka",
    authors: ["Eugen Hultzsch"],
    publicationYear: 1925,
    publisher: "Archaeological Survey of India / Clarendon Press",
    repository: "Archaeological Survey of India",
    license: "Public Domain",
    citationFormatted:
      "Hultzsch, Eugen, ed. Corpus Inscriptionum Indicarum, Vol. I: Inscriptions of Asoka. Oxford: Clarendon Press, 1925.",
  },
  {
    id: "src-sastri-1955",
    sourceKind: "secondary",
    title: "The Colas",
    authors: ["K. A. Nilakanta Sastri"],
    publicationYear: 1955,
    publisher: "University of Madras",
    citationFormatted:
      "Nilakanta Sastri, K. A. The Colas. 2nd ed. Madras: University of Madras, 1955.",
  },
  {
    id: "src-eaton-2019",
    sourceKind: "secondary",
    title: "India in the Persianate Age, 1000–1765",
    authors: ["Richard M. Eaton"],
    publicationYear: 2019,
    publisher: "Allen Lane / University of California Press",
    citationFormatted:
      "Eaton, Richard M. India in the Persianate Age, 1000–1765. London: Allen Lane, 2019.",
  },
  {
    id: "src-baruah-1985",
    sourceKind: "secondary",
    title: "A Comprehensive History of Assam",
    authors: ["S. L. Baruah"],
    publicationYear: 1985,
    publisher: "Munshiram Manoharlal",
    citationFormatted:
      "Baruah, S. L. A Comprehensive History of Assam. New Delhi: Munshiram Manoharlal, 1985.",
  },
  {
    id: "src-habib-1999",
    sourceKind: "secondary",
    title: "The Agrarian System of Mughal India, 1556–1707",
    authors: ["Irfan Habib"],
    publicationYear: 1999,
    publisher: "Oxford University Press",
    citationFormatted:
      "Habib, Irfan. The Agrarian System of Mughal India, 1556–1707. 2nd ed. New Delhi: Oxford University Press, 1999.",
  },
  {
    id: "src-gordon-1993",
    sourceKind: "secondary",
    title: "The Marathas 1600–1818 (The New Cambridge History of India)",
    authors: ["Stewart Gordon"],
    publicationYear: 1993,
    publisher: "Cambridge University Press",
    citationFormatted:
      "Gordon, Stewart. The Marathas 1600–1818. Cambridge: Cambridge University Press, 1993.",
  },
  {
    id: "src-sarkar-1983",
    sourceKind: "secondary",
    title: "Modern India: 1885–1947",
    authors: ["Sumit Sarkar"],
    publicationYear: 1983,
    publisher: "Macmillan India",
    citationFormatted:
      "Sarkar, Sumit. Modern India: 1885–1947. New Delhi: Macmillan India, 1983.",
  },
  {
    id: "src-guha-2007",
    sourceKind: "secondary",
    title: "India After Gandhi: The History of the World's Largest Democracy",
    authors: ["Ramachandra Guha"],
    publicationYear: 2007,
    publisher: "Picador / Ecco",
    citationFormatted:
      "Guha, Ramachandra. India After Gandhi. London: Picador, 2007.",
  },
  {
    id: "src-epigraphia-uttaramerur",
    sourceKind: "primary",
    title: "Uttaramerur Inscriptions of Parantaka Chola I (Annual Report on South Indian Epigraphy, 1898–1905)",
    authors: ["V. Venkayya", "Archaeological Survey of India"],
    publicationYear: 1905,
    repository: "Archaeological Survey of India — Epigraphia Indica",
    license: "Public Domain",
    citationFormatted:
      "Venkayya, V. 'Two Inscriptions at Uttaramallur.' Annual Report on Epigraphy / ASI Annual Report 1904–05, pp. 131–145.",
  },
  {
    id: "src-kangle-arthashastra",
    sourceKind: "primary",
    title: "The Kautiliya Arthasastra (Critical Edition & Translation)",
    authors: ["R. P. Kangle"],
    publicationYear: 1969,
    publisher: "University of Bombay / Motilal Banarsidass",
    citationFormatted:
      "Kangle, R. P., ed. and trans. The Kautiliya Arthasastra, Parts I–III. Bombay: University of Bombay, 1960–1969.",
  },
  {
    id: "src-sachau-albiruni",
    sourceKind: "primary",
    title: "Alberuni's India (Kitab fi Tahqiq ma li'l-Hind)",
    authors: ["Abu Rayhan al-Biruni", "Edward C. Sachau (trans.)"],
    publicationYear: 1888,
    publisher: "Trubner & Co.",
    license: "Public Domain",
    citationFormatted:
      "Al-Biruni. Alberuni's India. Translated by Edward C. Sachau. 2 vols. London: Trubner & Co., 1888.",
  },
  {
    id: "src-ramanujan-sangam",
    sourceKind: "primary",
    title: "Poems of Love and War: From the Eight Anthologies and the Ten Long Poems of Classical Tamil",
    authors: ["A. K. Ramanujan"],
    publicationYear: 1985,
    publisher: "Columbia University Press",
    citationFormatted:
      "Ramanujan, A. K., trans. Poems of Love and War. New York: Columbia University Press, 1985.",
  },
  {
    id: "src-cad-1949",
    sourceKind: "archival_record",
    title: "Constituent Assembly Debates of India (Official Report, Vols. I–XII)",
    authors: ["Constituent Assembly of India"],
    publicationYear: 1950,
    repository: "Parliament of India Digital Library",
    license: "Government Open Record",
    citationFormatted:
      "Constituent Assembly of India. Constituent Assembly Debates: Official Report, 1946–1950. New Delhi: Lok Sabha Secretariat.",
  },
  {
    id: "src-subrahmanyam-1990",
    sourceKind: "secondary",
    title: "The Political Economy of Commerce: Southern India 1500–1650",
    authors: ["Sanjay Subrahmanyam"],
    publicationYear: 1990,
    publisher: "Cambridge University Press",
    citationFormatted:
      "Subrahmanyam, Sanjay. The Political Economy of Commerce: Southern India 1500–1650. Cambridge: Cambridge University Press, 1990.",
  },
  {
    id: "src-mani-2012",
    sourceKind: "secondary",
    title: "Forgotten Life: Savitribai Phule and Early Anti-Caste Education in Maharashtra",
    authors: ["Braj Ranjan Mani", "Pamela Sardar"],
    publicationYear: 2008,
    publisher: "Navayana",
    citationFormatted:
      "Mani, Braj Ranjan, and Pamela Sardar, eds. A Forgotten Liberator: The Life and Struggle of Savitribai Phule. New Delhi: Mountain Peak, 2008.",
  },
  {
    id: "src-pollock-2006",
    sourceKind: "secondary",
    title: "The Language of the Gods in the World of Men: Sanskrit, Culture, and Power in Premodern India",
    authors: ["Sheldon Pollock"],
    publicationYear: 2006,
    publisher: "University of California Press",
    citationFormatted:
      "Pollock, Sheldon. The Language of the Gods in the World of Men. Berkeley: University of California Press, 2006.",
  },
  {
    id: "src-plofker-2009",
    sourceKind: "secondary",
    title: "Mathematics in India",
    authors: ["Kim Plofker"],
    publicationYear: 2009,
    publisher: "Princeton University Press",
    citationFormatted:
      "Plofker, Kim. Mathematics in India. Princeton: Princeton University Press, 2009.",
  },
  {
    id: "src-radhakrishnan-moore",
    sourceKind: "primary",
    title: "A Source Book in Indian Philosophy",
    authors: ["Sarvepalli Radhakrishnan", "Charles A. Moore"],
    publicationYear: 1957,
    publisher: "Princeton University Press",
    citationFormatted:
      "Radhakrishnan, S., and Charles A. Moore, eds. A Source Book in Indian Philosophy. Princeton: Princeton University Press, 1957.",
  },
  {
    id: "src-kulke-rothermund",
    sourceKind: "secondary",
    title: "A History of India",
    authors: ["Hermann Kulke", "Dietmar Rothermund"],
    publicationYear: 2004,
    publisher: "Routledge",
    citationFormatted:
      "Kulke, Hermann, and Dietmar Rothermund. A History of India. 4th ed. London: Routledge, 2004.",
  },
  {
    id: "src-fleet-cii3",
    sourceKind: "primary",
    title: "Corpus Inscriptionum Indicarum, Vol. III: Inscriptions of the Early Gupta Kings and Their Successors",
    authors: ["John Faithfull Fleet"],
    publicationYear: 1888,
    repository: "Archaeological Survey of India",
    license: "Public Domain",
    citationFormatted:
      "Fleet, John F., ed. Corpus Inscriptionum Indicarum, Vol. III: Inscriptions of the Early Gupta Kings. Calcutta: Government Printing, 1888.",
  },
  {
    id: "src-champakalakshmi-1996",
    sourceKind: "secondary",
    title: "Trade, Ideology and Urbanization: South India 300 BC to AD 1300",
    authors: ["R. Champakalakshmi"],
    publicationYear: 1996,
    publisher: "Oxford University Press",
    citationFormatted:
      "Champakalakshmi, R. Trade, Ideology and Urbanization: South India 300 BC to AD 1300. New Delhi: Oxford University Press, 1996.",
  },
  {
    id: "src-de-silva-2005",
    sourceKind: "secondary",
    title: "A History of Sri Lanka",
    authors: ["K. M. de Silva"],
    publicationYear: 2005,
    publisher: "Vijitha Yapa / Penguin",
    citationFormatted:
      "de Silva, K. M. A History of Sri Lanka. Colombo: Vijitha Yapa Publications, 2005.",
  },
  {
    id: "src-bayly-1988",
    sourceKind: "secondary",
    title: "Indian Society and the Making of the British Empire",
    authors: ["C. A. Bayly"],
    publicationYear: 1988,
    publisher: "Cambridge University Press",
    citationFormatted:
      "Bayly, C. A. Indian Society and the Making of the British Empire. Cambridge: Cambridge University Press, 1988.",
  },
  {
    id: "src-pleiades-gazetteer",
    sourceKind: "digital_corpus",
    title: "Pleiades Historical Gazetteer of the Ancient World",
    authors: ["Pleiades Contributors"],
    repository: "Ancient World Mapping Center / ISAW NYU",
    uri: "https://pleiades.stoa.org",
    license: "CC BY 3.0",
    citationFormatted:
      "Pleiades: A Gazetteer of Past Places. Edited by Roger Bagnall et al. https://pleiades.stoa.org.",
  },
  {
    id: "src-pappu-2011",
    sourceKind: "secondary",
    title: "Early Pleistocene presence of Acheulian hominins in South India",
    authors: ["Shanti Pappu", "Yanni Gunnell", "Kumar Akhilesh", "Régis Braucher", "Maurice Taieb", "François Demory", "Nicolas Thouveny"],
    publicationYear: 2011,
    publisher: "Science (AAAS), Vol. 331, Issue 6024, pp. 1596–1599",
    citationFormatted:
      "Pappu, Shanti, et al. 'Early Pleistocene Presence of Acheulian Hominins in South India.' Science 331, no. 6024 (2011): 1596–1599.",
  },
  {
    id: "src-maniku-wijayawardhana-1986",
    sourceKind: "primary",
    title: "Isdhoo Loamaafaanu",
    authors: ["Hassan Ahmed Maniku", "G. D. Wijayawardhana"],
    publicationYear: 1986,
    publisher: "Royal Asiatic Society of Sri Lanka / National Centre for Linguistic and Historical Research, Malé",
    citationFormatted:
      "Maniku, Hassan Ahmed, and G. D. Wijayawardhana, eds. Isdhoo Loamaafaanu. Colombo / Malé: NCLHR, 1986.",
  },
  {
    id: "src-wujastyk-2003",
    sourceKind: "primary",
    title: "The Roots of Ayurveda: Selections from Sanskrit Medical Writings",
    authors: ["Dominik Wujastyk"],
    publicationYear: 2003,
    publisher: "Penguin Classics",
    citationFormatted:
      "Wujastyk, Dominik, trans. The Roots of Ayurveda: Selections from Sanskrit Medical Writings. London: Penguin Classics, 2003.",
  },
  {
    id: "src-klimburg-salter-1997",
    sourceKind: "secondary",
    title: "Tabo: A Lamp for the Kingdom: Early Indo-Tibetan Buddhist Art in the Western Himalaya",
    authors: ["Deborah E. Klimburg-Salter"],
    publicationYear: 1997,
    publisher: "Skira",
    citationFormatted:
      "Klimburg-Salter, Deborah E. Tabo: A Lamp for the Kingdom: Early Indo-Tibetan Buddhist Art in the Western Himalaya. Milan: Skira, 1997.",
  },
  {
    id: "src-desai-1996",
    sourceKind: "secondary",
    title: "The Religious Imagery of Khajuraho",
    authors: ["Devangana Desai"],
    publicationYear: 1996,
    publisher: "Franco-Indian Research",
    citationFormatted:
      "Desai, Devangana. The Religious Imagery of Khajuraho. Mumbai: Franco-Indian Research, 1996.",
  },
  {
    id: "src-dutta-robinson-1995",
    sourceKind: "secondary",
    title: "Rabindranath Tagore: The Myriad-Minded Man",
    authors: ["Krishna Dutta", "Andrew Robinson"],
    publicationYear: 1995,
    publisher: "Bloomsbury",
    citationFormatted:
      "Dutta, Krishna, and Andrew Robinson. Rabindranath Tagore: The Myriad-Minded Man. London: Bloomsbury, 1995.",
  },
  {
    id: "src-sen-1957",
    sourceKind: "secondary",
    title: "Eighteen Fifty-Seven",
    authors: ["S. N. Sen"],
    publicationYear: 1957,
    publisher: "Publications Division, Government of India",
    citationFormatted:
      "Sen, Surendra Nath. Eighteen Fifty-Seven. New Delhi: Publications Division, Government of India, 1957.",
  },
  {
    id: "src-talbot-2001",
    sourceKind: "secondary",
    title: "Precolonial India in Practice: Society, Region, and Identity in Medieval Andhra",
    authors: ["Cynthia Talbot"],
    publicationYear: 2001,
    publisher: "Oxford University Press",
    citationFormatted:
      "Talbot, Cynthia. Precolonial India in Practice: Society, Region, and Identity in Medieval Andhra. New Delhi / New York: Oxford University Press, 2001.",
  },
  {
    id: "src-slusser-1982",
    sourceKind: "secondary",
    title: "Nepal Mandala: A Cultural Study of the Kathmandu Valley",
    authors: ["Mary Shepherd Slusser"],
    publicationYear: 1982,
    publisher: "Princeton University Press",
    citationFormatted:
      "Slusser, Mary Shepherd. Nepal Mandala: A Cultural Study of the Kathmandu Valley. 2 vols. Princeton: Princeton University Press, 1982.",
  },
  {
    id: "src-parratt-2005",
    sourceKind: "primary",
    title: "The Court Chronicle of the Kings of Manipur: The Cheitharol Kumbaba (Vol. 1: 33–1763 CE)",
    authors: ["Saroj Nalini Arambam Parratt"],
    publicationYear: 2005,
    publisher: "Routledge",
    citationFormatted:
      "Parratt, Saroj Nalini Arambam, trans. The Court Chronicle of the Kings of Manipur: The Cheitharol Kumbaba. Vol. 1. London: Routledge, 2005.",
  },
];
