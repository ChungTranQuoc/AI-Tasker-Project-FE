import {
  BadgeCheck,
  Braces,
  CheckCircle2,
  Clock,
  ClipboardList,
  Lock,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatStatus } from "@/components/projects/workspace/workspaceHelpers";
import { cn } from "@/lib/utils";
import type { ProjectStep } from "@/types/project.type";

type MilestoneStepperCardProps = {
  currentStepTitle?: string | null;
  progressValue: number;
  steps: ProjectStep[];
};

const milestoneIcons: Record<string, LucideIcon> = {
  DOCUMENT: ClipboardList,
  SOURCE_CODE: Braces,
  FINAL_CONFIRMATION: BadgeCheck,
};

const StepIcon = ({ code, status }: { code: string; status: string }) => {
  const MilestoneIcon = milestoneIcons[code] ?? Clock;

  if (status === "DONE") {
    return (
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-emerald-300 bg-emerald-500 text-white shadow-sm shadow-emerald-200">
        <CheckCircle2 className="size-4" />
      </span>
    );
  }

  if (status === "CURRENT") {
    return (
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-orange-300 bg-orange-500 text-white shadow-sm shadow-orange-200">
        <MilestoneIcon className="size-5" />
      </span>
    );
  }

  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
      {code in milestoneIcons ? (
        <MilestoneIcon className="size-4" />
      ) : (
        <Lock className="size-4" />
      )}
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
          <div
            key={step.code}
            className={cn(
              "rounded-lg border p-3 transition-colors",
              step.status === "DONE" && "border-emerald-200 bg-emerald-50",
              step.status === "CURRENT" && "border-orange-200 bg-orange-50",
              step.status === "LOCKED" && "border-border bg-muted",
            )}
          >
            <div className="flex gap-3">
            <StepIcon code={step.code} status={step.status} />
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
