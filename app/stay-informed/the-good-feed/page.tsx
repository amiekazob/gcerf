import type { Metadata } from "next";
import { NewsCollectionPage } from "@/components/site/news-collection-page";
import { getAllArticles } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

const goodFeedSlugs = new Set([
  "fazilpur-pond-clean-up",
  "simple-joys-of-childhood-and-the-need-for-a-healthier-environment",
  "a-changing-climate-a-changing-childhood-how-environmental-change-affects-children",
  "sandha-river-sustainable-fisheries-climate-resilience",
]);

export const metadata: Metadata = withSeoMetadata({
  title: "The Good Feed",
  description:
    "Positive, practical stories about climate solutions, environmental learning and cooperation for a more resilient future.",
  alternates: { canonical: "/stay-informed/the-good-feed" },
  openGraph: {
    type: "website",
    url: "/stay-informed/the-good-feed",
    title: "The Good Feed | GCERF",
    description:
      "Positive, practical stories about climate solutions, environmental learning and cooperation for a more resilient future.",
    siteName: "Global Climate and Environmental Resilience Foundation",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "The Good Feed | Global Climate and Environmental Resilience Foundation",
    description:
      "Positive, practical stories about climate solutions, environmental learning and cooperation for a more resilient future.",
  },
});

export default async function TheGoodFeedPage() {
  const articles = (await getAllArticles())
    .filter(
      (article) =>
        goodFeedSlugs.has(article.slug),
    )
    .sort(
      (a, b) =>
        Number(b.slug === "sandha-river-sustainable-fisheries-climate-resilience") -
        Number(a.slug === "sandha-river-sustainable-fisheries-climate-resilience"),
    )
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
      title="The Good Feed"
      description="Positive, practical stories about climate solutions, environmental learning and cooperation for a more resilient future."
      articles={articles}
    />
  );
}
