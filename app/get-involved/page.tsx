import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BriefcaseBusiness, GraduationCap, Handshake, Mail } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Get Involved",
  description:
    "Explore career, internship and partnership information from the Global Climate and Environmental Resilience Foundation.",
  alternates: { canonical: "/get-involved" },
});

const destinations = [
  {
    title: "Career",
    description: "Explore career information and ways to contribute to climate and environmental resilience.",
    href: "/get-involved/careers",
    icon: BriefcaseBusiness,
  },
  {
    title: "Internship",
    description: "Explore internship pathways for students and early-career professionals.",
    href: "/get-involved/internship",
    icon: GraduationCap,
  },
  {
    title: "Partner with Us",
    description: "Contact GCERF to discuss collaboration on climate action and environmental resilience.",
    href: "/get-involved/partner-with-us",
    icon: Handshake,
  },
  {
    title: "Contact Us",
    description: "Contact GCERF about partnerships, events and general enquiries.",
    href: "/get-involved/contact-us",
    icon: Mail,
  },
] as const;

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Work with GCERF"
        description="Explore career and internship information, discuss collaboration or contact the Global Climate and Environmental Resilience Foundation."
        showDecorativeCurve={false}
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "Get Involved" }]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {destinations.map((destination, index) => {
              const Icon = destination.icon;
              return (
                <Reveal key={destination.href} delay={index * 0.04}>
                  <Link
                    href={destination.href as Route}
                    className="group gcerf-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-colors hover:border-orange-300/50"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl border border-navy-200/60 bg-navy-50 text-navy-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-lg font-bold text-foreground">{destination.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {destination.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                      Explore <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
