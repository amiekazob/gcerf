import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, ClipboardList, Landmark, Network, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/site/container";
import { ReferencePageHero } from "@/components/site/reference-page-hero";
import { Reveal } from "@/components/site/reveal";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Governance",
  description:
    "Learn how the Global Climate and Environmental Resilience Foundation brings leadership, expertise and accountability together to support its climate and environmental mission.",
  alternates: { canonical: "/about/governance" },
});

const sections = [
  {
    id: "institutional-framework",
    number: "01",
    title: "Institutional governance framework",
    icon: Landmark,
    paragraphs: [
      "The Foundation’s governance framework is intended to support responsible decision-making, policy oversight, sound administration and consistent delivery of its climate and environmental objectives.",
    ],
  },
  {
    id: "leadership",
    number: "02",
    title: "Institutional leadership",
    icon: Landmark,
    paragraphs: [
      "The Foundation’s leadership provides strategic direction and oversight for its mission, objectives and long-term priorities.",
      "The Founder and Chairman guides the Foundation’s institutional direction and supports accountability across its climate, environmental, research and community programmes.",
      "The Foundation’s governing arrangements are intended to align its decisions and activities with its charitable purpose and applicable requirements.",
    ],
  },
  {
    id: "governing-body",
    number: "03",
    title: "The Governing Body",
    icon: ShieldCheck,
    paragraphs: [
      "The Governing Body provides oversight and strategic guidance for the Foundation’s plans, resources and activities.",
      "Its responsibilities may include:",
    ],
  },
  {
    id: "executive-administration",
    number: "04",
    title: "Executive administration",
    icon: ClipboardList,
    paragraphs: [
      "The executive administration coordinates day-to-day operations and the implementation of the Foundation’s programmes and decisions.",
      "Its work may include programme coordination, partnership management, financial and administrative processes, resource stewardship and monitoring of planned activities, in accordance with the Foundation’s approved governance arrangements.",
    ],
  },
  {
    id: "advisory-councils",
    number: "05",
    title: "Advisory bodies and expert engagement",
    icon: Network,
    paragraphs: [
      "The Foundation may convene advisory bodies, expert panels, committees and working groups to provide guidance on climate science, adaptation, conservation, energy, water, disaster risk, education, policy and sustainable development.",
      "These groups may bring together community representatives, climate and environmental researchers, educators, public institutions, civil society and other relevant specialists.",
    ],
  },
  {
    id: "institutional-entities",
    number: "06",
    title: "Specialised institutional entities and structures",
    icon: Building2,
    paragraphs: [
      "To support its objectives, the Foundation may establish or collaborate with specialised programmes, research centres, training initiatives, observatories, networks and partnerships.",
      "Any such structure would have a defined purpose and operating arrangements consistent with the Foundation’s governance framework and applicable requirements.",
    ],
  },
  {
    id: "oversight-accountability",
    number: "07",
    title: "Oversight and accountability",
    icon: ShieldCheck,
    paragraphs: [
      "The Foundation is committed to responsible leadership, transparent use of resources and effective oversight.",
      "Its governance approach should support review of programme activities, monitoring of outcomes, careful management of risks and learning from results.",
      "Officeholders, partners and any affiliated structures are expected to act within approved responsibilities and applicable policies and requirements.",
    ],
  },
  {
    id: "institutional-development",
    number: "08",
    title: "Institutional development",
    icon: Sparkles,
    paragraphs: [
      "The governance framework is designed to accommodate the Foundation’s evolving needs and expanding areas of engagement.",
      "As climate and environmental priorities evolve, the Foundation may adapt its programmes and partnerships to address emerging risks, strengthen cooperation and improve its institutional capabilities.",
      "An adaptable governance approach can help the Foundation respond to new evidence and community needs while maintaining accountability to its mission.",
    ],
  },
] as const;

const governingBodyResponsibilities = [
  "Providing strategic direction for the Foundation’s mission and objectives.",
  "Reviewing climate and environmental programme plans and priorities.",
  "Overseeing responsible administration and stewardship of resources.",
  "Reviewing programme progress, outcomes and organisational performance.",
  "Supporting effective collaboration and risk management.",
  "Promoting accountability and alignment with applicable requirements.",
] as const;

const institutionalEntities = [
  ["Programme", "Coordinated work on climate resilience, clean energy, conservation, water or sustainable communities."],
  ["Research centre", "Climate and environmental research, data analysis and knowledge development."],
  ["Academy", "Climate education, professional training and community capacity development."],
  ["Field initiative", "Locally led work in adaptation, restoration, preparedness or sustainable livelihoods."],
  ["Observatory", "Monitoring and reporting on climate, ecosystems and environmental change."],
  ["Expert council", "Scientific, community and policy guidance on the Foundation’s areas of work."],
  ["Forum", "Dialogue and knowledge exchange among climate and environmental stakeholders."],
  ["Partnership network", "Connections among communities, researchers, institutions and organisations."],
  ["Research consortium", "Collaborative studies and initiatives involving multiple organisations."],
  ["Policy commission", "Evidence-based assessments and recommendations on climate and environmental priorities."],
  ["Coordination unit", "Operational support for partnerships, programmes and shared resources."],
  ["Regional chapter", "Local engagement and collaboration that reflects regional climate and ecosystem needs."],
] as const;

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="grid grid-cols-[42px_minmax(0,1fr)] gap-3 font-serif text-[25px] leading-tight font-medium tracking-[-0.035em] text-[#0f3523] sm:text-[30px]">
      <span className="pt-1 text-xs font-bold tracking-[0.14em] text-[#48875a]">{number}</span>
      <span>{title}</span>
    </h2>
  );
}

export default async function GovernancePage() {
  const [founderName, founderBodyRole] = aboutContent.governingBody[0];

  return (
    <>
      <ReferencePageHero
        title="Governance"
        description="How the Foundation brings leadership, expertise and accountability together to advance climate action and environmental resilience."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Governance" },
        ]}
        className="about-reference-page-hero"
      />
      <section className="bg-white py-7 sm:py-9">
        <Container className="max-w-[1056px] px-[19px] md:px-0 lg:px-0">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-14">
        <div className="min-w-0">
          <Reveal>
            <section className="border-y border-[#e0e8e1] py-7 sm:py-9">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#48875a] uppercase">
                GCERF Governance
              </p>
              <h2 className="mt-3 max-w-[760px] font-serif text-[27px] leading-tight font-medium tracking-[-0.035em] text-[#0f3523] sm:text-[36px]">
                Strong oversight supports trust, integrity and responsible climate action.
              </h2>
              <p className="mt-5 max-w-[760px] text-[15px] leading-[1.85] text-[#65746a] sm:text-base">
                The Global Climate and Environmental Resilience Foundation’s governance framework is intended to support effective leadership, strategic direction, organisational accountability and coordinated administration.
              </p>
            </section>
          </Reveal>

          {sections.map(({ id, number, title, icon: Icon, paragraphs }) => (
            <Reveal key={id}>
              <section id={id} className="scroll-mt-28 border-b border-[#e0e8e1] py-8 sm:py-10">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-[#e0e8e1] bg-[#fbfaf7] text-[#0f3523]">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <SectionHeading number={number} title={title} />
                    <div className="mt-5 max-w-[690px] space-y-4 text-[15px] leading-[1.8] text-[#65746a]">
                      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  </div>
                </div>

                {id === "leadership" ? (
                  <div className="ml-14 mt-6 max-w-[690px] rounded-xl border border-[#e0e8e1] bg-[#fbfaf7] p-5 sm:p-6">
                    <p className="text-[10px] font-bold tracking-[0.16em] text-[#48875a] uppercase">Founder and Chairman</p>
                    <p className="mt-2 font-serif text-xl font-medium text-[#0f3523]">{founderName}</p>
                  </div>
                ) : null}

                {id === "governing-body" ? (
                  <>
                    <ul className="ml-14 mt-6 max-w-[690px] space-y-2 text-sm leading-relaxed text-[#576a60]">
                      {governingBodyResponsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex gap-3">
                          <span className="text-[#48875a]" aria-hidden="true">•</span>
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="ml-14 mt-8 grid max-w-[760px] gap-0 sm:grid-cols-2 sm:gap-x-8">
                      {aboutContent.governingBody.map(([name, role], index) => (
                        <div key={name} className="flex items-baseline justify-between gap-4 border-t border-[#e0e8e1] py-3.5">
                          <span className="text-sm font-semibold text-[#0f3523]">{name}</span>
                          <span className="shrink-0 text-xs text-[#65746a]">{index === 0 ? founderBodyRole : role}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : null}

                {id === "institutional-entities" ? (
                  <div className="ml-14 mt-6 grid max-w-[760px] gap-x-8 sm:grid-cols-2">
                    {institutionalEntities.map(([name, description]) => (
                      <div key={name} className="border-t border-[#e0e8e1] py-3.5">
                        <p className="text-sm font-semibold text-[#0f3523]">{name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#65746a]">{description}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            </Reveal>
          ))}
        </div>

        <aside className="h-fit border-t border-[#e0e8e1] pt-5 lg:sticky lg:top-28 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
          <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">On this page</p>
          <nav aria-label="Governance sections" className="mt-4 space-y-3">
            {sections.map(({ id, number, title }) => (
              <a key={id} href={`#${id}`} className="block text-sm leading-snug text-[#576a60] transition-colors hover:text-orange-700">
                <span className="mr-2 text-[10px] font-bold tracking-wider text-[#48875a]">{number}</span>{title}
              </a>
            ))}
          </nav>
          <Link href="/about/governing-body" className="group mt-7 inline-flex items-center gap-2 border-t border-[#e0e8e1] pt-4 text-sm font-semibold text-[#0f3523] transition-colors hover:text-orange-700">
            View the Governing Body
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
