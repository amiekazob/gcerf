import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { SearchField, SearchResults } from "@/components/site/search-results";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Search",
  description: "Search GCERF pages, news, opinions and events.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
});

function SearchSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="gcerf-glass h-20 animate-pulse rounded-[1.25rem]" />
      ))}
    </div>
  );
}

export default function SearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Search"
        title="Search the Foundation"
        description="Find GCERF pages, news, opinions and events."
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16">
        <Container className="relative">
          <Suspense fallback={<div className="gcerf-glass mt-8 h-12 rounded-[1.25rem]" />}>
            <SearchField />
          </Suspense>
          <div className="mt-6">
            <Suspense fallback={<SearchSkeleton />}>
              <SearchResults />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
