import type { CitationRef, SourceRecord } from "@/types/historical";

interface SourceCitationListProps {
  citations: CitationRef[];
  sourcesMap: Map<string, SourceRecord>;
}

export function SourceCitationList({ citations, sourcesMap }: SourceCitationListProps) {
  if (citations.length === 0) {
    return (
      <p className="text-sm italic text-[var(--text-ink-muted)]">
        No formal citations attached yet; flagged for source verification.
      </p>
    );
  }

  return (
    <ol className="space-y-3 border-l-2 border-[var(--accent-sandstone)] pl-4">
      {citations.map((cit, idx) => {
        const source = sourcesMap.get(cit.sourceId);
        return (
          <li key={`${cit.sourceId}-${idx}`} className="text-sm leading-relaxed">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-xs text-[var(--accent-terracotta)]">
                [{idx + 1}]
              </span>
              <span className="font-medium text-[var(--text-ink)]">
                {(cit.url || source?.uri)?.startsWith("https://") ? <a className="underline underline-offset-2" href={cit.url || source?.uri}>{source?.citationFormatted ?? cit.sourceId}</a> : source?.citationFormatted ?? cit.sourceId}
              </span>
              {cit.pageReference ? (
                <span className="text-xs text-[var(--text-ink-muted)]">
                  ({cit.pageReference})
                </span>
              ) : null}
            </div>
            {source ? (
              <p className="mt-0.5 text-xs uppercase tracking-wider text-[var(--text-ink-muted)]">
                Source type: {source.sourceKind.replace("_", " ")}
                {source.license ? ` · License: ${source.license}` : ""}
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
