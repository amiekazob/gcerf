import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { currentProjects, initiatives } from "@/content/projects";
import { withSeoMetadata } from "@/lib/seo";

const categories = [
  {
    title: "Current Projects",
    href: "/projects/current-projects",
    detail: `${currentProjects.length} climate and environmental projects, grouped by programme.`,
    count: `${currentProjects.length} projects`,
  },
  {
    title: "Completed Projects",
    href: "/projects/completed-projects",
    detail: "Project outcomes and learning will be listed here as completed work is documented.",
    count: "Project records",
  },
  {
    title: "Initiatives",
    href: "/projects/initiatives",
    detail: `${initiatives.length} focused initiatives supporting climate and environmental action.`,
    count: `${initiatives.length} initiatives`,
  },
] as const;

const portfolioTerms = [
  {
    title: "Programme",
    description: "A main thematic area of the Foundation’s work, such as climate resilience or biodiversity conservation.",
  },
  {
    title: "Sub-programme",
    description: "A focused area within a programme that groups related activities and projects.",
  },
  {
    title: "Project",
    description: "A defined intervention with specific objectives, activities and expected outcomes.",
  },
  {
    title: "Initiative",
    description: "A campaign, special activity or continuing effort connected to a programme or project.",
  },
] as const;

export const metadata: Metadata = withSeoMetadata({
  title: "Projects & Initiatives | Global Climate and Environmental Resilience Foundation",
  description:
    "Explore the Global Climate and Environmental Resilience Foundation’s climate and environmental projects and initiatives.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects" },
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Global Climate and Environmental Resilience Foundation"
        title="Projects & Initiatives"
        description="Practical climate and environmental action, organised around the Foundation’s objectives and programme areas."
      />

      <section className="bg-[#f4f8f5] py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-4xl rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-[0_12px_35px_rgba(15,45,35,0.06)] sm:p-9">
            <p className="text-xs font-bold tracking-[0.18em] text-emerald-800 uppercase">
              Our project portfolio
            </p>
            <h2 className="mt-3 text-2xl leading-tight font-semibold tracking-tight text-[#16342b] sm:text-3xl">
              From climate priorities to defined action.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#53645c]">
              The Foundation organises its work across climate action, environmental protection,
              resilience, research and sustainable development. Projects are connected to a
              programme and, where relevant, a sub-programme, with clear objectives, activities and
              expected outcomes.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href as Route}
                className="group flex min-h-52 flex-col rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-[0_12px_35px_rgba(15,45,35,0.06)] transition duration-300 hover:-translate-y-1 hover:border-emerald-800/25 hover:shadow-[0_18px_42px_rgba(15,45,35,0.12)] sm:p-7"
              >
                <p className="text-xs font-bold tracking-[0.16em] text-emerald-800 uppercase">
                  {category.count}
                </p>
                <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-[#16342b] transition-colors group-hover:text-emerald-800">
                  {category.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-[#53645c]">{category.detail}</p>
              </Link>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {portfolioTerms.map((term) => (
              <article
                key={term.title}
                className="rounded-2xl border border-emerald-900/10 bg-white p-5 sm:p-6"
              >
                <h2 className="text-lg font-semibold text-[#16342b]">{term.title}</h2>
                <p className="mt-2 text-base leading-7 text-[#53645c]">{term.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
