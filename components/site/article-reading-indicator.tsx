"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/site/container";

export function ArticleReadingIndicator({
  sections,
}: {
  sections: readonly { heading: string }[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionCount = sections.length;
  const activeHeading = sections[activeIndex]?.heading ?? sections[0]?.heading ?? "";
  const progress = sectionCount > 0 ? ((activeIndex + 1) / sectionCount) * 100 : 0;

  useEffect(() => {
    const elements = Array.from({ length: sectionCount }, (_, index) =>
      document.getElementById(`article-section-${index}`),
    ).filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
        const activeId = visibleSections[0]?.target.id;
        if (!activeId) return;

        const index = Number(activeId.replace("article-section-", ""));
        if (Number.isInteger(index)) setActiveIndex(index);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sectionCount]);

  if (sectionCount === 0) return null;

  return (
    <div className="sticky top-[100px] z-40 mb-4 border-y border-[#e0e8e1] bg-white/95 shadow-[0_5px_16px_rgba(18,42,77,0.06)] backdrop-blur sm:top-[108px]">
      <div className="h-[2px] w-full bg-[#e2eae4]" aria-hidden="true">
        <div
          className="h-full bg-[#408556] transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <Container className="flex min-h-11 items-center gap-3 py-2 sm:min-h-12">
        <span className="shrink-0 text-[9px] font-bold tracking-[0.16em] text-[#408556] uppercase sm:text-[10px]">
          Now reading
        </span>
        <span aria-live="polite" className="truncate text-xs font-semibold text-[#0f3523] sm:text-sm">
          {activeHeading}
        </span>
      </Container>
    </div>
  );
}
