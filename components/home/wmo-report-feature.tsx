import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";

export function WmoReportFeature() {
  return (
    <section className="border-y border-emerald-900/10 bg-[#f4f8f5] py-14 sm:py-20">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-2xl bg-black shadow-[0_20px_60px_rgba(15,45,35,0.16)]">
            <iframe
              className="block aspect-video w-full"
              src="https://www.youtube-nocookie.com/embed/Onz-cMFdgRs?rel=0"
              title="WMO: State of the Global Climate 2025 report"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.18em] text-emerald-800 uppercase">
              World Meteorological Organization · Climate report
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-[#16342b] text-balance sm:text-4xl">
              State of the Global Climate 2025
            </h2>
            <p className="mt-5 text-base leading-7 text-[#53645c] sm:text-lg sm:leading-8">
              WMO reports that 2015–2025 were the hottest 11 years on record, and that 2025 was
              the second or third warmest year, at about 1.43°C above the 1850–1900 average. The
              report also tracks record ocean heat and changes in sea level, glaciers and sea ice.
            </p>
            <a
              href="https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 transition-colors hover:text-emerald-950"
            >
              Read the full WMO report
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
