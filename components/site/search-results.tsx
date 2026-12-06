"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Search, SearchX } from "lucide-react";
import type { Route } from "next";
import { useQueryState } from "nuqs";
import { searchEntrySchema, type SearchEntry } from "@/content/schema";

const typeLabels: Record<SearchEntry["type"], string> = {
  section: "Section",
  navigation: "Page",
  event: "Event",
  publication: "Publication",
  article: "Article",
};

export function SearchField() {
  const [query, setQuery] = useQueryState("q", {
    defaultValue: "",
    shallow: true,
    history: "replace",
  });

  return (
    <form
      className="gcerf-glass mt-8 flex items-center gap-3 rounded-[1.25rem] px-4"
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search the society…"
        aria-label="Search query"
        autoFocus
        className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
      />
    </form>
  );
}

export function SearchResults() {
  const [query] = useQueryState("q", { defaultValue: "" });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["site-search"],
    queryFn: async () => {
      const response = await fetch("/api/search", { headers: { accept: "application/json" } });
      if (!response.ok) {
        throw new Error("Failed to load the search index");
      }
      const json: unknown = await response.json();
      return searchEntrySchema.array().parse((json as { entries: unknown }).entries);
    },
    staleTime: Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: false,
  });

  const normalized = query.trim().toLowerCase();
  const results = (data ?? []).filter(
    (entry) =>
      normalized.length > 0 &&
      (entry.title.toLowerCase().includes(normalized) ||
        entry.description.toLowerCase().includes(normalized)),
  );

  if (isLoading) {
    return (
      <div className="space-y-3" aria-busy="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="gcerf-glass h-20 animate-pulse rounded-[1.25rem]" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="gcerf-glass rounded-[1.5rem] p-10 text-center">
        <p className="text-sm font-semibold text-destructive">
          Could not load the search index. Please try again.
        </p>
      </div>
    );
  }

  if (normalized.length === 0) {
    return (
      <div className="gcerf-glass rounded-[1.5rem] p-10 text-center">
        <SearchX className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
        <p className="mt-3 text-sm text-muted-foreground">
          Type a search term above to explore GCERF pages, news, opinions and events.
        </p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="gcerf-glass rounded-[1.5rem] p-10 text-center">
        <SearchX className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold text-foreground">
          No results for &ldquo;{query}&rdquo;
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try a different term such as &ldquo;tree planting&rdquo;, &ldquo;water security&rdquo; or &ldquo;climate resilience&rdquo;.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {results.slice(0, 30).map((entry) => (
        <li key={entry.id}>
          <Link
            href={entry.href as Route}
            className="group gcerf-glass flex items-center justify-between gap-4 rounded-[1.25rem] p-5 transition-all hover:-translate-y-0.5 hover:border-orange-300/25"
          >
            <span className="flex min-w-0 flex-col gap-1">
              <span className="truncate font-bold text-foreground">
                {entry.title}
              </span>
              <span className="truncate text-sm text-muted-foreground">
                {entry.description}
              </span>
            </span>
            <span className="shrink-0 rounded-md border border-border px-2 py-1 text-[10px] font-bold tracking-wide text-muted-foreground uppercase">
              {typeLabels[entry.type]}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
