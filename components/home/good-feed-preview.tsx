import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";
import { HomePreviewCard } from "@/components/home/preview-card";

const goodFeedSlugs = new Set([
  "fazilpur-pond-clean-up",
  "simple-joys-of-childhood-and-the-need-for-a-healthier-environment",
  "a-changing-climate-a-changing-childhood-how-environmental-change-affects-children",
  "sandha-river-sustainable-fisheries-climate-resilience",
]);

const featuredGoodFeed = articles
  .filter((article) => goodFeedSlugs.has(article.slug))
  .sort(
    (a, b) =>
      Number(b.slug === "sandha-river-sustainable-fisheries-climate-resilience") -
      Number(a.slug === "sandha-river-sustainable-fisheries-climate-resilience"),
  )
  .slice(0, 3);

function getImagePosition(slug: string) {
  if (slug === "simple-joys-of-childhood-and-the-need-for-a-healthier-environment") {
    return "center 65%";
  }
  if (slug === "a-changing-climate-a-changing-childhood-how-environmental-change-affects-children") {
    return "center 68%";
  }
  return undefined;
}

export function GoodFeedPreview() {
  if (featuredGoodFeed.length === 0) return null;

  return (
    <section className="bg-white py-8 sm:py-12">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <div className="border-t border-[#222] pt-6 sm:pt-7">
          <Reveal>
            <h2 className="text-[clamp(2rem,2.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
              The Good Feed
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGoodFeed.map((article, index) => (
              <HomePreviewCard
                key={article.id}
                href={`/news/${article.slug}` as Route}
                image={article.image}
                imageAlt={article.imageAlt}
                imagePosition={getImagePosition(article.slug)}
                title={article.title}
                meta={article.kicker}
                delay={index * 0.06}
              />
            ))}
          </div>
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/the-good-feed"
            variant="static"
            className="h-[52px] rounded-none bg-[#0f3523] px-6 text-base font-semibold text-white transition-none hover:bg-[#16492c]"
          >
            See all Good Feed stories
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
