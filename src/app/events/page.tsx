import { getAllEntities } from "@/lib/data/repository";
import { FilteredDirectoryPage } from "@/components/explorers/FilteredDirectoryPage";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const entities = await getAllEntities();
  const filtered = entities.filter((e) => ["event", "battle_treaty"].includes(e.entityType));

  return (
    <FilteredDirectoryPage
      eyebrow="Turning Points & Treaties"
      title="Historical Events, Battles & Civic Milestones"
      description="Key military campaigns, civil disobedience movements, constitutional transitions, and treaties examined through contemporary primary records."
      breadcrumbLabel="Events"
      entities={filtered}
    />
  );
}
