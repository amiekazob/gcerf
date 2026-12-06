import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { voiceArticles } from "@/content/voice-articles";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";
import { formatDate } from "@/lib/format";

const homepageOpinionSlugs = new Set([
  "disappearing-rivers-of-bangladesh-national-environmental-emergency",
  "cop31-broken-promise-of-climate-justice",
  "prime-minister-tarique-rahmans-25-crore-tree-initiative",
  "hatirjheel-water-quality-how-healthy-is-its-water",
]);

const opinionArticles = voiceArticles
  .filter((article) => homepageOpinionSlugs.has(article.slug) && article.editorialType === "opinion")
  .slice(0, 3);

export function OpinionsPreview() {
  if (opinionArticles.length === 0) return null;

  return (
    <section className="bg-white py-8 sm:py-12">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <div className="border-t border-[#222] pt-6 sm:pt-7">
          <Reveal>
            <h2 className="text-[clamp(2rem,2.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
              Opinion
            </h2>
          </Reveal>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {opinionArticles.map((article, index) => (
              <li key={article.id}>
                <Reveal delay={index * 0.06}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-[#e0e8e1] bg-white transition-shadow hover:shadow-[0_10px_28px_rgba(26,31,22,0.12)]">
                    {article.image ? (
                      <Link
                        href={`/news/${article.slug}` as Route}
                        aria-label={`Read ${article.title}`}
                        className="group relative block aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#eef5ef]"
                      >
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </Link>
                    ) : null}
                    {article.imageCredit ? (
                      <p className="flex flex-wrap items-center gap-x-1 px-5 pt-2 text-[9px] leading-relaxed text-slate-500 sm:px-6">
                        <span>Photo courtesy:</span>
                        <a href={article.imageCredit.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                          {article.imageCredit.label}
                        </a>
                        <span>·</span>
                        <a href={article.imageCredit.licenseUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                          {article.imageCredit.licenseLabel}
                        </a>
                      </p>
                    ) : null}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <span className="inline-flex w-fit rounded-sm bg-[#26281f] px-2 py-1 text-xs font-medium text-white">
                        Opinion
                      </span>
                      <Link href={`/news/${article.slug}` as Route} className="mt-3 text-[#24251f] transition-colors hover:text-[#0c713a]">
                        <h3 className="text-[1.22rem] leading-[1.3] font-medium">{article.title}</h3>
                      </Link>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm text-[#34352f]">
                        <time dateTime={article.date}>{formatDate(article.date)}</time>
                        <Link href={`/news/${article.slug}` as Route} className="inline-flex items-center gap-1.5 font-semibold text-[#0f3523]">
                          Read more
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/opinion"
            variant="static"
            className="h-[52px] rounded-none bg-[#0f3523] px-6 text-base font-semibold text-white transition-none hover:bg-[#16492c]"
          >
            See all opinions
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
