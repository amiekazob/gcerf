import type { Metadata } from "next";
import Image from "next/image";
import { AboutReferenceLayout } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Our Founder and Chairman",
  description:
    "Samiul Alam Shajal, Founder and Chairman of the Global Climate and Environmental Resilience Foundation, on the vision behind GCERF.",
  alternates: { canonical: "/about/founder" },
});

const sectionHeadingClass =
  "font-serif text-[26px] leading-tight font-medium tracking-[-0.035em] text-[#171b27] sm:text-[32px]";

export default function FounderPage() {
  const founder = aboutContent.founder;
  const founderJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/about/founder#person`,
    name: founder.name,
    jobTitle: founder.role,
    image: new URL(founder.photo, siteConfig.url).toString(),
    worksFor: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: { "@id": `${siteConfig.url}/about/founder` },
  };

  return (
    <AboutReferenceLayout
      title="Our Founder and Chairman"
      description={`${founder.name}, ${founder.role}.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "A Vision for a Resilient Planet: Our Founder" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
        <aside className="mx-auto max-w-[18rem] lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-[1.25rem] bg-[#eef5ef] shadow-[0_18px_54px_rgba(18,42,77,0.12)]">
            <Image
              src={founder.photo}
              alt={`Portrait of ${founder.name}`}
              width={450}
              height={600}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
          <p className="mt-4 text-center font-serif text-xl font-medium text-[#171b27]">
            {founder.name}
          </p>
          <p className="mt-1 text-center text-sm text-[#65746a]">
            {founder.role}
          </p>
        </aside>

        <div className="min-w-0">
          {founder.sections.map((section) => (
            <section
              key={section.title}
              className="border-t border-[#e0e8e1] py-7 sm:py-9"
            >
              <h2 className={sectionHeadingClass}>{section.title}</h2>
              <div className="mt-5 space-y-5 text-[15px] leading-[27px] text-[#65746a]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <p className="border-t border-[#e0e8e1] py-7 text-[15px] leading-[27px] font-semibold text-[#0f3523] sm:py-9">
            {founder.closingStatement}
          </p>

        </div>
      </div>
    </AboutReferenceLayout>
  );
}
