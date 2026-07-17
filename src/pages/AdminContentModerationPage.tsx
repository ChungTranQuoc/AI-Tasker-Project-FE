import { Card, CardContent } from "@/components/ui/card";
import AIServiceModerationTable from "@/features/admin/content-moderation/components/AIServiceModerationTable";
import ContentModerationFilters from "@/features/admin/content-moderation/components/ContentModerationFilters";
import ContentModerationHeader from "@/features/admin/content-moderation/components/ContentModerationHeader";
import ContentPagination from "@/features/admin/content-moderation/components/ContentPagination";
import JobPostModerationTable from "@/features/admin/content-moderation/components/JobPostModerationTable";
import ModerationDialog from "@/features/admin/content-moderation/components/ModerationDialog";
import { useAdminContentModeration } from "@/features/admin/content-moderation/hooks/useAdminContentModeration";

function AdminContentModerationPage() {
  const moderation = useAdminContentModeration();
  const currentPage =
    moderation.tab === "JOB_POST"
      ? moderation.jobPostPage
      : moderation.aiServicePage;

  return (
    <section className="space-y-6">
      <ContentModerationHeader
        isFetching={moderation.isFetching}
        onRefresh={moderation.refresh}
      />
      <ContentModerationFilters
        aiServiceStatus={moderation.aiServiceStatus}
        jobPostStatus={moderation.jobPostStatus}
        searchDraft={moderation.searchDraft}
        tab={moderation.tab}
        onAIServiceStatusChange={moderation.changeAIServiceStatus}
        onJobPostStatusChange={moderation.changeJobPostStatus}
        onSearchDraftChange={moderation.setSearchDraft}
        onSearchSubmit={moderation.submitSearch}
        onTabChange={moderation.setTab}
      />

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            {moderation.tab === "JOB_POST" ? (
              <JobPostModerationTable
                isLoading={moderation.isLoading}
                jobPosts={moderation.jobPostsQuery.data?.content ?? []}
                onModerate={moderation.setModerationTarget}
              />
            ) : (
              <AIServiceModerationTable
                aiServices={moderation.aiServicesQuery.data?.content ?? []}
                isLoading={moderation.isLoading}
                onModerate={moderation.setModerationTarget}
              />
            )}
          </div>

          <ContentPagination
            currentMeta={moderation.currentMeta}
            currentPage={currentPage}
            isFetching={moderation.isFetching}
            onNext={moderation.goNextPage}
            onPrevious={moderation.goPreviousPage}
          />
        </CardContent>
      </Card>

      {moderation.moderationTarget ? (
        <ModerationDialog
          key={`${moderation.moderationTarget.type}-${
            moderation.moderationTarget.type === "JOB_POST"
              ? moderation.moderationTarget.item.jobPostId
              : moderation.moderationTarget.item.serviceId
          }`}
          isPending={moderation.isRemovePending}
          target={moderation.moderationTarget}
          onOpenChange={(open) => {
            if (!open) moderation.setModerationTarget(null);
          }}
          onConfirm={moderation.confirmModeration}
        />
      ) : null}
    </section>
  );
}

export default AdminContentModerationPage;
