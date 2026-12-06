import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Compass, Globe2, MapPin } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "More",
  description:
    "Explore GCERF resources on climate and environmental policy, international cooperation and ways to connect with the Foundation.",
  alternates: { canonical: "/more" },
});

const areas = [
  {
    icon: Compass,
    title: "Policy, Standards & International Affairs",
    description: "Evidence-based policy, quality frameworks and international collaboration.",
    href: "/more/policy-standards-international-affairs",
  },
  {
    icon: MapPin,
    title: "Contact GCERF",
    description: "Reach the Foundation for enquiries, partnerships and collaboration.",
    href: "/get-involved/contact-us",
  },
] as const;

export default function MorePage() {
  return (
    <>
      <PageHeader
        eyebrow="More"
        title="More from GCERF"
        description="Explore climate and environmental policy resources, international cooperation and ways to connect with the Foundation."
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "More" }]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.href} delay={(index % 3) * 0.05}>
                  <Link
                    href={area.href as Route}
                    className="group gcerf-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl border border-orange-300/30 bg-orange-50 text-orange-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-base leading-snug font-bold text-foreground">
                      {area.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {area.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">
                      Explore
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
            <Reveal delay={0.15}>
              <div className="gcerf-glass flex h-full flex-col justify-between rounded-[1.25rem] p-6">
                <div>
                  <span className="flex size-10 items-center justify-center rounded-xl border border-navy-200/60 bg-navy-50 text-navy-700">
                    <Globe2 className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-base leading-snug font-bold text-foreground">
                    Global engagement
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Sharing knowledge and connecting with partners on climate and environmental resilience.
                  </p>
                </div>
                <Link
                  href={"/get-involved/partner-with-us" as Route}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
                >
                  Explore collaboration
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
