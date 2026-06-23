import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useJobPostApplications } from "@/hooks/useJobPostApplications";
import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
} from "@/types/application.type";

import JobPostApplicationsList from "./JobPostApplicationsList";
import JobPostApplicationsTabs from "./JobPostApplicationsTabs";
import type { ApplicationsTab } from "./jobPostApplications.types";
import { filterApplicationsByTab } from "../../../../utils/jobPostApplications.utils";

type JobPostApplicationsDialogProps = {
  jobPost: JobPostBasicInfo;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Dialog chính quản lý tab, gọi query và bố trí giao diện.
 * Việc render từng application được giao cho các component con.
 */
function JobPostApplicationsDialog({
  jobPost,
  open,
  onOpenChange,
}: JobPostApplicationsDialogProps) {
  const [activeTab, setActiveTab] = useState<ApplicationsTab>("all");
  const { applications, isLoading, isError, refetch } = useJobPostApplications({
    jobPostId: jobPost.jobPostId,
    // Không gọi API khi dialog đóng để giảm request không cần thiết.
    enabled: open,
  });

  const filteredApplications = useMemo(
    () => filterApplicationsByTab(applications, activeTab),
    [applications, activeTab],
  );

  /**
   * Reset tab khi đóng để lần mở tiếp theo luôn bắt đầu ở danh sách đầy đủ.
   */
  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) setActiveTab("all");
    onOpenChange(nextOpen);
  };

  /**
   * Điểm nối dành cho API unlock proposal.
   * Tạm giữ log cho đến khi mutation thanh toán/mở khóa được triển khai.
   */
  const handleUnlock = (application: ExpertApplicationResponse) => {
    console.info("Unlock proposal:", application.applicationId);
  };

  const totalCount = applications.length;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[85vh] gap-0 overflow-hidden p-0 sm:max-w-2xl lg:max-w-3xl">
        <DialogHeader className="px-6 py-4">
          <DialogTitle>
            Applications for: <span className="font-bold">{jobPost.title}</span>
          </DialogTitle>

          <p className="text-sm text-muted-foreground">
            <Badge variant="secondary" className="mr-2 text-xs">
              {totalCount}
            </Badge>
            expert{totalCount !== 1 ? "s" : ""} have applied to this post
          </p>
        </DialogHeader>

        <Separator />

        <JobPostApplicationsTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <div
          className="overflow-y-auto px-6 pb-6"
          style={{ maxHeight: "calc(85vh - 160px)" }}
        >
          <JobPostApplicationsList
            jobPost={jobPost}
            applications={filteredApplications}
            activeTab={activeTab}
            isLoading={isLoading}
            isError={isError}
            onRetry={() => {
              void refetch();
            }}
            onUnlock={handleUnlock}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default JobPostApplicationsDialog;
