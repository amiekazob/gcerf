import type { Metadata } from "next";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { Container } from "@/components/site/container";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PageHeader } from "@/components/site/page-header";
import { ArticleShareToolbar } from "@/components/site/article-share-toolbar";
import { ArticleContentsNav } from "@/components/site/article-contents-nav";
import { ArticleReadingIndicator } from "@/components/site/article-reading-indicator";
import { ArticleScrollToTop } from "@/components/site/article-scroll-to-top";
import type { ArticleSection, ArticleSource } from "@/content/schema";
import { getArticleBySlug } from "@/lib/content";
import { getArticleSeoTags, getArticleSection, getArticleSeoTitle } from "@/lib/article-seo";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

const squareImageSlugs = new Set([
  "climate-finance-bridging-the-gap-between-commitments-and-action",
  "the-global-water-crisis-and-the-need-for-water-security",
  "biodiversity-loss-an-overlooked-global-crisis",
  "environmental-justice-who-bears-the-cost-of-climate-change",
  "healthy-animals-healthy-people-healthy-world-climate-adaptation-matters",
]);
const portraitImageSlugs = new Set([
  "impact-of-climate-change-on-global-fisheries",
  "nature-based-solutions-working-with-nature-to-build-resilience",
  "the-future-of-global-food-security-in-a-changing-climate",
]);
const projectImageSlugs = new Set([
  "tree-planting-sukhnagari-balijuri-madarganj-jamalpur",
  "tree-planting-binodtongi-madarganj-jamalpur",
  "3000-trees-for-gopalpur-tangail-growing-green-across-four-unions",
  "fazilpur-community-pond-cleanup",
  "fazilpur-pond-clean-up",
  "teghuria-canal-clean-up",
  "ghughumari-waterway-clean-up",
  "darishya-canal-clean-up",
  "tree-planting-ashulia",
  "comilla-tree-plantation",
  "sandha-river-sustainable-fisheries-climate-resilience",
]);

export async function generateMetadata({
  params,
}: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const articleUrl = new URL(`/news/${article.slug}`, siteConfig.url).toString();
  const socialImageUrl = new URL(
    `/news/${article.slug}/opengraph-image`,
    siteConfig.url,
  ).toString();
  const articleTags = getArticleSeoTags(article);
  const articleSection = getArticleSection(article);
  return withSeoMetadata({
    title: { absolute: getArticleSeoTitle(article) },
    description: article.excerpt,
    alternates: { canonical: articleUrl },
    openGraph: {
      title: getArticleSeoTitle(article),
      description: article.excerpt,
      url: articleUrl,
      type: "article",
      siteName: siteConfig.name,
      publishedTime: new Date(article.date).toISOString(),
      section: articleSection,
      tags: articleTags,
      images: [{ url: socialImageUrl, alt: article.imageAlt, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: getArticleSeoTitle(article),
      description: article.excerpt,
      images: [{ url: socialImageUrl, alt: article.imageAlt }],
    },
  });
}

export default function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

function ArticleSkeleton() {
  return (
    <div className="bg-[#f4f8f5] py-10 sm:py-14">
      <Container>
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
        <div className="mt-10 aspect-[16/9] w-full animate-pulse rounded-[1.5rem] bg-slate-200 sm:aspect-[21/9]" />
        <div className="mt-10 max-w-4xl space-y-5">
          <div className="h-5 w-44 animate-pulse rounded bg-slate-200" />
          <div className="h-28 max-w-3xl animate-pulse rounded bg-slate-200" />
          <div className="h-16 max-w-2xl animate-pulse rounded bg-slate-200" />
        </div>
      </Container>
    </div>
  );
}

function NewsArticleBody({ sections }: { sections: readonly ArticleSection[] }) {
  return (
    <article className="max-w-3xl">
      {sections.map((section, sectionIndex) => (
        <section
          key={section.heading}
          id={`article-section-${sectionIndex}`}
          className={sectionIndex > 0 ? "mt-12 border-t border-border pt-10" : undefined}
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0d321f] sm:text-3xl">
            {section.heading}
          </h2>
          {section.blocks ? (
            <div>
              {section.blocks.map((block, blockIndex) => {
                if (block.type === "paragraph") {
                  return (
                    <p
                      key={`${section.heading}-paragraph-${blockIndex}`}
                      className={`${blockIndex === 0 ? "mt-5 text-lg sm:text-xl" : "mt-5 text-base"} leading-[1.9] ${
                        block.bold ? "font-semibold text-slate-700" : "text-slate-600"
                      }`}
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "subheading") {
                  return (
                    <h3
                      key={`${section.heading}-subheading-${blockIndex}`}
                      className="mt-8 font-display text-xl font-bold tracking-tight text-[#0d321f] sm:text-2xl"
                    >
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === "list") {
                  const List = block.ordered ? "ol" : "ul";
                  return (
                    <List
                      key={`${section.heading}-list-${blockIndex}`}
                      className={`mt-5 grid gap-3 ${block.ordered ? "list-decimal pl-6" : "sm:grid-cols-2"}`}
                    >
                      {block.items.map((item, itemIndex) => (
                        <li
                          key={`${blockIndex}-${itemIndex}`}
                          className="border-l-2 border-orange-500 bg-orange-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700"
                        >
                          {item}
                        </li>
                      ))}
                    </List>
                  );
                }

                return (
                  <div
                    key={`${section.heading}-table-${blockIndex}`}
                    role="region"
                    aria-label={`Scrollable table in ${section.heading}`}
                    tabIndex={0}
                    className="my-7 max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#408556]"
                  >
                    <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-relaxed text-slate-700 sm:text-base">
                      <thead className="bg-[#0d321f] text-white">
                        <tr>
                          {block.headers.map((header) => (
                            <th key={header} scope="col" className="whitespace-nowrap border-b border-white/15 px-4 py-3 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rowIndex) => (
                          <tr key={`${section.heading}-row-${rowIndex}`} className={rowIndex % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                            {row.map((cell, cellIndex) => (
                              <td key={`${rowIndex}-${cellIndex}`} className="border-b border-slate-200 px-4 py-3 align-top last:border-b-0">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraph}
                  className={
                    paragraphIndex === 0
                      ? "mt-5 text-lg leading-[1.85] text-slate-700 sm:text-xl"
                      : "mt-5 text-base leading-[1.9] text-slate-600"
                  }
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="border-l-2 border-orange-500 bg-orange-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          )}
        </section>
      ))}
    </article>
  );
}

function ArticleSources({ sources }: { sources: readonly ArticleSource[] }) {
  if (sources.length === 0) return null;

  return (
    <section id="article-sources" className="mt-14 max-w-3xl border-t border-border pt-8">
      <h2 className="font-display text-xl font-bold tracking-tight text-[#0d321f] sm:text-2xl">
        Sources &amp; Further Reading
      </h2>
      <ol className="mt-5 space-y-4">
        {sources.map((source) => (
          <li key={source.url} className="border-l-2 border-[#408556] pl-4">
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold leading-snug text-[#0f3523] underline decoration-[#408556]/60 underline-offset-4 transition-colors hover:text-[#0c713a]"
            >
              {source.title}
            </a>
            <p className="mt-1 text-sm text-slate-500">{source.publisher}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function getArticleReadTime(sections: readonly ArticleSection[]) {
  const words: string[] = [];

  for (const section of sections) {
    words.push(section.heading);

    if (section.blocks?.length) {
      for (const block of section.blocks) {
        if (block.type === "paragraph" || block.type === "subheading") {
          words.push(block.text);
        } else if (block.type === "list") {
          words.push(...block.items);
        } else {
          words.push(...block.headers, ...block.rows.flat());
        }
      }
      continue;
    }

    words.push(...(section.paragraphs ?? []), ...(section.bullets ?? []));
  }

  const wordCount = words.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 220));
}

function ArticleAside({
  sections,
  archiveHref,
  archiveHeading,
  archiveLabel,
  hasSources,
  animateActiveSection = false,
}: {
  sections: readonly ArticleSection[];
  archiveHref: string;
  archiveHeading: string;
  archiveLabel: string;
  hasSources: boolean;
  animateActiveSection?: boolean;
}) {
  return (
    <aside className="hidden lg:block">
      <div className={`${animateActiveSection ? "sticky top-[172px] sm:top-[184px]" : "sticky top-28"} border-l border-border pl-6`}>
        {animateActiveSection ? (
          <ArticleContentsNav sections={sections} />
        ) : (
          <>
            <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase">
              In this story
            </p>
            <ol className="mt-4 space-y-3">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <a
                    href={`#article-section-${index}`}
                    className="text-sm font-semibold leading-snug text-slate-600 transition-colors hover:text-orange-700"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </>
        )}
        {hasSources && (
          <div className="mt-8 border-t border-border pt-5">
            <a href="#article-sources" className="text-sm font-semibold leading-snug text-slate-600 transition-colors hover:text-orange-700">
              Sources &amp; further reading
            </a>
          </div>
        )}
        <div className="mt-8 border-t border-border pt-5">
          <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase">
            {archiveHeading}
          </p>
          <Link
            href={archiveHref as Route}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0d321f] transition-colors hover:text-orange-700"
          >
            {archiveLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const isNews = article.category === "news";
  const isOpinion = article.editorialType === "opinion";
  const isClimateFinanceVoice = article.slug === "climate-finance-bridging-the-gap-between-commitments-and-action";
  const isFisheriesVoice = article.slug === "impact-of-climate-change-on-global-fisheries";
  const isNatureSolutionsVoice = article.slug === "nature-based-solutions-working-with-nature-to-build-resilience";
  const isWaterSecurityVoice = article.slug === "the-global-water-crisis-and-the-need-for-water-security";
  const isFoodSecurityVoice = article.slug === "the-future-of-global-food-security-in-a-changing-climate";
  const isBiodiversityLossVoice = article.slug === "biodiversity-loss-an-overlooked-global-crisis";
  const isEnvironmentalJusticeVoice = article.slug === "environmental-justice-who-bears-the-cost-of-climate-change";
  const isClimateAdaptationVoice = article.slug === "healthy-animals-healthy-people-healthy-world-climate-adaptation-matters";
  const isVoiceArticle = isClimateFinanceVoice || isFisheriesVoice || isNatureSolutionsVoice || isWaterSecurityVoice || isFoodSecurityVoice || isBiodiversityLossVoice || isEnvironmentalJusticeVoice || isClimateAdaptationVoice;
  const usesEditorialReadingLayout = true;
  const isTariqueOfficialPhoto = article.image.startsWith("https://upload.wikimedia.org/wikipedia/commons/a/a0/");
  const isSquareImage = squareImageSlugs.has(article.slug);
  const isPortraitImage = portraitImageSlugs.has(article.slug);
  const isProjectImage = projectImageSlugs.has(article.slug);
  const isChildhoodEnvironmentCover = article.slug === "simple-joys-of-childhood-and-the-need-for-a-healthier-environment";
  const isChangingClimateChildhoodCover = article.slug === "a-changing-climate-a-changing-childhood-how-environmental-change-affects-children";
  const isGoodFeedArticle = article.slug === "fazilpur-pond-clean-up" || isChildhoodEnvironmentCover || isChangingClimateChildhoodCover || article.slug === "sandha-river-sustainable-fisheries-climate-resilience";
  const archiveTitle = isVoiceArticle ? "Voices" : isOpinion ? "Opinion" : isGoodFeedArticle ? "The Good Feed" : isNews ? "News & Updates" : "Stay Informed";
  const archiveHref = isVoiceArticle ? "/stay-informed/voices" : isOpinion ? "/stay-informed/opinion" : isGoodFeedArticle ? "/stay-informed/the-good-feed" : isNews ? "/stay-informed/news-updates" : "/stay-informed";
  const archiveHeading = isOpinion ? "More opinions" : isGoodFeedArticle ? "More stories from The Good Feed" : isNews ? "More updates" : isVoiceArticle ? "More perspectives" : "Explore more updates";
  const archiveLabel = isOpinion ? "All opinions" : isGoodFeedArticle ? "All Good Feed stories" : isNews ? "All news & updates" : isVoiceArticle ? "All voices" : "Stay Informed";

  const articleUrl = new URL(`/news/${article.slug}`, siteConfig.url).toString();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": isNews ? "NewsArticle" : isOpinion ? "BlogPosting" : "Article",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    headline: article.title,
    description: article.excerpt,
    image: [new URL(article.image, siteConfig.url).toString()],
    datePublished: new Date(article.date).toISOString(),
    articleSection: getArticleSection(article),
    keywords: getArticleSeoTags(article),
    inLanguage: "en",
    isAccessibleForFree: true,
    author: article.author
      ? {
          "@type": "Person",
          name: article.author,
          ...(article.authorRole ? { jobTitle: article.authorRole } : {}),
        }
      : { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Stay Informed", item: `${siteConfig.url}/stay-informed` },
      { "@type": "ListItem", position: 3, name: archiveTitle, item: `${siteConfig.url}${archiveHref}` },
      { "@type": "ListItem", position: 4, name: article.title, item: articleUrl },
    ],
  };
  return (
    <>
      {usesEditorialReadingLayout ? (
        <section className="bg-white pt-5 sm:pt-7">
          <Container>
            <Breadcrumbs
              className="mb-7"
              items={[
                { label: "Home", href: "/" },
                { label: "Stay Informed", href: "/stay-informed" },
                { label: archiveTitle, href: archiveHref },
                { label: article.title },
              ]}
            />
            <header className="mx-auto max-w-5xl border-b border-[#e0e8e1] pb-7 text-center sm:pb-9">
              <h1 className="mx-auto max-w-5xl text-[clamp(2.1rem,4.2vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-[#0f3523]">
                {article.title}
              </h1>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#65746a] sm:text-lg sm:leading-8">
                {article.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-[#e0e8e1] pt-4 text-xs text-[#65746a]">
                <span className="font-bold text-[#0f3523]">{siteConfig.name}</span>
                <span aria-hidden="true">·</span>
                <span>{isVoiceArticle ? "Voices" : isOpinion ? "Opinion desk" : isNews ? "News desk" : "GCERF editorial team"}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  {formatDate(article.date)}
                </span>
              </div>
              {article.author ? (
                <div className="mt-2 flex justify-end text-[11px] leading-relaxed text-[#65746a]">
                  <span className="text-right">
                    Written by <span className="font-semibold text-[#0f3523]">{article.author}</span>
                    {article.authorRole ? (
                      <span className="block text-[10px]">{article.authorRole}</span>
                    ) : null}
                  </span>
                </div>
              ) : null}
            </header>
          </Container>
        </section>
      ) : (
        <PageHeader
          eyebrow={archiveTitle}
          title={article.title}
          description={article.excerpt}
          breadcrumbItems={[
            { label: "Home", href: "/" },
            { label: "Stay Informed", href: "/stay-informed" },
            { label: archiveTitle, href: archiveHref },
            { label: article.title },
          ]}
        />
      )}
      <section className="bg-white">
        <Container>
          <figure className={["relative", usesEditorialReadingLayout ? "mt-8" : "mt-6", "w-full overflow-hidden rounded-[1.25rem] border", isSquareImage ? "mx-auto aspect-square max-h-[760px] max-w-[760px] border-[#e0e8e1] bg-[#eef5ef]" : isPortraitImage ? "mx-auto aspect-[3/4] max-h-[800px] max-w-[600px] border-[#e0e8e1] bg-[#eef5ef]" : isChildhoodEnvironmentCover ? "aspect-[4/3] border-[#e0e8e1] bg-[#eef5ef]" : isProjectImage ? "aspect-[3/2] border-[#e0e8e1] bg-[#eef5ef]" : "aspect-[16/9] border-[#e0e8e1] bg-[#eef5ef] sm:aspect-[21/9]"].join(" ")}>
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="100vw"
              className={isChangingClimateChildhoodCover ? "object-cover object-[center_68%]" : "object-cover"}
            />
            {article.imageCredit || isTariqueOfficialPhoto ? (
              <figcaption className="absolute right-3 bottom-3 rounded-md bg-[#0d321f]/80 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-white uppercase backdrop-blur">
                {article.imageCredit ? (
                  <>
                    <span>Photo courtesy: </span>
                    <a href={article.imageCredit.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-white/50 underline-offset-2">
                      {article.imageCredit.label}
                    </a>
                    <span> · </span>
                    <a href={article.imageCredit.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-white/50 underline-offset-2">
                      {article.imageCredit.licenseLabel}
                    </a>
                  </>
                ) : (
                  <>
                    <span>Photo: Press Information Department, Government of Bangladesh · </span>
                    <a href="https://commons.wikimedia.org/wiki/File:Tarique_Rahman_speaking_at_exchange_of_views_with_PMO_officials%2C_Shapla_Hall%2C_Tejgaon%2C_Dhaka%2C_2026-02-28.jpg" target="_blank" rel="noreferrer" className="underline decoration-white/50 underline-offset-2">
                      Wikimedia Commons
                    </a>
                    <span> · Public domain</span>
                  </>
                )}
              </figcaption>
            ) : null}
          </figure>
          {usesEditorialReadingLayout ? (
            <ArticleShareToolbar
              title={article.title}
              url={`${siteConfig.url}/news/${article.slug}`}
              readTime={getArticleReadTime(article.body)}
            />
          ) : null}
          <div className={usesEditorialReadingLayout ? "hidden" : "mt-8 max-w-4xl"}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-bold tracking-[0.16em] uppercase">
              <span className="inline-flex items-center gap-1.5 text-orange-700">
                <Newspaper className="size-3.5" aria-hidden="true" />
                {article.kicker}
              </span>
              <span className="text-[#e0e8e1]" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1.5 text-[#65746a]">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                {formatDate(article.date)}
              </span>
            </div>
            <div className="mt-7 flex items-center gap-3 border-t border-[#e0e8e1] pt-4 text-xs text-[#65746a]">
              <span className="font-bold text-[#0f3523]">
                {siteConfig.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isVoiceArticle ? "Voices" : isOpinion ? "Opinion desk" : isNews ? "News desk" : "GCERF editorial team"}</span>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        {usesEditorialReadingLayout ? <ArticleReadingIndicator sections={article.body} /> : null}
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
          />
          <div className={`grid gap-12 ${usesEditorialReadingLayout ? "lg:gap-24 lg:grid-cols-[15rem_minmax(0,1fr)]" : "lg:gap-16 lg:grid-cols-[minmax(0,1fr)_15rem]"}`}>
            {usesEditorialReadingLayout ? (
              <ArticleAside
                sections={article.body}
                archiveHref={archiveHref}
                archiveHeading={archiveHeading}
                archiveLabel={archiveLabel}
                hasSources={Boolean(article.sources?.length)}
                animateActiveSection
              />
            ) : null}
            <div className="min-w-0">
              <NewsArticleBody sections={article.body} />
              <ArticleSources sources={article.sources ?? []} />
            </div>
            {usesEditorialReadingLayout ? null : (
              <ArticleAside
                sections={article.body}
                archiveHref={archiveHref}
                archiveHeading={archiveHeading}
                archiveLabel={archiveLabel}
                hasSources={Boolean(article.sources?.length)}
              />
            )}
          </div>
        </Container>
      </section>
      <ArticleScrollToTop />
    </>
  );
}
