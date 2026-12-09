import { getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EducationInteractiveClient } from "@/components/explorers/EducationInteractiveClient";

export const dynamic = "force-dynamic";

export default function EducationPage() {
  const { educationModules } = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Education" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Evidence-Based History Pedagogy
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Educational Learning Paths &amp; Source Workshops
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Designed for students, teachers, and seminars—combining primary-source analysis prompts, self-check quizzes, multilingual terminology flashcards, and downloadable study packets without oversimplifying evidence.
        </p>
      </div>

      <EducationInteractiveClient modules={educationModules} />
    </div>
  );
}
