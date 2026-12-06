"use client";

import { useEffect, useState } from "react";

export function ArticleContentsNav({
  sections,
}: {
  sections: readonly { heading: string }[];
}) {
  const [activeSection, setActiveSection] = useState("article-section-0");
  const sectionCount = sections.length;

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

        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sectionCount]);

  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase">
        In this story
      </p>
      <ol className="article-contents-scroll mt-4 space-y-3">
        {sections.map((section, index) => {
          const sectionId = `article-section-${index}`;
          const isActive = activeSection === sectionId;

          return (
            <li key={section.heading}>
              <a
                href={`#${sectionId}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative block text-sm leading-snug font-semibold transition-colors duration-300 ${
                  isActive ? "text-[#0f3523]" : "text-slate-600 hover:text-orange-700"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 -left-[1.65rem] h-full w-[3px] origin-center rounded-full bg-orange-600 transition-transform duration-300 ease-out ${
                    isActive ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <span className={`inline-block transition-transform duration-300 ${isActive ? "translate-x-1" : "translate-x-0"}`}>
                  {section.heading}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </>
  );
}
