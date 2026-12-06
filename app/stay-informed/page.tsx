import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Leaf, Megaphone, MessageCircle, Mic, Newspaper, PenLine } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Stay Informed",
  description:
    "News and public updates from the Global Climate and Environmental Resilience Foundation.",
  alternates: { canonical: "/stay-informed" },
});

const destinations = [
  {
    title: "News",
    description: "Climate, environmental and resilience updates from the Foundation.",
    href: "/stay-informed/news-updates",
    icon: Newspaper,
  },
  {
    title: "The Good Feed",
    description: "Positive stories about practical climate solutions and environmental progress.",
    href: "/stay-informed/the-good-feed",
    icon: Leaf,
  },
  {
    title: "Voices",
    description: "Community perspectives on climate resilience and environmental action.",
    href: "/stay-informed/voices",
    icon: MessageCircle,
  },
  {
    title: "Opinion",
    description: "Ideas and analysis on climate resilience and environmental action.",
    href: "/stay-informed/opinion",
    icon: PenLine,
  },
  {
    title: "Press Release",
    description: "Official statements and announcements from the Foundation.",
    href: "/stay-informed/press-releases",
    icon: Megaphone,
  },
  {
    title: "Publications",
    description: "Media coverage, press statements and information for journalists.",
    href: "/stay-informed/publications",
    icon: Mic,
  },
] as const;

export default function StayInformedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Stay Informed"
        title="News, stories and perspectives"
        description="Explore climate and environmental updates, hopeful solutions, and perspectives from communities and partners."
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "Stay Informed" }]}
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
