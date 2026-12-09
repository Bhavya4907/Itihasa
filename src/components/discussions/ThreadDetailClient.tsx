"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Pin, Reply, ThumbsUp } from "lucide-react";
import type { DiscussionStatus, DiscussionThread, ReplyStance } from "@/types/historical";

const STANCE_LABELS: Record<ReplyStance, string> = {
  evidence: "Evidence / Citation",
  interpretation: "Scholarly Interpretation",
  question: "Clarifying Question",
  correction: "Correction Proposal",
  consensus_note: "Consensus Note",
};

export function ThreadDetailClient({
  initialThread,
}: {
  initialThread: DiscussionThread;
}) {
  const [thread, setThread] = useState<DiscussionThread>(initialThread);
  const [parentReplyId, setParentReplyId] = useState<string | null>(null);
  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState<"reader" | "contributor" | "historian">("contributor");
  const [stance, setStance] = useState<ReplyStance>("evidence");
  const [body, setBody] = useState("");
  const [citationRef, setCitationRef] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/discussions/${thread.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentReplyId,
          authorName,
          authorRole,
          stance,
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
      setThread(data.thread);
      setBody("");
      setCitationRef("");
      setParentReplyId(null);
    } catch {
      setErrorMsg("Unable to post reply.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = async (replyId?: string) => {
    const res = await fetch(`/api/discussions/${thread.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "upvote", replyId }),
    });
    if (res.ok) {
      const data = await res.json();
      setThread(data.thread);
    }
  };

  const handleModerate = async (payload: {
    action: "pin" | "unpin" | "set_status" | "verify_reply";
    status?: DiscussionStatus;
    replyId?: string;
  }) => {
    const res = await fetch(`/api/discussions/${thread.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      setThread(data.thread);
    }
  };

  return (
    <div className="space-y-8">
      {/* Main Thread Opening Post */}
      <article className="archival-surface p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-wider">
          <div className="flex flex-wrap items-center gap-2">
            {thread.isPinned ? (
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-terracotta)]">
                <Pin className="h-3.5 w-3.5" /> Pinned Seminar
              </span>
            ) : null}
            <span className="font-semibold text-[var(--accent-forest)]">
              {thread.category.replaceAll("_", " ")}
            </span>
            <span className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-2 py-0.5">
              Status: {thread.status.replaceAll("_", " ")}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleUpvote()}
              className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-1 hover:border-[var(--accent-terracotta)]"
            >
              <ThumbsUp className="h-3.5 w-3.5" /> Endorse ({thread.upvotes})
            </button>
            <button
              type="button"
              onClick={() =>
                handleModerate({ action: thread.isPinned ? "unpin" : "pin" })
              }
              className="border border-[var(--border-hairline)] px-2.5 py-1 text-[11px]"
            >
              {thread.isPinned ? "Unpin" : "Pin"}
            </button>
            <button
              type="button"
              onClick={() =>
                handleModerate({
                  action: "set_status",
                  status: thread.status === "resolved" ? "open" : "resolved",
                })
              }
              className="border border-[var(--border-hairline)] px-2.5 py-1 text-[11px]"
            >
              {thread.status === "resolved" ? "Reopen Thread" : "Mark Resolved"}
            </button>
          </div>
        </div>

        <h1 className="font-editorial text-4xl font-semibold">{thread.title}</h1>
        <p className="text-xs text-[var(--text-ink-muted)]">
          Opened by <strong>{thread.authorName}</strong> ({thread.authorRole}) ·{" "}
          {thread.createdAt.slice(0, 10)}
          {thread.targetSlug ? (
            <>
              {" "}
              · Linked Record:{" "}
              <Link
                href={
                  thread.targetType === "debate"
                    ? `/debates/${thread.targetSlug}`
                    : `/encyclopedia/${thread.targetSlug}`
                }
                className="font-medium text-[var(--accent-terracotta)] underline"
              >
                {thread.targetTitle ?? thread.targetSlug}
              </Link>
            </>
          ) : null}
        </p>

        <p className="text-base leading-relaxed prose-measure">{thread.body}</p>

        {thread.citationRef ? (
          <div className="border-l-2 border-[var(--accent-sandstone)] bg-[var(--bg-parchment)] p-3 text-xs">
            <strong>Cited Reference:</strong> {thread.citationRef}
          </div>
        ) : null}
      </article>

      {/* Nested Replies List */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold">
          Responses &amp; Evidence Notes ({thread.replies.length})
        </h2>

        {thread.replies.length === 0 ? (
          <p className="archival-surface p-6 text-sm text-[var(--text-ink-muted)]">
            No replies yet. Contribute a cited response or clarifying question below.
          </p>
        ) : (
          <div className="space-y-3">
            {thread.replies.map((rep) => (
              <div
                key={rep.id}
                className={`archival-surface p-5 space-y-2 ${
                  rep.parentReplyId ? "ml-6 sm:ml-10 border-l-2 border-l-[var(--accent-terracotta)]" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong>{rep.authorName}</strong>
                    <span className="text-[var(--text-ink-muted)]">({rep.authorRole})</span>
                    <span className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
                      {STANCE_LABELS[rep.stance]}
                    </span>
                    {rep.isVerifiedCitation ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-forest)]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Citation Verified
                      </span>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-3 text-[var(--text-ink-muted)]">
                    <button
                      type="button"
                      onClick={() => handleUpvote(rep.id)}
                      className="inline-flex items-center gap-1 hover:text-[var(--accent-terracotta)]"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" /> {rep.upvotes}
                    </button>
                    <button
                      type="button"
                      onClick={() => setParentReplyId(rep.id)}
                      className="inline-flex items-center gap-1 hover:text-[var(--accent-terracotta)]"
                    >
                      <Reply className="h-3.5 w-3.5" /> Reply
                    </button>
                    {rep.citationRef ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleModerate({ action: "verify_reply", replyId: rep.id })
                        }
                        className="border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] uppercase tracking-wider"
                      >
                        {rep.isVerifiedCitation ? "Unverify Citation" : "Verify Citation"}
                      </button>
                    ) : null}
                  </div>
                </div>

                <p className="text-sm leading-relaxed">{rep.body}</p>
                {rep.citationRef ? (
                  <p className="border-l-2 border-[var(--accent-sandstone)] pl-3 text-xs text-[var(--text-ink-muted)]">
                    <strong>Citation:</strong> {rep.citationRef}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reply Composer */}
      <form onSubmit={handleReplySubmit} className="archival-surface p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-editorial text-2xl font-semibold">
            {parentReplyId ? "Reply to Specific Comment" : "Add Response to Thread"}
          </h3>
          {parentReplyId ? (
            <button
              type="button"
              onClick={() => setParentReplyId(null)}
              className="text-xs text-[var(--accent-terracotta)] underline"
            >
              Clear parent reply link
            </button>
          ) : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <label>
            <span className="mb-1 block font-medium">Your Name *</span>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g. Dr. Ramesh Iyer"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            />
          </label>
          <label>
            <span className="mb-1 block font-medium">Role</span>
            <select
              value={authorRole}
              onChange={(e) =>
                setAuthorRole(e.target.value as "reader" | "contributor" | "historian")
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            >
              <option value="reader">Reader / Student</option>
              <option value="contributor">Contributor</option>
              <option value="historian">Historian / Epigraphist</option>
            </select>
          </label>
          <label>
            <span className="mb-1 block font-medium">Epistemic Stance</span>
            <select
              value={stance}
              onChange={(e) => setStance(e.target.value as ReplyStance)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
            >
              {Object.entries(STANCE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block text-xs">
          <span className="mb-1 block font-medium">Response *</span>
          <textarea
            rows={4}
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Provide primary sources, chronological analysis, or textual comparison..."
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1 block font-medium">Supporting Citation (optional)</span>
          <input
            type="text"
            value={citationRef}
            onChange={(e) => setCitationRef(e.target.value)}
            placeholder="Author, Work, Year, Page/Inscription number"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2"
          />
        </label>

        {errorMsg ? <p className="text-xs text-[#8B3A2E]">{errorMsg}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="bg-[var(--accent-forest)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
        >
          {submitting ? "Posting..." : "Post Reply"}
        </button>
      </form>
    </div>
  );
}
