export default function Loading() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="archival-surface p-10 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          Loading Historical Record
        </p>
        <div className="h-8 w-2/3 animate-pulse bg-[var(--bg-sandstone-wash)]" />
        <div className="h-4 w-full animate-pulse bg-[var(--bg-sandstone-wash)]" />
        <div className="h-4 w-5/6 animate-pulse bg-[var(--bg-sandstone-wash)]" />
      </div>
    </div>
  );
}
