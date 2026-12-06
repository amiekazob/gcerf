import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AboutReferenceLayout } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "About Us",
  description:
    "Explore GCERF’s vision, mission, leadership, governance and objectives for climate and environmental resilience.",
  alternates: { canonical: "/about" },
});

const pages = [
  ["About the Foundation", "Learn about GCERF’s purpose and approach.", "/about/society"],
  ["Vision & Mission", "See the future the Foundation is working toward.", "/about/vision-mission"],
  ["Objectives", "Explore the Foundation’s climate and environmental objectives.", "/about/objectives"],
  ["A Vision for a Resilient Planet: Our Founder", "Read the Founder and Chairman’s climate-resilience vision.", "/about/founder"],
  ["Governance", "Learn about leadership, oversight and accountability.", "/about/governance"],
  ["Governing Body", "Meet the Foundation’s governing leadership.", "/about/governing-body"],
] as const;

export default function AboutUsPage() {
  return (
    <AboutReferenceLayout
      title="About Us"
      description={aboutContent.foundation.description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About Us" },
      ]}
    >
      <article className="mx-auto max-w-[860px]">
        <section className="border-b border-[#e0e8e2] pb-8 sm:pb-10">
          <h2 className="font-serif text-[26px] leading-tight font-medium tracking-[-0.03em] text-[#171b27] sm:text-[32px]">
            Climate action for people, nature and a resilient future
          </h2>
          <div className="mt-5 space-y-5 text-[16px] leading-[1.85] text-[#59677b]">
            {aboutContent.foundation.paragraphs.slice(0, 3).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="border-b border-[#e0e8e2] py-8 sm:py-10">
          <h2 className="font-serif text-[26px] leading-tight font-medium tracking-[-0.03em] text-[#171b27] sm:text-[32px]">
            Our commitment
          </h2>
          <p className="mt-5 text-[16px] leading-[1.85] text-[#59677b]">
            {aboutContent.foundation.commitment.description}
          </p>
          <p className="mt-4 text-lg font-semibold text-[#0f3523]">
            {aboutContent.foundation.commitment.statement}
          </p>
        </section>

        <nav aria-label="About Us pages" className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map(([title, description, href]) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center justify-between gap-4 border-b border-[#e0e8e2] py-5 text-[#0f3523] transition-colors hover:text-emerald-700"
            >
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-[#65746a]">
                  {description}
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </article>
    </AboutReferenceLayout>
  );
}
