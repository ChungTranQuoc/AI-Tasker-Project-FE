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
  isDisputed?: boolean;
  canOpenDispute?: boolean;
  onApprove: () => void;
  onRequestRevision: () => void;
  onOpenDispute: () => void;
};

const ClientActionCard = ({
  milestone,
  isApproving,
  isRequestingRevision,
  isDisputed = false,
  canOpenDispute = false,
  onApprove,
  onRequestRevision,
  onOpenDispute,
}: ClientActionCardProps) => {
  const canReview = milestone?.status === "WAITING_CLIENT_REVIEW";
  const isFinalStep = milestone?.currentStep === "FINAL_CONFIRMATION";
  const canRequestRevision = canReview && !isFinalStep;
  const approveLabel = isFinalStep
    ? "Confirm Completion & Release Escrow"
    : "Approve";

  return (
    <Card className="border-primary/30 bg-card shadow-sm">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-base">
          <UserRound className="size-4" />
          Client Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {isDisputed ? (
          <EmptyInline
            icon={AlertTriangle}
            title="Project under dispute"
            description="Admin is reviewing this project. Client actions are paused until the dispute is closed."
          />
        ) : canReview ? (
          <>
            <Button
              type="button"
              className="w-full rounded-md font-bold"
              disabled={isApproving}
              onClick={onApprove}
            >
              {isApproving ? <Spinner /> : <Check className="size-4" />}
              {approveLabel}
            </Button>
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
                Request Revision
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

        {!isDisputed && canOpenDispute ? (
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
