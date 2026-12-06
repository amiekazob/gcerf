import type { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="404"
        title="This page could not be found"
        description="The page you are looking for does not exist or may have moved. Return to the GCERF homepage to explore the Foundation’s work."
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "Page not found" }]}
      />
      <section className="flex flex-1 items-center bg-white">
        <div className="mx-auto w-full max-w-[1056px] px-[19px] text-center">
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            render={<Link href="/" />}
            className="h-11 rounded-lg bg-orange-500 px-5 text-white hover:bg-orange-400"
          >
            <Home className="size-4" aria-hidden="true" />
            Back to home
          </Button>
        </div>
        </div>
      </section>
    </>
  );
}
