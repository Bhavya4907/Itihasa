"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, PlusCircle, Trash2 } from "lucide-react";
import type { CompletenessAuditItem, DuplicateCandidate } from "@/lib/admin/duplicates";
import { HISTORICAL_ERAS } from "@/lib/chronology";
import type { ContributionSubmission, HistoricalEntity, VerificationStage } from "@/types/historical";

import type { StagedConnectorBatchSummary } from "@/lib/ingestion/staged-reader";

interface AdminDashboardClientProps {
  initialEntities: HistoricalEntity[];
  initialContributions: ContributionSubmission[];
  duplicates: DuplicateCandidate[];
  completenessAudit: CompletenessAuditItem[];
  stagedBatches?: StagedConnectorBatchSummary[];
}

interface ExternalCandidate {
  wikidataId: string;
  title: string;
  description: string;
  sourceUrl: string;
  license: string;
}

const SAMPLE_INGEST_TEMPLATES: Record<"json" | "csv" | "geojson" | "tei-xml", string> = {
  json: JSON.stringify(
    [
      {
        entityType: "place",
        slug: "keeladi-excavation-site",
        canonicalName: "Keeladi Urban Settlement",
        nativeName: "கீழடி",
        summary:
          "Vaigai river basin Sangam-era brick industrial and literate settlement yielding Tamil-Brahmi inscribed potsherds.",
        startYear: -500,
        endYear: 200,
        displayDate: "c. 6th century BCE – 2nd century CE",
        certainty: "well_established",
        regions: ["southern_peninsula"],
        sourceCitation: "Tamil Nadu State Department of Archaeology, Keeladi Report (2019–2023)",
      },
    ],
    null,
    2
  ),
  csv: `entity_type,slug,canonical_name,native_name,start_year,end_year,display_date,certainty,regions,source_citation,summary
place,lothal-dockyard,Lothal Harappan Port,લોથલ,-2400,-1900,c. 2400 - 1900 BCE,well_established,western_gujarat_rajasthan,"S. R. Rao, Lothal and the Indus Civilization (1973)","Harappan tidal dock and bead-making workshop settlement along the Gulf of Khambhat."`,
  geojson: JSON.stringify(
    {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: { type: "Point", coordinates: [78.19, 9.84] },
          properties: {
            name: "Keeladi Excavated Sector",
            entityType: "archaeological_site",
            startYear: -500,
            endYear: 200,
            displayDate: "c. 500 BCE – 200 CE",
            certainty: "well_established",
            sourceCitation: "TNSDA Excavation Gazetteer",
          },
        },
      ],
    },
    null,
    2
  ),
  "tei-xml": `<?xml version="1.0" encoding="UTF-8"?>
<TEI xmlns="http://www.tei-c.org/ns/1.0">
  <teiHeader>
    <fileDesc>
      <titleStmt>
        <title>Hathigumpha Inscription of Kharavela (Opening Lines)</title>
        <idno type="ITIHASA">ITH-TEI-KHARAVELA</idno>
      </titleStmt>
      <publicationStmt>
        <availability><licence>Public Domain / Epigraphia Indica Vol. XX</licence></availability>
      </publicationStmt>
      <sourceDesc>
        <msDesc><msIdentifier><repository>Udayagiri Caves, Odisha (ASI)</repository></msIdentifier></msDesc>
      </sourceDesc>
    </fileDesc>
  </teiHeader>
  <text>
    <body>
      <div type="edition"><p>Namo arihantānam namo sava-sidhānam...</p></div>
      <div type="transliteration"><p>Namo arihantānam namo sava-sidhānam...</p></div>
      <div type="translation"><p>Salutation to the Arhats, salutation to all the Siddhas...</p></div>
    </body>
  </text>
</TEI>`,
};

export function AdminDashboardClient({
  initialEntities,
  initialContributions,
  duplicates,
  completenessAudit,
  stagedBatches = [],
}: AdminDashboardClientProps) {
  const [entities, setEntities] = useState(initialEntities);
  const [contributions, setContributions] = useState(initialContributions);
  const [selectedSlug, setSelectedSlug] = useState(initialEntities[0]?.slug ?? "");
  const selectedEntity = entities.find((e) => e.slug === selectedSlug) ?? entities[0];

  const [editSummary, setEditSummary] = useState(selectedEntity?.summary ?? "");
  const [editStatus, setEditStatus] = useState<VerificationStage>(
    selectedEntity?.verificationStatus ?? "published"
  );
  const [revisionNote, setRevisionNote] = useState("Verified bibliographic alignment");
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Dynamic Create New Record state
  const [newName, setNewName] = useState("");
  const [newNative, setNewNative] = useState("");
  const [newType, setNewType] = useState("place");
  const [newEra, setNewEra] = useState(HISTORICAL_ERAS[3].key);
  const [newRegion, setNewRegion] = useState("deccan");
  const [newDisplayDate, setNewDisplayDate] = useState("");
  const [newStartYear, setNewStartYear] = useState("");
  const [newEndYear, setNewEndYear] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newOverview, setNewOverview] = useState("");
  const [newCitation, setNewCitation] = useState("");
  const [createStatusMsg, setCreateStatusMsg] = useState<string | null>(null);

  // Live External Import (Wikidata & Wikipedia) state
  const [externalQ, setExternalQ] = useState("");
  const [externalCandidates, setExternalCandidates] = useState<ExternalCandidate[]>([]);
  const [externalStatus, setExternalStatus] = useState<string | null>(null);
  const [searchingExternal, setSearchingExternal] = useState(false);

  // Structured Ingestion state
  const [ingestFormat, setIngestFormat] = useState<"json" | "csv" | "geojson" | "tei-xml">("json");
  const [ingestPayload, setIngestPayload] = useState(SAMPLE_INGEST_TEMPLATES.json);
  const [ingestReport, setIngestReport] = useState<string | null>(null);

  const handleSelectEntity = (slug: string) => {
    setSelectedSlug(slug);
    const found = entities.find((e) => e.slug === slug);
    if (found) {
      setEditSummary(found.summary);
      setEditStatus(found.verificationStatus);
    }
    setSaveMessage(null);
  };

  const handlePatchEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEntity) return;
    setSaveMessage(null);

    const res = await fetch("/api/admin/entities", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: selectedEntity.slug,
        summary: editSummary,
        verificationStatus: editStatus,
        revisionSummary: revisionNote,
        editorName: "Senior Editorial Desk",
      }),
    });
    const data = await res.json();
    if (res.ok && data.entity) {
      setEntities((prev) =>
        prev.map((ent) => (ent.slug === data.entity.slug ? data.entity : ent))
      );
      setSaveMessage(`Saved revision #${data.entity.revisions.length} for ${data.entity.canonicalName}.`);
    } else {
      setSaveMessage(data.error || "Update failed.");
    }
  };

  const handleDeleteEntity = async () => {
    if (!selectedEntity) return;
    const res = await fetch(
      `/api/admin/entities?slug=${encodeURIComponent(selectedEntity.slug)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      const remaining = entities.filter((e) => e.slug !== selectedEntity.slug);
      setEntities(remaining);
      if (remaining[0]) {
        handleSelectEntity(remaining[0].slug);
      }
      setSaveMessage(`Removed ${selectedEntity.canonicalName} from active repository.`);
    }
  };

  const handleCreateEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateStatusMsg(null);

    const res = await fetch("/api/admin/entities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entityType: newType,
        canonicalName: newName,
        nativeName: newNative.trim() || undefined,
        summary: newSummary,
        overview: newOverview,
        startYear: newStartYear.trim() ? Number.parseInt(newStartYear, 10) : null,
        endYear: newEndYear.trim() ? Number.parseInt(newEndYear, 10) : null,
        displayDate: newDisplayDate,
        certainty: "approximate",
        eraKey: newEra,
        regions: [newRegion],
        topics: ["Dynamic Editorial Record"],
        sourceCitation: newCitation,
        verificationStatus: "published",
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      const msg = Array.isArray(data.details)
        ? data.details.map((d: { message: string }) => d.message).join("; ")
        : data.error;
      setCreateStatusMsg(`Error: ${msg}`);
      return;
    }

    setEntities((prev) => [data.entity, ...prev]);
    handleSelectEntity(data.entity.slug);
    setNewName("");
    setNewNative("");
    setNewDisplayDate("");
    setNewStartYear("");
    setNewEndYear("");
    setNewSummary("");
    setNewOverview("");
    setNewCitation("");
    setCreateStatusMsg(`Published dynamic record: ${data.entity.canonicalName} (/encyclopedia/${data.entity.slug}).`);
  };

  const handleSearchExternal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!externalQ.trim()) return;
    setSearchingExternal(true);
    setExternalStatus(null);
    try {
      const res = await fetch(
        `/api/admin/fetch-external?q=${encodeURIComponent(externalQ.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setExternalStatus(data.error || "External search failed.");
        setExternalCandidates([]);
      } else {
        setExternalCandidates(data.candidates ?? []);
        setExternalStatus(
          data.candidates?.length
            ? `Found ${data.candidates.length} open Wikidata entries.`
            : "No matching Wikidata records."
        );
      }
    } catch {
      setExternalStatus("Network request failed.");
    } finally {
      setSearchingExternal(false);
    }
  };

  const handleImportExternalCandidate = async (cand: ExternalCandidate) => {
    setExternalStatus(`Importing ${cand.title}...`);
    const res = await fetch("/api/admin/fetch-external", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: cand.title,
        wikidataId: cand.wikidataId,
        description: cand.description,
        entityType: "place",
      }),
    });
    const data = await res.json();
    if (res.ok && data.entity) {
      setEntities((prev) => [data.entity, ...prev]);
      handleSelectEntity(data.entity.slug);
      setExternalStatus(
        `Imported "${data.entity.canonicalName}" (${cand.wikidataId}) into Source Verification! Select it in the Entity Editor to publish.`
      );
    } else {
      setExternalStatus(data.error || "Import failed.");
    }
  };

  const handleReviewDecision = async (
    contributionId: string,
    decision: "advance_to_review" | "approve" | "request_changes" | "reject"
  ) => {
    const res = await fetch("/api/admin/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contributionId,
        reviewer: "Editorial Board Reviewer",
        decision,
        comment: `Reviewed via /admin workflow (${decision}).`,
      }),
    });
    const data = await res.json();
    if (res.ok && data.contribution) {
      setContributions((prev) =>
        prev.map((c) => (c.id === contributionId ? data.contribution : c))
      );
    }
  };

  const handleIngest = async (commitAsDraft: boolean) => {
    setIngestReport(null);
    const res = await fetch("/api/admin/ingest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        format: ingestFormat,
        payload: ingestPayload,
        commitAsDraft,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setIngestReport(`Error: ${data.error}`);
      return;
    }
    const { result, committedCount } = data;
    setIngestReport(
      `Parsed ${result.accepted.length} valid record(s) with ${result.errors.length} error(s).${
        commitAsDraft
          ? ` Queued ${committedCount} new record(s) into Source Verification.`
          : " (Dry-run validation only)"
      }`
    );
  };

  return (
    <div className="space-y-8">
      {/* Status & Open Export Toolbar */}
      <section className="archival-surface flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Single-user development store
          </p>
          <p className="text-sm text-[var(--text-ink-muted)]">
            Create new historical records dynamically, import live records from Wikidata/Wikipedia, review community submissions, ingest JSON/CSV/GeoJSON/TEI-XML, and export open datasets.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/api/export?format=json"
            className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            Export JSON
          </a>
          <a
            href="/api/export?format=csv"
            className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            Export CSV
          </a>
          <a
            href="/api/export?format=geojson"
            className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            Export GeoJSON
          </a>
        </div>
      </section>

      {/* Dynamic Creation & Live Open-Data Import Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleCreateEntity} className="archival-surface p-6 space-y-3 lg:col-span-6">
          <div className="flex items-center gap-2">
            <PlusCircle className="h-4 w-4 text-[var(--accent-terracotta)]" />
            <h2 className="font-editorial text-2xl font-semibold">
              Create New Historical Record (Dynamic CRUD)
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <label>
              <span className="mb-1 block font-medium">Canonical Name *</span>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Malik Ambar"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              />
            </label>
            <label>
              <span className="mb-1 block font-medium">Native Name / Script</span>
              <input
                type="text"
                value={newNative}
                onChange={(e) => setNewNative(e.target.value)}
                placeholder="e.g. ملک عنبر"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <label>
              <span className="mb-1 block font-medium">Entity Type</span>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
              >
                <option value="person">Person</option>
                <option value="place">Place</option>
                <option value="kingdom">Kingdom</option>
                <option value="empire">Empire</option>
                <option value="dynasty">Dynasty</option>
                <option value="event">Event</option>
                <option value="archaeological_site">Archaeological Site</option>
              </select>
            </label>
            <label>
              <span className="mb-1 block font-medium">Era</span>
              <select
                value={newEra}
                onChange={(e) => setNewEra(e.target.value)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
              >
                {HISTORICAL_ERAS.map((era) => (
                  <option key={era.key} value={era.key}>
                    {era.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1 block font-medium">Region</span>
              <select
                value={newRegion}
                onChange={(e) => setNewRegion(e.target.value)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-2"
              >
                <option value="indus_northwest">Indus &amp; Northwest</option>
                <option value="gangetic_plain">Gangetic Plain</option>
                <option value="deccan">Deccan Plateau</option>
                <option value="southern_peninsula">Southern Peninsula</option>
                <option value="eastern_bengal_odisha">Bengal &amp; Odisha</option>
                <option value="northeast_india">Northeast India</option>
                <option value="western_gujarat_rajasthan">Gujarat &amp; Rajasthan</option>
                <option value="central_india">Central India</option>
                <option value="himalayan_kashmir">Himalayas &amp; Kashmir</option>
              </select>
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <label>
              <span className="mb-1 block font-medium">Start Year (-BCE / +CE)</span>
              <input
                type="number"
                value={newStartYear}
                onChange={(e) => setNewStartYear(e.target.value)}
                placeholder="e.g. 1548"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              />
            </label>
            <label>
              <span className="mb-1 block font-medium">End Year (-BCE / +CE)</span>
              <input
                type="number"
                value={newEndYear}
                onChange={(e) => setNewEndYear(e.target.value)}
                placeholder="e.g. 1626"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              />
            </label>
            <label>
              <span className="mb-1 block font-medium">Display Date *</span>
              <input
                type="text"
                required
                value={newDisplayDate}
                onChange={(e) => setNewDisplayDate(e.target.value)}
                placeholder="1548 – 1626 CE"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              />
            </label>
          </div>

          <label className="block text-xs">
            <span className="mb-1 block font-medium">Summary *</span>
            <input
              type="text"
              required
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Concise 1-sentence encyclopedic summary..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            />
          </label>

          <label className="block text-xs">
            <span className="mb-1 block font-medium">Overview Prose *</span>
            <textarea
              rows={3}
              required
              value={newOverview}
              onChange={(e) => setNewOverview(e.target.value)}
              placeholder="Full overview paragraph(s)..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-2.5"
            />
          </label>

          <label className="block text-xs">
            <span className="mb-1 block font-medium">Source Citation *</span>
            <input
              type="text"
              required
              value={newCitation}
              onChange={(e) => setNewCitation(e.target.value)}
              placeholder="Author, Title, Publisher, Year, Pages"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            />
          </label>

          <button
            type="submit"
            className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            Create &amp; Publish Record
          </button>

          {createStatusMsg ? (
            <p className="text-xs font-medium text-[var(--accent-forest)]">{createStatusMsg}</p>
          ) : null}
        </form>

        {/* Live External Wikidata / Wikipedia Search & Import */}
        <section className="archival-surface p-6 space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-[var(--accent-terracotta)]" />
            <h2 className="font-editorial text-2xl font-semibold">
              Live External Open-Data Import (Wikidata &amp; Wikipedia)
            </h2>
          </div>
          <p className="text-xs text-[var(--text-ink-muted)]">
            Fetch live records from Wikidata &amp; Wikipedia REST APIs directly into ITIHASA&apos;s Source Verification queue with CC0 / CC BY-SA attribution.
          </p>

          <form onSubmit={handleSearchExternal} className="flex gap-2">
            <input
              type="search"
              value={externalQ}
              onChange={(e) => setExternalQ(e.target.value)}
              placeholder="Search Wikidata (e.g. Hampi, Konark, Razia Sultana, Lothal)..."
              className="flex-1 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={searchingExternal}
              className="bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              {searchingExternal ? "Searching..." : "Query Live"}
            </button>
          </form>

          {externalStatus ? (
            <p className="text-xs text-[var(--text-ink-muted)]">{externalStatus}</p>
          ) : null}

          <div className="max-h-72 space-y-2 overflow-y-auto">
            {externalCandidates.map((cand) => (
              <div
                key={cand.wikidataId}
                className="flex items-start justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3 text-xs"
              >
                <div>
                  <span className="font-mono text-[10px] text-[var(--accent-terracotta)]">
                    {cand.wikidataId}
                  </span>
                  <h3 className="font-semibold text-[var(--text-ink)]">{cand.title}</h3>
                  <p className="text-[var(--text-ink-muted)]">{cand.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleImportExternalCandidate(cand)}
                  className="shrink-0 bg-[var(--accent-forest)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#FAF8F3]"
                >
                  Import Draft
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Entity Editor & Revision State */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handlePatchEntity} className="archival-surface p-6 space-y-4 lg:col-span-6">
          <h2 className="font-editorial text-2xl font-semibold">
            Entity Editor &amp; Publication Control
          </h2>
          <label className="block text-xs">
            <span className="mb-1 block font-medium">Select Record ({entities.length})</span>
            <select
              value={selectedSlug}
              onChange={(e) => handleSelectEntity(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            >
              {entities.map((ent) => (
                <option key={ent.slug} value={ent.slug}>
                  {ent.canonicalName} [{ent.permanentId}] — {ent.verificationStatus}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs">
            <span className="mb-1 block font-medium">Editorial Summary</span>
            <textarea
              rows={3}
              value={editSummary}
              onChange={(e) => setEditSummary(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs">
              <span className="mb-1 block font-medium">Verification Stage</span>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as VerificationStage)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              >
                <option value="imported">Imported (Awaiting Review)</option>
                <option value="unreviewed">Unreviewed</option>
                <option value="draft">Draft</option>
                <option value="source_verification">Source Verification</option>
                <option value="editorial_review">Editorial Review</option>
                <option value="editorially_reviewed">Editorially Reviewed</option>
                <option value="independently_reviewed">Independently Reviewed</option>
                <option value="published">Published (Public)</option>
                <option value="disputed">Disputed</option>
                <option value="needs_correction">Requires Correction</option>
                <option value="archived">Archived / Unpublished</option>
              </select>
            </label>
            <label className="text-xs">
              <span className="mb-1 block font-medium">Revision Log Message</span>
              <input
                type="text"
                value={revisionNote}
                onChange={(e) => setRevisionNote(e.target.value)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
              >
                Commit Revision
              </button>
              <button
                type="button"
                onClick={handleDeleteEntity}
                className="inline-flex items-center gap-1 border border-[#8B3A2E]/60 px-3 py-2 text-xs text-[#8B3A2E]"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
            {selectedEntity ? (
              <Link
                href={`/encyclopedia/${selectedEntity.slug}`}
                className="text-xs text-[var(--accent-terracotta)] hover:underline"
              >
                View Public Record →
              </Link>
            ) : null}
          </div>

          {saveMessage ? (
            <p className="text-xs font-medium text-[var(--accent-forest)]">{saveMessage}</p>
          ) : null}
        </form>

        {/* Structured Ingestion Adapter Console */}
        <section className="archival-surface p-6 space-y-4 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-2xl font-semibold">
              Batch File / Schema Ingestion Adapters
            </h2>
            <div className="flex gap-1.5 text-xs">
              {(["json", "csv", "geojson", "tei-xml"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => {
                    setIngestFormat(fmt);
                    setIngestPayload(SAMPLE_INGEST_TEMPLATES[fmt]);
                    setIngestReport(null);
                  }}
                  className={`border px-2.5 py-1 uppercase ${
                    ingestFormat === fmt
                      ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-parchment)]"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows={8}
            value={ingestPayload}
            onChange={(e) => setIngestPayload(e.target.value)}
            aria-label="Structured dataset ingestion payload"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3 font-mono text-xs"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleIngest(false)}
              className="border border-[var(--border-strong)] px-4 py-2 text-xs font-medium uppercase tracking-wider"
            >
              Validate Schema Only
            </button>
            <button
              type="button"
              onClick={() => handleIngest(true)}
              className="bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#FAF8F3]"
            >
              Import to Source Verification
            </button>
          </div>

          {ingestReport ? (
            <p className="border-l-2 border-[var(--accent-forest)] bg-[var(--bg-parchment)] p-3 text-xs">
              {ingestReport}
            </p>
          ) : null}
        </section>
      </div>

      {/* Editorial Review Queue */}
      <section className="archival-surface p-6 space-y-4">
        <h2 className="font-editorial text-2xl font-semibold">
          Editorial Moderation &amp; Source Verification Queue ({contributions.length})
        </h2>
        <div className="space-y-3">
          {contributions.map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 md:flex-row md:items-center"
            >
              <div className="space-y-1 max-w-3xl">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
                  {c.status.replaceAll("_", " ")} · {c.contributionType.replaceAll("_", " ")}
                </span>
                <h3 className="font-editorial text-xl font-semibold">{c.title}</h3>
                <p className="text-xs text-[var(--text-ink-muted)]">
                  By {c.contributorName} — Source: {c.sourceJustification}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleReviewDecision(c.id, "advance_to_review")}
                  className="border border-[var(--border-strong)] px-3 py-1.5 text-xs"
                >
                  Advance to Review
                </button>
                <button
                  type="button"
                  onClick={() => handleReviewDecision(c.id, "approve")}
                  className="bg-[var(--accent-forest)] px-3 py-1.5 text-xs text-[#FAF8F3]"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleReviewDecision(c.id, "request_changes")}
                  className="border border-[#9C583E] px-3 py-1.5 text-xs text-[#9C583E]"
                >
                  Request Revision
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Staged Institutional Intake Batches */}
      <section className="archival-surface p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Connector Staging Queue (data/intake/staged)
            </p>
            <h2 className="font-editorial text-2xl font-semibold">
              Staged Institutional Imports Awaiting Verification ({stagedBatches.length} Connectors)
            </h2>
          </div>
          <span className="text-xs text-[var(--text-ink-muted)]">
            Imported items stay flagged as &ldquo;imported&rdquo; until reviewed and sourced.
          </span>
        </div>

        {stagedBatches.length === 0 ? (
          <p className="text-xs text-[var(--text-ink-muted)]">
            No local staged batches currently stored. Run <code>npm run ingest -- --source=cma --limit=4</code> in local CLI mode to inspect staged candidate batches here.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {stagedBatches.map((batch) => (
              <div
                key={batch.connectorId}
                className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1.5">
                  <strong className="uppercase tracking-wider text-[var(--accent-forest)]">
                    {batch.connectorId}
                  </strong>
                  <span className="font-mono text-[var(--text-ink-muted)]">
                    {batch.fileCount} staged file{batch.fileCount === 1 ? "" : "s"}
                  </span>
                </div>
                <ul className="max-h-40 space-y-1.5 overflow-y-auto">
                  {batch.items.map((item) => (
                    <li
                      key={item.fileName}
                      className="flex flex-wrap items-center justify-between gap-1 border-b border-[var(--border-hairline)] pb-1 last:border-none"
                    >
                      <span className="font-medium truncate max-w-[220px]">
                        {item.canonicalName}
                      </span>
                      <span className="text-[11px] text-[var(--text-ink-muted)]">
                        {item.license} · {item.duplicateMatches > 0 ? `${item.duplicateMatches} dup candidate` : `${item.qualityFlags.length} flags`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Duplicate Detection & Incomplete Records */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="archival-surface p-6 space-y-3">
          <h2 className="font-editorial text-2xl font-semibold">
            Possible Duplicate Detection ({duplicates.length})
          </h2>
          {duplicates.length === 0 ? (
            <p className="text-xs text-[var(--text-ink-muted)]">
              No duplicate canonical titles or colliding aliases detected across the corpus.
            </p>
          ) : (
            <ul className="space-y-2 text-xs">
              {duplicates.map((dup, idx) => (
                <li key={idx} className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3">
                  <strong>{dup.entityA.canonicalName}</strong> ({dup.entityA.permanentId}) ↔{" "}
                  <strong>{dup.entityB.canonicalName}</strong> ({dup.entityB.permanentId}) —{" "}
                  <span className="text-[var(--accent-terracotta)]">
                    {dup.similarityScore}% match ({dup.reason})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="archival-surface p-6 space-y-3">
          <h2 className="font-editorial text-2xl font-semibold">
            Record Completeness Audit (Lowest Scores First)
          </h2>
          <div className="max-h-64 overflow-y-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-strong)] text-[var(--text-ink-muted)]">
                  <th className="py-1.5 pr-3">Entity</th>
                  <th className="py-1.5 pr-3">Score</th>
                  <th className="py-1.5">Missing Items</th>
                </tr>
              </thead>
              <tbody>
                {completenessAudit.slice(0, 10).map((item) => (
                  <tr key={item.slug} className="border-b border-[var(--border-hairline)]">
                    <td className="py-2 pr-3 font-medium">{item.canonicalName}</td>
                    <td className="py-2 pr-3 font-mono">{item.score}%</td>
                    <td className="py-2 text-[var(--text-ink-muted)]">
                      {item.missingFields.length > 0 ? item.missingFields.join(", ") : "Complete"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
