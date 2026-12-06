import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { voiceArticles, voicesArticleSlugs } from "@/content/voice-articles";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";
import { HomePreviewCard } from "@/components/home/preview-card";

const rankedVoices = voiceArticles
  .filter((article) => voicesArticleSlugs.has(article.slug))
  .sort((left, right) => right.date.localeCompare(left.date));
const climateFinanceVoice = rankedVoices.find(
  (article) => article.slug === "climate-finance-bridging-the-gap-between-commitments-and-action",
);
const featuredVoices = climateFinanceVoice
  ? [
      ...rankedVoices
        .filter((article) => article.slug !== climateFinanceVoice.slug)
        .slice(0, 2),
      climateFinanceVoice,
    ]
  : rankedVoices.slice(0, 3);

export function VoicesPreview() {
  if (featuredVoices.length === 0) return null;

  return (
    <section className="bg-white py-8 sm:py-12">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <div className="border-t border-[#222] pt-6 sm:pt-7">
          <Reveal>
            <h2 className="text-[clamp(2rem,2.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
              Voices
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVoices.map((article, index) => (
              <HomePreviewCard
                key={article.id}
                href={`/news/${article.slug}` as Route}
                image={article.slug === "biodiversity-loss-an-overlooked-global-crisis" ? "/images/biodiversity-loss-home-card.jpg" : article.image}
                imageAlt={article.imageAlt}
                imagePosition="center 30%"
                title={article.title}
                meta={article.kicker}
                delay={index * 0.06}
              />
            ))}
          </div>
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/voices"
            variant="static"
            className="h-[52px] rounded-none bg-[#0f3523] px-6 text-base font-semibold text-white transition-none hover:bg-[#16492c]"
          >
            See all Voices
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
