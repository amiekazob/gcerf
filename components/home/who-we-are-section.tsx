import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { Container } from "@/components/site/container";

const whoWeArePhoto = "/images/home-who-we-are-palms.jpg";

export function WhoWeAreSection() {
  return (
    <section
      aria-labelledby="who-we-are-title"
      className="relative isolate overflow-hidden bg-white pt-8 pb-20 sm:pt-12 sm:pb-28"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 z-0 h-40 w-full sm:top-28 sm:h-48 lg:top-[200px] lg:h-56"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-30 168C150 56 312 38 480 112s310 145 492 79 308-173 498-67"
          stroke="#019444"
          strokeDasharray="18 6"
          strokeOpacity=".62"
          strokeWidth="2.5"
        />
      </svg>

      <Container className="relative z-10">
        <figure className="relative mx-auto w-full max-w-[52.5rem] overflow-hidden rounded-2xl bg-[#e9f3ed]">
          <div className="relative aspect-[3/2]">
            <Image
              src={whoWeArePhoto}
              alt="Tall palm trees rising above dense green vegetation beneath an overcast sky"
              fill
              sizes="(min-width: 1024px) 840px, (min-width: 640px) 86vw, 100vw"
              className="object-cover"
            />
          </div>
        </figure>

        <div className="mx-auto mt-14 max-w-5xl text-center sm:mt-20">
          <h2
            id="who-we-are-title"
            className="text-3xl leading-tight font-normal tracking-[-0.035em] text-[#202720] uppercase sm:text-4xl lg:text-5xl"
          >
            Who We Are
          </h2>
          <p className="mx-auto mt-6 max-w-5xl text-lg leading-8 text-[#28362e] sm:text-2xl sm:leading-10">
            The Global Climate and Environmental Resilience Foundation brings people, research and
            institutions together to advance climate action, protect ecosystems, and strengthen
            community resilience. Through education, collaboration and practical programmes, we
            work toward a more sustainable future.
          </p>
          <Link
            href={"/about" as Route}
            className="mt-9 inline-flex min-h-14 items-center rounded-full bg-[#173c28] py-1.5 pr-2 pl-6 text-lg font-medium text-white transition-colors hover:bg-[#205437] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#019444]"
          >
            Our Story
            <span
              aria-hidden="true"
              className="ml-4 grid size-11 place-items-center rounded-full border border-white/80 text-2xl leading-none"
            >
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
