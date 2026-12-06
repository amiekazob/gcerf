"use client";

import { Combobox } from "@base-ui/react/combobox";
import { Dialog } from "@base-ui/react/dialog";
import { useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { searchEntrySchema, type SearchEntry } from "@/content/schema";
import { Button } from "@/components/ui/button";

type SearchItem = SearchEntry & { label: string };

type SearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const typeLabels: Record<SearchEntry["type"], string> = {
  section: "Section",
  navigation: "Page",
  event: "Event",
  publication: "Publication",
  article: "Article",
};

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter();

  const { data } = useQuery({
    queryKey: ["site-search"],
    queryFn: async () => {
      const response = await fetch("/api/search", { headers: { accept: "application/json" } });
      if (!response.ok) {
        throw new Error("Failed to load the search index");
      }
      const json: unknown = await response.json();
      return searchEntrySchema
        .array()
        .parse((json as { entries: unknown }).entries);
    },
    enabled: open,
    staleTime: Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: false,
  });

  const items = (data ?? []).map((entry) => ({ ...entry, label: entry.title }));

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[70] bg-navy-950/50 backdrop-blur-sm transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Popup className="fixed top-[12vh] left-1/2 z-[80] w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border bg-popover p-2 shadow-2xl outline-none transition-[opacity,scale] duration-200 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0">
          <Dialog.Title className="sr-only">Search the website</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search GCERF pages, news, opinions and events.
          </Dialog.Description>
          <Combobox.Root<SearchItem>
            key={open ? "search-open" : "search-closed"}
            items={items}
            autoHighlight
            itemToStringLabel={(entry) => entry.label}
            filter={(item, query, itemToString) =>
              (itemToString?.(item) ?? String(item)).toLowerCase().includes(query.toLowerCase())
            }
          >
            <div className="flex items-center gap-2 border-b px-3">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <Combobox.Input
                autoFocus
                placeholder="Search pages, articles, events…"
                aria-label="Search"
                className="h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <Dialog.Close
                render={<Button variant="ghost" size="icon-sm" aria-label="Close search" />}
              >
                <X className="size-4" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <Combobox.Portal>
              <Combobox.Positioner className="z-[90]" sideOffset={6}>
                <Combobox.Popup className="w-[var(--anchor-width)] max-w-[var(--available-width)] rounded-xl border bg-popover py-1.5 shadow-lg outline-none transition-[opacity,scale] duration-100 data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0">
                  <Combobox.Empty>
                    <div className="px-3 py-8 text-center text-sm text-muted-foreground">
                      No results found.
                    </div>
                  </Combobox.Empty>
                  <Combobox.List className="max-h-[min(20rem,var(--available-height))] overflow-y-auto outline-none">
                    {(entry: SearchItem) => (
                      <Combobox.Item
                        key={entry.id}
                        value={entry}
                        onClick={(event) => {
                          event.preventDefault();
                          onOpenChange(false);
                          router.push(entry.href as Route);
                        }}
                        className="flex cursor-default items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
                      >
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="truncate font-medium">{entry.title}</span>
                          <span className="truncate text-xs text-muted-foreground">
                            {entry.description}
                          </span>
                        </span>
                        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-muted-foreground uppercase">
                          {typeLabels[entry.type]}
                        </span>
                      </Combobox.Item>
                    )}
                  </Combobox.List>
                </Combobox.Popup>
              </Combobox.Positioner>
            </Combobox.Portal>
          </Combobox.Root>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
