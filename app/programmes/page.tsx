import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { withSeoMetadata } from "@/lib/seo";

const programmeColors = [
  "#0b3922",
  "#16434a",
  "#304324",
  "#123f53",
  "#455027",
  "#39422a",
  "#17484a",
  "#183b56",
  "#16434a",
  "#123d30",
  "#45402a",
  "#19434a",
] as const;

const programmes: {
  id: string;
  title: string;
  description: string;
}[] = [
  {
    id: "climate-action-resilience-programme",
    title: "Climate Action & Resilience Programme",
    description:
      "Climate adaptation and mitigation, climate risk assessment, community resilience and greenhouse gas reduction.",
  },
  {
    id: "renewable-energy-green-technology-programme",
    title: "Renewable Energy & Green Technology Programme",
    description:
      "Solar and wind power, clean energy, energy efficiency, green innovation and awareness of sustainable energy.",
  },
  {
    id: "biodiversity-ecosystem-conservation-programme",
    title: "Biodiversity & Ecosystem Conservation Programme",
    description:
      "Forest conservation, wildlife protection, habitat restoration, biodiversity awareness and nature-based solutions.",
  },
  {
    id: "water-security-blue-ecosystems-programme",
    title: "Water Security & Blue Ecosystems Programme",
    description:
      "Freshwater conservation, river protection, watershed management, marine ecosystems and coastal resilience.",
  },
  {
    id: "climate-smart-land-agriculture-programme",
    title: "Climate-Smart Land & Agriculture Programme",
    description:
      "Climate-resilient agriculture, sustainable land management, soil health, agroecology and adaptation to droughts and floods, with a focus on climate-related aspects.",
  },
  {
    id: "disaster-risk-reduction-preparedness-programme",
    title: "Disaster Risk Reduction & Preparedness Programme",
    description:
      "Early warning awareness, disaster preparedness, climate hazard education, community-based risk reduction and recovery resilience.",
  },
  {
    id: "sustainable-cities-circular-economy-programme",
    title: "Sustainable Cities & Circular Economy Programme",
    description:
      "Green cities, sustainable transport, waste reduction, recycling, pollution prevention and resource efficiency.",
  },
  {
    id: "climate-research-innovation-programme",
    title: "Climate Research & Innovation Programme",
    description:
      "Climate science, environmental research, scientific studies, climate data, modelling and technology innovation.",
  },
  {
    id: "climate-environmental-education-programme",
    title: "Climate & Environmental Education Programme",
    description:
      "Climate literacy, environmental awareness, school and youth education, professional training and fellowship opportunities.",
  },
  {
    id: "climate-policy-governance-programme",
    title: "Climate Policy & Governance Programme",
    description:
      "Climate policy research, environmental governance, policy dialogue, advocacy and institutional capacity development.",
  },
  {
    id: "community-resilience-sustainable-livelihoods-programme",
    title: "Community Resilience & Sustainable Livelihoods Programme",
    description:
      "Support for vulnerable communities, climate-affected livelihoods, local adaptation initiatives, inclusive development and community capacity building.",
  },
  {
    id: "international-cooperation-sustainable-development-programme",
    title: "International Cooperation & Sustainable Development Programme",
    description:
      "International partnerships, technical cooperation, cross-border environmental initiatives, knowledge exchange and global development collaboration.",
  },
];

export const metadata: Metadata = withSeoMetadata({
  title: "Programmes | Global Climate and Environmental Resilience Foundation",
  description:
    "Explore GCERF programmes in climate resilience, renewable energy, biodiversity, water security, sustainable cities, research, education, policy and international cooperation.",
  alternates: { canonical: "/programmes" },
  openGraph: { url: "/programmes" },
});

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Global Climate and Environmental Resilience Foundation"
        title="Programmes"
        description="Programmes shaped around the Foundation’s climate, environmental and sustainable development objectives."
      />
      <section className="bg-[#f4f8f5] py-12 sm:py-16">
        <Container>
          <div className="grid auto-rows-fr gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {programmes.map((programme, index) => (
              <article
                key={programme.id}
                id={programme.id}
                className="scroll-mt-28 flex min-w-0 flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-[0_12px_35px_rgba(15,45,35,0.08)]"
              >
                <div
                  className="grid aspect-[3/2] place-items-center px-7 py-8 text-center"
                  style={{ backgroundColor: programmeColors[index % programmeColors.length] }}
                >
                  <h2
                    className="max-w-sm text-lg leading-tight font-bold tracking-[0.025em] text-white uppercase text-balance sm:text-xl"
                    style={{ color: "#fff", fontFamily: "Arial, sans-serif", fontWeight: 700 }}
                  >
                    {programme.title}
                  </h2>
                </div>
                <div className="flex flex-1 items-start p-6 sm:p-7">
                  <p className="text-base leading-7 text-[#53645c]">{programme.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
