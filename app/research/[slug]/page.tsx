import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResearchAreasPage } from "@/components/research/research-areas-page";
import { withSeoMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return [{ slug: "research-areas" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== "research-areas") notFound();

  return withSeoMetadata({
    title: "Research Areas",
    description:
      "Explore the Foundation’s climate and environmental research areas, from climate science and ecosystem restoration to renewable energy, resilience, education and policy.",
    alternates: { canonical: "/research/research-areas" },
  });
}

export default async function ResearchDetailPage({
  params,
}: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  if (slug !== "research-areas") notFound();
  return <ResearchAreasPage />;
}
