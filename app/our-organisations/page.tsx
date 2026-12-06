import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { withSeoMetadata } from "@/lib/seo";

const organisationColors = [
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
] as const;

const organisations = [
  {
    id: "international-climate-and-environmental-organisation",
    title: "International Climate and Environmental Organisation",
    description:
      "Climate change, environmental protection, climate adaptation, mitigation and environmental governance.",
  },
  {
    id: "international-renewable-energy-and-green-technology-organisation",
    title: "International Renewable Energy and Green Technology Organisation",
    description:
      "Renewable energy, clean technology, energy efficiency and green innovation.",
  },
  {
    id: "international-biodiversity-and-ecosystem-conservation-organisation",
    title: "International Biodiversity and Ecosystem Conservation Organisation",
    description:
      "Biodiversity, wildlife, forests, wetlands, mangroves and ecosystem restoration.",
  },
  {
    id: "international-sustainable-agriculture-and-food-systems-organisation",
    title: "International Sustainable Agriculture and Food Systems Organisation",
    description:
      "Climate-smart agriculture, agroecology, sustainable fisheries and food security.",
  },
  {
    id: "international-water-security-and-blue-ecosystems-organisation",
    title: "International Water Security and Blue Ecosystems Organisation",
    description:
      "Water security, river conservation, freshwater, marine ecosystems and watershed management.",
  },
  {
    id: "international-disaster-risk-reduction-and-resilience-organisation",
    title: "International Disaster Risk Reduction and Resilience Organisation",
    description:
      "Disaster preparedness, climate-related risks, early warning awareness and community resilience.",
  },
  {
    id: "international-sustainable-cities-and-circular-economy-organisation",
    title: "International Sustainable Cities and Circular Economy Organisation",
    description:
      "Sustainable urban development, green infrastructure, waste management and circular economy.",
  },
  {
    id: "international-climate-research-and-innovation-organisation",
    title: "International Climate Research and Innovation Organisation",
    description:
      "Climate science, environmental research, scientific innovation, data and knowledge generation.",
  },
  {
    id: "international-climate-education-and-capacity-development-organisation",
    title: "International Climate Education and Capacity Development Organisation",
    description:
      "Climate education, environmental awareness, training and institutional capacity building.",
  },
  {
    id: "international-climate-policy-and-sustainable-development-organisation",
    title: "International Climate Policy and Sustainable Development Organisation",
    description:
      "Climate policy, environmental governance, international cooperation and sustainable development.",
  },
] as const;

// Keep the page content ready for later use while the route is disabled.
const isOurOrganisationsRouteEnabled = false;

export const metadata: Metadata = withSeoMetadata({
  title: "Our Organisations | Global Climate and Environmental Resilience Foundation",
  description:
    "Explore the ten international organisations advancing climate action, environmental protection, resilience, research, education and sustainable development.",
  alternates: { canonical: "/our-organisations" },
  openGraph: { url: "/our-organisations" },
  robots: { index: false, follow: true },
});

export default function OurOrganisationsPage() {
  if (!isOurOrganisationsRouteEnabled) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Global Climate and Environmental Resilience Foundation"
        title="Our Organisations"
        description="Ten specialised organisations working across connected climate and environmental priorities."
      />
      <section className="bg-[#f4f8f5] py-12 sm:py-16">
        <Container>
          <div className="grid auto-rows-fr gap-4 md:grid-cols-2 md:gap-5">
            {organisations.map((organisation, index) => (
              <article
                key={organisation.id}
                id={organisation.id}
                className="scroll-mt-28 flex min-w-0 flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-[0_12px_35px_rgba(15,45,35,0.08)]"
              >
                <div
                  className="grid min-h-[220px] place-items-center px-7 py-8 text-center sm:min-h-[240px]"
                  style={{ backgroundColor: organisationColors[index % organisationColors.length] }}
                >
                  <h2
                    className="max-w-lg text-lg leading-tight font-bold tracking-[0.025em] text-white uppercase text-balance sm:text-xl"
                    style={{ color: "#fff", fontFamily: "Arial, sans-serif", fontWeight: 700 }}
                  >
                    {organisation.title}
                  </h2>
                </div>
                <div className="flex flex-1 items-start p-6 sm:p-7">
                  <p className="text-base leading-7 text-[#53645c]">{organisation.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
