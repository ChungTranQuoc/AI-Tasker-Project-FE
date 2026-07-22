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
  lockTitle = "Thao tác dự án đã bị khóa",
  lockDescription = "Không thể thực hiện thao tác ở trạng thái hiện tại của dự án.",
  canOpenDispute = false,
  onApprove,
  onRequestRevision,
  onOpenDispute,
}: ClientActionCardProps) => {
  const canApprove = milestone?.canApprove === true;
  const isFinalStep = milestone?.currentStep === "FINAL_CONFIRMATION";
  const canRequestRevision = milestone?.canRequestRevision === true;
  const approveLabel = isFinalStep
    ? "Xác nhận hoàn thành và giải ngân ký quỹ"
    : "Phê duyệt";
  const revisionLabel = isFinalStep ? "Từ chối nghiệm thu cuối" : "Yêu cầu chỉnh sửa";

  return (
    <Card className="border-primary/30 bg-card shadow-sm">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-base">
          <UserRound className="size-4" />
          Thao tác của khách hàng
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
            title="Đang chờ chuyên gia"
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
            Mở tranh chấp
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
};

export default ClientActionCard;
