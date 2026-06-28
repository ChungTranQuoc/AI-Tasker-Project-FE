import { Check, Clock, RotateCcw, ShieldCheck, UserRound } from "lucide-react";

import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import type { FinalChecks } from "@/components/projects/workspace/workspaceConstants";
import { getClientWaitingText } from "@/components/projects/workspace/workspaceHelpers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectMilestone } from "@/types/project.type";

type ClientActionCardProps = {
  milestone?: ProjectMilestone;
  finalChecks: FinalChecks;
  canFinalApprove: boolean;
  isApproving: boolean;
  isRequestingRevision: boolean;
  onApprove: () => void;
  onRequestRevision: () => void;
  onFinalChecksChange: (checks: FinalChecks) => void;
};

type FinalCheckProps = {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
};

const FinalCheck = ({ checked, label, onChange }: FinalCheckProps) => (
  <label className="flex cursor-pointer items-start gap-3 text-sm">
    <Checkbox
      checked={checked}
      onCheckedChange={(value) => onChange(Boolean(value))}
    />
    <span className="leading-5">{label}</span>
  </label>
);

const ClientActionCard = ({
  milestone,
  finalChecks,
  canFinalApprove,
  isApproving,
  isRequestingRevision,
  onApprove,
  onRequestRevision,
  onFinalChecksChange,
}: ClientActionCardProps) => {
  const canReview = milestone?.status === "WAITING_CLIENT_REVIEW";
  const isFinalStep = milestone?.currentStep === "FINAL_CONFIRMATION";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <UserRound className="size-4" />
          Client Review
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {canReview && isFinalStep ? (
          <>
            <div className="space-y-3 rounded-lg border p-4">
              <FinalCheck
                checked={finalChecks.deliverables}
                label="All milestone deliverables are reviewed"
                onChange={(checked) =>
                  onFinalChecksChange({ ...finalChecks, deliverables: checked })
                }
              />
              <FinalCheck
                checked={finalChecks.sourceCode}
                label="Source code and documents are accepted"
                onChange={(checked) =>
                  onFinalChecksChange({ ...finalChecks, sourceCode: checked })
                }
              />
              <FinalCheck
                checked={finalChecks.release}
                label="Release escrow after final confirmation"
                onChange={(checked) =>
                  onFinalChecksChange({ ...finalChecks, release: checked })
                }
              />
            </div>

            <Button
              type="button"
              className="w-full"
              disabled={!canFinalApprove || isApproving}
              onClick={onApprove}
            >
              {isApproving ? <Spinner /> : <ShieldCheck className="size-4" />}
              Confirm Completion
            </Button>
          </>
        ) : canReview ? (
          <>
            <Button
              type="button"
              className="w-full"
              disabled={isApproving}
              onClick={onApprove}
            >
              {isApproving ? <Spinner /> : <Check className="size-4" />}
              Approve Milestone
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={isRequestingRevision}
              onClick={onRequestRevision}
            >
              {isRequestingRevision ? (
                <Spinner />
              ) : (
                <RotateCcw className="size-4" />
              )}
              Request Revision
            </Button>
          </>
        ) : (
          <EmptyInline
            icon={Clock}
            title="Waiting for expert"
            description={getClientWaitingText(milestone)}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default ClientActionCard;
