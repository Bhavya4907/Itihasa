"use client";

import { useState } from "react";
import Link from "next/link";
import type { EducationModule } from "@/types/historical";

export function EducationInteractiveClient({
  modules,
}: {
  modules: EducationModule[];
}) {
  const [activeSlug, setActiveSlug] = useState(modules[0]?.slug ?? "");
  const active = modules.find((m) => m.slug === activeSlug) ?? modules[0];

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedExercise, setRevealedExercise] = useState(false);
  const [studentResponse, setStudentResponse] = useState("");
  const [flippedCard, setFlippedCard] = useState<Record<string, boolean>>({});

  if (!active) return null;

  const downloadLearningPacket = () => {
    const content = [
      `ITIHASA LEARNING PACKET: ${active.title}`,
      `Level: ${active.level} | Estimated Study Time: ${active.estimatedMinutes} min`,
      "",
      `SUMMARY:\n${active.summary}`,
      "",
      `SOURCE ANALYSIS EXERCISE:\n${active.sourceExercise.prompt}`,
      ...active.sourceExercise.guidingQuestions.map((q, i) => `  ${i + 1}. ${q}`),
      "",
      `GLOSSARY TERMS:`,
      ...active.flashcards.map(
        (c) => `  - ${c.term}${c.nativeScript ? ` (${c.nativeScript})` : ""}: ${c.definition}`
      ),
      "",
      `RECOMMENDED READING:`,
      ...active.readingList.map((r) => `  * ${r}`),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active.slug}-study-guide.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Learning Path Tabs */}
      <div className="flex flex-wrap gap-3">
        {modules.map((mod) => (
          <button
            key={mod.slug}
            type="button"
            onClick={() => {
              setActiveSlug(mod.slug);
              setRevealedExercise(false);
            }}
            className={`border px-4 py-3 text-left transition-colors ${
              mod.slug === active.slug
                ? "border-[var(--accent-terracotta)] bg-[var(--bg-sandstone-wash)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-sandstone)]"
            }`}
          >
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {mod.level} · {mod.estimatedMinutes} min
            </span>
            <span className="font-editorial text-lg font-semibold">{mod.title}</span>
          </button>
        ))}
      </div>

      {/* Module Overview */}
      <section className="archival-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {active.level} Learning Path
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold">{active.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-ink-muted)]">
              {active.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={downloadLearningPacket}
            className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-4 py-2 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            Download Study Packet (.txt)
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {active.entitySlugs.map((slug) => (
            <Link
              key={slug}
              href={`/encyclopedia/${slug}`}
              className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1 text-xs hover:border-[var(--accent-terracotta)]"
            >
              Prerequisite Record: {slug.replaceAll("-", " ")}
            </Link>
          ))}
        </div>
      </section>

      {/* Primary Source Analysis Exercise */}
      <section className="archival-surface p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
              Evidence-Based Source Analysis Exercise
            </p>
            <h3 className="font-editorial text-2xl font-semibold">
              Analyzing Primary Documentation
            </h3>
          </div>
          <Link
            href={`/archive/${active.sourceExercise.documentSlug}`}
            className="text-xs font-medium text-[var(--accent-terracotta)] underline-offset-4 hover:underline"
          >
            Inspect Primary Document →
          </Link>
        </div>

        <p className="text-sm font-medium">{active.sourceExercise.prompt}</p>
        <ul className="list-disc pl-5 text-xs space-y-1 text-[var(--text-ink-muted)]">
          {active.sourceExercise.guidingQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>

        <textarea
          rows={3}
          value={studentResponse}
          onChange={(e) => setStudentResponse(e.target.value)}
          placeholder="Draft your source-based interpretation here before comparing with the editorial commentary..."
          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3 text-xs"
        />

        <button
          type="button"
          onClick={() => setRevealedExercise((r) => !r)}
          className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#FAF8F3]"
        >
          {revealedExercise ? "Hide Model Commentary" : "Compare with Historical Commentary"}
        </button>

        {revealedExercise ? (
          <div className="border-l-2 border-[var(--accent-terracotta)] bg-[var(--bg-parchment)] p-4 text-sm leading-relaxed">
            <strong className="block text-xs uppercase tracking-wider text-[var(--accent-terracotta)]">
              Scholarly Commentary
            </strong>
            <p className="mt-1">{active.sourceExercise.modelCommentary}</p>
          </div>
        ) : null}
      </section>

      {/* Interactive Quizzes */}
      <section className="archival-surface p-6 space-y-5">
        <h3 className="font-editorial text-2xl font-semibold">Knowledge Verification Quiz</h3>
        <div className="space-y-6">
          {active.quizQuestions.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div key={q.id} className="border-b border-[var(--border-hairline)] pb-5 last:border-none">
                <p className="text-sm font-semibold">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = chosen === oIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                        }
                        className={`border p-3 text-left text-xs transition-colors ${
                          selected
                            ? oIdx === q.correctIndex
                              ? "border-[#333F34] bg-[#333F34]/15 font-medium"
                              : "border-[#8B3A2E] bg-[#8B3A2E]/10"
                            : "border-[var(--border-hairline)] bg-[var(--bg-parchment)] hover:border-[var(--accent-terracotta)]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered ? (
                  <p
                    className={`mt-2 text-xs ${
                      isCorrect ? "text-[var(--accent-forest)]" : "text-[#8B3A2E]"
                    }`}
                  >
                    <strong>{isCorrect ? "Verified: " : "Re-examine Evidence: "}</strong>
                    {q.explanation}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Flashcards & Glossary */}
      <section className="archival-surface p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-editorial text-2xl font-semibold">
            Glossary &amp; Interactive Flashcards
          </h3>
          <span className="text-xs text-[var(--text-ink-muted)]">
            Click any card to reveal scholarly definition
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {active.flashcards.map((card) => {
            const flipped = Boolean(flippedCard[card.term]);
            return (
              <button
                key={card.term}
                type="button"
                onClick={() =>
                  setFlippedCard((prev) => ({ ...prev, [card.term]: !prev[card.term] }))
                }
                className="flex min-h-[160px] flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-parchment)] p-4 text-left transition-colors hover:border-[var(--accent-terracotta)]"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  {card.period}
                </span>
                <div>
                  <p className="font-editorial text-xl font-semibold">{card.term}</p>
                  {card.nativeScript ? (
                    <p className="text-sm text-[var(--text-ink-muted)]">{card.nativeScript}</p>
                  ) : null}
                  {flipped ? (
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-ink)]">
                      {card.definition}
                    </p>
                  ) : (
                    <p className="mt-2 text-xs italic text-[var(--text-ink-muted)]">
                      Click to reveal definition
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="border-t border-[var(--border-hairline)] pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Reading List
          </p>
          <ul className="mt-2 list-disc pl-5 text-xs space-y-1">
            {active.readingList.map((book) => (
              <li key={book}>{book}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
