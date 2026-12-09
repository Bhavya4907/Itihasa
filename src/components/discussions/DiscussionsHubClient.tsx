"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MessageSquare, Pin, Search, ThumbsUp } from "lucide-react";
import type {
  DiscussionCategory,
  DiscussionStatus,
  DiscussionThread,
} from "@/types/historical";

interface DiscussionsHubClientProps {
  initialThreads: DiscussionThread[];
  entityOptions: Array<{ slug: string; name: string }>;
}

const CATEGORY_LABELS: Record<DiscussionCategory, string> = {
  evidence_check: "Evidence Check",
  chronology: "Chronology",
  historiography: "Historiography",
  translation: "Translation & Script",
  identification: "Identification",
  general_seminar: "General Seminar",
};

export function DiscussionsHubClient({
  initialThreads,
  entityOptions,
}: DiscussionsHubClientProps) {
  const [threads, setThreads] = useState<DiscussionThread[]>(initialThreads);
  const [searchQ, setSearchQ] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<DiscussionCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<DiscussionStatus | "all">("all");
  const [composerOpen, setComposerOpen] = useState(false);

  // Composer state
  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState<DiscussionThread["authorRole"]>("contributor");
  const [category, setCategory] = useState<DiscussionCategory>("general_seminar");
  const [targetSlug, setTargetSlug] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [citationRef, setCitationRef] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const visibleThreads = useMemo(() => {
    return threads.filter((t) => {
      if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (searchQ.trim()) {
        const q = searchQ.trim().toLowerCase();
        const hit =
          t.title.toLowerCase().includes(q) ||
          t.body.toLowerCase().includes(q) ||
          (t.targetTitle ?? "").toLowerCase().includes(q) ||
          t.replies.some((r) => r.body.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [threads, categoryFilter, statusFilter, searchQ]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const matched = entityOptions.find((opt) => opt.slug === targetSlug);
      const res = await fetch("/api/discussions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          targetType: targetSlug ? "entity" : "general",
          targetSlug: targetSlug || undefined,
          targetTitle: matched?.name,
          category,
          authorName,
          authorRole,
          body,
          citationRef: citationRef.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          Array.isArray(data.details)
            ? data.details.map((d: { message: string }) => d.message).join("; ")
            : data.error
        );
        return;
      }
      setThreads((prev) => [data.thread, ...prev]);
      setTitle("");
      setBody("");
      setCitationRef("");
      setComposerOpen(false);
    } catch {
      setErrorMsg("Unable to create thread.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = async (threadId: string) => {
    const res = await fetch(`/api/discussions/${threadId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "upvote" }),
    });
    if (res.ok) {
      const data = await res.json();
      setThreads((prev) => prev.map((t) => (t.id === threadId ? data.thread : t)));
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter & New Thread Toolbar */}
      <section className="archival-surface p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[var(--text-ink-muted)]" />
            <input
              type="search"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search discussion topics, citations, or entities..."
              aria-label="Search scholarly discussions"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] py-2 pl-9 pr-3 text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as DiscussionCategory | "all")}
              className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            >
              <option value="all">All Categories</option>
              {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as DiscussionStatus | "all")}
              className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            >
              <option value="all">Open &amp; Resolved</option>
              <option value="open">Open</option>
              <option value="under_review">Under Review</option>
              <option value="resolved">Resolved</option>
            </select>

            <button
              type="button"
              onClick={() => setComposerOpen((o) => !o)}
              className="bg-[var(--accent-forest)] px-4 py-2 font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              {composerOpen ? "Cancel" : "New Seminar Thread"}
            </button>
          </div>
        </div>

        {composerOpen ? (
          <form
            onSubmit={handleCreate}
            className="border-t border-[var(--border-hairline)] pt-4 space-y-3"
          >
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <label>
                <span className="mb-1 block font-medium">Your Name *</span>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Priya Nair"
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
                />
              </label>
              <label>
                <span className="mb-1 block font-medium">Role</span>
                <select
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value as DiscussionThread["authorRole"])}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
                >
                  <option value="reader">Reader / Student</option>
                  <option value="contributor">Contributor</option>
                  <option value="historian">Historian / Researcher</option>
                </select>
              </label>
              <label>
                <span className="mb-1 block font-medium">Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as DiscussionCategory)}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
                >
                  {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <label>
                <span className="mb-1 block font-medium">Thread Title *</span>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Clear historical question or seminar topic"
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
                />
              </label>
              <label>
                <span className="mb-1 block font-medium">Link Encyclopedia / Source Record (optional)</span>
                <select
                  value={targetSlug}
                  onChange={(e) => setTargetSlug(e.target.value)}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
                >
                  <option value="">General Subcontinental Seminar</option>
                  {entityOptions.map((opt) => (
                    <option key={opt.slug} value={opt.slug}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-xs">
              <span className="mb-1 block font-medium">Opening Thesis / Question *</span>
              <textarea
                rows={3}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Describe primary sources, chronological questions, or competing interpretations..."
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3"
              />
            </label>

            <label className="block text-xs">
              <span className="mb-1 block font-medium">Primary / Academic Citation (optional)</span>
              <input
                type="text"
                value={citationRef}
                onChange={(e) => setCitationRef(e.target.value)}
                placeholder="Author, Work, Publisher, Year, Page"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
              />
            </label>

            {errorMsg ? <p className="text-xs text-[#8B3A2E]">{errorMsg}</p> : null}

            <button
              type="submit"
              disabled={submitting}
              className="bg-[var(--accent-terracotta)] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              {submitting ? "Publishing..." : "Publish Seminar Thread"}
            </button>
          </form>
        ) : null}
      </section>

      {/* Threads List */}
      {visibleThreads.length === 0 ? (
        <div className="archival-surface p-8 text-center">
          <p className="font-editorial text-2xl font-semibold">No matching discussion threads</p>
          <p className="mt-1 text-sm text-[var(--text-ink-muted)]">
            Clear filters or open a new seminar thread above.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleThreads.map((thread) => (
            <article key={thread.id} className="archival-surface p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider">
                <div className="flex flex-wrap items-center gap-2">
                  {thread.isPinned ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-terracotta)]">
                      <Pin className="h-3 w-3" /> Pinned
                    </span>
                  ) : null}
                  <span className="font-semibold text-[var(--accent-forest)]">
                    {CATEGORY_LABELS[thread.category]}
                  </span>
                  <span className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2 py-0.5">
                    {thread.status.replaceAll("_", " ")}
                  </span>
                  {thread.targetTitle ? (
                    <span className="text-[var(--text-ink-muted)]">
                      Linked: {thread.targetTitle}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center gap-4 text-[var(--text-ink-muted)]">
                  <button
                    type="button"
                    onClick={() => handleUpvote(thread.id)}
                    className="inline-flex items-center gap-1 hover:text-[var(--accent-terracotta)]"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" /> {thread.upvotes}
                  </button>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" /> {thread.replies.length} replies
                  </span>
                </div>
              </div>

              <h2 className="font-editorial text-2xl font-semibold">
                <Link href={`/discussions/${thread.id}`} className="hover:text-[var(--accent-terracotta)]">
                  {thread.title}
                </Link>
              </h2>

              <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
                {thread.body}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
                <span className="text-[var(--text-ink-muted)]">
                  Opened by <strong>{thread.authorName}</strong> ({thread.authorRole}) · Updated{" "}
                  {thread.updatedAt.slice(0, 10)}
                </span>
                <Link
                  href={`/discussions/${thread.id}`}
                  className="font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
                >
                  Open Seminar Thread →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
