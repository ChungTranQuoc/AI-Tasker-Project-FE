import { useQuery } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMarkJobPostApplicationNotificationsRead } from "@/hooks/useMarkJobPostApplicationNotificationsRead";
import { applicationApi } from "@/services/applicationApi";

import ApplicationNotificationPanel from "./ApplicationNotificationPanel";

export type JobPostProposalRequest = {
  proposalId: number;
  freelancerName: string;
  freelancerTitle?: string;
  message?: string;
};

type MyJobPostProposalRequestsProps = {
  jobPostId: number;
  count?: number;
  onMarkSeen: () => void;
  onReviewApplications: () => void;
  unseenCount: number;
};

function MyJobPostProposalRequests({
  jobPostId,
  count,
  onMarkSeen,
  onReviewApplications,
  unseenCount,
}: MyJobPostProposalRequestsProps) {
  const [open, setOpen] = useState(false);
  const markApplicationNotificationsRead =
    useMarkJobPostApplicationNotificationsRead(jobPostId);
  const applicationsQuery = useQuery({
    queryKey: ["job-post-applications", jobPostId, "bell"],
    queryFn: () => applicationApi.getJobPostApplications(jobPostId),
    enabled: open && jobPostId > 0,
    staleTime: 30_000,
  });
  const applications = applicationsQuery.data ?? [];
  const totalCount = count ?? applications.length;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (nextOpen && unseenCount > 0) {
      onMarkSeen();
      void markApplicationNotificationsRead().catch(() => undefined);
    }
  };

  const handleReview = () => {
    onMarkSeen();
    void markApplicationNotificationsRead().catch(() => undefined);
    setOpen(false);
    onReviewApplications();
  };

  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="outline" size="icon" className="relative">
          <Bell className="size-4" />
          {unseenCount > 0 ? (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-white">
              {unseenCount > 9 ? "9+" : unseenCount}
            </span>
          ) : null}
          <span className="sr-only">Xem hồ sơ ứng tuyển của chuyên gia</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="w-auto border-0 bg-transparent p-0 shadow-none"
      >
        <ApplicationNotificationPanel
          applications={applications}
          isError={applicationsQuery.isError}
          isLoading={applicationsQuery.isLoading}
          onRetry={() => void applicationsQuery.refetch()}
          onReview={handleReview}
          totalCount={totalCount}
          unseenCount={unseenCount}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default MyJobPostProposalRequests;
