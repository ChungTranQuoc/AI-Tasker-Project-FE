import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
};

function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    // ô thống kê: Active Projects, Proposals, Total Spend...
    <div className="rounded-xl border bg-white p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-500">{title}</p>
        <Icon size={20} className="text-zinc-500" />
      </div>

      <h2 className="mt-4 text-3xl font-bold text-[#10251d]">{value}</h2>
    </div>
  );
}

export default StatCard;