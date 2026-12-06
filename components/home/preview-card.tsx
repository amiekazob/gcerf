import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { Reveal } from "@/components/site/reveal";

type HomePreviewCardProps = {
  href: Route;
  image: string;
  imageAlt: string;
  title: string;
  meta: string;
  delay?: number;
  imagePosition?: string;
};

export function HomePreviewCard({
  href,
  image,
  imageAlt,
  title,
  meta,
  delay = 0,
  imagePosition,
}: HomePreviewCardProps) {
  const isSvg = image.endsWith(".svg");

  return (
    <Reveal delay={delay}>
      <Link
        href={href}
        className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
      >
        <div className={`relative aspect-[1.79] overflow-hidden ${isSvg ? "bg-[#081810]" : "bg-slate-100"}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            unoptimized={isSvg}
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
            className={isSvg ? "object-contain" : "object-cover transition-transform duration-500 group-hover:scale-[1.035]"}
          />
        </div>
        <h3 className="mt-4 text-[clamp(1.2rem,1.6vw,1.875rem)] leading-[1.3] font-medium tracking-[-0.02em] text-foreground transition-colors group-hover:text-orange-700">
          {title}
        </h3>
        <p className="mt-5 text-[clamp(0.9rem,1.05vw,1.25rem)] leading-relaxed text-muted-foreground">
          {meta}
        </p>
      </Link>
    </Reveal>
  );
}
