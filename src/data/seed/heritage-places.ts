import type { HistoricalEntity, SourceRecord, SubcontinentRegion } from "@/types/historical";

interface Site {
  id: number; slug: string; name: string; country: string; province: string; region: SubcontinentRegion;
  era: string; begin: number; end: number; period: string; topic: string; account: string;
  latitude: number; longitude: number; tentative: boolean;
}

const sites: Site[] = [
  {
    "id": 5917,
    "slug": "burzahom",
    "name": "Burzahom",
    "country": "India",
    "province": "Kashmir Valley",
    "region": "himalayan_kashmir",
    "era": "prehistoric-neolithic",
    "begin": -3000,
    "end": -1000,
    "period": "c. 3000–1000 BCE · settlement sequence",
    "topic": "Domestic architecture",
    "account": "At Burzahom, excavated homes trace a shift from pits dug below ground to buildings on the surface. The sequence spans several phases of settlement.",
    "latitude": 34.166667,
    "longitude": 74.866667,
    "tentative": true
  },
  {
    "id": 5918,
    "slug": "lothal",
    "name": "Lothal",
    "country": "India",
    "province": "Gujarat",
    "region": "western_gujarat_rajasthan",
    "era": "indus-chalcolithic",
    "begin": -2400,
    "end": -1600,
    "period": "c. 2400–1600 BCE · Harappan occupation",
    "topic": "Craft and exchange",
    "account": "Bead-making evidence at Lothal connects craft production to a settlement near the Gulf of Khambat. Objects from outside Gujarat point to longer-distance exchange.",
    "latitude": 22.521389,
    "longitude": 72.249444,
    "tentative": true
  },
  {
    "id": 666,
    "slug": "lumbini-pillar",
    "name": "Ashoka’s pillar at Lumbini",
    "country": "Nepal",
    "province": "Rupandehi",
    "region": "gangetic_plain",
    "era": "maurya-post-maurya",
    "begin": -249,
    "end": -249,
    "period": "249 BCE · pillar dedication",
    "topic": "Inscriptions",
    "account": "The inscription on the pillar at Lumbini places a visit by Ashoka at this pilgrimage site. Its date anchors the visit in the history of the Mauryan court.",
    "latitude": 27.46889,
    "longitude": 83.27611,
    "tentative": false
  },
  {
    "id": 322,
    "slug": "paharpur",
    "name": "Somapura Mahavihara at Paharpur",
    "country": "Bangladesh",
    "province": "Naogaon",
    "region": "eastern_bengal_odisha",
    "era": "classical-early-medieval",
    "begin": 770,
    "end": 1200,
    "period": "Late 8th–12th century · monastic centre",
    "topic": "Buddhist learning",
    "account": "A clay seal recovered at Paharpur identifies Dharmapala as the monastery’s founder. Its central shrine and surrounding cells preserve the plan of a major Buddhist institution.",
    "latitude": 25.033333,
    "longitude": 88.983333,
    "tentative": false
  },
  {
    "id": 202,
    "slug": "sigiriya",
    "name": "Sigiriya",
    "country": "Sri Lanka",
    "province": "Matale",
    "region": "sri_lanka_maldives",
    "era": "classical-early-medieval",
    "begin": 477,
    "end": 495,
    "period": "477–495 CE · Kassapa I’s capital",
    "topic": "Urban architecture",
    "account": "At Sigiriya the approaches to a royal capital climbed the granite outcrop itself. Galleries and stairways linked the slopes to the summit during the reign of Kassapa I.",
    "latitude": 7.95,
    "longitude": 80.75,
    "tentative": false
  },
  {
    "id": 1711,
    "slug": "charaideo-moidams",
    "name": "Moidams of Charaideo",
    "country": "India",
    "province": "Assam",
    "region": "northeast_india",
    "era": "sultanate-regional-empires",
    "begin": 1201,
    "end": 1900,
    "period": "13th–19th centuries · royal burial tradition",
    "topic": "Funerary architecture",
    "account": "The Tai-Ahom royal burial ground at Charaideo brings mounds, water and forest together in a ritual landscape. Its use extended across roughly six centuries.",
    "latitude": 26.941175,
    "longitude": 94.87635,
    "tentative": false
  },
  {
    "id": 5812,
    "slug": "male-friday-mosque",
    "name": "Malé Friday Mosque",
    "country": "Maldives",
    "province": "Malé",
    "region": "maritime_islands",
    "era": "early-modern-mughal-maratha",
    "begin": 1656,
    "end": 1658,
    "period": "1656–1658 · construction",
    "topic": "Coral-stone architecture",
    "account": "Sultan Ibrahim Iskandar I commissioned a larger Friday mosque at Malé in 1656. The Maldivian submission records its completion in 1658 and describes its coral-stone construction.",
    "latitude": 4.177997,
    "longitude": 73.512378,
    "tentative": true
  },
  {
    "id": 208,
    "slug": "bamiyan-cliff",
    "name": "Bamiyan cliff and monastic caves",
    "country": "Afghanistan",
    "province": "Bamiyan",
    "region": "transregional_afghan_central_asia",
    "era": "classical-early-medieval",
    "begin": 201,
    "end": 500,
    "period": "3rd–5th centuries · monastic caves",
    "topic": "Buddhist art",
    "account": "The cliff at Bamiyan contains caves used for monasteries and chapels. The two large niches belong to the same protected landscape. They mark the former positions of the standing Buddhas destroyed in 2001.",
    "latitude": 34.846942,
    "longitude": 67.825247,
    "tentative": false
  },
];

function listing(site: Site) {
  return "https://whc.unesco.org/en/" + (site.tentative ? "tentativelists/" : "list/") + site.id + "/";
}

export const HERITAGE_SOURCES: SourceRecord[] = sites.map(site => ({
  id: "whc-" + site.id, title: site.name, authors: [site.tentative ? "State Party submission" : "UNESCO World Heritage Centre"],
  sourceKind: "archival_record", uri: listing(site),
  citationFormatted: site.name + ". " + (site.tentative ? "Tentative List submission" : "World Heritage List") + ", reference " + site.id + ".",
}));

export const HERITAGE_PLACES: HistoricalEntity[] = sites.map(site => {
  const sourceId = "whc-" + site.id;
  const citations = [{ sourceId, url: listing(site), pageReference: site.tentative ? "Description" : "Description and statement of significance" }];
  return {
    permanentId: "ITH-WHC-" + site.id, slug: site.slug, entityType: "place", canonicalName: site.name, summary: site.account,
    overview: [], historicalBackground: [], eraKey: site.era, regions: [site.region], topics: [site.topic], alternateNames: [],
    date: { startYear: site.begin, endYear: site.end, displayLabel: site.period, precision: "circa", certainty: "approximate" },
    timelineTrack: "architecture", infobox: { Location: site.province + ", " + site.country, "Documented period": site.period },
    claims: [{ id: site.slug + "-history", category: "interpretation", claimText: site.account, certainty: "well_established", consensusLevel: "consensus", citations }],
    placeDetails: { placeType: site.id === 5812 ? "mosque" : "archaeological_site", historicalNames: [], modernCountry: site.country, modernAdminArea: site.province,
      latitude: site.latitude, longitude: site.longitude, coordinateSource: { title: "UNESCO listing " + site.id + (site.id === 208 ? ", component 208-001" : ""), url: listing(site) + (site.tentative ? "" : "maps/") } },
    uncertaintyNotes: ["The dates describe the phase named above. The map point locates the site and does not delimit its historic extent."], media: [], citations,
    verificationStatus: "published", sourceCheck: { date: "2026-12-11", scope: "Site account, historical phase and map reference checked against the listing.", sourceId },
    completenessScore: 50, recentlyUpdatedAt: "2026-12-11", revisions: [],
  };
});

