import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoonPage } from "@/components/site/coming-soon-page";
import { withSeoMetadata } from "@/lib/seo";

// Set to true when this page is ready to publish.
const pageEnabled = false;

const description =
  "Information about the Foundation’s international climate and environmental advisory council will be shared as its membership is confirmed.";

export const metadata: Metadata = withSeoMetadata({
  title: "International Advisory Council",
  description,
  alternates: { canonical: "/about/international-advisory-council" },
  robots: { index: false, follow: true },
});

export default function InternationalAdvisoryCouncilPage() {
  if (!pageEnabled) notFound();

  return (
    <ComingSoonPage
      eyebrow="About Us"
      title="International Advisory Council"
      description={description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "International Advisory Council" },
      ]}
      referenceStyle
    />
  );
}
