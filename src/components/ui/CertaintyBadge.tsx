import type { EpistemicCertainty, VerificationStage } from "@/types/historical";

const CERTAINTY_STYLES: Record<
  EpistemicCertainty,
  { label: string; border: string; text: string; bg: string }
> = {
  well_established: {
    label: "Well-established",
    border: "border-[#333F34]/40",
    text: "text-[#333F34] dark:text-[#88a78c]",
    bg: "bg-[#333F34]/10",
  },
  approximate: {
    label: "Approximate",
    border: "border-[#9C583E]/40",
    text: "text-[#9C583E]",
    bg: "bg-[#9C583E]/10",
  },
  reconstructed: {
    label: "Reconstructed",
    border: "border-[#CCB78D]",
    text: "text-[var(--text-ink)]",
    bg: "bg-[#CCB78D]/25",
  },
  disputed: {
    label: "Disputed",
    border: "border-[#8B3A2E]/60",
    text: "text-[#8B3A2E]",
    bg: "bg-[#8B3A2E]/10",
  },
  traditional: {
    label: "Traditional account",
    border: "border-[var(--border-strong)]",
    text: "text-[var(--text-ink-muted)]",
    bg: "bg-[var(--bg-sandstone-wash)]",
  },
};

export function CertaintyBadge({ certainty }: { certainty: EpistemicCertainty }) {
  const s = CERTAINTY_STYLES[certainty];
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider ${s.border} ${s.text} ${s.bg}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {s.label}
    </span>
  );
}

export function VerificationBadge({
  status,
  hasSourceCheck = false,
  hasIndependentReview = false,
}: {
  status: VerificationStage;
  hasSourceCheck?: boolean;
  hasIndependentReview?: boolean;
}) {
  let label = "Draft record";
  let tone = "border-[var(--border-hairline)] bg-[var(--bg-sandstone-wash)] text-[var(--text-ink-muted)]";

  if (status === "imported" || status === "unreviewed") {
    label = status === "imported" ? "Imported · pending normalization/review" : "Unreviewed record";
  } else if (status === "draft" || status === "source_verification") {
    label = status === "draft" ? "Draft · unverified" : "Draft · awaiting source check";
  } else if (status === "editorial_review" || status === "editorially_reviewed") {
    label =
      status === "editorially_reviewed"
        ? "Editorially reviewed · awaiting publish"
        : "Source-checked · in review";
    tone = "border-[#9C583E]/40 bg-[#9C583E]/10 text-[#9C583E]";
  } else if (status === "independently_reviewed") {
    label = "Independently reviewed";
    tone = "border-[#333F34]/50 bg-[#333F34]/15 text-[#333F34] dark:text-[#88a78c]";
  } else if (status === "disputed" || status === "needs_correction") {
    label = status === "disputed" ? "Disputed interpretation" : "Requires correction";
    tone = "border-[#8B3A2E]/60 bg-[#8B3A2E]/10 text-[#8B3A2E]";
  } else if (status === "published") {
    if (hasIndependentReview) {
      label = "Independently reviewed";
      tone = "border-[#333F34]/50 bg-[#333F34]/15 text-[#333F34] dark:text-[#88a78c]";
    } else if (hasSourceCheck) {
      label = "Source-checked · awaiting peer review";
      tone = "border-[#333F34]/35 bg-[#333F34]/10 text-[#333F34] dark:text-[#88a78c]";
    } else {
      label = "Published · editorial synthesis";
    }
  } else if (status === "archived") {
    label = "Archived record";
  }

  return (
    <span className={`inline-flex items-center border px-2 py-0.5 text-[11px] uppercase tracking-wider ${tone}`}>
      {label}
    </span>
  );
}
