import { Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import type { ModerationTarget } from "@/features/admin/content-moderation/types/adminContentModeration.type";
import { formatDateTime } from "@/features/admin/content-moderation/utils/formatDateTime";
import { getStatusClassName } from "@/features/admin/content-moderation/utils/getStatusClassName";
import { statusLabel } from "@/features/admin/content-moderation/utils/statusLabel";
import type { JobPost } from "@/types/jobpost.type";

type JobPostModerationTableProps = {
  isLoading: boolean;
  jobPosts: JobPost[];
  onModerate: (target: ModerationTarget) => void;
};

function JobPostModerationTable({
  isLoading,
  jobPosts,
  onModerate,
}: JobPostModerationTableProps) {
  return (
    <table className="w-full min-w-[1080px] text-sm">
      <thead className="bg-muted/50">
        <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <th className="px-6 py-4">Bài đăng dự án</th>
          <th className="px-6 py-4">Chủ sở hữu</th>
          <th className="px-6 py-4">Ngân sách</th>
          <th className="px-6 py-4">Trạng thái</th>
          <th className="px-6 py-4">Ngày tạo</th>
          <th className="px-6 py-4 text-right">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        {isLoading ? (
          <tr>
            <td colSpan={6} className="px-6 py-10">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Spinner />
                Đang tải bài đăng dự án...
              </div>
            </td>
          </tr>
        ) : null}
        {!isLoading && jobPosts.length === 0 ? (
          <tr>
            <td
              colSpan={6}
              className="px-6 py-16 text-center text-muted-foreground"
            >
              Không tìm thấy bài đăng dự án.
            </td>
          </tr>
        ) : null}
        {jobPosts.map((jobPost) => (
          <tr key={jobPost.jobPostId} className="border-t hover:bg-muted/30">
            <td className="max-w-[360px] px-6 py-5">
              <div className="break-words font-semibold">{jobPost.title}</div>
              <p className="mt-1 line-clamp-2 break-words text-xs text-muted-foreground">
                {jobPost.requirementDescription}
              </p>
            </td>
            <td className="max-w-[260px] px-6 py-5">
              <div className="break-words font-medium">
                {jobPost.clientName ?? "Khách hàng không xác định"}
              </div>
              <div className="mt-1 break-all text-xs text-muted-foreground">
                {jobPost.clientEmail ?? `Khách hàng #${jobPost.clientId}`}
              </div>
            </td>
            <td className="px-6 py-5 font-semibold text-primary">
              {formatWalletMoney(jobPost.budgets ?? 0)}
            </td>
            <td className="px-6 py-5">
              <Badge className={getStatusClassName(jobPost.jobPostStatus)}>
                {statusLabel(jobPost.jobPostStatus)}
              </Badge>
            </td>
            <td className="px-6 py-5 text-muted-foreground">
              {formatDateTime(jobPost.createdAt)}
            </td>
            <td className="px-6 py-5">
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="destructive"
                  disabled={jobPost.jobPostStatus === "CANCELED"}
                  onClick={() =>
                    onModerate({
                      type: "JOB_POST",
                      item: jobPost,
                    })
                  }
                >
                  <Trash2 className="size-4" />
                  Gỡ bỏ
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default JobPostModerationTable;
