"use client";

import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, CalendarDays, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { PressReleaseRecord } from "@/content/news";
import { formatDate } from "@/lib/format";

export function PressReleasesExplorer({
  pressReleases,
}: {
  pressReleases: PressReleaseRecord[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = useMemo(
    () => [...new Set(pressReleases.map((release) => release.category))],
    [pressReleases],
  );
  const filteredReleases = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return pressReleases.filter((release) => {
      const matchesCategory = category === "all" || release.category === category;
      const bodyText = release.sections
        .flatMap((section) => [section.heading, ...section.paragraphs])
        .join(" ");
      const searchableText = `${release.title} ${release.excerpt} ${release.category} ${bodyText}`
        .toLocaleLowerCase();

      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [category, pressReleases, query]);

  return (
    <>
      <header className="mx-auto w-full max-w-[1185px] px-5 pt-[27px] pb-4 text-center md:px-16 md:pt-9 md:pb-5">
        <h1
          className="mx-auto max-w-[1057px] text-[clamp(2.25rem,6vw,4.8rem)] leading-[1.08] font-normal tracking-[-0.045em] text-balance text-[#0f3523]"
          style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
        >
          Press Releases
        </h1>
        <p
          className="mx-auto mt-5 max-w-[980px] text-base leading-[1.6] text-[#65746a] md:text-[28px] md:leading-[1.4]"
          style={{ fontFamily: 'ui-sans-serif, system-ui, "Segoe UI", Arial, sans-serif' }}
        >
          Official announcements and statements from the Global Climate and Environmental Resilience Foundation on climate action, environmental resilience and community-led work.
        </p>
      </header>

      <div className="flex flex-col items-center pt-6 pb-8 sm:pt-8 sm:pb-10">
        <form
          className="flex h-[58px] w-full max-w-[520px] items-center gap-[13px] rounded-full border-2 border-[#0f3523] bg-white py-0 pr-1.5 pl-[17px] transition-[border-color,box-shadow] focus-within:shadow-[0_0_0_3px_rgba(18,42,77,0.09)]"
          onSubmit={(event) => event.preventDefault()}
          role="search"
        >
          <Search className="size-[26px] shrink-0 text-[#0f3523]" strokeWidth={2} aria-hidden="true" />
          <label className="sr-only" htmlFor="press-release-search">Search press releases</label>
          <input
            id="press-release-search"
            autoComplete="off"
            className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-base text-[#1e2923] outline-none placeholder:text-[#777773]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            type="search"
            value={query}
          />
          <button
            aria-label="Search press releases"
            className="grid size-10 shrink-0 place-items-center rounded-full border-0 bg-[#0f3523] p-0 text-white transition-colors hover:bg-[#344e3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#019444]"
            type="submit"
          >
            <ArrowRight className="size-[21px]" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </form>

        <div className="relative mt-8 flex justify-center">
          <button
            aria-controls="press-release-filter-panel"
            aria-expanded={filtersOpen}
            className="inline-flex min-h-10 items-center gap-[11px] rounded-full border-0 bg-[#0f3523] py-[5px] pr-1.5 pl-[19px] text-sm font-semibold text-white transition-colors hover:bg-[#344e3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#019444]"
            onClick={() => setFiltersOpen((open) => !open)}
            type="button"
          >
            <span>Filters</span>
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-white text-[#0f3523]">
              <ChevronDown
                className={`size-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`}
                strokeWidth={1.8}
              />
            </span>
          </button>

          {filtersOpen && (
            <div
              className="absolute top-full left-1/2 z-20 mt-3 grid max-w-[310px] -translate-x-1/2 gap-[9px] rounded-[13px] border border-[#e5e2de] bg-white p-[18px] text-left shadow-[0_12px_30px_rgba(30,28,25,0.12)]"
              id="press-release-filter-panel"
              style={{ width: "min(310px, calc(100vw - 42px))" }}
            >
              <label className="text-xs font-bold text-[#383833]" htmlFor="press-release-category-filter">
                Release type
              </label>
              <select
                className="min-h-[42px] w-full rounded-[7px] border border-[#d8d5d1] bg-white px-3 text-[13px] text-[#0f3523] outline-none focus:border-[#0f3523] focus:ring-2 focus:ring-[#0f3523]/15"
                id="press-release-category-filter"
                onChange={(event) => setCategory(event.target.value)}
                value={category}
              >
                <option value="all">All release types</option>
                {categories.map((releaseCategory) => (
                  <option key={releaseCategory} value={releaseCategory}>{releaseCategory}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      <p aria-live="polite" className="sr-only" role="status">
        {filteredReleases.length} press {filteredReleases.length === 1 ? "release" : "releases"} shown
      </p>

      {filteredReleases.length > 0 ? (
        <div className="mx-auto mt-2 w-full max-w-[1120px]">
          <h2 className="mb-1 text-[10px] font-bold tracking-[0.18em] text-[#65746a] uppercase">
            Latest releases
          </h2>
          <ul>
            {filteredReleases.map((release) => (
              <li key={release.id} className="border-b border-[#e0e8e1]">
                <Link
                  href={release.href as Route}
                  className="group grid gap-5 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f3523] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:py-8"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#65746a]">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      {formatDate(release.publishedAt)}
                    </div>
                    <h2 className="mt-3 max-w-4xl font-serif text-[24px] leading-[1.22] font-medium tracking-[-0.025em] text-[#171b27] transition-colors group-hover:text-orange-800 sm:text-[30px]">
                      {release.title}
                    </h2>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0f3523]">
                    Read more
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mx-auto mt-2 max-w-[1120px] border-y border-[#e0e8e1] py-10 text-center text-[15px] leading-[27px] text-[#65746a]" role="status">
          No press releases match your search. Try another word or release type.
        </p>
      )}
    </>
  );
}
