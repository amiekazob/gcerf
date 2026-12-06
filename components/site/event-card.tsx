import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import type { Event } from "@/content/schema";

function eventDateParts(date: string) {
  const parsed = new Date(date);
  return {
    day: parsed.getDate(),
    month: parsed.toLocaleString("en", { month: "short" }).toUpperCase(),
  };
}

export function EventCard({ event }: { event: Event }) {
  const { day, month } = eventDateParts(event.startDate);

  return (
    <Link
      href={event.href as Route}
      className="group gcerf-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
    >
      <span className="inline-flex w-fit items-center rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
        {event.type}
      </span>
      <div className="mt-4 flex items-start gap-4">
        <span className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-orange-700">
          <span className="text-xl leading-none font-extrabold">{day}</span>
          <span className="mt-1 text-[10px] font-bold tracking-widest">{month}</span>
        </span>
        <div className="min-w-0">
          <h3 className="text-lg leading-snug font-bold text-foreground">{event.title}</h3>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            {event.location ?? "Online"}
          </p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{event.excerpt}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">
        View Event
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
