"use client";

import { useState } from "react";
import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronRight, Menu, Plus, X } from "lucide-react";
import type { Route } from "next";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import type { Section } from "@/content/schema";

export function MobileNav({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open navigation menu" />
        }
      >
        <Menu className="size-5" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[70] bg-[#0f3523]/45 backdrop-blur-[2px] transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-[80] flex max-h-dvh w-[min(25rem,100vw)] max-w-[100vw] flex-col overflow-hidden border-l border-[#e2eae4] bg-[#fffefa] shadow-2xl outline-none transition-[translate,opacity] duration-200 data-starting-style:translate-x-full data-ending-style:translate-x-full">
          <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#e2eae4] px-5">
            <Logo />
            <Dialog.Close
              render={
                <Button variant="ghost" size="icon" aria-label="Close navigation menu" className="rounded-full text-[#34513a] hover:bg-[#e8f5ec] hover:text-[#0f3523]" />
              }
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            <Accordion.Root multiple>
              {sections.map((section) => {
                const submenuItems = [
                  ...section.items,
                  ...(section.groups?.flatMap((group) => group.items) ?? []),
                ];

                return section.items.length === 0 && !section.groups?.length ? (
                  <div key={section.id}>
                    <Link
                      href={section.href as Route}
                      onClick={() => setOpen(false)}
                      className="flex h-[52px] items-center rounded-lg px-3 text-[14px] font-semibold text-[#34513a] transition-colors hover:bg-[#e8f5ec] hover:text-[#0f3523] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#019444]"
                    >
                      {section.title}
                    </Link>
                  </div>
                ) : (
                  <Accordion.Item key={section.id} value={section.id} className="border-b border-[#e7eee8]">
                    <Accordion.Header className="flex items-center gap-1 py-1">
                      <Link
                        href={section.href as Route}
                        onClick={() => setOpen(false)}
                        className="flex min-h-[48px] flex-1 items-center rounded-lg px-3 text-[14px] font-semibold text-[#34513a] transition-colors hover:bg-[#e8f5ec] hover:text-[#0f3523] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#019444]"
                      >
                        {section.title}
                      </Link>
                      <Accordion.Trigger
                        aria-label={`Open ${section.title} menu`}
                        className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#19713b] transition-colors outline-none hover:bg-[#e8f5ec] hover:text-[#0f3523] focus-visible:ring-2 focus-visible:ring-[#019444] data-panel-open:bg-[#e8f5ec] data-panel-open:text-[#0f3523]"
                      >
                        <Plus className="size-4 transition-transform duration-200 data-panel-open:rotate-45" aria-hidden="true" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel className="pb-4 pl-2 pr-1">
                      <ul className="divide-y divide-[#e2eae4]">
                        {submenuItems.map((item) => (
                          <li key={item.id}>
                            <Link
                              href={item.href as Route}
                              onClick={() => setOpen(false)}
                              className="flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-[14px] leading-5 text-[#586b5d] transition-colors hover:bg-[#e8f5ec] hover:text-[#0f3523] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#019444]"
                            >
                              <ChevronRight className="size-3.5 shrink-0 text-[#4a8e61]" aria-hidden="true" />
                              <span>{item.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </Accordion.Panel>
                  </Accordion.Item>
                );
              })}
            </Accordion.Root>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
