import Image from "next/image";
import { Container } from "@/components/site/container";

const highlights = [
  {
    count: "12,000",
    image:
      "https://images.unsplash.com/photo-1777150895644-2ca253ee1c93?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Two pairs of hands planting a small green seedling in soil",
    description: "trees planted through the Foundation’s tree plantation initiative.",
  },
  {
    count: "5",
    image: "/images/canal-restoration-card.jpg",
    imageAlt: "A rural canal covered with water hyacinth beside trees and fields",
    description: "canals cleaned as part of the Foundation’s waterway restoration work.",
  },
  {
    count: "3",
    image: "/images/gcerf-climate-initiatives-presentation.png",
    imageAlt: "GCERF representative presenting in front of the Foundation logo",
    description:
      "climate initiatives bringing communities, youth and partners into dialogue and action.",
  },
] as const;

export function UnlockingPotentialSection() {
  return (
    <section
      aria-labelledby="unlocking-potential-title"
      className="relative isolate overflow-hidden bg-[#f8faf8] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-100"
        style={{
          backgroundImage: "url('/images/climate-resilience-line-art.svg')",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundSize: "1800px 720px",
        }}
      />
      <Container className="relative z-10">
        <h2
          id="unlocking-potential-title"
          className="text-3xl leading-tight font-normal tracking-[-0.035em] text-[#202720] uppercase sm:text-4xl lg:text-5xl"
        >
          Unlocking Potential
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12 lg:gap-5">
          {highlights.map((highlight) => (
            <article key={highlight.count} className="group min-w-0">
              <div className="relative aspect-[5/3] overflow-hidden rounded-t-2xl bg-[#e4eee7]">
                <Image
                  src={highlight.image}
                  alt={highlight.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  style={highlight.count === "5" ? { objectPosition: "center 65%" } : undefined}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="relative mx-2 -mt-12 min-h-48 rounded-xl bg-white px-6 pt-6 pb-7 shadow-[0_12px_36px_rgba(15,53,35,0.08)] sm:px-7">
                <p className="text-5xl leading-none font-normal tracking-[-0.04em] text-[#019444] sm:text-6xl">
                  {highlight.count}
                </p>
                <p className="mt-4 text-lg leading-7 text-[#33443a]">
                  {highlight.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
