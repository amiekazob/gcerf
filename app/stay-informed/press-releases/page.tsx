import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PressReleasesExplorer } from "@/components/site/press-releases-explorer";
import { getAllPressReleases } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Press Releases",
  description: "Official announcements, statements and updates from the Global Climate and Environmental Resilience Foundation.",
  alternates: { canonical: "/stay-informed/press-releases" },
});

export default async function PressReleasesPage() {
  const pressReleases = await getAllPressReleases();

  return (
    <>
      <div className="bg-white py-3 sm:py-4">
        <Container>
          <Breadcrumbs
            className="reference-hero-breadcrumbs"
            items={[
              { label: "Home", href: "/" },
              { label: "Stay Informed", href: "/stay-informed" },
              { label: "Press Release" },
            ]}
          />
        </Container>
      </div>

      <section className="bg-white pt-8 pb-12 sm:pt-10 sm:pb-16">
        <Container>
          <PressReleasesExplorer pressReleases={pressReleases} />
        </Container>
      </section>
    </>
  );
}
