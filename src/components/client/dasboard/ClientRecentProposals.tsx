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
    <SectionCard title="Recent Proposals">
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Loading proposals...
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
                  {count} proposal{count === 1 ? "" : "s"}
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
          No proposals yet. New expert applications will appear here.
        </p>
      )}
    </SectionCard>
  );
}

export default ClientRecentProposals;
