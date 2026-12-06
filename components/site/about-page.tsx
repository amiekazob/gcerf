import { CheckCircle2 } from "lucide-react";
import type { BreadcrumbItem } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { DecorativeCurve, ReferencePageHero } from "@/components/site/reference-page-hero";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/lib/site";

type AboutPageProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children: React.ReactNode;
  referenceStyle?: boolean;
  breadcrumbItems?: BreadcrumbItem[];
};

export function AboutReferenceLayout({
  title,
  description,
  breadcrumbs,
  children,
}: {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
}) {
  return (
    <>
      <ReferencePageHero
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        className="about-reference-page-hero"
      />

      <section className="overflow-x-clip bg-white pt-4 md:pt-6">
        <Container className="max-w-[1056px] px-[19px] md:px-0 lg:px-0">
          <DecorativeCurve className="mb-4 h-8 md:mb-6 md:h-12" />
          <div>{children}</div>
          <DecorativeCurve className="my-[38px] h-[42px] md:h-16" />
        </Container>
      </section>
    </>
  );
}

export function AboutPage({
  eyebrow = `About ${siteConfig.shortName}`,
  title,
  description,
  children,
  referenceStyle = false,
  breadcrumbItems,
}: AboutPageProps) {
  const breadcrumbs = breadcrumbItems ?? (
    eyebrow === title
      ? [{ label: "Home", href: "/" }, { label: title }]
      : [
          { label: "Home", href: "/" },
          { label: eyebrow, href: eyebrow === `About ${siteConfig.shortName}` ? "/about" : undefined },
          { label: title },
        ]
  );

  if (referenceStyle) {
    return (
      <AboutReferenceLayout
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
      >
        {children}
      </AboutReferenceLayout>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbItems={breadcrumbs}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16">
        <Container className="relative">
          <div className="mt-10">{children}</div>
        </Container>
      </section>
    </>
  );
}

export function AboutText({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <Reveal>
      <article className="gcerf-glass rounded-[1.5rem] p-6 sm:p-8">
        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export function AboutStatement({
  title,
  statement,
  description,
}: {
  title: string;
  statement: string;
  description: string;
}) {
  return (
    <Reveal delay={0.08}>
      <aside className="gcerf-glass rounded-[1.5rem] border-orange-300/20 p-6 sm:p-8">
        <p className="text-xs font-bold tracking-[0.16em] text-orange-700 uppercase">
          {title}
        </p>
        <p className="mt-4 text-xl leading-snug font-bold text-foreground">
          {statement}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </aside>
    </Reveal>
  );
}

function EditorialItem({
  number,
  title,
  children,
  wide = false,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <Reveal className={wide ? "md:col-span-2 md:max-w-[760px]" : undefined}>
      <section className="py-[25px] pb-[29px]">
        <h2 className="mb-4 grid grid-cols-[30px_minmax(0,1fr)] gap-[13px] font-serif text-[23px] leading-[1.12] font-medium tracking-[-0.035em] text-[#171b27] md:text-[32px]">
          <span>{number}</span>
          <span>{title}</span>
        </h2>
        <div className="max-w-[520px] space-y-4 text-[15px] leading-[27px] text-[#65746a]">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

export function ObjectiveList({
  objectives,
}: {
  objectives: readonly (readonly [string, string])[];
}) {
  return (
    <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
      {objectives.map(([title, description], index) => (
        <EditorialItem
          key={title}
          number={String(index + 1).padStart(2, "0")}
          title={title}
          wide={index === objectives.length - 1}
        >
          <p>{description}</p>
        </EditorialItem>
      ))}
    </div>
  );
}

export function GoverningBodyList({
  members,
}: {
  members: readonly (readonly [string, string])[];
}) {
  return (
    <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
      {members.map(([name, role], index) => (
        <EditorialItem
          key={name}
          number={String(index + 1).padStart(2, "0")}
          title={name}
        >
          <p className="font-semibold text-[#0f3523]">{role}</p>
        </EditorialItem>
      ))}
    </div>
  );
}

export function VisionMissionCard({
  title,
  text,
  number,
}: {
  title: string;
  text: React.ReactNode;
  number: string;
}) {
  return (
    <EditorialItem number={number} title={title}>
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-1 size-4 shrink-0 text-orange-600" aria-hidden="true" />
        <p>{text}</p>
      </div>
    </EditorialItem>
  );
}
