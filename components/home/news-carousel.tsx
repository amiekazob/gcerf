export function NewsCarousel({ children }: { children: React.ReactNode }) {
  return (
    <div aria-label="Latest news and events" className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden pb-4">
      {children}
    </div>
  );
}
