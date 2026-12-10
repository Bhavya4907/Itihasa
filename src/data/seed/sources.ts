import { CMA_SOURCES } from "./cma-collection";
import { HERITAGE_SOURCES } from "./heritage-places";
import { MET_SOURCES } from "./met-collection";
import type { SourceRecord } from "@/types/historical";

export const VERIFIED_SOURCES: SourceRecord[] = [
  ...MET_SOURCES,
  ...CMA_SOURCES,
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
];
