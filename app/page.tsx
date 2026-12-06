import type { Metadata } from "next";
import { HomeHero } from "@/components/home/home-hero";
import { WhoWeAreSection } from "@/components/home/who-we-are-section";
import { UnlockingPotentialSection } from "@/components/home/unlocking-potential-section";
import { WmoReportFeature } from "@/components/home/wmo-report-feature";
import { ParisAgreementVideo } from "@/components/home/paris-agreement-video";
import { NewsEventsSection } from "@/components/home/news-events-section";
import { VoicesPreview } from "@/components/home/voices-preview";
import { GoodFeedPreview } from "@/components/home/good-feed-preview";
import { OpinionsPreview } from "@/components/home/opinions-preview";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: { absolute: `${siteConfig.name} | ${siteConfig.shortName}` },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
  },
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhoWeAreSection />
      <UnlockingPotentialSection />
      <WmoReportFeature />
      <NewsEventsSection />
      <VoicesPreview />
      <GoodFeedPreview />
      <OpinionsPreview />
      <ParisAgreementVideo />
    </>
  );
}
