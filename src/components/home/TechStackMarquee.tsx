const technologies = [
  "React",
  "TypeScript",
  "Vite",
  "Tailwind CSS",
  "shadcn/ui",
  "TanStack Query",
  "Redux Toolkit",
  "Supabase",
  "Spring Boot",
  "MySQL",
  "Docker",
  "Sepay",
  "STOMP",
  "Tiptap",
];

function TechStackMarquee() {
  const marqueeItems = [...technologies, ...technologies];

  return (
    <section className="border-t border-border bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Được xây dựng trên kiến trúc full-stack hiện đại
          </h2>
        </div>

        <div className="group relative overflow-hidden rounded-md border border-zinc-800 bg-zinc-950 py-6 shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zinc-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zinc-950 to-transparent" />

          <div className="flex w-max animate-[tech-marquee_32s_linear_infinite] gap-3 px-3 group-hover:[animation-play-state:paused]">
            {marqueeItems.map((technology, index) => (
              <span
                key={`${technology}-${index}`}
                className="rounded-full border border-white/10 bg-card/5 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:border-white/30 hover:bg-card/10 sm:text-base"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tech-marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          } 
        }
      `}</style>
    </section>
  );
}

export default TechStackMarquee;
