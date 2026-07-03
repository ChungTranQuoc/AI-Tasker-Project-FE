import { Check, Clock, Lock, ShieldCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatStatus } from "@/components/projects/workspace/workspaceHelpers";
import type { ProjectStep } from "@/types/project.type";

type MilestoneStepperCardProps = {
  currentStepTitle?: string | null;
  progressValue: number;
  steps: ProjectStep[];
};

const StepIcon = ({ status }: { status: string }) => {
  if (status === "DONE") {
    return (
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
        <Check className="size-4" />
      </span>
    );
  }

  if (status === "CURRENT") {
    return (
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Clock className="size-4" />
      </span>
    );
  }

  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border bg-muted text-muted-foreground">
      <Lock className="size-4" />
    </span>
  );
};

const MilestoneStepperCard = ({
  currentStepTitle,
  progressValue,
  steps,
}: MilestoneStepperCardProps) => (
  <Card className="border-border bg-card shadow-sm">
    <CardHeader className="border-b">
      <CardTitle className="flex items-center gap-2 text-base">
        <ShieldCheck className="size-4" />
        Milestone Progress
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase text-muted-foreground">
          Current Step
        </p>
        <p className="mt-1 font-semibold">
          {currentStepTitle ?? "Waiting for milestone data"}
        </p>
      </div>

      <Progress value={progressValue} />

      <div className="grid gap-3 md:grid-cols-3">
        {steps.map((step) => (
          <div key={step.code} className="rounded-lg border bg-muted/35 p-3">
            <div className="flex gap-3">
            <StepIcon status={step.status} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold" title={step.label}>
                {step.label}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatStatus(step.status)}
              </p>
            </div>
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default MilestoneStepperCard;
