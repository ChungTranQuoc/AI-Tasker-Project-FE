import StatCard from "@/components/public/cards/StatCard";

type StatItem = {
  value: string;
  label: string;
};

type StatsSectionProps = {
  stats: StatItem[];
};

function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}

export default StatsSection;

