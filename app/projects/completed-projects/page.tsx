import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { completedProjects } from "@/content/projects";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Completed Projects | Global Climate and Environmental Resilience Foundation",
  description:
    "Review completed climate and environmental projects, their outcomes and lessons learned.",
  alternates: { canonical: "/projects/completed-projects" },
  openGraph: { url: "/projects/completed-projects" },
});

export default function CompletedProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & Initiatives"
        title="Completed Projects"
        description="A record of completed work, its outcomes and lessons for future climate and environmental action."
      />
      <section className="bg-[#f4f8f5] py-12 sm:py-16">
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {completedProjects.map((project) => (
              <li
                key={project.name}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-[0_12px_35px_rgba(15,45,35,0.06)] transition-shadow hover:shadow-[0_18px_40px_rgba(15,45,35,0.12)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e7eee8]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                      {project.programme}
                    </span>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                      Completed
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#16342b]">
                    {project.name}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#53645c]">
                    {project.description}
                  </p>
                  <p className="mt-5 border-t border-emerald-950/10 pt-3 text-sm font-medium text-[#53645c]">
                    {project.location}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
