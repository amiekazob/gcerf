"use client";

import Link from "next/link";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronRight, Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Route } from "next";
import type { Section } from "@/content/schema";
import { cn } from "@/lib/utils";

const navItemClass =
  "relative flex h-11 items-center rounded-md px-2 text-[13px] font-medium tracking-[-0.015em] text-[#34513a] transition-colors outline-none hover:bg-[#e8f5ec] hover:text-[#0f3523] focus-visible:ring-2 focus-visible:ring-[#019444] focus-visible:ring-offset-2 xl:px-1.5 xl:text-[12px] 2xl:px-2 2xl:text-[13px]";

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function isSectionActive(section: Section, pathname: string) {
  return (
    isActive(section.href, pathname) ||
    section.items.some((item) => isActive(item.href, pathname)) ||
    Boolean(section.groups?.some((group) => group.items.some((item) => isActive(item.href, pathname))))
  );
}

function isNavySurface(color: string) {
  const rgb = color.match(/^rgba?\(([^)]+)\)$/);
  if (rgb) {
    const values = rgb[1].match(/[\d.]+/g)?.map(Number) ?? [];
    const [red, green, blue, alpha = 1] = values;
    return (
      alpha > 0.65 &&
      Math.sqrt((red - 18) ** 2 + (green - 42) ** 2 + (blue - 77) ** 2) < 58
    );
  }

  const oklch = color.match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  if (oklch) {
    const [, lightness, chroma, hue] = oklch.map(Number);
    return lightness <= 0.4 && chroma >= 0.025 && hue >= 220 && hue <= 285;
  }

  return false;
}

function isNavyBehindMenu(anchor: HTMLDivElement | null) {
  if (!anchor || typeof window === "undefined") return false;

  const header = anchor.closest("header");
  const headerBottom = header?.getBoundingClientRect().bottom ?? anchor.getBoundingClientRect().bottom;
  const y = Math.min(window.innerHeight - 1, Math.ceil(headerBottom + 56));
  if (y <= 0 || y >= window.innerHeight) return false;

  const sampleXs = [0.1, 0.3, 0.5, 0.7, 0.9].map((fraction) => window.innerWidth * fraction);
  const samples = sampleXs.map((x) => {
    let element = document.elementFromPoint(x, y);
    while (element && element !== document.documentElement) {
      if (isNavySurface(window.getComputedStyle(element).backgroundColor)) return true;
      element = element.parentElement;
    }
    return false;
  });

  return samples.some(Boolean);
}

function menuPanelClass(useLightSurface: boolean) {
  return cn(
    "w-full max-h-[var(--available-height)] overflow-y-auto shadow-[0_18px_42px_rgba(18,42,77,0.2)] outline-none transition-[opacity,transform] duration-250 ease-out data-starting-style:-translate-y-1 data-starting-style:opacity-0 data-ending-style:-translate-y-1 data-ending-style:opacity-0",
    useLightSurface ? "bg-white text-[#0f3523]" : "bg-[#0f3523] text-white",
  );
}

function SectionPanel({ section, useLightSurface }: { section: Section; useLightSurface: boolean }) {
  const groupCount = section.groups?.length ?? 0;
  const isAboutSection = section.id === "about";
  const items = [
    ...section.items,
    ...(section.groups?.flatMap((group) => group.items) ?? []),
  ];
  const groupGridClass = isAboutSection
    ? "grid-cols-1 lg:grid-cols-3 lg:grid-rows-2"
    : groupCount >= 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : groupCount === 3
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        : groupCount === 2
          ? "grid-cols-1 sm:grid-cols-2"
          : "grid-cols-1";

  return (
    <ul className={cn("grid w-full gap-x-6 px-5 py-4 sm:gap-x-8 sm:px-7 sm:py-5 lg:px-8", groupGridClass)}>
      {items.map((item) => (
        <li key={item.id} className={cn("min-w-0 border-b", useLightSurface ? "border-[#e2eae4]" : "border-white/12")}>
          <NavigationMenu.Link
            closeOnClick
            render={<Link href={item.href as Route} />}
            className={cn(
              "group/link flex min-h-[58px] items-center gap-2.5 px-2 py-3 text-[15px] font-normal leading-[1.35] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#70bd89] sm:text-[16px]",
              useLightSurface
                ? "text-[#34513a] hover:bg-[#e8f5ec] hover:text-[#0f3523] focus-visible:bg-[#e8f5ec] focus-visible:text-[#0f3523]"
                : "text-white/95 hover:bg-white/8 hover:text-[#d9eee0] focus-visible:bg-white/10 focus-visible:text-[#d9eee0]",
            )}
          >
            <ChevronRight className={cn("size-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5 group-focus-visible/link:translate-x-0.5", useLightSurface ? "text-[#19713b]" : "text-[#70bd89]")} aria-hidden="true" />
            <span className="min-w-0">{item.title}</span>
          </NavigationMenu.Link>
        </li>
      ))}
    </ul>
  );
}

export function DesktopNav({
  sections,
  anchorRef,
}: {
  sections: Section[];
  anchorRef: { current: HTMLDivElement | null };
}) {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [useLightSurface, setUseLightSurface] = useState(false);

  return (
    <NavigationMenu.Root
      aria-label="Primary navigation"
      value={activeMenu}
      delay={80}
      closeDelay={220}
      onValueChange={(value, eventDetails) => {
        if (eventDetails.reason === "trigger-hover") return;
        setActiveMenu(value);
        if (value !== null) setUseLightSurface(isNavyBehindMenu(anchorRef.current));
      }}
      className="hidden justify-self-end xl:block"
    >
      <NavigationMenu.List className="flex items-center gap-0.5 whitespace-nowrap">
        {sections.map((section) => {
          const active = isSectionActive(section, pathname);
          const hasMenu = section.items.length > 0 || Boolean(section.groups?.length);

          if (!hasMenu) {
            return (
              <NavigationMenu.Item key={section.id}>
                <NavigationMenu.Link
                  closeOnClick
                  active={active}
                  render={<Link href={section.href as Route} />}
                  className={cn(navItemClass, active && "bg-[#e8f5ec] text-[#0f3523] after:absolute after:right-2 after:bottom-0 after:left-2 after:h-[2px] after:rounded-full after:bg-[#019444]")}
                >
                  {section.title}
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            );
          }

          return (
            <NavigationMenu.Item key={section.id} value={section.id} className="group/nav flex items-center">
              <NavigationMenu.Link
                closeOnClick
                active={active}
                render={<Link href={section.href as Route} />}
                className={cn(
                  navItemClass,
                  "rounded-r-none pr-1",
                  active && "bg-[#e8f5ec] text-[#0f3523] after:absolute after:right-2 after:bottom-0 after:left-2 after:h-[2px] after:rounded-full after:bg-[#019444]",
                  "group-hover/nav:bg-[#e8f5ec] group-hover/nav:text-[#0f3523]",
                )}
              >
                {section.title}
              </NavigationMenu.Link>
              <NavigationMenu.Trigger
                aria-label={`Open ${section.title} menu`}
                className={cn(
                  "flex size-8 items-center justify-center rounded-r-md text-[#19713b] transition-colors outline-none hover:bg-[#e8f5ec] hover:text-[#0f3523] focus-visible:ring-2 focus-visible:ring-[#019444] focus-visible:ring-offset-2 data-[popup-open]:bg-[#e8f5ec] data-[popup-open]:text-[#0f3523] xl:size-7 2xl:size-8",
                  active && "bg-[#e8f5ec]",
                  "group-hover/nav:bg-[#e8f5ec]",
                )}
              >
                <NavigationMenu.Icon className="transition-transform duration-200 data-[popup-open]:rotate-45">
                  <Plus className="size-3.5" aria-hidden="true" />
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className={menuPanelClass(useLightSurface)}>
                <SectionPanel section={section} useLightSurface={useLightSurface} />
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          );
        })}
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          anchor={anchorRef}
          positionMethod="fixed"
          side="bottom"
          align="start"
          alignOffset={({ anchor, positioner }) => (anchor.width - positioner.width) / 2}
          sideOffset={0}
          collisionPadding={16}
          collisionAvoidance={{ side: "shift", align: "shift", fallbackAxisSide: "none" }}
          className="z-[60] w-[min(84rem,calc(100vw-4rem))] max-w-[var(--available-width)]"
        >
          <NavigationMenu.Popup className="relative w-full max-h-[var(--available-height)] overflow-hidden outline-none">
            <NavigationMenu.Viewport className="origin-top w-full max-h-[var(--available-height)] overflow-y-auto overflow-x-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
