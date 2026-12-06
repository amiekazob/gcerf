import type { Route } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getNewsUpdateArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { Article } from "@/content/schema";

type FeedCardItem = {
  id: string;
  title: string;
  href: Route;
  date: string;
  label: string;
  image: string;
  imageAlt: string;
};

function getNewsCard(article: Article): FeedCardItem {
  return {
    id: article.id,
    title: article.title,
    href: `/news/${article.slug}` as Route,
    date: article.date,
    label: article.kicker || "News",
    image: article.image,
    imageAlt: article.imageAlt,
  };
}

export async function NewsEventsSection() {
  const news = (await getNewsUpdateArticles()).slice(0, 4);
  const items: FeedCardItem[] = news.map(getNewsCard);

  if (items.length === 0) return null;

  return (
    <section className="bg-white pt-6 pb-12 sm:pt-10 sm:pb-16">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <div className="border-t border-[#222] pt-6 sm:pt-7">
          <Reveal>
            <h2 className="text-[clamp(2rem,2.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
              News and Updates
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <Link
                  href={item.href}
                  className="group flex h-full min-h-[220px] flex-col overflow-hidden rounded-[1.25rem] border border-[#e0e8e1] bg-white transition-colors hover:border-[#58a674] hover:bg-[#fbfaf7]"
                >
                  <div className="relative aspect-[16/9] w-full shrink-0 bg-[#eef5ef]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-flex w-fit rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                      {item.label}
                    </span>
                    <h3 className="mt-4 flex-1 text-lg leading-snug font-bold text-[#0f3523] transition-colors group-hover:text-orange-700">
                      {item.title}
                    </h3>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e0e8e1] pt-3">
                      <time className="text-xs font-medium text-[#65746a]" dateTime={item.date}>
                        {formatDate(item.date)}
                      </time>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f3523]">
                        Read more
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/news-updates"
            variant="static"
            className="h-[52px] rounded-none bg-[#0f3523] px-6 text-base font-semibold text-white transition-none hover:bg-[#16492c]"
          >
            See all News & Updates
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
