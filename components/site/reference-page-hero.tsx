import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { siteConfig } from "@/lib/site";

export function DecorativeCurve({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative left-1/2 w-screen -translate-x-1/2 overflow-hidden text-orange-600/55 ${className}`}
    >
      <svg height="100%" width="100%" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path
          d="M0 56 C170 18 326 13 486 38 C654 65 790 97 965 78 C1133 59 1275 96 1440 57"
          fill="none"
          stroke="currentColor"
          strokeDasharray="16 11"
          strokeLinecap="butt"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

export function ReferencePageHero({
  title,
  description,
  notice,
  breadcrumbs,
  className = "",
}: {
  title: string;
  description?: string;
  notice?: string;
  breadcrumbs: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <>
      <div className="bg-white py-3 sm:py-4">
        <Container>
          <Breadcrumbs items={breadcrumbs} className="reference-hero-breadcrumbs" />
        </Container>
      </div>

      <section className={`relative bg-white text-[#0f3523] ${className}`}>
        <div
          className="relative h-[290px] overflow-hidden px-3.5 pt-[22px] md:h-[470px] md:px-7 md:pt-[70px]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 103% -8%, rgba(18, 42, 77, 0.08) 0px, rgba(18, 42, 77, 0.08) 195px, transparent 197px), radial-gradient(circle at -4% 104%, rgba(234, 88, 12, 0.18) 0px, rgba(234, 88, 12, 0.18) 142px, transparent 144px), radial-gradient(at 52% 45%, rgba(255, 255, 255, 0.92) 0px, rgba(255, 255, 255, 0.92) 14%, transparent 58%), linear-gradient(132deg, #eef5ef 0%, #fafdfb 48%, #edf7f0 100%)",
          }}
        >
          <div className="absolute top-[26px] right-3.5 left-3.5 mx-auto grid h-[220px] max-w-[1120px] place-items-center rounded-xl bg-white px-3 shadow-[0_18px_54px_rgba(18,42,77,0.10)] md:top-[60px] md:h-[326px] md:px-[22px]">
            <div className="relative h-[196px] w-[min(251px,100%)] overflow-hidden md:h-[282px] md:w-[361px]">
              <Image
                src="/images/gcerf-official-logo.jpg"
                alt={`${siteConfig.name} official logo`}
                fill
                sizes="(max-width: 768px) 251px, 361px"
                className="scale-[1.5] object-cover"
              />
            </div>
          </div>

          <p className="absolute top-[258px] left-1/2 z-10 w-[calc(100%-2rem)] -translate-x-1/2 text-center text-[8px] leading-3 font-extrabold tracking-[0.13em] text-[#0f3523] uppercase sm:text-[9px] md:top-[410px] md:text-[10px] md:tracking-[0.2em]">
            {siteConfig.tagline}
          </p>
        </div>

        <div className="relative z-10 mx-[14px] -mt-px rounded-t-[22px] bg-white px-5 pt-[27px] pb-[31px] text-center md:mx-auto md:max-w-[1185px] md:rounded-t-[30px] md:px-16 md:pt-9 md:pb-10">
          <h1
            className="mx-auto max-w-[1057px] text-[clamp(2.25rem,6vw,4.8rem)] leading-[1.08] font-normal tracking-[-0.045em] text-balance text-[#0f3523]"
            style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
          >
            {title}
          </h1>
          {description ? (
            <p
              className="mx-auto mt-5 max-w-[980px] text-base leading-[1.6] text-[#65746a] md:text-[28px] md:leading-[1.4]"
              style={{ fontFamily: 'ui-sans-serif, system-ui, "Segoe UI", Arial, sans-serif' }}
            >
              {description}
            </p>
          ) : null}
          {notice ? (
            <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-[#d4e1d7] bg-[#f5faf6] px-4 py-2 text-sm font-semibold text-[#0f3523] md:mt-6">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#34864f]" />
              {notice}
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
