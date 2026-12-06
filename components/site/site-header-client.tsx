"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mail, Search } from "lucide-react";
import type { Route } from "next";
import { Button } from "@/components/ui/button";
import { DesktopNav } from "@/components/site/desktop-nav";
import { Logo } from "@/components/site/logo";
import { MobileNav } from "@/components/site/mobile-nav";
import { SearchDialog } from "@/components/site/search-dialog";
import type { Section } from "@/content/schema";
import { siteConfig } from "@/lib/site";

export function SiteHeaderClient({ sections }: { sections: Section[] }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const megaMenuAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isSearchShortcut =
        event.key === "/" ||
        (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey));
      if (!isSearchShortcut) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      setSearchOpen(true);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e2eae4] bg-white/95 shadow-[0_4px_20px_rgba(18,42,77,0.07)] backdrop-blur-xl">
      <div className="border-b border-white/10 bg-[#0f3523] text-white/75">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-between gap-3 px-3 text-[10px] font-medium sm:gap-4 sm:px-6 sm:text-[11px] xl:px-10">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white/85 transition-colors hover:text-white"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            {siteConfig.contact.email}
          </a>
          <Link
            href={"/get-involved/contact-us" as Route}
            className="inline-flex items-center gap-1.5 font-semibold text-[#82c99a] transition-colors hover:text-[#e1f1e5]"
          >
            Contact Us
          </Link>
        </div>
      </div>
      <div className="bg-white/95">
        <div ref={megaMenuAnchorRef} className="mx-auto grid h-[68px] max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-1 px-3 sm:h-[76px] sm:gap-4 sm:px-6 xl:gap-6 xl:px-10">
          <Logo className="min-w-0" />
          <DesktopNav sections={sections} anchorRef={megaMenuAnchorRef} />
          <div className="flex shrink-0 items-center gap-1 justify-self-end sm:gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              aria-label="Search the website (press /)"
              onClick={() => setSearchOpen(true)}
              className="h-9 rounded-full px-2 text-[#34513a] transition-colors hover:bg-[#e8f5ec] hover:text-[#0f3523] 2xl:gap-2 2xl:px-3"
            >
              <Search className="size-4" aria-hidden="true" />
              <span className="hidden 2xl:inline">Search</span>
            </Button>
            <MobileNav sections={sections} />
          </div>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
