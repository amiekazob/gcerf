import type { Metadata } from "next";
import { NewsCollectionPage } from "@/components/site/news-collection-page";
import { getAllArticles } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";
import { voicesArticleSlugs } from "@/content/voice-articles";

export const metadata: Metadata = withSeoMetadata({
  title: "Voices",
  description:
    "Perspectives on climate resilience and environmental action, grounded in the knowledge and priorities of communities.",
  alternates: { canonical: "/stay-informed/voices" },
  openGraph: {
    type: "website",
    url: "/stay-informed/voices",
    title: "Voices | GCERF",
    description:
      "Perspectives on climate resilience and environmental action, grounded in the knowledge and priorities of communities.",
    siteName: "Global Climate and Environmental Resilience Foundation",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Voices | Global Climate and Environmental Resilience Foundation",
    description:
      "Perspectives on climate resilience and environmental action, grounded in the knowledge and priorities of communities.",
  },
});

export default async function VoicesPage() {
  const articles = (await getAllArticles())
    .filter(
      (article) =>
        voicesArticleSlugs.has(article.slug),
    )
    .sort((left, right) => right.date.localeCompare(left.date))
    .map(({ id, slug, kicker, title, date, excerpt, image, imageAlt }) => ({
      id,
      slug,
      kicker,
      title,
      date,
      excerpt,
      image,
      imageAlt,
    }));

  return (
    <NewsCollectionPage
      title="Voices"
      description="Perspectives on climate resilience and environmental action, grounded in the knowledge and priorities of communities."
      articles={articles}
      cardVariant="voices"
    />
  );
}
