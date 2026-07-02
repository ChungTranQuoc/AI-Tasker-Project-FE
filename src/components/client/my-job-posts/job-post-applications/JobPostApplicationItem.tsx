import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
} from "@/types/application.type";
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
  onUnlock: UnlockApplicationHandler;
};

/**
 * Card đại diện cho một expert application.
 * Chi tiết proposal được giao cho ProposalContent xử lý riêng.
 */
function JobPostApplicationItem({
  jobPost,
  application,
  onUnlock,
}: JobPostApplicationItemProps) {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const { expertName, expectedPrice, estimatedTimeline, shortMessage } =
    application;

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
      <div className="flex items-start gap-3">
        <Avatar size="sm">
          <AvatarImage
            src={application.expertAvatarUrl ?? ""}
            alt={expertName ?? "Expert"}
          />
          <AvatarFallback>{getAvatarFallback(expertName)}</AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">
            {expertName ?? "Expert"}
          </p>

          {shortMessage && (
            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
              {shortMessage}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {expectedPrice != null && (
          <span>
            <span className="font-semibold text-foreground">Price: </span>
            {formatVnd(expectedPrice)}
          </span>
        )}

        {estimatedTimeline && (
          <span>
            <span className="font-semibold text-foreground">Timeline: </span>
            {normalizeTimelineLabel(estimatedTimeline)}
          </span>
        )}
      </div>

      <ProposalContent application={application} onUnlock={onUnlock} />

      <div className="mt-4 flex justify-end border-t pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={application.applicationId == null || isOpeningMessage}
          onClick={handleOpenMessage}
        >
          <MessageSquare className="size-4" />
          Message
        </Button>

        <Button
          type="button"
          disabled={application.applicationId == null}
          onClick={() => setIsInvitationOpen(true)}
        >
          <Send className="size-4" />
          Invite
        </Button>
      </div>

      <InvitationDialog
        jobPost={jobPost}
        application={application}
        open={isInvitationOpen}
        onOpenChange={setIsInvitationOpen}
      />
    </Card>
  );
}

export default JobPostApplicationItem;
