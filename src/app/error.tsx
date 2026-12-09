"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-[900px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="archival-surface p-8 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8B3A2E]">
          Archival View Interrupted
        </p>
        <h1 className="font-editorial text-4xl font-semibold">
          Unable to Render Historical Record
        </h1>
        <p className="text-sm text-[var(--text-ink-muted)]">
          {error.message || "An unexpected error occurred while retrieving this archive section."}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            Retry Request
          </button>
          <Link
            href="/"
            className="border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold uppercase tracking-wider"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
