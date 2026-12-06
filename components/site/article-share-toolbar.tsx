"use client";

import { AtSign, Mail, Printer } from "lucide-react";

type ArticleShareToolbarProps = {
  title: string;
  url: string;
  readTime: number;
};

function ShareLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={`Share on ${label}`}
      title={`Share on ${label}`}
      target="_blank"
      rel="noopener noreferrer"
      className="grid size-10 shrink-0 place-items-center rounded-full bg-[#171717] text-white transition-colors hover:bg-[#0f3523] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#408556]"
    >
      {children}
    </a>
  );
}

function BlueskyMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] fill-current">
      <path d="M12 11.6C10.8 9.2 6.8 4.8 4.3 3.4 1.9 2 .9 2.3.9 4.4c0 .4.2 3.5.4 4.2.7 2.3 3.2 3.1 5.5 2.7-3.3.5-6.2 1.8-3.9 5.7 2.5 4.1 5.2.8 7.1-2.8.7-1.3 1.1-2.4 1.2-2.7.1.3.5 1.4 1.2 2.7 1.9 3.6 4.6 6.9 7.1 2.8 2.3-3.9-.6-5.2-3.9-5.7 2.3.4 4.8-.4 5.5-2.7.2-.7.4-3.8.4-4.2 0-2.1-1-2.4-3.4-1C17.2 4.8 13.2 9.2 12 11.6Z" />
    </svg>
  );
}

export function ArticleShareToolbar({ title, url, readTime }: ArticleShareToolbarProps) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const composedText = encodeURIComponent(`${title} ${url}`);

  return (
    <div className="flex flex-col gap-4 border-y border-[#e0e8e1] py-4 sm:flex-row sm:items-center sm:justify-between sm:py-5">
      <p className="shrink-0 text-sm text-[#65746a]">{readTime} min read</p>
      <div className="flex flex-wrap items-center gap-2">
        <ShareLink href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`} label="X">
          <span aria-hidden="true" className="text-[21px] leading-none">𝕏</span>
        </ShareLink>
        <ShareLink href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} label="Facebook">
          <span aria-hidden="true" className="pt-1 text-[23px] leading-none font-bold">f</span>
        </ShareLink>
        <ShareLink href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} label="LinkedIn">
          <span aria-hidden="true" className="text-[13px] leading-none font-bold tracking-[-0.06em]">in</span>
        </ShareLink>
        <ShareLink href={`https://bsky.app/intent/compose?text=${composedText}`} label="Bluesky">
          <BlueskyMark />
        </ShareLink>
        <ShareLink href={`https://www.threads.net/intent/post?text=${composedText}`} label="Threads">
          <AtSign className="size-5" aria-hidden="true" />
        </ShareLink>
        <ShareLink href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`} label="Reddit">
          <span aria-hidden="true" className="text-base leading-none font-extrabold">r</span>
        </ShareLink>
        <a
          href={`mailto:?subject=${encodedTitle}&body=${composedText}`}
          aria-label="Share by email"
          title="Share by email"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#171717] text-white transition-colors hover:bg-[#0f3523] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#408556]"
        >
          <Mail className="size-[18px]" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-10 items-center gap-2 pl-1 text-sm font-semibold text-[#171717] transition-colors hover:text-[#0f3523] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#408556]"
        >
          <Printer className="size-5" aria-hidden="true" />
          Print
        </button>
      </div>
    </div>
  );
}
