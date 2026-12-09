"use client";

import { useState } from "react";
import type { ContributionSubmission } from "@/types/historical";

export function ContributeClient({
  initialContributions,
  entitySlugs,
}: {
  initialContributions: ContributionSubmission[];
  entitySlugs: Array<{ slug: string; name: string }>;
}) {
  const [contributions, setContributions] = useState(initialContributions);
  const [contributorName, setContributorName] = useState("");
  const [contributionType, setContributionType] =
    useState<ContributionSubmission["contributionType"]>("correction");
  const [targetEntitySlug, setTargetEntitySlug] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [sourceJustification, setSourceJustification] = useState("");
  const [startYearInput, setStartYearInput] = useState("");
  const [endYearInput, setEndYearInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const payload = {
        contributorName,
        contributionType,
        targetEntitySlug: targetEntitySlug || undefined,
        title,
        summary,
        sourceJustification,
        proposedStartYear: startYearInput.trim() ? Number.parseInt(startYearInput, 10) : null,
        proposedEndYear: endYearInput.trim() ? Number.parseInt(endYearInput, 10) : null,
      };

      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        const issueMsg = Array.isArray(data.details)
          ? data.details.map((d: { message: string }) => d.message).join("; ")
          : data.error;
        setErrorMsg(issueMsg || "Validation failed");
        return;
      }

      setContributions((prev) => [data.contribution, ...prev]);
      setTitle("");
      setSummary("");
      setSourceJustification("");
      setStartYearInput("");
      setEndYearInput("");
      setSuccessMsg(
        "Submission queued for source verification. Public contributions never appear in the verified encyclopedia until reviewed by editors."
      );
    } catch {
      setErrorMsg("Unable to submit contribution.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="archival-surface p-6 space-y-4 lg:col-span-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Editorial Intake Form
          </p>
          <h2 className="font-editorial text-2xl font-semibold">
            Submit Historical Record, Correction or Citation
          </h2>
          <p className="mt-1 text-xs text-[var(--text-ink-muted)]">
            All submissions require verifiable primary or peer-reviewed secondary citations and pass through Source Verification → Editorial Review before publication.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs">
            <span className="mb-1 block font-medium">Contributor Name *</span>
            <input
              type="text"
              required
              value={contributorName}
              onChange={(e) => setContributorName(e.target.value)}
              placeholder="e.g. Dr. Meera Sen"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            />
          </label>

          <label className="text-xs">
            <span className="mb-1 block font-medium">Submission Type *</span>
            <select
              value={contributionType}
              onChange={(e) =>
                setContributionType(e.target.value as ContributionSubmission["contributionType"])
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            >
              <option value="correction">Factual / Chronological Correction</option>
              <option value="citation_addition">Add Primary/Academic Citation</option>
              <option value="new_entity">Propose New Historical Entity</option>
              <option value="translation">Script / Multilingual Translation</option>
              <option value="geodata">Geospatial Coordinate / Boundary Note</option>
            </select>
          </label>
        </div>

        <label className="block text-xs">
          <span className="mb-1 block font-medium">Target Existing Record (if applicable)</span>
          <select
            value={targetEntitySlug}
            onChange={(e) => setTargetEntitySlug(e.target.value)}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
          >
            <option value="">-- New record or general entry --</option>
            {entitySlugs.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs">
          <span className="mb-1 block font-medium">Submission Title *</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Concise summary of proposed addition or correction"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs">
            <span className="mb-1 block font-medium">Proposed Start Year (-BCE / +CE, non-zero)</span>
            <input
              type="number"
              value={startYearInput}
              onChange={(e) => setStartYearInput(e.target.value)}
              placeholder="e.g. -250 or 1674"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            />
          </label>
          <label className="text-xs">
            <span className="mb-1 block font-medium">Proposed End Year (-BCE / +CE, non-zero)</span>
            <input
              type="number"
              value={endYearInput}
              onChange={(e) => setEndYearInput(e.target.value)}
              placeholder="e.g. -185 or 1818"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            />
          </label>
        </div>

        <label className="block text-xs">
          <span className="mb-1 block font-medium">Detailed Historical Content *</span>
          <textarea
            rows={4}
            required
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Provide verifiable evidence, distinguish primary facts from interpretation, and note uncertainties..."
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1 block font-medium">Source &amp; Page Justification *</span>
          <textarea
            rows={2}
            required
            value={sourceJustification}
            onChange={(e) => setSourceJustification(e.target.value)}
            placeholder="Author, Title, Publisher/Repository, Year, Page/Inscription number..."
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
          />
        </label>

        {errorMsg ? (
          <p className="border border-[#8B3A2E]/40 bg-[#8B3A2E]/10 p-2.5 text-xs text-[#8B3A2E]">
            {errorMsg}
          </p>
        ) : null}
        {successMsg ? (
          <p className="border border-[#333F34]/40 bg-[#333F34]/10 p-2.5 text-xs text-[var(--accent-forest)]">
            {successMsg}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[var(--accent-forest)] py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F3] hover:opacity-95"
        >
          {submitting ? "Submitting to Queue..." : "Submit for Source Verification"}
        </button>
      </form>

      {/* Public Moderation Pipeline Ledger */}
      <section className="space-y-4 lg:col-span-6">
        <div className="archival-surface p-6">
          <h2 className="font-editorial text-2xl font-semibold">
            Editorial Moderation Queue ({contributions.length})
          </h2>
          <p className="mt-1 text-xs text-[var(--text-ink-muted)]">
            Transparent audit trail of submitted proposals. Editors review citations in{" "}
            <a href="/admin" className="text-[var(--accent-terracotta)] underline">
              /admin
            </a>
            .
          </p>

          <div className="mt-4 space-y-4">
            {contributions.map((item) => (
              <article
                key={item.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider">
                  <span className="font-semibold text-[var(--accent-terracotta)]">
                    {item.contributionType.replaceAll("_", " ")}
                  </span>
                  <span className="border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-2 py-0.5 font-medium">
                    Stage: {item.status.replaceAll("_", " ")}
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-semibold">{item.title}</h3>
                <p className="text-xs text-[var(--text-ink-muted)]">
                  Submitted by {item.contributorName}
                </p>
                <p className="text-xs leading-relaxed">{item.summary}</p>
                <p className="border-l-2 border-[var(--accent-sandstone)] pl-2.5 text-[11px] text-[var(--text-ink-muted)]">
                  <strong>Citation Basis:</strong> {item.sourceJustification}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
