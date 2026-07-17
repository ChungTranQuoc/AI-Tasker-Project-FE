import type { LandingStat } from "@/data/public-pages/landing";

type StatsBandSectionProps = {
  stats: LandingStat[];
};

function StatsBandSection({ stats }: StatsBandSectionProps) {
  return (
    <section className="w-full px-4 py-10 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid overflow-hidden rounded-md border border-border bg-card shadow-sm md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={`${stat.value}-${stat.label}`}
            className="border-b border-border p-6 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <p className="text-3xl font-black tracking-tight text-foreground md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm font-bold text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsBandSection;
