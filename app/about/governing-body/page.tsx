import type { Metadata } from "next";
import { AboutPage, GoverningBodyList } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({ title: "Governing Body", description: "The Governing Body of the Global Climate and Environmental Resilience Foundation.", alternates: { canonical: "/about/governing-body" } });

export default function GoverningBodyPage() {
  return (
    <AboutPage
      eyebrow="About Us"
      title="Governing Body"
      description="The leadership team guiding the Foundation’s climate and environmental mission."
      referenceStyle
    >
      <GoverningBodyList members={aboutContent.governingBody} />
    </AboutPage>
  );
}
