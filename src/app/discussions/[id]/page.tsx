import { localEditorialEnabled } from "@/config/release";
import { notFound } from "next/navigation";
import { getDiscussionThreadById } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ThreadDetailClient } from "@/components/discussions/ThreadDetailClient";

export const dynamic = "force-dynamic";

export default async function DiscussionThreadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!localEditorialEnabled) notFound();
  const { id } = await params;
  const thread = await getDiscussionThreadById(id);
  if (!thread) notFound();

  return (
    <div className="mx-auto max-w-[1080px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs
        items={[
          { label: "Discussions", href: "/discussions" },
          { label: thread.title },
        ]}
      />
      <ThreadDetailClient initialThread={thread} />
    </div>
  );
}
