import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";

export function ParisAgreementVideo() {
  return (
    <section
      aria-labelledby="paris-agreement-title"
      className="border-y border-emerald-900/10 bg-[#123b2a] py-14 text-white sm:py-20"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.18em] text-emerald-200 uppercase">
              Paris Agreement · United Nations
            </p>
            <h2
              id="paris-agreement-title"
              className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
            >
              What is the Paris Agreement, and how does it work?
            </h2>
            <p className="mt-5 text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Adopted in 2015, the Paris Agreement brings countries together to address climate
              change. This short UN video explains its shared aim: keep global temperature rise
              well below 2°C and pursue efforts to limit it to 1.5°C.
            </p>
            <a
              href="https://www.un.org/en/global-issues/climate-change"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-200 transition-colors hover:text-white"
            >
              Explore climate change at the UN
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl bg-black shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
            <iframe
              className="block aspect-video w-full"
              src="https://www.youtube-nocookie.com/embed/5THr3bFj8Z4?rel=0"
              title="What is the Paris Agreement, and how does it work? — United Nations"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
