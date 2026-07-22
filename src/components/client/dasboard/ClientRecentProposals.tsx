import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import type { MyJobPost } from "@/types/myJobPost.type";

type ClientRecentProposalsProps = {
  jobPosts: MyJobPost[];
  isLoading?: boolean;
};

function ClientRecentProposals({
  jobPosts,
  isLoading = false,
}: ClientRecentProposalsProps) {
  const recentProposals = jobPosts
    .filter((jobPost) => (jobPost.applicationCount ?? 0) > 0)
    .slice(0, 4);

  return (
    <SectionCard title="Đề xuất gần đây">
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Đang tải đề xuất...
        </div>
      ) : recentProposals.length ? (
        <div className="space-y-5">
        {recentProposals.map((jobPost) => {
          const count = jobPost.applicationCount ?? 0;

          return (
            <div key={jobPost.jobPostId} className="space-y-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-foreground">{jobPost.title}</h3>
                <Badge variant="secondary">
                  {count} đề xuất{count === 1 ? "" : ""}
                </Badge>
              </div>
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {jobPost.requirementDescription}
              </p>
            </div>
          );
        })}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Chưa có đề xuất. Hồ sơ ứng tuyển mới của chuyên gia sẽ xuất hiện tại đây.
        </p>
      )}
    </SectionCard>
  );
}

export default ClientRecentProposals;
