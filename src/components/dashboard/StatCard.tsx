import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type StatCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
};

function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <Icon className="size-5 text-muted-foreground" />
        </div>

        <h2 className="mt-4 text-3xl font-bold text-foreground">{value}</h2>
      </CardContent>
    </Card>
  );
}

export default StatCard;
