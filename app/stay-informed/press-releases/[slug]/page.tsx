import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { pressReleaseContent } from "@/content/news";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { notFound } from "next/navigation";
import { withSeoMetadata } from "@/lib/seo";

async function getPressRelease(slug: string) {
  return pressReleaseContent.find((release) => release.slug === slug);
}

export function generateStaticParams() {
  return pressReleaseContent.map((release) => ({ slug: release.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stay-informed/press-releases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const release = await getPressRelease(slug);
  if (!release) return {};

  return withSeoMetadata({
    title: release.title,
    description: release.excerpt,
    alternates: { canonical: release.href },
    openGraph: {
      title: release.title,
      description: release.excerpt,
      url: release.href,
      type: "article",
      publishedTime: new Date(release.publishedAt).toISOString(),
    },
  });
}

export default async function PressReleaseDetailPage({
  params,
}: PageProps<"/stay-informed/press-releases/[slug]">) {
  const { slug } = await params;
  const release = await getPressRelease(slug);
  if (!release) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${siteConfig.url}${release.href}#article`,
    url: `${siteConfig.url}${release.href}`,
    headline: release.title,
    description: release.excerpt,
    datePublished: new Date(release.publishedAt).toISOString(),
    articleSection: release.category,
    inLanguage: "en",
    identifier: release.releaseNumber,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: `${siteConfig.url}${release.href}`,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Stay Informed", item: `${siteConfig.url}/stay-informed` },
      { "@type": "ListItem", position: 3, name: "Press Releases", item: `${siteConfig.url}/stay-informed/press-releases` },
      { "@type": "ListItem", position: 4, name: release.title, item: `${siteConfig.url}${release.href}` },
    ],
  };

  return (
    <>
      <div className="bg-white py-3 sm:py-4">
        <Container>
          <Breadcrumbs
            className="reference-hero-breadcrumbs"
            items={[
              { label: "Home", href: "/" },
              { label: "Stay Informed", href: "/stay-informed" },
              { label: "Press Release", href: "/stay-informed/press-releases" },
              { label: release.title },
            ]}
          />
        </Container>
      </div>

      <article className="bg-white pt-8 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
          />
          <div className="mx-auto max-w-[820px]">
            <header className="border-b border-[#e0e8e1] pb-7 sm:pb-9">
              <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase sm:text-xs">
                Global Climate and Environmental Resilience Foundation · Official Press Release
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.12] font-medium tracking-[-0.035em] text-[#0f3523]">
                {release.title}
              </h1>
              <p className="mt-4 text-base leading-[1.75] text-[#65746a] sm:text-lg">
                {release.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#65746a]">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {formatDate(release.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <FileText className="size-4" aria-hidden="true" />
                  Release No. {release.releaseNumber}
                </span>
                <span>{release.dateline}</span>
              </div>
            </header>

            <div className="mt-8 space-y-9 sm:mt-10 sm:space-y-11">
              {release.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-serif text-[23px] leading-tight font-medium tracking-[-0.025em] text-[#171b27] sm:text-[28px]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-[16px] leading-[1.85] text-[#536257] sm:text-[17px]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <footer className="mt-10 border-t border-[#e0e8e1] pt-6 sm:mt-12">
              <p className="text-sm leading-relaxed text-[#65746a]">
                For media and general enquiries, contact the Global Climate and Environmental Resilience Foundation at info@gcerf-int.org.
              </p>
              <Link
                href={"/get-involved/contact-us" as Route}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0f3523] hover:text-orange-700"
              >
                Contact GCERF <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </footer>

            <Link
              href={"/stay-informed/press-releases" as Route}
              className="mt-10 inline-flex items-center gap-2 border-t border-[#e0e8e1] pt-5 text-sm font-semibold text-[#0f3523] hover:text-orange-700 sm:mt-12"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All press releases
            </Link>
          </div>
        </Container>
      </article>
    </>
  );
}
