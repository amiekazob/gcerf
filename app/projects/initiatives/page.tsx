import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { InitiativesGrid } from "@/components/projects/project-card-grids";
import { PageHeader } from "@/components/site/page-header";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Initiatives | Global Climate and Environmental Resilience Foundation",
  description:
    "Explore GCERF's tree-planting and canal clean-up initiatives supporting greener communities and healthier local waterways.",
  alternates: { canonical: "/projects/initiatives" },
  openGraph: { url: "/projects/initiatives" },
});

export default function InitiativesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & Initiatives"
        title="Initiatives"
        description="Focused campaigns, special activities and continuing efforts that support the Foundation’s climate and environmental objectives."
      />
      <section className="bg-[#f4f8f5] py-12 sm:py-16">
        <Container>
          <InitiativesGrid />
        </Container>
      </section>
    </>
  );
}
