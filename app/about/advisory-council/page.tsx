import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoonPage } from "@/components/site/coming-soon-page";
import { withSeoMetadata } from "@/lib/seo";

// Set to true when this page is ready to publish.
const pageEnabled = false;

export const metadata: Metadata = withSeoMetadata({
  title: "Advisory Council",
  description: "Information about the Foundation’s climate and environmental advisory council will be shared as its membership is confirmed.",
  alternates: { canonical: "/about/advisory-council" },
  robots: { index: false, follow: true },
});

export default function AdvisoryCouncilPage() {
  if (!pageEnabled) notFound();

  return (
    <ComingSoonPage
      eyebrow="About Us"
      title="Advisory Council"
      description="Information about the Foundation’s climate and environmental advisory council will be shared as its membership is confirmed."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Advisory Council" },
      ]}
      referenceStyle
    />
  );
}
