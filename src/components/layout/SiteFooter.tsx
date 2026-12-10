import { localEditorialEnabled } from "@/config/release";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter({ dataMode = "local" }: { dataMode?: string }) {
  return (
    <footer className="mt-20 border-t border-[var(--border-strong)] bg-[var(--bg-ivory)] text-[var(--text-ink)]">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-editorial text-3xl font-semibold tracking-[0.12em]">
              {siteConfig.name}
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-ink-muted)]">
              {siteConfig.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-forest)]"
                aria-hidden="true"
              />
              <span>

                <strong className="font-medium text-[var(--text-ink)]">
                  {dataMode === "curated" ? "Curated public collection" : "Local Verified Corpus + Persistent Dev Store"}
                </strong>
              </span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Explore
            </h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/atlas" className="hover:text-[var(--accent-terracotta)]">Historical Atlas</Link></li>
              <li><Link href="/timeline" className="hover:text-[var(--accent-terracotta)]">Master Timeline</Link></li>
              <li><Link href="/encyclopedia" className="hover:text-[var(--accent-terracotta)]">Encyclopedia</Link></li>
              <li><Link href="/museum" className="hover:text-[var(--accent-terracotta)]">Digital Museum</Link></li>
              <li><Link href="/archive" className="hover:text-[var(--accent-terracotta)]">Primary Archive</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Scholarship
            </h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/research" className="hover:text-[var(--accent-terracotta)]">Knowledge Graph</Link></li>
              <li><Link href="/debates" className="hover:text-[var(--accent-terracotta)]">Historiography</Link></li>
              <li><Link href="/world" className="hover:text-[var(--accent-terracotta)]">India &amp; the World</Link></li>
              <li><Link href="/culture" className="hover:text-[var(--accent-terracotta)]">Culture &amp; Society</Link></li>
              <li><Link href="/education" className="hover:text-[var(--accent-terracotta)]">Education</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              About this project
            </h2>
            <ul className="space-y-2 text-sm">
              <li>{localEditorialEnabled && (<Link href="/contribute" className="hover:text-[var(--accent-terracotta)]">Contribute &amp; Citations</Link>)}</li>
              <li>{localEditorialEnabled && (<Link href="/admin" className="hover:text-[var(--accent-terracotta)]">Editorial &amp; Ingestion Desk</Link>)}</li>
              <li><Link href="/changelog" className="hover:underline">Project changelog</Link></li>
              <li><Link href="/roadmap" className="hover:underline">Development roadmap</Link></li>
              <li><Link href="/about" className="hover:text-[var(--accent-terracotta)]">Editorial Policy &amp; Credits</Link></li>
              <li><Link href="/api/export?format=json" className="hover:text-[var(--accent-terracotta)]">Open Dataset Export (JSON)</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-[var(--accent-terracotta)]">XML Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-ink-muted)] sm:flex-row">
          <p>
            Each historical record has a permanent link for citation.
          </p>
          <p>
            Boundaries across pre-modern maps distinguish established, approximate, reconstructed, and disputed zones.
          </p>
        </div>
      </div>
    </footer>
  );
}
