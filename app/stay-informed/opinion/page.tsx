import type { Metadata } from "next";
import { NewsCollectionPage } from "@/components/site/news-collection-page";
import { voiceArticles } from "@/content/voice-articles";
import { withSeoMetadata } from "@/lib/seo";

const featuredOpinionSlugs = new Set([
  "plastic-pollution-in-bangladesh-crisis-beyond-waste-management",
  "disappearing-rivers-of-bangladesh-national-environmental-emergency",
  "cop31-broken-promise-of-climate-justice",
  "prime-minister-tarique-rahmans-25-crore-tree-initiative",
  "hatirjheel-water-quality-how-healthy-is-its-water",
]);

export const metadata: Metadata = withSeoMetadata({
  title: "Opinion | Global Climate and Environmental Resilience Foundation",
  description:
    "Ideas and analysis on climate resilience, environmental justice and sustainable development.",
  alternates: { canonical: "/stay-informed/opinion" },
  openGraph: { url: "/stay-informed/opinion" },
});

export default function OpinionPage() {
  const articles = voiceArticles
    .filter((article) => featuredOpinionSlugs.has(article.slug) && article.editorialType === "opinion")
    .map(({ id, slug, kicker, title, date, excerpt, image, imageAlt, imageCredit }) => ({
      id,
      slug,
      kicker,
      title,
      date,
      excerpt,
      image,
      imageAlt,
      imageCredit,
    }));

  return (
    <NewsCollectionPage
      title="Opinion"
      description="Ideas and analysis on climate resilience, environmental justice and sustainable development."
      articles={articles}
      cardVariant="opinion"
    />
  );
}
