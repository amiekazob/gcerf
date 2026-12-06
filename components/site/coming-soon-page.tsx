import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { AboutReferenceLayout } from "@/components/site/about-page";
import { Hourglass } from "lucide-react";

export function ComingSoonPage({
  eyebrow,
  title,
  description,
  breadcrumbs,
  referenceStyle = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  referenceStyle?: boolean;
}) {
  if (referenceStyle) {
    return (
      <AboutReferenceLayout title={title} description={description} breadcrumbs={breadcrumbs}>
        <Reveal>
          <section className="mx-auto max-w-[760px] border-y border-[#e0e8e1] py-10 text-center sm:py-14">
            <Hourglass className="mx-auto size-8 text-orange-500" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-2xl font-medium text-[#171b27] sm:text-3xl">
              Information will be published here
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-[27px] text-[#65746a]">
              The Global Climate and Environmental Resilience Foundation will publish details for this page as they
              become available.
            </p>
          </section>
        </Reveal>
      </AboutReferenceLayout>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbItems={breadcrumbs}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Reveal className="mt-8">
            <div className="gcerf-glass rounded-[1.5rem] p-12 text-center">
              <Hourglass className="mx-auto size-8 text-orange-500" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-bold text-foreground">
                Information will be published here
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                The Global Climate and Environmental Resilience Foundation will publish details for this page as they
                become available.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
