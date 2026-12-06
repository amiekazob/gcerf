import { initiatives } from "@/content/projects";

export function InitiativesGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {initiatives.map((initiative) => {
        const InitiativeIcon = initiative.icon;

        return (
          <article
            key={initiative.title}
            className={`group relative isolate flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-emerald-900/10 bg-gradient-to-br p-6 text-white shadow-[0_12px_35px_rgba(15,45,35,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,45,35,0.2)] sm:min-h-[280px] sm:p-7 ${initiative.artwork}`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 size-56 rounded-full border border-white/25" />
            <div aria-hidden="true" className="pointer-events-none absolute top-4 -right-4 size-40 rounded-full bg-white/10 blur-2xl" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061a10]/95 via-[#061a10]/45 to-[#061a10]/10" />
            <InitiativeIcon
              aria-hidden="true"
              className="absolute top-5 right-5 size-28 stroke-[1.1] text-white/40 transition-transform duration-500 group-hover:scale-105 sm:top-6 sm:right-6 sm:size-36"
            />
            <div className="relative z-10 max-w-[34rem]">
              <p className="!text-xs !font-sans !text-white/85 uppercase tracking-[0.18em]">
                {initiative.label}
              </p>
              <h2 className="mt-3 !font-sans text-2xl leading-tight !font-bold !text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-3xl">
                {initiative.title}
              </h2>
              <p className="mt-3 max-w-[32rem] !text-sm !leading-6 !text-white/85 sm:!text-base">
                {initiative.description}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
