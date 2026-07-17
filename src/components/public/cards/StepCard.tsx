import { ArrowRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type StepCardProps = {
  step: string;
  title: string;
  description: string;
};

function StepCard({ step, title, description }: StepCardProps) {
  return (
    <Card className="group h-full overflow-hidden rounded-md border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_rgb(15_23_42/0.1)]">
      <CardContent className="flex h-full flex-col gap-5 p-6">
        <div className="flex items-center justify-between">
          <div className="flex size-11 items-center justify-center rounded-md bg-[#070A12] text-sm font-black text-white">
            {step.padStart(2, "0")}
          </div>
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-black tracking-tight text-foreground">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default StepCard;
