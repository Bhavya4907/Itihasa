"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { BookmarkRecord } from "@/types/historical";

export function WorkspaceClient({
  initialBookmarks,
  readingHistory,
  savedSearches,
}: {
  initialBookmarks: BookmarkRecord[];
  readingHistory: Array<{ slug: string; title: string; viewedAt: string }>;
  savedSearches: Array<{ id: string; query: string; createdAt: string }>;
}) {
  const [bookmarks, setBookmarks] = useState(initialBookmarks);

  const handleDeleteBookmark = async (id: string) => {
    const res = await fetch(`/api/workspace/bookmarks?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = await res.json();
      setBookmarks(data.bookmarks);
    }
  };

  return (
    <section id="workspace" className="archival-surface p-6 space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          Personal Scholarly Workspace
        </p>
        <h2 className="font-editorial text-3xl font-semibold">
          Bookmarks, Research Notes &amp; Saved Searches
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            Saved Bookmarks &amp; Annotations ({bookmarks.length})
          </h3>
          {bookmarks.length === 0 ? (
            <p className="text-xs text-[var(--text-ink-muted)]">
              No bookmarks saved yet. Open any encyclopedia page or archive document and select &ldquo;Bookmark &amp; Annotate&rdquo;.
            </p>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="flex items-start justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
                      {bm.folderName} · {bm.targetType.replaceAll("_", " ")}
                    </span>
                    <h4 className="font-editorial text-lg font-semibold">
                      <Link
                        href={`/encyclopedia/${bm.targetSlug}`}
                        className="hover:text-[var(--accent-terracotta)]"
                      >
                        {bm.targetTitle}
                      </Link>
                    </h4>
                    {bm.readingNote ? (
                      <p className="mt-1 text-xs text-[var(--text-ink-muted)]">
                        Note: {bm.readingNote}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteBookmark(bm.id)}
                    aria-label={`Remove bookmark ${bm.targetTitle}`}
                    className="p-1 text-[var(--text-ink-muted)] hover:text-[#8B3A2E]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Saved Searches ({savedSearches.length})
            </h3>
            <ul className="space-y-2 text-xs">
              {savedSearches.map((ss) => (
                <li key={ss.id} className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2">
                  <Link
                    href={`/search?q=${encodeURIComponent(ss.query)}`}
                    className="hover:text-[var(--accent-terracotta)]"
                  >
                    {ss.query}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Recent Reading History ({readingHistory.length})
            </h3>
            {readingHistory.length === 0 ? (
              <p className="text-xs text-[var(--text-ink-muted)]">
                Records visited appear here automatically.
              </p>
            ) : (
              <ul className="space-y-1.5 text-xs">
                {readingHistory.slice(0, 6).map((h) => (
                  <li key={h.slug}>
                    <Link href={`/encyclopedia/${h.slug}`} className="hover:underline">
                      {h.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
