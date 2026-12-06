import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { CurrentProjectsExplorer } from "@/components/projects/current-projects-explorer";
import { PageHeader } from "@/components/site/page-header";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Current Projects | Global Climate and Environmental Resilience Foundation",
  description:
    "Explore current climate and environmental projects and the Foundation programmes they support.",
  alternates: { canonical: "/projects/current-projects" },
  openGraph: { url: "/projects/current-projects" },
});

export default function CurrentProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & Initiatives"
        title="Current Projects"
        description="Explore climate and environmental projects, with filters for programme, sub-programme and project status."
      />
      <section className="bg-[#f4f8f5] py-12 sm:py-16">
        <Container>
          <CurrentProjectsExplorer />
        </Container>
      </section>
    </>
  );
}
