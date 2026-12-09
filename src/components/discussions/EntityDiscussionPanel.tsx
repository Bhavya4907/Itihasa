"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, Pin, ThumbsUp, CheckCircle2 } from "lucide-react";
import type {
  DiscussionCategory,
  DiscussionThread,
  ReplyStance,
} from "@/types/historical";

interface EntityDiscussionPanelProps {
  targetType: "entity" | "debate" | "story";
  targetSlug: string;
  targetTitle: string;
  initialThreads: DiscussionThread[];
}

const STANCE_LABELS: Record<ReplyStance, string> = {
  evidence: "Evidence / Citation",
  interpretation: "Scholarly Interpretation",
  question: "Clarifying Question",
  correction: "Correction Proposal",
  consensus_note: "Consensus Note",
};

const CATEGORY_LABELS: Record<DiscussionCategory, string> = {
  evidence_check: "Evidence Check",
  chronology: "Chronology",
  historiography: "Historiography",
  translation: "Translation & Script",
  identification: "Identification",
  general_seminar: "General Seminar",
};

export function EntityDiscussionPanel({
  targetType,
  targetSlug,
  targetTitle,
  initialThreads,
}: EntityDiscussionPanelProps) {
  const [threads, setThreads] = useState<DiscussionThread[]>(initialThreads);
  const [composerOpen, setComposerOpen] = useState(false);
  const [activeReplyThreadId, setActiveReplyThreadId] = useState<string | null>(
    initialThreads[0]?.id ?? null
  );

  // New thread fields
  const [authorName, setAuthorName] = useState("");
  const [category, setCategory] = useState<DiscussionCategory>("evidence_check");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [citationRef, setCitationRef] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Quick reply fields
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replyStance, setReplyStance] = useState<ReplyStance>("evidence");
  const [replyBody, setReplyBody] = useState("");
  const [replyCitation, setReplyCitation] = useState("");
  const [replyError, setReplyError] = useState<string | null>(null);

  const handleCreateThread = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/discussions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          targetType,
          targetSlug,
          targetTitle,
          category,
          authorName,
          authorRole: "contributor",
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
      setActiveReplyThreadId(data.thread.id);
      setTitle("");
      setBody("");
      setCitationRef("");
      setComposerOpen(false);
    } catch {
      setErrorMsg("Unable to create discussion thread.");
    } finally {
      setSubmitting(false);
    }
  };

  const handlePostReply = async (threadId: string) => {
    setReplyError(null);
    try {
      const res = await fetch(`/api/discussions/${threadId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: replyAuthor,
          authorRole: "contributor",
          stance: replyStance,
          body: replyBody,
          citationRef: replyCitation.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReplyError(
          Array.isArray(data.details)
            ? data.details.map((d: { message: string }) => d.message).join("; ")
            : data.error
        );
        return;
      }
      setThreads((prev) => prev.map((t) => (t.id === threadId ? data.thread : t)));
      setReplyBody("");
      setReplyCitation("");
    } catch {
      setReplyError("Unable to post reply.");
    }
  };

  const handleUpvote = async (threadId: string, replyId?: string) => {
    const res = await fetch(`/api/discussions/${threadId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "upvote", replyId }),
    });
    if (res.ok) {
      const data = await res.json();
      setThreads((prev) => prev.map((t) => (t.id === threadId ? data.thread : t)));
    }
  };

  return (
    <section id="discussions" className="archival-surface p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Scholarly Seminar &amp; Community Notes
          </p>
          <h2 className="font-editorial text-2xl font-semibold">
            Discussions on {targetTitle} ({threads.length})
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setComposerOpen((o) => !o)}
            className="bg-[var(--accent-forest)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            {composerOpen ? "Close Composer" : "Start Discussion Thread"}
          </button>
          <Link
            href="/discussions"
            className="border border-[var(--border-strong)] px-3.5 py-1.5 text-xs uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            All Forum Seminars →
          </Link>
        </div>
      </div>

      {composerOpen ? (
        <form
          onSubmit={handleCreateThread}
          className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] p-5 space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            New Seminar Thread
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs">
              <span className="mb-1 block font-medium">Your Name *</span>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Dr. Aditi Rao"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2"
              />
            </label>
            <label className="text-xs">
              <span className="mb-1 block font-medium">Discussion Category *</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DiscussionCategory)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block text-xs">
            <span className="mb-1 block font-medium">Thread Topic / Question *</span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Stratigraphic dating of early layers or inscription line translation..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2"
            />
          </label>

          <label className="block text-xs">
            <span className="mb-1 block font-medium">Argument, Question or Evidence Note *</span>
            <textarea
              rows={3}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="State evidence clearly and separate verifiable facts from interpretation..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-3"
            />
          </label>

          <label className="block text-xs">
            <span className="mb-1 block font-medium">Supporting Citation (optional)</span>
            <input
              type="text"
              value={citationRef}
              onChange={(e) => setCitationRef(e.target.value)}
              placeholder="Author, Work, Year, Page/Inscription Ref"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2"
            />
          </label>

          {errorMsg ? <p className="text-xs text-[#8B3A2E]">{errorMsg}</p> : null}

          <button
            type="submit"
            disabled={submitting}
            className="bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            {submitting ? "Posting..." : "Publish Thread"}
          </button>
        </form>
      ) : null}

      {threads.length === 0 ? (
        <p className="text-sm text-[var(--text-ink-muted)]">
          No seminar threads opened for this record yet. Start a cited discussion or ask a historical question above.
        </p>
      ) : (
        <div className="space-y-4">
          {threads.map((thread) => {
            const expanded = activeReplyThreadId === thread.id;
            return (
              <article
                key={thread.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-5 space-y-3"
              >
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
                    <span className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-2 py-0.5">
                      {thread.status.replaceAll("_", " ")}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--text-ink-muted)]">
                    <button
                      type="button"
                      onClick={() => handleUpvote(thread.id)}
                      className="inline-flex items-center gap-1 hover:text-[var(--accent-terracotta)]"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" /> {thread.upvotes}
                    </button>
                    <Link
                      href={`/discussions/${thread.id}`}
                      className="hover:text-[var(--accent-terracotta)] underline"
                    >
                      Permalink
                    </Link>
                  </div>
                </div>

                <h3 className="font-editorial text-xl font-semibold">
                  <Link href={`/discussions/${thread.id}`} className="hover:text-[var(--accent-terracotta)]">
                    {thread.title}
                  </Link>
                </h3>
                <p className="text-xs text-[var(--text-ink-muted)]">
                  Started by <strong>{thread.authorName}</strong> ({thread.authorRole}) ·{" "}
                  {thread.createdAt.slice(0, 10)}
                </p>
                <p className="text-sm leading-relaxed">{thread.body}</p>
                {thread.citationRef ? (
                  <p className="border-l-2 border-[var(--accent-sandstone)] pl-3 text-xs text-[var(--text-ink-muted)]">
                    <strong>Citation:</strong> {thread.citationRef}
                  </p>
                ) : null}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveReplyThreadId(expanded ? null : thread.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    {expanded
                      ? `Hide Replies (${thread.replies.length})`
                      : `View & Reply (${thread.replies.length})`}
                  </button>
                </div>

                {expanded ? (
                  <div className="mt-3 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                    {thread.replies.map((rep) => (
                      <div
                        key={rep.id}
                        className={`border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-3.5 text-xs space-y-1.5 ${
                          rep.parentReplyId ? "ml-6 border-l-2 border-l-[var(--accent-sandstone)]" : ""
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <strong>{rep.authorName}</strong>
                            <span className="border border-[var(--border-hairline)] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--accent-terracotta)]">
                              {STANCE_LABELS[rep.stance]}
                            </span>
                            {rep.isVerifiedCitation ? (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-forest)]">
                                <CheckCircle2 className="h-3 w-3" /> Verified Citation
                              </span>
                            ) : null}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleUpvote(thread.id, rep.id)}
                            className="inline-flex items-center gap-1 text-[var(--text-ink-muted)] hover:text-[var(--accent-terracotta)]"
                          >
                            <ThumbsUp className="h-3 w-3" /> {rep.upvotes}
                          </button>
                        </div>
                        <p className="text-sm leading-relaxed">{rep.body}</p>
                        {rep.citationRef ? (
                          <p className="text-[11px] text-[var(--text-ink-muted)]">
                            Source: {rep.citationRef}
                          </p>
                        ) : null}
                      </div>
                    ))}

                    <div className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-4 space-y-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                        Add Reply to Thread
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2 text-xs">
                        <input
                          type="text"
                          value={replyAuthor}
                          onChange={(e) => setReplyAuthor(e.target.value)}
                          placeholder="Your name *"
                          className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5"
                        />
                        <select
                          value={replyStance}
                          onChange={(e) => setReplyStance(e.target.value as ReplyStance)}
                          className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5"
                        >
                          {Object.entries(STANCE_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        value={replyBody}
                        onChange={(e) => setReplyBody(e.target.value)}
                        placeholder="Write a cited response or clarifying question..."
                        className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-2.5 text-xs"
                      />
                      <input
                        type="text"
                        value={replyCitation}
                        onChange={(e) => setReplyCitation(e.target.value)}
                        placeholder="Optional source citation (Author, Work, Page)"
                        className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5 text-xs"
                      />
                      {replyError ? <p className="text-xs text-[#8B3A2E]">{replyError}</p> : null}
                      <button
                        type="button"
                        onClick={() => handlePostReply(thread.id)}
                        className="bg-[var(--accent-forest)] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
                      >
                        Post Reply
                      </button>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
