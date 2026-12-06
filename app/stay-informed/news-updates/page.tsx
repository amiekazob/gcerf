import type { Metadata } from "next";
import { NewsCollectionPage } from "@/components/site/news-collection-page";
import { getNewsUpdateArticles } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

const newsCardImageSlugs = new Set([
  "tree-planting-sukhnagari-balijuri-madarganj-jamalpur",
  "tree-planting-binodtongi-madarganj-jamalpur",
  "darishya-canal-clean-up",
  "3000-trees-for-gopalpur-tangail-growing-green-across-four-unions",
  "comilla-tree-plantation",
  "fazilpur-community-pond-cleanup",
  "fazilpur-pond-clean-up",
  "ghughumari-waterway-clean-up",
  "teghuria-canal-clean-up",
  "tree-planting-ashulia",
]);

export const metadata: Metadata = withSeoMetadata({
  title: "News",
  description:
    "Climate and environmental news from the Global Climate and Environmental Resilience Foundation, covering resilience, sustainability, nature and community action.",
  alternates: { canonical: "/stay-informed/news-updates" },
  openGraph: {
    type: "website",
    url: "/stay-informed/news-updates",
    title: "Climate & Environmental News | GCERF",
    description:
      "Climate and environmental news from the Global Climate and Environmental Resilience Foundation, covering resilience, sustainability, nature and community action.",
    siteName: "Global Climate and Environmental Resilience Foundation",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Climate & Environmental News | Global Climate and Environmental Resilience Foundation",
    description:
      "Climate and environmental news from the Global Climate and Environmental Resilience Foundation, covering resilience, sustainability, nature and community action.",
  },
});

export default async function NewsUpdatesPage() {
  const articles = await getNewsUpdateArticles();
  const updates = articles.map(({ id, slug, kicker, title, date, excerpt, image, imageAlt }) => ({
    id,
    slug,
    kicker,
    title,
    date,
    excerpt,
    ...(newsCardImageSlugs.has(slug) ? { image, imageAlt } : {}),
  }));

  return (
    <NewsCollectionPage
      title="News"
      description="The latest climate, environmental and resilience updates from the Foundation."
      articles={updates}
    />
  );
}
