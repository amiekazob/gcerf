import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Cpu, GraduationCap, Lightbulb, UsersRound } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Careers",
  description:
    "Explore career opportunities with the Global Climate and Environmental Resilience Foundation, advancing climate action and environmental sustainability.",
  alternates: { canonical: "/get-involved/careers" },
});

const focusAreas = [
  { title: "Climate research & innovation", icon: Cpu },
  { title: "Education & community capacity", icon: GraduationCap },
  { title: "Sustainable solutions & development", icon: Lightbulb },
  { title: "Community & collaboration", icon: UsersRound },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved · Careers"
        title="Build a career supporting climate and environmental resilience"
        description="Bring your skills and curiosity to work that supports climate research, environmental protection and resilient communities."
        showDecorativeCurve={false}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Careers" },
        ]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <article className="gcerf-glass rounded-[1.5rem] p-6 sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Career opportunities at GCERF</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">Help turn knowledge into practical climate action</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  GCERF brings together people with experience in climate and environmental research, education, ecosystem restoration, sustainable development and community engagement. Its work connects knowledge and collaboration with practical efforts to protect nature and strengthen resilience.
                </p>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Career opportunities will be shared here when positions become available. If your experience could contribute to the Foundation’s work, contact us with a short introduction and the area you are interested in.
                </p>
                <Link href={"/get-involved/contact-us" as Route} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-orange-700">
                  Contact GCERF <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="h-full rounded-[1.5rem] bg-[#0f3523] p-6 text-white sm:p-8">
                <h2 className="text-lg font-bold">Areas of work</h2>
                <ul className="mt-5 space-y-3">
                  {focusAreas.map(({ title, icon: Icon }) => (
                    <li key={title} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                      <Icon className="size-4 shrink-0 text-orange-300" aria-hidden="true" />
                      {title}
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
