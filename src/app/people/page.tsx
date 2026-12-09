import { getAllEntities } from "@/lib/data/repository";
import { FilteredDirectoryPage } from "@/components/explorers/FilteredDirectoryPage";

export const dynamic = "force-dynamic";

export default async function PeoplePage() {
  const entities = await getAllEntities();
  const filtered = entities.filter((e) => e.entityType === "person");

  return (
    <FilteredDirectoryPage
      eyebrow="Historical Biographies"
      title="People, Thinkers, Rulers & Reformers"
      description="Biographical profiles encompassing rulers, mathematicians, poets, empresses, jurists, and social reformers across diverse regions and social strata."
      breadcrumbLabel="People"
      entities={filtered}
    />
  );
}
