import { FileText } from "lucide-react";

import type { ExpertApplicationResponse } from "@/types/application.type";

import LockedProposalContent from "./LockedProposalContent";
import UnlockedProposalContent from "./UnlockedProposalContent";
import { isApplicationProposalUnlocked } from "../../../../utils/jobPostApplications.utils";

type ProposalContentProps = {
  application: ExpertApplicationResponse;
  isReadOnly: boolean;
  onUnlock: (application: ExpertApplicationResponse) => void;
};

/**
 * Chọn đúng giao diện dựa trên ba trạng thái của proposal:
 * không có proposal, đang khóa hoặc đã mở khóa.
 */
function ProposalContent({
  application,
  isReadOnly,
  onUnlock,
}: ProposalContentProps) {
  const { proposal } = application;

  if (!proposal) {
    return (
      <div className="mt-3 flex flex-col items-center gap-2 rounded-md border border-dashed border-border bg-muted/30 p-4">
        <FileText className="size-5 text-muted-foreground" />
        <p className="text-xs text-muted-foreground">
          This expert has not submitted a proposal yet.
        </p>
      </div>
    );
  }

  if (isApplicationProposalUnlocked(application)) {
    return <UnlockedProposalContent proposal={proposal} />;
  }

  // Null/undefined cũng được xem là locked để không làm mất nội dung UI.
  return (
    <LockedProposalContent
      proposal={proposal}
      isReadOnly={isReadOnly}
      onUnlock={() => onUnlock(application)}
    />
  );
}

export default ProposalContent;
