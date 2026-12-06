import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { NewsUpdatesFilter } from "@/components/site/news-updates-filter";
import type { Article } from "@/content/schema";

type NewsCollectionArticle = Pick<
  Article,
  "id" | "slug" | "kicker" | "title" | "date" | "excerpt"
> & Partial<Pick<Article, "image" | "imageAlt" | "imageCredit">>;

export function NewsCollectionPage({
  title,
  description,
  articles,
  cardVariant = "news",
}: {
  title: string;
  description: string;
  articles: NewsCollectionArticle[];
  cardVariant?: "news" | "voices" | "opinion";
}) {
  return (
    <>
      <div className="bg-white py-3 sm:py-4">
        <Container>
          <Breadcrumbs
            className="reference-hero-breadcrumbs"
            items={[
              { label: "Home", href: "/" },
              { label: "Stay Informed", href: "/stay-informed" },
              { label: title },
            ]}
          />
        </Container>
      </div>
      <section className="bg-white pt-8 pb-12 sm:pt-10 sm:pb-16">
        <Container>
          <header className="mx-auto w-full max-w-[1185px] px-5 pt-[27px] pb-[31px] text-center md:px-16 md:pt-9 md:pb-10">
            <h1
              className="mx-auto max-w-[1057px] text-[clamp(2.25rem,6vw,4.8rem)] leading-[1.08] font-normal tracking-[-0.045em] text-balance text-[#0f3523]"
              style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            >
              {title}
            </h1>
            <p
              className="mx-auto mt-5 max-w-[980px] text-base leading-[1.6] text-[#65746a] md:text-[28px] md:leading-[1.4]"
              style={{ fontFamily: 'ui-sans-serif, system-ui, "Segoe UI", Arial, sans-serif' }}
            >
              {description}
            </p>
          </header>
          <NewsUpdatesFilter
            articles={articles}
            collectionTitle={title}
            cardVariant={cardVariant}
          />
        </Container>
      </section>
    </>
  );
}
