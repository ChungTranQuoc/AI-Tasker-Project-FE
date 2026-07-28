import { AlertTriangle, Check, Clock, Flag, RotateCcw, UserRound } from "lucide-react";

import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { getClientWaitingText } from "@/components/projects/workspace/workspaceHelpers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useInvitationDeadlineCountdown } from "@/hooks/useInvitationDeadlineCountdown";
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
  onAutoReleaseExpire: () => void;
};

function formatDateTime(value?: string | null) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "medium",
  }).format(date);
}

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
  onAutoReleaseExpire,
}: ClientActionCardProps) => {
  const canApprove = milestone?.canApprove === true;
  const isFinalStep = milestone?.currentStep === "FINAL_CONFIRMATION";
  const canRequestRevision = milestone?.canRequestRevision === true;
  const autoReleaseAt = isFinalStep ? milestone?.autoReleaseAt : null;
  const autoReleaseCountdown = useInvitationDeadlineCountdown({
    deadline: autoReleaseAt,
    enabled:
      !isLocked &&
      milestone?.status === "WAITING_CLIENT_REVIEW" &&
      Boolean(autoReleaseAt),
    onExpire: onAutoReleaseExpire,
  });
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
        {!isLocked && autoReleaseAt ? (
          <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
            <p className="flex items-center gap-2 font-semibold">
              <Clock className="size-4 shrink-0" />
              Hạn nghiệm thu: {formatDateTime(autoReleaseAt)}
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-800">
              {autoReleaseCountdown.isExpired
                ? "Đã đến hạn, đang đồng bộ trạng thái giải ngân từ hệ thống."
                : `Còn ${autoReleaseCountdown.label} trước khi hệ thống tự động giải ngân cho chuyên gia.`}
            </p>
          </div>
        ) : null}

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
