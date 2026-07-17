import { CheckCircle2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type PricingCardProps = {
  name: string;
  description: string;
  highlights: string[];
};

function PricingCard({ name, description, highlights }: PricingCardProps) {
  return (
    <Card className="h-full overflow-hidden rounded-md border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_rgb(15_23_42/0.1)]">
      <CardHeader className="border-b bg-gradient-to-br from-white to-muted/60">
        <CardTitle className="text-xl font-black tracking-tight">{name}</CardTitle>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="p-6">
        <ul className="space-y-3 text-sm text-muted-foreground">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2 leading-6">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default PricingCard;
