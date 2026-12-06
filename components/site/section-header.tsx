import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  centered = false,
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  centered?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-4",
        centered && "flex-col items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        <p
          className={cn(
            "text-xs font-bold tracking-[0.18em] uppercase",
            dark ? "text-orange-400" : "text-orange-700",
          )}
        >
          {eyebrow}
        </p>
        <h2
          className={cn(
            "mt-2 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl",
            dark ? "text-white" : "text-foreground",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-3 text-base leading-relaxed",
              dark ? "text-zinc-400" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
