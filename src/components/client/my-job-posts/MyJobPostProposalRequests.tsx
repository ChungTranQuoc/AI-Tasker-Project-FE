import { useQuery } from "@tanstack/react-query";
import { Bell, Loader2, UserRound } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { applicationApi } from "@/services/applicationApi";

export type JobPostProposalRequest = {
  proposalId: number;
  freelancerName: string;
  freelancerTitle?: string;
  message?: string;
};

type MyJobPostProposalRequestsProps = {
  jobPostId: number;
  count?: number;
};

function MyJobPostProposalRequests({
  jobPostId,
  count,
}: MyJobPostProposalRequestsProps) {
  const [open, setOpen] = useState(false);
  const [dismissedCount, setDismissedCount] = useState(0);
  const applicationsQuery = useQuery({
    queryKey: ["job-post-applications", jobPostId, "bell"],
    queryFn: () => applicationApi.getJobPostApplications(jobPostId),
    enabled: open && jobPostId > 0,
    staleTime: 30_000,
  });
  const applications = applicationsQuery.data ?? [];
  const badgeCount = count ?? applications.length;
  const visibleBadgeCount = Math.max(badgeCount - dismissedCount, 0);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (nextOpen && badgeCount > 0) {
      setDismissedCount(badgeCount);
    }
  };

  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="outline" size="icon" className="relative">
          <Bell className="size-4" />
          {visibleBadgeCount > 0 ? (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-white">
              {visibleBadgeCount > 9 ? "9+" : visibleBadgeCount}
            </span>
          ) : null}
          <span className="sr-only">View expert applications</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="w-[min(24rem,calc(100vw-2rem))] p-2"
      >
        <DropdownMenuLabel>Expert applications</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {applicationsQuery.isLoading ? (
          <div className="flex items-center justify-center gap-2 px-2 py-5 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            Loading applications...
          </div>
        ) : null}

        {applicationsQuery.isError ? (
          <div className="space-y-2 px-2 py-4 text-center">
            <p className="text-sm text-muted-foreground">
              Could not load expert applications.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void applicationsQuery.refetch()}
            >
              Retry
            </Button>
          </div>
        ) : null}

        {!applicationsQuery.isLoading &&
        !applicationsQuery.isError &&
        applications.length ? (
          <div className="space-y-2">
            {applications.map((application) => (
              <div
                key={application.applicationId}
                className="rounded-lg border bg-background p-3"
              >
                <div className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <UserRound className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {application.expertName || "Expert"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Applied to this job post
                    </p>
                    {application.shortMessage ? (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {application.shortMessage}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {!applicationsQuery.isLoading &&
        !applicationsQuery.isError &&
        applications.length === 0 ? (
          <p className="px-2 py-4 text-center text-sm text-muted-foreground">
            {badgeCount > 0
              ? `${badgeCount} application${badgeCount > 1 ? "s" : ""} received. Open the comments panel to review them.`
              : "No expert applications yet."}
          </p>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default MyJobPostProposalRequests;
