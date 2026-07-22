import { useState } from "react";
import { CheckCircle2, MessageSquare, Send } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
} from "@/types/application.type";
import { isApplicationProposalUnlocked } from "@/utils/jobPostApplications.utils";
import { normalizeTimelineLabel } from "@/utils/timeline";

import type { UnlockApplicationHandler } from "./jobPostApplications.types";
import {
  formatVnd,
  getAvatarFallback,
} from "../../../../utils/jobPostApplications.utils";
import InvitationDialog from "./invitation/InvitationDialog";
import ProposalContent from "./ProposalContent";
import { useOpenApplicationConversation } from "@/hooks/useOpenApplicationConversation";

type JobPostApplicationItemProps = {
  jobPost: JobPostBasicInfo;
  application: ExpertApplicationResponse;
  isReadOnly: boolean;
  isInvited: boolean;
  isCheckingInvitation: boolean;
  onUnlock: UnlockApplicationHandler;
};

/**
 * Card đại diện cho một expert application.
 * Chi tiết proposal được giao cho ProposalContent xử lý riêng.
 */
function JobPostApplicationItem({
  jobPost,
  application,
  isReadOnly,
  isInvited,
  isCheckingInvitation,
  onUnlock,
}: JobPostApplicationItemProps) {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const { expertName, expectedPrice, estimatedTimeline, shortMessage } =
    application;
  const isProposalUnlocked =
    isApplicationProposalUnlocked(application) || Boolean(application.invoice);
  const isApplicationLockedForActions = isReadOnly;

  const { isOpeningMessage, openApplicationConversation } =
    useOpenApplicationConversation();

  const handleOpenMessage = () => {
    openApplicationConversation({
      applicationId: application.applicationId,
      expertName: application.expertName,
      jobPostTitle: jobPost.title,
    });
  };

  return (
    <Card className="rounded-lg border bg-background p-4 shadow-none">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <Avatar size="sm" className="shrink-0">
            <AvatarImage
              src={application.expertAvatarUrl ?? ""}
              alt={expertName ?? "Chuyên gia"}
            />
            <AvatarFallback>{getAvatarFallback(expertName)}</AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-foreground">
                {expertName ?? "Chuyên gia"}
              </p>
              {isProposalUnlocked ? (
                <Badge className="border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="size-3.5" />
                  Đã mở khóa đề xuất
                </Badge>
              ) : null}
              {isInvited ? (
                <Badge className="border border-orange-200 bg-orange-50 text-orange-700">
                  <Send className="size-3.5" />
                  Đã mời
                </Badge>
              ) : null}
            </div>

            {shortMessage && (
              <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                {shortMessage}
              </p>
            )}
          </div>
        </div>

        {!isApplicationLockedForActions ? (
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 rounded-md font-semibold"
              disabled={application.applicationId == null || isOpeningMessage}
              onClick={handleOpenMessage}
            >
              <MessageSquare className="size-4" />
              <span>{isOpeningMessage ? "Đang mở..." : "Nhắn tin"}</span>
            </Button>

            {!isInvited && !isCheckingInvitation ? (
              <Button
                type="button"
                size="sm"
                className="h-9 rounded-md font-semibold"
                disabled={application.applicationId == null}
                onClick={() => setIsInvitationOpen(true)}
              >
                <Send className="size-4" />
                <span>Gửi lời mời</span>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="mt-3 rounded-md border bg-muted/20 px-3 py-2">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {expectedPrice != null && (
            <span>
              <span className="font-semibold text-foreground">Giá: </span>
              {formatVnd(expectedPrice)}
            </span>
          )}

          {estimatedTimeline && (
            <span>
              <span className="font-semibold text-foreground">Thời gian: </span>
              {normalizeTimelineLabel(estimatedTimeline)}
            </span>
          )}
        </div>
      </div>

      <ProposalContent
        application={application}
        isReadOnly={isApplicationLockedForActions}
        onUnlock={onUnlock}
      />

      {isApplicationLockedForActions ? (
        <div className="mt-4 rounded-md border border-border bg-muted/30 px-3 py-2 text-xs font-medium text-muted-foreground">
          Hồ sơ chỉ được xem. Các thao tác đã bị tắt vì bài đăng này đã có dự án đang hoạt động hoặc đã hoàn thành.
        </div>
      ) : null}

      {!isInvited ? (
        <InvitationDialog
          jobPost={jobPost}
          application={application}
          open={isInvitationOpen}
          onOpenChange={setIsInvitationOpen}
        />
      ) : null}
    </Card>
  );
}

export default JobPostApplicationItem;
