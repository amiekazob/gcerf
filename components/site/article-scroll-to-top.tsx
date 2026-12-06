"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ArticleScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 420);

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed right-5 bottom-5 z-50 inline-flex size-11 items-center justify-center rounded-full bg-[#0f3523] text-white shadow-lg shadow-[#0f3523]/20 transition-[opacity,transform,background-color] duration-200 hover:bg-[#16492c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c18d36] sm:right-7 sm:bottom-7 ${
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
