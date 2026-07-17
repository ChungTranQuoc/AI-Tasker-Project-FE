import { AlertTriangle, Check, Clock, Flag, RotateCcw, UserRound } from "lucide-react";

import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { getClientWaitingText } from "@/components/projects/workspace/workspaceHelpers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectMilestone } from "@/types/project.type";

type ClientActionCardProps = {
  milestone?: ProjectMilestone;
  isApproving: boolean;
  isRequestingRevision: boolean;
  isLocked?: boolean;
  lockTitle?: string;
  lockDescription?: string;
  canOpenDispute?: boolean;
  onApprove: () => void;
  onRequestRevision: () => void;
  onOpenDispute: () => void;
};

const ClientActionCard = ({
  milestone,
  isApproving,
  isRequestingRevision,
  isLocked = false,
  lockTitle = "Project actions locked",
  lockDescription = "Actions are unavailable for the current project status.",
  canOpenDispute = false,
  onApprove,
  onRequestRevision,
  onOpenDispute,
}: ClientActionCardProps) => {
  const canApprove = milestone?.canApprove === true;
  const isFinalStep = milestone?.currentStep === "FINAL_CONFIRMATION";
  const canRequestRevision = milestone?.canRequestRevision === true;
  const approveLabel = isFinalStep
    ? "Confirm Completion & Release Escrow"
    : "Approve";
  const revisionLabel = isFinalStep ? "Reject Final Review" : "Request Revision";

  return (
    <Card className="border-primary/30 bg-card shadow-sm">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-base">
          <UserRound className="size-4" />
          Client Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLocked ? (
          <EmptyInline
            icon={AlertTriangle}
            title={lockTitle}
            description={lockDescription}
          />
        ) : canApprove || canRequestRevision ? (
          <>
            {canApprove && (
              <Button
                type="button"
                className="w-full rounded-md font-bold"
                disabled={isApproving}
                onClick={onApprove}
              >
                {isApproving ? <Spinner /> : <Check className="size-4" />}
                {approveLabel}
              </Button>
            )}
            {canRequestRevision && (
              <Button
                type="button"
                variant="outline"
                className="w-full rounded-md"
                disabled={isRequestingRevision}
                onClick={onRequestRevision}
              >
                {isRequestingRevision ? (
                  <Spinner />
                ) : (
                  <RotateCcw className="size-4" />
                )}
                {revisionLabel}
              </Button>
            )}
          </>
        ) : (
          <EmptyInline
            icon={Clock}
            title="Waiting for expert"
            description={getClientWaitingText(milestone)}
          />
        )}

        {!isLocked && canOpenDispute ? (
          <Button
            type="button"
            variant="outline"
            className="w-full rounded-md"
            disabled={isApproving || isRequestingRevision}
            onClick={onOpenDispute}
          >
            <Flag className="size-4" />
            Open Dispute
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
};

export default ClientActionCard;
