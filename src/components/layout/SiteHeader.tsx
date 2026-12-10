"use client";

import { localEditorialEnabled } from "@/config/release";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, Globe, Menu, Moon, Search, Sun, User, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useThemeSettings } from "@/components/providers/ThemeProvider";

interface HeaderSuggestion {
  slug: string;
  canonicalName: string;
  entityType: string;
  displayDate: string;
}

function getSuggestionHref(hit: HeaderSuggestion): string {
  if (hit.entityType === "object") return `/museum/${hit.slug}`;
  if (
    hit.entityType === "inscription" ||
    hit.entityType === "manuscript" ||
    hit.entityType === "document"
  ) {
    return `/archive/${hit.slug}`;
  }
  return `/encyclopedia/${hit.slug}`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme, locale, setLocale } = useThemeSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState<HeaderSuggestion[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const trimmed = searchValue.trim();
    if (trimmed.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&limit=6`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const json = await res.json();
        if (!controller.signal.aborted) {
          setSuggestions(json.hits ?? []);
          setDropdownOpen(true);
        }
      } catch {
        // ignore abort or network errors on passive autocomplete
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchValue]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchValue.trim();
    setDropdownOpen(false);
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      setMobileOpen(false);
    } else {
      router.push("/search");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-parchment)]/95 backdrop-blur-sm">
      {/* Top Masthead & Utility Bar */}
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-baseline gap-3">
          <Link
            href="/"
            className="font-editorial text-2xl font-semibold tracking-[0.14em] text-[var(--text-ink)] sm:text-3xl"
          >
            {siteConfig.name}
          </Link>
          <span className="hidden text-xs tracking-wide text-[var(--text-ink-muted)] xl:inline">
            {siteConfig.tagline}
          </span>
        </div>

        {/* Global Universal Search */}
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          aria-label="Global historical search"
          className="hidden flex-1 max-w-md md:flex"
        >
          <div className="relative flex w-full items-center">
            <Search
              className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--text-ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchValue}
              onFocus={() => {
                if (searchValue.trim().length >= 2 && suggestions.length > 0) setDropdownOpen(true);
              }}
              onBlur={() => setDropdownOpen(false)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setDropdownOpen(false);
              }}
              onChange={(e) => {
                const val = e.target.value;
                setSearchValue(val);
                if (val.trim().length < 2) {
                  setSuggestions([]);
                  setDropdownOpen(false);
                }
              }}
              placeholder="Search rulers, sites, years (e.g. 261 BCE), scripts..."
              aria-label="Search historical records"
              aria-autocomplete="list"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] py-1.5 pl-9 pr-16 text-xs text-[var(--text-ink)] placeholder:text-[var(--text-ink-muted)] focus:border-[var(--accent-terracotta)] focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1 border border-[var(--border-hairline)] bg-[var(--bg-sandstone-wash)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-ink)] hover:border-[var(--accent-terracotta)]"
            >
              Find
            </button>

            {dropdownOpen && suggestions.length > 0 ? (
              <div
                role="listbox"
                aria-label="Quick search matches"
                className="absolute left-0 right-0 top-full z-50 mt-1 border border-[var(--border-strong)] bg-[var(--bg-ivory)] shadow-lg"
              >
                {suggestions.map((hit) => (
                  <button
                    key={hit.slug}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setDropdownOpen(false);
                      router.push(getSuggestionHref(hit));
                    }}
                    className="flex w-full items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-3 py-2 text-left text-xs last:border-b-0 hover:bg-[var(--bg-parchment)]"
                  >
                    <span className="truncate font-medium text-[var(--text-ink)]">
                      {hit.canonicalName}
                    </span>
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-[var(--text-ink-muted)]">
                      {hit.entityType.replaceAll("_", " ")} · {hit.displayDate}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setDropdownOpen(false);
                    router.push(`/search?q=${encodeURIComponent(searchValue.trim())}`);
                  }}
                  className="block w-full bg-[var(--bg-parchment)] px-3 py-1.5 text-left text-[11px] font-medium uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline"
                >
                  See all results for &ldquo;{searchValue.trim()}&rdquo; →
                </button>
              </div>
            ) : null}
          </div>
        </form>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <label className="hidden items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-2 py-1 text-xs sm:inline-flex">
            <Globe className="h-3.5 w-3.5 text-[var(--text-ink-muted)]" aria-hidden="true" />
            <span className="sr-only">Preferred reading language</span>
            <select
              aria-label="Preferred reading language"
              value={locale}
              onChange={(e) => setLocale(e.target.value)}
              className="bg-transparent text-xs text-[var(--text-ink)] focus:outline-none"
            >
              {siteConfig.supportedLocales.map((loc) => (
                <option key={loc.code} value={loc.code} className="bg-[var(--bg-ivory)] text-[var(--text-ink)]">
                  {loc.label} ({loc.nativeLabel}){loc.status === "prepared" ? " · translations planned" : ""}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark reading mode" : "Switch to light archival mode"}
            className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-2.5 py-1.5 text-xs text-[var(--text-ink)] hover:border-[var(--accent-terracotta)]"
          >
            {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{theme === "light" ? "Dark Mode" : "Archival Light"}</span>
          </button>

          {localEditorialEnabled && (
            <Link
              href="/collections#workspace"
              aria-label="Personal research workspace and bookmarks"
              className="hidden items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-2.5 py-1.5 text-xs text-[var(--text-ink)] hover:border-[var(--accent-terracotta)] sm:inline-flex"
            >
              <User className="h-3.5 w-3.5" />
              <span>Workspace</span>
            </Link>
          )}

          {localEditorialEnabled && (
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--accent-forest)] px-2.5 py-1.5 text-xs font-medium text-[#FAF8F3] hover:opacity-90 lg:inline-flex"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Editorial</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-1.5 text-[var(--text-ink)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Primary Navigation Row */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-t border-[var(--border-hairline)] bg-[var(--bg-ivory)]/80 lg:block"
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-7">
            {siteConfig.primaryNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block border-b-2 py-2.5 text-xs font-semibold uppercase tracking-[0.13em] transition-colors ${
                      active
                        ? "border-[var(--accent-terracotta)] text-[var(--accent-terracotta)]"
                        : "border-transparent text-[var(--text-ink)] hover:text-[var(--accent-terracotta)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span className="text-[11px] uppercase tracking-widest text-[var(--text-ink-muted)]">
            Evidence-Grounded Subcontinental Archive
          </span>
        </div>
      </nav>

      {/* Secondary Thematic & Discipline Bar */}
      <nav
        aria-label="Secondary navigation"
        className="hidden border-t border-[var(--border-hairline)] bg-[var(--bg-parchment)] lg:block"
      >
        <div className="mx-auto max-w-[1380px] overflow-x-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-5 py-1.5 text-[11px] uppercase tracking-wider text-[var(--text-ink-muted)] whitespace-nowrap">
            {siteConfig.secondaryNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`transition-colors hover:text-[var(--text-ink)] ${
                      active ? "font-semibold text-[var(--accent-terracotta)] underline underline-offset-4" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-4 py-4 lg:hidden">
          <form onSubmit={handleSearchSubmit} role="search" className="mb-4 flex gap-2">
            <input
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search historical entities..."
              aria-label="Mobile historical search"
              className="flex-1 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#FAF8F3]"
            >
              Search
            </button>
          </form>

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            Primary Modules
          </p>
          <ul className="mb-4 grid grid-cols-2 gap-2">
            {siteConfig.primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-2 text-xs font-medium uppercase tracking-wider"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            Directories &amp; Research
          </p>
          <ul className="grid grid-cols-2 gap-1.5 text-xs">
            {siteConfig.secondaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-[var(--text-ink-muted)] hover:text-[var(--accent-terracotta)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              {localEditorialEnabled && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 font-medium text-[var(--accent-forest)]"
                >
                  Editorial Dashboard
                </Link>
              )}
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
