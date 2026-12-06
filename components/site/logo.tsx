"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "inverse";
}) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("flex items-center gap-2.5", className)}
      onClick={(event) => {
        if (
          pathname !== "/" ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <span className="relative h-[54px] w-[68px] shrink-0 overflow-hidden sm:h-[60px] sm:w-[76px]">
        <Image
          src="/images/gcerf-official-logo.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 640px) 76px, 68px"
          className="scale-[1.5] object-cover"
        />
      </span>
      <span className={cn("min-w-0 leading-tight", tone === "inverse" && "text-white")}>
        <span className="text-sm font-bold sm:hidden">{siteConfig.shortName}</span>
        <span className="hidden max-w-[220px] text-xs font-bold tracking-tight sm:inline md:text-sm 2xl:max-w-[280px]">
          {siteConfig.name}
        </span>
      </span>
    </Link>
  );
}
