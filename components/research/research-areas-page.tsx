"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Boxes,
  Bird,
  Building2,
  CloudRain,
  CloudSun,
  Database,
  Droplets,
  Fish,
  FlaskConical,
  Gauge,
  Globe2,
  GraduationCap,
  Handshake,
  Leaf,
  Lightbulb,
  Microscope,
  Mountain,
  Recycle,
  Route,
  ShieldAlert,
  Sprout,
  Sun,
  Thermometer,
  TreePine,
  Trees,
  Waves,
  Zap,
  UsersRound,
  X,
} from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { cn } from "@/lib/utils";

const researchAreasIntro =
  "Climate and environmental challenges are connected across people, ecosystems, economies and energy systems. The Foundation’s research areas translate its objectives into practical questions on climate science, adaptation, conservation, resilience, clean technology, sustainable development and evidence-based action.";

const categories = [
  { id: "all", label: "All Research Areas", icon: Boxes, tone: "orange" },
  { id: "climate", label: "Climate & Adaptation", icon: CloudSun, tone: "teal" },
  { id: "nature", label: "Nature & Ecosystems", icon: Leaf, tone: "green" },
  { id: "energy-cities", label: "Energy & Sustainable Cities", icon: Sun, tone: "gold" },
  { id: "water-food", label: "Water, Food & Resilience", icon: Waves, tone: "violet" },
  { id: "research-policy", label: "Research, Education & Policy", icon: FlaskConical, tone: "blue" },
] as const;

const researchAreas = [
  {
    title: "Climate Science, Monitoring & Projections",
    category: "climate",
    description: "Study climate observations, long-term trends, impacts and future projections to strengthen the evidence behind climate decisions.",
    icon: CloudSun,
    tone: "teal",
  },
  {
    title: "Greenhouse Gas Emissions & Mitigation Pathways",
    category: "climate",
    description: "Assess emissions sources and reduction options, including low-carbon pathways that can support climate change mitigation.",
    icon: Gauge,
    tone: "blue",
  },
  {
    title: "Climate Adaptation & Adaptive Capacity",
    category: "climate",
    description: "Explore adaptation planning, locally relevant solutions and ways to strengthen the capacity of people and systems to respond to climate change.",
    icon: ShieldAlert,
    tone: "gold",
  },
  {
    title: "Climate Risk & Vulnerability Assessment",
    category: "climate",
    description: "Understand climate hazards, exposure and vulnerability to identify risks and inform fair, evidence-based resilience priorities.",
    icon: Thermometer,
    tone: "violet",
  },
  {
    title: "Environmental Protection & Sustainable Management",
    category: "nature",
    description: "Research approaches that prevent environmental degradation, conserve natural resources and support ecological balance.",
    icon: Leaf,
    tone: "green",
  },
  {
    title: "Afforestation, Reforestation & Forest Conservation",
    category: "nature",
    description: "Study forest protection and restoration strategies that conserve habitats, improve landscapes and contribute to carbon sequestration.",
    icon: TreePine,
    tone: "teal",
  },
  {
    title: "Forest Carbon & Landscape Restoration",
    category: "nature",
    description: "Measure and improve the role of forests and restored landscapes in storing carbon and protecting connected natural habitats.",
    icon: Trees,
    tone: "green",
  },
  {
    title: "Biodiversity, Wildlife & Natural Heritage",
    category: "nature",
    description: "Document biodiversity and wildlife, identify conservation needs and support the protection of natural heritage and habitats.",
    icon: Bird,
    tone: "teal",
  },
  {
    title: "Wetland, River, Coastal & Mangrove Restoration",
    category: "nature",
    description: "Research restoration methods for wetlands, rivers, coasts and mangroves that sustain biodiversity and strengthen climate resilience.",
    icon: Waves,
    tone: "blue",
  },
  {
    title: "Natural Resource Management & Ecological Balance",
    category: "nature",
    description: "Explore sustainable resource use and conservation practices that maintain ecosystem functions and reduce pressure on nature.",
    icon: Mountain,
    tone: "violet",
  },
  {
    title: "Renewable Energy: Solar, Wind & Bioenergy",
    category: "energy-cities",
    description: "Assess renewable energy technologies and deployment models that expand access to low-carbon power and support local needs.",
    icon: Sun,
    tone: "gold",
  },
  {
    title: "Energy Efficiency & Low-Carbon Systems",
    category: "energy-cities",
    description: "Study energy-saving measures and efficient systems that reduce resource use and greenhouse gas emissions.",
    icon: Zap,
    tone: "green",
  },
  {
    title: "Clean Technology & Green Innovation",
    category: "energy-cities",
    description: "Support research and evaluation of clean technologies, green products and innovations that contribute to environmental sustainability.",
    icon: Lightbulb,
    tone: "blue",
  },
  {
    title: "Sustainable Cities & Green Infrastructure",
    category: "energy-cities",
    description: "Explore climate-resilient urban planning, green infrastructure and public systems that improve environmental quality in cities.",
    icon: Building2,
    tone: "violet",
  },
  {
    title: "Sustainable Transport, Circular Economy & Waste",
    category: "energy-cities",
    description: "Research sustainable transport, waste prevention, reuse and recycling approaches that improve resource efficiency and reduce pollution.",
    icon: Recycle,
    tone: "teal",
  },
  {
    title: "Disaster Risk Reduction & Early Warning",
    category: "water-food",
    description: "Strengthen preparedness and early warning awareness for climate-related hazards through research, planning and community engagement.",
    icon: CloudRain,
    tone: "blue",
  },
  {
    title: "Community-Based Adaptation & Resilience",
    category: "water-food",
    description: "Study locally led adaptation and resilience-building initiatives that respond to the needs of vulnerable communities.",
    icon: UsersRound,
    tone: "violet",
  },
  {
    title: "Water Security & Watershed Management",
    category: "water-food",
    description: "Explore water security, watershed protection and sustainable management of water resources under changing climate conditions.",
    icon: Droplets,
    tone: "blue",
  },
  {
    title: "Rivers, Freshwater & Blue Ecosystems",
    category: "water-food",
    description: "Study river conservation and the health of freshwater and marine ecosystems that communities and nature depend on.",
    icon: Waves,
    tone: "teal",
  },
  {
    title: "Climate-Smart Agriculture & Agroecology",
    category: "water-food",
    description: "Develop and assess climate-smart agriculture, agroecological practices and responsible land-use approaches.",
    icon: Sprout,
    tone: "green",
  },
  {
    title: "Sustainable Fisheries & Food Security",
    category: "water-food",
    description: "Research sustainable fisheries and food systems that support food security while protecting ecosystems and livelihoods.",
    icon: Fish,
    tone: "gold",
  },
  {
    title: "Climate & Environmental Research and Scientific Innovation",
    category: "research-policy",
    description: "Conduct scientific studies and interdisciplinary research on climate change, environmental sustainability, biodiversity and resilience.",
    icon: Microscope,
    tone: "teal",
  },
  {
    title: "Environmental Data, Monitoring & Knowledge",
    category: "research-policy",
    description: "Improve data collection, monitoring and knowledge generation to make climate and environmental decisions more evidence-based.",
    icon: Database,
    tone: "blue",
  },
  {
    title: "Climate Education, Awareness & Advocacy",
    category: "research-policy",
    description: "Evaluate education, public awareness and advocacy approaches that help communities and stakeholders understand climate and environmental issues.",
    icon: GraduationCap,
    tone: "gold",
  },
  {
    title: "Training & Institutional Capacity Development",
    category: "research-policy",
    description: "Study training and capacity-building models that strengthen communities, institutions and stakeholders working on climate and environmental priorities.",
    icon: Boxes,
    tone: "violet",
  },
  {
    title: "Evidence-Based Climate Policy & Environmental Governance",
    category: "research-policy",
    description: "Produce policy research and analysis that supports climate action, environmental governance and sustainable development goals.",
    icon: Globe2,
    tone: "green",
  },
  {
    title: "International Cooperation & Technical Partnerships",
    category: "research-policy",
    description: "Explore effective collaboration among governments, international organisations, academia, civil society and the private sector.",
    icon: Handshake,
    tone: "teal",
  },
  {
    title: "Sustainable Development & Programme Impact",
    category: "research-policy",
    description: "Research the design, financing, delivery, monitoring and evaluation of environmental, scientific, educational and development programmes, institutions, centres and partnerships.",
    icon: Route,
    tone: "blue",
  },
  {
    title: "Climate Finance & Sustainable Project Investment",
    category: "research-policy",
    description: "Explore financing and resource-mobilisation approaches that can support climate, conservation, education and sustainable development initiatives.",
    icon: Gauge,
    tone: "gold",
  },
] as const;

const toneClasses = {
  orange: "bg-orange-600 text-white shadow-orange-700/20",
  teal: "bg-navy-800 text-white shadow-navy-900/20",
  blue: "bg-navy-700 text-white shadow-navy-900/20",
  green: "bg-orange-700 text-white shadow-orange-900/20",
  violet: "bg-navy-600 text-white shadow-navy-800/20",
  gold: "bg-amber-400 text-[#0f3523] shadow-amber-500/20",
} as const;

const categoryIconClasses = {
  orange: "bg-orange-600 text-white",
  teal: "bg-navy-50 text-navy-800 ring-navy-200",
  blue: "bg-navy-50 text-navy-700 ring-navy-200",
  green: "bg-orange-50 text-orange-800 ring-orange-200",
  violet: "bg-navy-100 text-navy-800 ring-navy-200",
  gold: "bg-amber-50 text-amber-800 ring-amber-200",
} as const;

export { researchAreasIntro };

export function ResearchAreasPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isCapacityNoticeOpen, setIsCapacityNoticeOpen] = useState(true);
  const visibleAreas = useMemo(
    () =>
      activeCategory === "all"
        ? researchAreas
        : researchAreas.filter((area) => area.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    if (!isCapacityNoticeOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsCapacityNoticeOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isCapacityNoticeOpen]);

  function closeCapacityNotice() {
    setIsCapacityNoticeOpen(false);
  }

  return (
    <main className="bg-[#f4f8f5]">
      <section className="relative isolate overflow-hidden bg-[#0f3523] text-white">
        <Image
          src="/images/research-areas-climate-hero.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#0f3523_5%,rgb(15_53_35_/_0.9)_42%,rgb(15_53_35_/_0.25)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgb(1_148_68_/_0.13)_1px,transparent_1px),linear-gradient(90deg,rgb(1_148_68_/_0.13)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:linear-gradient(90deg,black,transparent_85%)]" />
        <Container className="relative py-8 sm:py-12 lg:py-16">
          <div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-400">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Research Areas" },
              ]}
            />
          </div>
          <div className="mt-14 max-w-3xl sm:mt-20 lg:mt-24">
            <p className="text-xs font-bold tracking-[0.22em] text-orange-300 uppercase">Climate &amp; environmental research</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Research Areas
            </h1>
              <p className="mt-5 max-w-xl text-lg font-semibold leading-relaxed text-orange-50 sm:text-xl">
              Research for climate and environmental resilience
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">A connected climate and environmental research landscape</p>
            <p className="mt-5 max-w-5xl text-base leading-[1.85] text-slate-600 sm:text-lg">
              {researchAreasIntro}
            </p>
          </div>
        </Container>
      </section>

      <section id="all-research-areas" className="scroll-mt-24 bg-[#f4f8f5] py-14 sm:py-20">
        <Container>
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Explore the Foundation&apos;s research programme</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0d321f] sm:text-4xl">All Research Areas</h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {categories.map((category) => {
              const Icon = category.icon;
              const selected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category.id)}
                  className="group flex flex-col items-center rounded-2xl p-2 text-center outline-none transition-transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                >
                  <span
                    className={cn(
                      "flex size-20 items-center justify-center rounded-full ring-1 ring-inset transition-all sm:size-24",
                      selected
                        ? "bg-[#019444] text-white ring-[#019444] shadow-[0_12px_28px_rgb(1_148_68_/_0.25)]"
                        : categoryIconClasses[category.tone],
                    )}
                  >
                    <Icon className="size-9 stroke-[1.5] sm:size-10" aria-hidden="true" />
                  </span>
                  <span className={cn("mt-3 text-xs font-semibold leading-snug sm:text-sm", selected ? "text-[#0d321f]" : "text-slate-600 group-hover:text-[#0d321f]")}>{category.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 border-t border-slate-300 pt-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <article key={area.title} className="group overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-[0_8px_24px_rgb(13_50_31_/_0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(13_50_31_/_0.12)]">
                    <div className={cn("flex aspect-[1.35] items-center justify-center shadow-inner", toneClasses[area.tone])}>
                      <span className="flex size-20 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                        <Icon className="size-11 stroke-[1.35]" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Research area</p>
                      <h3 className="mt-2 text-base font-extrabold leading-snug text-[#0d321f]">{area.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.description}</p>
                      <a href="#research-contact" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 transition-colors hover:text-orange-500">
                        Explore this area
                        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section id="research-contact" className="bg-[#0f3523] py-14 text-white sm:py-20">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Research together</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Connect research, evidence and climate action.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">The Foundation welcomes collaboration among communities, researchers, universities, governments, development agencies, civil society and private-sector partners working across these research areas.</p>
            </div>
            <Link href="/get-involved/contact-us" className="inline-flex h-11 items-center justify-center rounded-lg bg-orange-500 px-6 text-sm font-bold text-white transition-colors hover:bg-orange-400">Discuss a research collaboration <span className="ml-2" aria-hidden="true">→</span></Link>
          </div>
        </Container>
      </section>

      {isCapacityNoticeOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081810]/65 p-4 backdrop-blur-[3px] sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCapacityNotice();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="research-capacity-notice-title"
            className="relative flex h-auto w-full max-w-none flex-col justify-center overflow-visible border border-[#e1e9e3] bg-white px-7 py-10 shadow-[0_28px_90px_rgb(0_0_0_/_0.28)] sm:w-[80vw] sm:px-12 sm:py-12 md:px-16"
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-[#0f3523]">
              <span className="block h-full w-1/4 bg-[#018540]" />
            </div>
            <button
              type="button"
              onClick={closeCapacityNotice}
              aria-label="Close research capability notice"
              className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full text-[#294533] transition-colors hover:bg-[#edf5ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#018540]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#0b6e37] uppercase">Foundation research priorities</p>
              <h2 id="research-capacity-notice-title" className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.035em] text-[#0f3523] sm:text-4xl lg:text-5xl">
                Research that supports climate and environmental resilience
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#586b5d] sm:text-lg">
                The Foundation&apos;s objectives support research and initiatives in climate mitigation and adaptation, environmental protection, disaster resilience, ecosystems, clean energy, water security, sustainable food systems and development.
              </p>
              <div className="mt-6 border-l-4 border-[#018540] bg-[#f4f8f5] px-5 py-4 sm:px-6">
                <p className="text-sm leading-relaxed text-[#425a48] sm:text-base">
                  These research areas connect scientific evidence, education, policy, partnerships and practical programmes across local, national and international work.
                </p>
              </div>
              <button
                type="button"
                onClick={closeCapacityNotice}
                className="mt-8 inline-flex min-h-12 items-center justify-center bg-[#0f3523] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#175331] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#018540]"
              >
                View research areas
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
