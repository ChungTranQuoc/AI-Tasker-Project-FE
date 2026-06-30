import { TrendingUp } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

function ExpertEarningsCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <p className="text-sm font-medium uppercase text-muted-foreground">
          Total Earnings (MTD)
        </p>

        <h2 className="mt-4 text-5xl font-bold text-foreground">
          15.200.000 VND
        </h2>

        <p className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-700">
          <TrendingUp className="size-4" />
          +12.4% vs last month
        </p>

        <div className="my-28 border-t" />

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            Withdrawal Pending
          </div>

          <p className="font-bold text-foreground">2.450.000 VND</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default ExpertEarningsCard;
