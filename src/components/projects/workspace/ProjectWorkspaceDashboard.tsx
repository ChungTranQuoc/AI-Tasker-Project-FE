import { useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import ClientActionCard from "@/components/projects/workspace/ClientActionCard";
import DeliverableHistoryCard from "@/components/projects/workspace/DeliverableHistoryCard";
import EscrowCard from "@/components/projects/workspace/EscrowCard";
import ExpertActionCard from "@/components/projects/workspace/ExpertActionCard";
import MilestoneStepperCard from "@/components/projects/workspace/MilestoneStepperCard";
import ProjectSummaryCard from "@/components/projects/workspace/ProjectSummaryCard";
import ProjectWorkspaceHeader from "@/components/projects/workspace/ProjectWorkspaceHeader";
import ProjectWorkspaceInvalidState from "@/components/projects/workspace/ProjectWorkspaceInvalidState";
import {
  buildWorkspaceSteps,
  getProgressValue,
  getProjectFromState,
} from "@/components/projects/workspace/workspaceHelpers";
import {
  useApproveProjectMilestone,
  useProjectDeliverables,
  useProjectMilestone,
  useRequestProjectRevision,
  useSubmitProjectMilestone,
} from "@/hooks/useProjectWorkspace";
import { useProjectRealtime } from "@/hooks/useProjectRealtime";
import { ROUTES } from "@/models/routePath";

const ProjectWorkspaceDashboard = () => {
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const project = getProjectFromState(location.state);
  const rawProjectId = Number(params.projectId);
  const projectId = Number.isFinite(rawProjectId) ? rawProjectId : 0;
  const role = location.pathname.startsWith(ROUTES.EXPERT_PAGE)
    ? "EXPERT"
    : "CLIENT";

  const milestoneQuery = useProjectMilestone(projectId || undefined);
  const deliverablesQuery = useProjectDeliverables(projectId || undefined);
  const submitMutation = useSubmitProjectMilestone(projectId);
  const approveMutation = useApproveProjectMilestone(projectId);
  const revisionMutation = useRequestProjectRevision(projectId);

  useProjectRealtime(projectId || undefined);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const milestone = milestoneQuery.data;
  const deliverables = deliverablesQuery.data ?? [];
  const steps = useMemo(
    () => buildWorkspaceSteps(project, milestone),
    [project, milestone],
  );
  const progressValue = getProgressValue(steps);

  const handleBack = () => navigate(-1);

  const handleRefresh = () => {
    void milestoneQuery.refetch();
    void deliverablesQuery.refetch();
  };

  const handleSubmitDeliverable = () => {
    if (!selectedFile) {
      toast.error("Please choose a file first");
      return;
    }

    submitMutation.mutate(selectedFile, {
      onSuccess: () => setSelectedFile(null),
    });
  };

  const handleApproveMilestone = () => {
    approveMutation.mutate();
  };

  if (!projectId) {
    return <ProjectWorkspaceInvalidState onBack={handleBack} />;
  }

  return (
    <div className="space-y-6">
      <ProjectWorkspaceHeader
        project={project}
        projectId={projectId}
        role={role}
        milestoneStatus={milestone?.status}
        isRefreshing={milestoneQuery.isFetching || deliverablesQuery.isFetching}
        onBack={handleBack}
        onRefresh={handleRefresh}
      />

      <div className="grid gap-5 xl:grid-cols-[300px_minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <ProjectSummaryCard project={project} projectId={projectId} />
          <MilestoneStepperCard
            currentStepTitle={
              milestone?.currentStepTitle ?? project?.currentStepTitle
            }
            progressValue={progressValue}
            steps={steps}
          />
        </div>

        <div className="space-y-5">
          <DeliverableHistoryCard
            deliverables={deliverables}
            isLoading={deliverablesQuery.isLoading}
          />
        </div>

        <div className="space-y-5">
          {role === "EXPERT" ? (
            <ExpertActionCard
              milestone={milestone}
              selectedFile={selectedFile}
              isSubmitting={submitMutation.isPending}
              onFileChange={setSelectedFile}
              onSubmit={handleSubmitDeliverable}
            />
          ) : (
            <ClientActionCard
              milestone={milestone}
              isApproving={approveMutation.isPending}
              isRequestingRevision={revisionMutation.isPending}
              onApprove={handleApproveMilestone}
              onRequestRevision={() => revisionMutation.mutate()}
            />
          )}

          <EscrowCard project={project} />
        </div>
      </div>
    </div>
  );
};

export default ProjectWorkspaceDashboard;
