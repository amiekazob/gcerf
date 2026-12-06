import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Policy, Standards & International Affairs",
  description:
    "Explore GCERF’s climate and environmental policy priorities, sustainable development perspectives and international cooperation.",
  alternates: { canonical: "/more/policy-standards-international-affairs" },
});

const pillars = [
  {
    title: "Policy & Strategy",
    items: [
      "Climate and environmental policy analysis",
      "Climate resilience and sustainable development perspectives",
      "Policy dialogue and knowledge exchange",
      "Evidence-informed approaches to environmental challenges",
    ],
  },
  {
    title: "Standards & Quality",
    items: [
      "Environmental governance and accountability",
      "Good practice in climate action and conservation",
      "Responsible management of natural resources",
      "Scientific integrity and transparent communication",
    ],
  },
  {
    title: "International Affairs",
    items: [
      "International climate cooperation",
      "Knowledge exchange across disciplines and regions",
      "Collaboration on shared environmental challenges",
      "Global perspectives on resilience and sustainability",
    ],
  },
] as const;

export default function PolicyStandardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Policy, Standards & International Affairs"
        title="Policy, Standards & International Affairs"
        description="GCERF’s mission connects climate and environmental resilience with research, collaboration and sustainable solutions."
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "More", href: "/more" },
          { label: "Policy, Standards & International Affairs" },
        ]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <article className="gcerf-glass flex h-full flex-col rounded-[1.5rem] p-6 sm:p-7">
                  <h2 className="text-lg font-bold text-foreground">{pillar.title}</h2>
                  <ul className="mt-4 flex-1 space-y-3">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-lg border border-border bg-slate-50/60 p-3 text-sm leading-snug text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12}>
            <div className="gcerf-glass mt-10 rounded-[1.5rem] p-8 text-center">
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground">
                This page brings together GCERF’s policy and cooperation themes. Specific publications
                and partnership information are shared through the Foundation’s news and publications pages.
              </p>
              <Link
                href={"/get-involved/contact-us" as Route}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
              >
                Contact GCERF about collaboration
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
