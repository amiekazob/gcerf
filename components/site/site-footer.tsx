import Link from "next/link";
import type { Route } from "next";
import { cacheLife } from "next/cache";
import { Globe2, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site";

const exploreLinks = [
  ["About the Foundation", "/about"],
  ["Projects & Initiatives", "/projects"],
  ["Research Areas", "/research/research-areas"],
  ["Stay Informed", "/stay-informed"],
  ["Get Involved", "/get-involved"],
] as const;

const footerLinkClass = "text-base leading-8 text-zinc-200 transition-colors hover:text-white";

const columnHeadingClass = "text-sm font-bold tracking-[0.14em] text-[#7ac691] uppercase";
const officeAddress = [
  "3/D, Kabbokosh Building",
  "Kawran Bazar, Opposite the Directorate General of Family Planning (DGFP)",
  "Ministry of Health and Family Welfare",
  "Dhaka–1215, Bangladesh",
] as const;

async function getCurrentYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="site-footer relative overflow-hidden bg-[#0f3523] text-zinc-100">
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[minmax(280px,1.3fr)_minmax(190px,0.7fr)_minmax(260px,1fr)] lg:gap-12 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-center">
          <p className="max-w-xl text-xl leading-tight font-bold text-white sm:text-2xl">
            {siteConfig.name}
          </p>
          <p className="mt-3 text-sm text-zinc-300">{siteConfig.tagline}</p>
        </div>
        <nav aria-label={`Explore ${siteConfig.shortName}`}>
          <h2 className={columnHeadingClass}>Explore</h2>
          <ul className="mt-4 space-y-1">
            {exploreLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href as Route} className={footerLinkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby="footer-office-heading">
          <h2 id="footer-office-heading" className={columnHeadingClass}>Corporate Office</h2>
          <address className="mt-4 flex items-start gap-3 text-sm leading-6 text-zinc-200 not-italic">
            <MapPin className="mt-1 size-4 shrink-0 text-[#7ac691]" aria-hidden="true" />
            <span>
              {officeAddress.map((line) => <span key={line} className="block">{line}</span>)}
            </span>
          </address>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-200">
            <li className="flex items-start gap-3">
              <Globe2 className="mt-1 size-4 shrink-0 text-[#7ac691]" aria-hidden="true" />
              <a href={siteConfig.url} className="break-all hover:text-white hover:underline">
                {new URL(siteConfig.url).host}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-[#7ac691]" aria-hidden="true" />
              <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-white hover:underline">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </section>
      </div>
      <div className="relative border-t border-white/8">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.shortName}</p>
        </div>
      </div>
      <div aria-hidden="true" className="relative select-none overflow-hidden px-4 pb-6 pt-2">
        <p className="font-display mx-auto max-w-[1400px] text-center text-[7vw] leading-none font-bold tracking-[-0.02em] text-white/[0.12] uppercase sm:text-[4vw]">
          {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
