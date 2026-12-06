import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "About the Foundation",
  description: aboutContent.foundation.description,
  alternates: { canonical: "/about/society" },
});

const sectionHeadingClass =
  "font-serif text-[26px] leading-tight font-medium tracking-[-0.03em] text-[#171b27] sm:text-[30px]";

const paragraphClass = "text-[16px] leading-[1.85] text-[#59677b]";

export default function AboutSocietyPage() {
  return (
    <main className="bg-white">
      <div className="border-b border-[#e8efe9] py-3 sm:py-4">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "About the Foundation" },
            ]}
          />
        </Container>
      </div>

      <Container className="max-w-[1056px] px-[19px] py-12 sm:py-16 md:py-20">
        <article className="mx-auto max-w-[860px]">
          <h1 className="font-serif text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.04em] text-[#0f3523]">
            About the Foundation
          </h1>

          <section className="mt-8 sm:mt-10">
            <h2 className={sectionHeadingClass}>
              Global Climate and Environmental Resilience Foundation
            </h2>
            <div className="mt-5 space-y-5">
              {aboutContent.foundation.paragraphs.map((paragraph) => (
                <p key={paragraph} className={paragraphClass}>{paragraph}</p>
              ))}
            </div>
            <p className={`${paragraphClass} mt-8 font-semibold text-[#0f3523]`}>
              {aboutContent.foundation.commitment.statement} {aboutContent.foundation.commitment.description}
            </p>
          </section>
        </article>
      </Container>
    </main>
  );
}
