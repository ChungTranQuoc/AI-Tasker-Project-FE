import { useCallback, useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AlertTriangle } from "lucide-react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import ClientActionCard from "@/components/projects/workspace/ClientActionCard";
import CurrentMilestoneCard from "@/components/projects/workspace/CurrentMilestoneCard";
import EscrowCard from "@/components/projects/workspace/EscrowCard";
import ExpertActionCard from "@/components/projects/workspace/ExpertActionCard";
import MilestoneStepperCard from "@/components/projects/workspace/MilestoneStepperCard";
import ProjectMessagesCard from "@/components/projects/workspace/ProjectMessagesCard";
import ProjectDisputeDialog from "@/components/projects/workspace/ProjectDisputeDialog";
import ProjectSummaryCard from "@/components/projects/workspace/ProjectSummaryCard";
import ProjectWorkspaceHeader from "@/components/projects/workspace/ProjectWorkspaceHeader";
import ProjectWorkspaceInvalidState from "@/components/projects/workspace/ProjectWorkspaceInvalidState";
import {
  buildWorkspaceSteps,
  getLatestDeliverable,
  getProgressValue,
  getProjectFromState,
} from "@/components/projects/workspace/workspaceHelpers";
import { useConversationMessages } from "@/hooks/useConversationMessages";
import { useMyProjects } from "@/hooks/useMyProjects";
import {
  useApproveProjectMilestone,
  useCreateProjectDispute,
  useProjectConversation,
  useProjectDeliverables,
  useProjectMilestone,
  useRequestProjectRevision,
  useSubmitProjectMilestone,
} from "@/hooks/useProjectWorkspace";
import { useProjectRealtime } from "@/hooks/useProjectRealtime";
import { useStompConversation } from "@/hooks/useStompConversationOptions";
import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";
import { messageApi } from "@/services/messagesApi";
import type { CreateDisputeRequest } from "@/types/dispute.type";
import type { MessageResponse } from "@/types/message.type";

const ProjectWorkspaceDashboard = () => {
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const projectFromState = getProjectFromState(location.state);
  const currentUser = useSelector((state: RootState) => state.currentUser);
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
  const disputeMutation = useCreateProjectDispute(projectId);
  const projectsQuery = useMyProjects("", true);
  const projectConversationQuery = useProjectConversation(projectId || undefined);

  useProjectRealtime(projectId || undefined);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [messageText, setMessageText] = useState("");
  const [liveMessages, setLiveMessages] = useState<MessageResponse[]>([]);
  const [isDisputeDialogOpen, setIsDisputeDialogOpen] = useState(false);

  const project = useMemo(
    () =>
      projectsQuery.data?.find((item) => item.projectId === projectId) ??
      projectFromState ??
      null,
    [projectFromState, projectId, projectsQuery.data],
  );
  const milestone = milestoneQuery.data;
  const deliverables = deliverablesQuery.data ?? [];
  const latestDeliverable = getLatestDeliverable(deliverables, milestone);
  const steps = useMemo(
    () => buildWorkspaceSteps(project, milestone),
    [project, milestone],
  );
  const progressValue = getProgressValue(steps);
  const projectConversation = projectConversationQuery.data;
  const conversationId = projectConversation?.conversationId;
  const messagesQuery = useConversationMessages(conversationId);
  const projectWorkflowStatus = String(
    project?.workflowStatus ?? project?.projectStatus ?? "",
  );
  const isProjectDisputed = projectWorkflowStatus === "DISPUTED";
  const canOpenDispute = projectWorkflowStatus === "ACTIVE";

  const handleIncomingMessage = useCallback((message: MessageResponse) => {
    setLiveMessages((current) =>
      current.some((item) => item.messageId === message.messageId)
        ? current
        : [...current, message],
    );
  }, []);

  const sendMessageMutation = useMutation({
    mutationFn: messageApi.sendMessage,
    onSuccess: (message) => {
      handleIncomingMessage(message);
      void messagesQuery.refetch();
    },
    onError: () => {
      toast.error("Could not send message");
    },
  });
  const currentMessages = useMemo(() => {
    const messagesById = new Map<number, MessageResponse>();

    [...(messagesQuery.data ?? []), ...liveMessages]
      .filter((message) => message.conversationId === conversationId)
      .forEach((message) => {
        messagesById.set(message.messageId, message);
      });

    return [...messagesById.values()].sort(
      (a, b) => new Date(a.sendAt).getTime() - new Date(b.sendAt).getTime(),
    );
  }, [conversationId, liveMessages, messagesQuery.data]);

  const { isConnected, sendMessage } = useStompConversation({
    conversationId,
    onMessage: handleIncomingMessage,
  });

  const handleBack = () => navigate(-1);

  const handleRefresh = () => {
    void milestoneQuery.refetch();
    void deliverablesQuery.refetch();
    void projectsQuery.refetch();
    void projectConversationQuery.refetch();
    void messagesQuery.refetch();
  };

  const handleSubmitDeliverable = () => {
    if (isProjectDisputed) {
      toast.error("Project actions are paused while admin reviews the dispute");
      return;
    }

    if (!selectedFile) {
      toast.error("Please choose a file first");
      return;
    }

    submitMutation.mutate(selectedFile, {
      onSuccess: () => setSelectedFile(null),
    });
  };

  const handleApproveMilestone = () => {
    if (isProjectDisputed) {
      toast.error("Project actions are paused while admin reviews the dispute");
      return;
    }

    approveMutation.mutate();
  };

  const handleRequestRevision = () => {
    if (isProjectDisputed) {
      toast.error("Project actions are paused while admin reviews the dispute");
      return;
    }

    revisionMutation.mutate();
  };

  const handleSubmitDispute = (payload: CreateDisputeRequest) => {
    disputeMutation.mutate(payload, {
      onSuccess: () => setIsDisputeDialogOpen(false),
    });
  };

  const handleSendProjectMessage = () => {
    const content = messageText.trim();

    if (!content) return;

    if (!conversationId) {
      toast.error("Project conversation is not available yet");
      return;
    }

    if (isConnected) {
      sendMessage(content);
    } else {
      sendMessageMutation.mutate({ conversationId, content });
    }

    setMessageText("");
  };

  if (!projectId) {
    return <ProjectWorkspaceInvalidState onBack={handleBack} />;
  }

  return (
    <div className="app-page-shell">
      <ProjectWorkspaceHeader
        project={project}
        projectId={projectId}
        role={role}
        milestoneStatus={milestone?.status}
        isRefreshing={milestoneQuery.isFetching || deliverablesQuery.isFetching}
        onBack={handleBack}
        onRefresh={handleRefresh}
      />

      {isProjectDisputed ? (
        <div className="mb-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">Project paused by dispute</p>
            <p className="mt-1 text-amber-800">
              Deliverable, approval, revision, and escrow actions are locked
              until admin closes the dispute.
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <MilestoneStepperCard
            currentStepTitle={
              milestone?.currentStepTitle ?? project?.currentStepTitle
            }
            progressValue={progressValue}
            steps={steps}
          />

          <CurrentMilestoneCard
            projectId={projectId}
            isLoading={milestoneQuery.isLoading}
            milestone={milestone}
            latestDeliverable={latestDeliverable}
          />

          <ProjectMessagesCard
            conversationName={
              projectConversation
                ? `${projectConversation.clientName} - ${projectConversation.expertName}`
                : null
            }
            currentUserId={currentUser?.userId}
            messages={currentMessages}
            value={messageText}
            isLoading={messagesQuery.isLoading || projectConversationQuery.isLoading}
            isConnected={isConnected}
            isSending={sendMessageMutation.isPending}
            hasConversation={Boolean(conversationId)}
            onValueChange={setMessageText}
            onSubmit={handleSendProjectMessage}
          />
        </div>

        <div className="space-y-5">
          {role === "EXPERT" ? (
            <ExpertActionCard
              milestone={milestone}
              selectedFile={selectedFile}
              isSubmitting={submitMutation.isPending}
              isDisputed={isProjectDisputed}
              canOpenDispute={canOpenDispute}
              onFileChange={setSelectedFile}
              onSubmit={handleSubmitDeliverable}
              onOpenDispute={() => setIsDisputeDialogOpen(true)}
            />
          ) : (
            <ClientActionCard
              milestone={milestone}
              isApproving={approveMutation.isPending}
              isRequestingRevision={revisionMutation.isPending}
              isDisputed={isProjectDisputed}
              canOpenDispute={canOpenDispute}
              onApprove={handleApproveMilestone}
              onRequestRevision={handleRequestRevision}
              onOpenDispute={() => setIsDisputeDialogOpen(true)}
            />
          )}

          <ProjectSummaryCard project={project} projectId={projectId} />
          <EscrowCard project={project} />
        </div>
      </div>

      {isDisputeDialogOpen ? (
        <ProjectDisputeDialog
          open={isDisputeDialogOpen}
          onOpenChange={setIsDisputeDialogOpen}
          projectTitle={project?.title}
          latestDeliverableId={latestDeliverable?.deliverableId}
          isSubmitting={disputeMutation.isPending}
          onSubmit={handleSubmitDispute}
        />
      ) : null}
    </div>
  );
};

export default ProjectWorkspaceDashboard;
