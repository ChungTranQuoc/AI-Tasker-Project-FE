import { Clock, Send, UploadCloud } from "lucide-react";

import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import { getExpertWaitingText } from "@/components/projects/workspace/workspaceHelpers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectMilestone } from "@/types/project.type";

type ExpertActionCardProps = {
  milestone?: ProjectMilestone;
  selectedFile: File | null;
  isSubmitting: boolean;
  onFileChange: (file: File | null) => void;
  onSubmit: () => void;
};

const ExpertActionCard = ({
  milestone,
  selectedFile,
  isSubmitting,
  onFileChange,
  onSubmit,
}: ExpertActionCardProps) => {
  const canSubmit =
    milestone &&
    milestone.currentStep !== "FINAL_CONFIRMATION" &&
    (milestone.status === "WAITING_EXPERT_SUBMIT" ||
      milestone.status === "REVISION_REQUESTED");

  return (
    <Card className="border-primary/30 bg-card shadow-sm">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-base">
          <UploadCloud className="size-4" />
          Expert Action
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {canSubmit ? (
          <>
            <div className="rounded-lg border border-dashed bg-muted/35 p-4">
              <p className="text-sm font-semibold">
                Submit {stepLabels[milestone.currentStep]}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Upload one deliverable file for the current milestone.
              </p>
              <Input
                type="file"
                className="mt-4"
                onChange={(event) =>
                  onFileChange(event.target.files?.[0] ?? null)
                }
              />
              {selectedFile && (
                <p className="mt-2 truncate text-xs text-muted-foreground">
                  Selected: {selectedFile.name}
                </p>
              )}
            </div>

            <Button
              type="button"
              className="w-full rounded-md font-bold"
              disabled={isSubmitting}
              onClick={onSubmit}
            >
              {isSubmitting ? <Spinner /> : <Send className="size-4" />}
              Submit Deliverable
            </Button>
          </>
        ) : (
          <EmptyInline
            icon={Clock}
            title="No expert action needed"
            description={getExpertWaitingText(milestone)}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default ExpertActionCard;
