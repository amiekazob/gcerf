import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoonPage } from "@/components/site/coming-soon-page";
import { withSeoMetadata } from "@/lib/seo";

// Set to true when this page is ready to publish.
const pageEnabled = false;

const description =
  "Information about the Foundation’s climate, environmental and sustainable-development advisors will be shared as appointments are confirmed.";

export const metadata: Metadata = withSeoMetadata({
  title: "Advisors",
  description,
  alternates: { canonical: "/about/advisors" },
  robots: { index: false, follow: true },
});

export default function AdvisorsPage() {
  if (!pageEnabled) notFound();

  return (
    <ComingSoonPage
      eyebrow="About Us"
      title="Advisors"
      description={description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Advisors" },
      ]}
      referenceStyle
    />
  );
}
