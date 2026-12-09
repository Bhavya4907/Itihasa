"use client";

import { useState } from "react";
import { Bookmark, Check } from "lucide-react";

interface BookmarkButtonProps {
  targetSlug: string;
  targetTitle: string;
  targetType: string;
}

export function BookmarkButton({ targetSlug, targetTitle, targetType }: BookmarkButtonProps) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState("");
  const [folderName, setFolderName] = useState("Research Shelf");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/workspace/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetSlug,
          targetTitle,
          targetType,
          folderName,
          readingNote: note.trim() || undefined,
        }),
      });
      if (!res.ok) throw new Error("Failed to save bookmark");
      setSaved(true);
      setNoteOpen(false);
      setFeedback("Saved to workspace");
    } catch {
      setFeedback("Could not save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative inline-flex flex-col items-start gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => (saved ? setNoteOpen((o) => !o) : setNoteOpen((o) => !o))}
          disabled={saving}
          className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-ink)] transition-colors hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)]"
        >
          {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
          {saved ? "Bookmarked" : "Bookmark & Annotate"}
        </button>
        {feedback ? (
          <span className="text-xs text-[var(--accent-forest)]">{feedback}</span>
        ) : null}
      </div>

      {noteOpen ? (
        <div className="z-20 w-80 border border-[var(--border-strong)] bg-[var(--bg-ivory)] p-4 shadow-sm">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Save to Personal Research Shelf
          </p>
          <label className="mb-2 block text-xs">
            <span className="mb-1 block text-[var(--text-ink-muted)]">Collection Folder</span>
            <input
              type="text"
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="mb-3 block text-xs">
            <span className="mb-1 block text-[var(--text-ink-muted)]">Research Note (optional)</span>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Record citation check or comparison note..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5 text-xs"
            />
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setNoteOpen(false)}
              className="border border-[var(--border-hairline)] px-3 py-1 text-xs"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="bg-[var(--accent-forest)] px-3 py-1 text-xs font-medium text-[#FAF8F3]"
            >
              {saving ? "Saving..." : "Save Record"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
