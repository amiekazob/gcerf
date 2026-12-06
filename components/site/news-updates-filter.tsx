"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Article } from "@/content/schema";
import { Reveal } from "@/components/site/reveal";
import { formatDate } from "@/lib/format";

type NewsUpdate = Pick<
  Article,
  "id" | "slug" | "kicker" | "title" | "date" | "excerpt"
> & Partial<Pick<Article, "image" | "imageAlt" | "imageCredit">>;

export function NewsUpdatesFilter({
  articles,
  collectionTitle = "News",
  cardVariant = "news",
}: {
  articles: NewsUpdate[];
  collectionTitle?: string;
  cardVariant?: "news" | "voices" | "opinion";
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = useMemo(
    () => [...new Set(articles.map((article) => article.kicker).filter(Boolean))],
    [articles],
  );
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return articles.filter((article) => {
      const matchesCategory = category === "all" || article.kicker === category;
      const searchableText = `${article.title} ${article.excerpt} ${article.kicker}`.toLocaleLowerCase();
      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [articles, category, query]);
  const isEditorialCard = cardVariant === "voices" || cardVariant === "opinion";
  const isVoicesCard = cardVariant === "voices";
  const usesExpandedVoiceImage = (slug: string) =>
    isVoicesCard && slug !== "healthy-animals-healthy-people-healthy-world-climate-adaptation-matters";

  return (
    <>
      <div className="flex flex-col items-center pt-6 pb-8 sm:pt-8 sm:pb-10">
        <form
          className="flex h-[58px] w-full max-w-[520px] items-center gap-[13px] rounded-full border-2 border-[#0f3523] bg-white py-0 pr-1.5 pl-[17px] transition-[border-color,box-shadow] focus-within:shadow-[0_0_0_3px_rgba(18,42,77,0.09)]"
          onSubmit={(event) => event.preventDefault()}
          role="search"
        >
          <Search className="size-[26px] shrink-0 text-[#0f3523]" strokeWidth={2} aria-hidden="true" />
          <label className="sr-only" htmlFor="news-search-input">Search {collectionTitle}</label>
          <input
            id="news-search-input"
            autoComplete="off"
            className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-base text-[#1e2923] outline-none placeholder:text-[#777773]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            type="search"
            value={query}
          />
          <button
            aria-label={`Search ${collectionTitle}`}
            className="grid size-10 shrink-0 place-items-center rounded-full border-0 bg-[#0f3523] p-0 text-white transition-colors hover:bg-[#344e3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#019444]"
            type="submit"
          >
            <ArrowRight className="size-[21px]" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </form>

        <div className="relative mt-8 flex justify-center">
          <button
            aria-controls="news-filter-panel"
            aria-expanded={filtersOpen}
            className="inline-flex min-h-10 items-center gap-[11px] rounded-full border-0 bg-[#0f3523] py-[5px] pr-1.5 pl-[19px] text-sm font-semibold text-white transition-colors hover:bg-[#344e3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#019444]"
            onClick={() => setFiltersOpen((open) => !open)}
            type="button"
          >
            <span>Filters</span>
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-white text-[#0f3523]">
              <ChevronDown className={`size-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`} strokeWidth={1.8} />
            </span>
          </button>

          {filtersOpen && (
            <div
              className="absolute top-full left-1/2 z-20 mt-3 grid max-w-[310px] -translate-x-1/2 gap-[9px] rounded-[13px] border border-[#e5e2de] bg-white p-[18px] text-left shadow-[0_12px_30px_rgba(30,28,25,0.12)]"
              id="news-filter-panel"
              style={{ width: "min(310px, calc(100vw - 42px))" }}
            >
              <label className="text-xs font-bold text-[#383833]" htmlFor="news-category-filter">
                {collectionTitle} category
              </label>
              <select
                className="min-h-[42px] w-full rounded-[7px] border border-[#d8d5d1] bg-white px-3 text-[13px] text-[#0f3523] outline-none focus:border-[#0f3523] focus:ring-2 focus:ring-[#0f3523]/15"
                id="news-category-filter"
                onChange={(event) => setCategory(event.target.value)}
                value={category}
              >
                <option value="all">All categories</option>
                {categories.map((newsCategory) => (
                  <option key={newsCategory} value={newsCategory}>{newsCategory}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      <p aria-live="polite" className="sr-only" role="status">
        {filteredArticles.length} {collectionTitle.toLowerCase()} {filteredArticles.length === 1 ? "story" : "stories"} shown
      </p>

      {filteredArticles.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article, index) => (
            <li key={article.id}>
              <Reveal delay={(index % 3) * 0.05}>
                <div
                  className={
                    isEditorialCard
                      ? "group flex h-full min-h-[390px] flex-col overflow-hidden rounded-t-[1rem] border-0 border-b-[7px] border-[#27291e] bg-white transition-shadow hover:shadow-[0_10px_28px_rgba(26,31,22,0.12)]"
                      : "group flex h-full min-h-[220px] flex-col overflow-hidden rounded-[1.25rem] border border-[#e0e8e1] bg-white transition-colors hover:border-[#58a674] hover:bg-[#fbfaf7]"
                  }
                >
                  {article.image ? (
                    <div className={`relative ${usesExpandedVoiceImage(article.slug) ? "aspect-[4/3]" : "aspect-[16/9]"} w-full shrink-0 bg-[#eef5ef]`}>
                      <Link
                        href={`/news/${article.slug}` as Route}
                        aria-label={`Read ${article.title}`}
                        className="absolute inset-0"
                      >
                        <Image
                          src={article.image}
                          alt={article.imageAlt ?? article.title}
                          fill
                          loading={index === 0 ? "eager" : "lazy"}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={usesExpandedVoiceImage(article.slug)
                            ? "object-contain"
                            : `object-cover transition-transform duration-300 group-hover:scale-[1.02]${article.slug === "simple-joys-of-childhood-and-the-need-for-a-healthier-environment" ? " object-[center_65%]" : article.slug === "a-changing-climate-a-changing-childhood-how-environmental-change-affects-children" || article.slug === "comilla-tree-plantation" ? " object-[center_68%]" : isEditorialCard ? " object-[center_30%]" : ""}`}
                        />
                      </Link>
                    </div>
                  ) : null}
                  {article.imageCredit ? (
                    <p className="flex flex-wrap items-center gap-x-1 px-5 pt-2 text-[9px] leading-relaxed text-slate-500 sm:px-6">
                      <span>Photo courtesy:</span>
                      <a href={article.imageCredit.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                        {article.imageCredit.label}
                      </a>
                      <span>·</span>
                      <a href={article.imageCredit.licenseUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                        {article.imageCredit.licenseLabel}
                      </a>
                    </p>
                  ) : null}
                  <Link href={`/news/${article.slug}` as Route} className={`flex flex-1 flex-col ${isEditorialCard ? "p-5 sm:p-6" : "p-6"}`}>
                    {isEditorialCard ? null : (
                      <span className="mt-4 inline-flex w-fit items-center rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                        {article.kicker}
                      </span>
                    )}
                    <h2 className={isEditorialCard
                      ? "text-[1.22rem] leading-[1.3] font-normal text-[#24251f]"
                      : "mt-3 flex-1 text-base leading-snug font-bold text-foreground"}>
                      {article.title}
                    </h2>
                    <div className={isEditorialCard
                      ? "mt-4 flex flex-col items-start gap-3"
                      : "mt-4 flex items-center justify-between gap-3 border-t border-border pt-3"}>
                      <time className={isEditorialCard ? "text-sm text-[#34352f]" : "text-xs font-medium text-muted-foreground"} dateTime={article.date}>
                        {formatDate(article.date)}
                      </time>
                      {isEditorialCard ? (
                        <span className="inline-flex w-fit rounded-sm bg-[#26281f] px-2 py-1 text-xs font-medium text-white">
                          {cardVariant === "opinion" ? "Opinion" : "Voices"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f3523]">
                          Read more
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                  </Link>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-white px-5 py-8 text-center text-sm text-muted-foreground" role="status">
          No stories match your search. Try another word or category.
        </p>
      )}
    </>
  );
}
