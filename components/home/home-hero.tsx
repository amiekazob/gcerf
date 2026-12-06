import Image from "next/image";
import { siteConfig } from "@/lib/site";

const heroPhoto =
  "https://images.unsplash.com/photo-1758599668209-783bd3691ec8?auto=format&fit=crop&w=1800&q=85";

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="w-full bg-white">
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-[48%_52%]">
        <div className="flex min-h-[410px] items-center bg-[#0f3523] px-6 py-14 text-white sm:px-10 lg:min-h-[560px] lg:px-[clamp(3rem,6.2vw,6rem)] lg:py-16">
          <div className="max-w-[37rem]">
            <h1
              id="home-hero-title"
              className="font-serif text-[clamp(2.75rem,4.7vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance"
            >
              {siteConfig.name}
            </h1>
            <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.7] text-[#e0e7f0] sm:text-[19px]">
              {siteConfig.tagline}
            </p>
          </div>
        </div>

        <div className="relative h-[320px] min-w-0 overflow-hidden bg-[#dcebe0] sm:h-[420px] lg:h-auto lg:min-h-[560px]">
          <Image
            src={heroPhoto}
            alt="A Black woman volunteer leads a team collecting litter in a green forest."
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            priority
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0f3523]/25 via-[#0f3523]/5 to-transparent"
          />
          <span className="absolute right-6 bottom-8 rounded-full border border-white/60 bg-white/90 px-4 py-2 text-sm font-bold tracking-[0.16em] text-[#0f3523] shadow-sm backdrop-blur">
            {siteConfig.shortName}
          </span>
        </div>
      </div>
    </section>
  );
}
