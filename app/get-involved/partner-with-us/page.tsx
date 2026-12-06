import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Building2, GraduationCap, Landmark, Microscope } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Partner with Us",
  description:
    "Explore partnerships with the Global Climate and Environmental Resilience Foundation in climate action, environmental research and sustainable development.",
  alternates: { canonical: "/get-involved/partner-with-us" },
});

const partnerGroups = [
  { title: "Universities & educators", icon: GraduationCap },
  { title: "Research institutions", icon: Microscope },
  { title: "Civil society & community organisations", icon: Building2 },
  { title: "Public and development institutions", icon: Landmark },
];

export default function PartnerWithUsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved · Partner with Us"
        title="Build climate and environmental resilience together"
        description="Bring expertise, networks and shared purpose to work that protects ecosystems, strengthens communities and supports sustainable development."
        showDecorativeCurve={false}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Partner with Us" },
        ]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <article className="gcerf-glass rounded-[1.5rem] p-6 sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Collaboration with GCERF</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">Turn shared priorities into useful work</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Lasting climate and environmental progress depends on sustained cooperation. GCERF welcomes conversations with organisations that want to connect research, local knowledge and practical experience to the needs of communities and ecosystems.
                </p>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Collaboration may explore joint research and knowledge exchange, environmental education, ecosystem restoration, climate adaptation, water security or community-led initiatives. We start by understanding the shared challenge and identifying a clear, practical outcome together.
                </p>
                <Link href={"/get-involved/contact-us" as Route} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-orange-700">
                  Tell us what you want to explore <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="h-full rounded-[1.5rem] bg-[#0f3523] p-6 text-white sm:p-8">
                <h2 className="text-lg font-bold">Who can partner with GCERF</h2>
                <ul className="mt-5 space-y-3">
                  {partnerGroups.map(({ title, icon: Icon }) => (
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
