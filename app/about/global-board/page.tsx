import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoonPage } from "@/components/site/coming-soon-page";
import { withSeoMetadata } from "@/lib/seo";

// Set to true when this page is ready to publish.
const pageEnabled = false;

export const metadata: Metadata = withSeoMetadata({
  title: "Global Board",
  description: "The Global Board of the Global Climate and Environmental Resilience Foundation.",
  alternates: { canonical: "/about/global-board" },
  robots: { index: false, follow: true },
});

export default function GlobalBoardPage() {
  if (!pageEnabled) notFound();

  return (
    <ComingSoonPage
      eyebrow="About Us"
      title="Global Board"
      description="The Global Board brings together climate and environmental expertise, perspectives and partnerships to support the Foundation’s mission."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Global Board" },
      ]}
      referenceStyle
    />
  );
}
