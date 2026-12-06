import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { getEventBySlug } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/stay-informed/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};

  return withSeoMetadata({
    title: event.title,
    description: event.excerpt,
    alternates: { canonical: event.href },
    openGraph: {
      title: `${event.title} | ${siteConfig.shortName}`,
      description: event.excerpt,
      url: event.href,
    },
  });
}

export default function EventPage({ params }: PageProps<"/stay-informed/events/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <EventContent params={params} />
    </Suspense>
  );
}

function DetailSkeleton() {
  return (
    <div className="bg-background py-14">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="gcerf-glass h-40 animate-pulse rounded-[1.5rem]" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="gcerf-glass h-72 animate-pulse rounded-[1.5rem]" />
          <div className="gcerf-glass h-72 animate-pulse rounded-[1.5rem]" />
        </div>
      </div>
    </div>
  );
}

async function EventContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.startDate,
    ...(event.endDate ? { endDate: event.endDate } : {}),
    ...(event.location
      ? {
          location: {
            "@type": "Place",
            name: event.location,
          },
        }
      : { eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode" }),
    organizer: {
      "@id": `${siteConfig.url}/#organization`,
    },
    url: `${siteConfig.url}${event.href}`,
  };

  return (
    <>
      <PageHeader
        eyebrow={event.type}
        title={event.title}
        description={event.excerpt}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Stay Informed", href: "/stay-informed" },
          { label: "Events", href: "/stay-informed/events" },
          { label: event.title },
        ]}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16">
        <Container className="relative">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c") }}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <article className="gcerf-glass rounded-[1.5rem] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-foreground">About this event</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border px-2 py-1 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="gcerf-glass flex h-full flex-col rounded-[1.5rem] p-6">
                <h2 className="text-lg font-bold text-foreground">Details</h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <dt className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-50 text-orange-700">
                      <CalendarDays className="size-4" aria-hidden="true" />
                    </dt>
                    <dd className="font-medium text-foreground">
                      {formatDate(event.startDate)}
                      {event.endDate ? ` – ${formatDate(event.endDate)}` : null}
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-navy-200/60 bg-navy-50 text-navy-700">
                      <MapPin className="size-4" aria-hidden="true" />
                    </dt>
                    <dd className="font-medium text-foreground">
                      {event.location ?? "Online"}
                    </dd>
                  </div>
                </dl>
                <div className="mt-auto border-t border-border pt-6">
                  <Button
                    render={<Link href={"/get-involved/contact-us" as Route} />}
                    className="w-full rounded-lg bg-orange-500 text-white hover:bg-orange-400"
                  >
                    <Ticket className="size-4" aria-hidden="true" />
                    Register interest
                  </Button>
                </div>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
