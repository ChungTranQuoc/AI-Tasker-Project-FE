import { useCallback, useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AlertTriangle, Scale } from "lucide-react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import ClientActionCard from "@/components/projects/workspace/ClientActionCard";
import CurrentMilestoneCard from "@/components/projects/workspace/CurrentMilestoneCard";
import DeliverableHistoryCard from "@/components/projects/workspace/DeliverableHistoryCard";
import EscrowCard from "@/components/projects/workspace/EscrowCard";
import ExpertActionCard from "@/components/projects/workspace/ExpertActionCard";
import MilestoneStepperCard from "@/components/projects/workspace/MilestoneStepperCard";
import ProjectMessagesCard from "@/components/projects/workspace/ProjectMessagesCard";
import ProjectDisputeDialog from "@/components/projects/workspace/ProjectDisputeDialog";
import ProjectSummaryCard from "@/components/projects/workspace/ProjectSummaryCard";
import ProjectWorkspaceHeader from "@/components/projects/workspace/ProjectWorkspaceHeader";
import ProjectWorkspaceInvalidState from "@/components/projects/workspace/ProjectWorkspaceInvalidState";
import { Button } from "@/components/ui/button";
import {
  buildWorkspaceSteps,
  getLatestDeliverable,
  getProgressValue,
  getProjectFromState,
} from "@/components/projects/workspace/workspaceHelpers";
import { useConversationMessages } from "@/hooks/useConversationMessages";
import {
  useApproveProjectMilestone,
  useCreateProjectDispute,
  useProjectDetail,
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

const normalizeProjectStatus = (status?: string | null) =>
  String(status ?? "").trim().toUpperCase();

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
  const projectDetailQuery = useProjectDetail(projectId || undefined);
  const projectConversationQuery = useProjectConversation(projectId || undefined);

  useProjectRealtime(projectId || undefined);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [messageText, setMessageText] = useState("");
  const [liveMessages, setLiveMessages] = useState<MessageResponse[]>([]);
  const [isDisputeDialogOpen, setIsDisputeDialogOpen] = useState(false);

  const project = useMemo(
    () => projectDetailQuery.data ?? projectFromState ?? null,
    [projectDetailQuery.data, projectFromState],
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
  const projectStatusValue = normalizeProjectStatus(project?.projectStatus);
  const workflowStatusValue = normalizeProjectStatus(project?.workflowStatus);
  const currentStepCode = normalizeProjectStatus(project?.currentStepCode);
  const projectWorkspaceStatus = projectStatusValue || workflowStatusValue;
  const statusSignals = [
    projectStatusValue,
    workflowStatusValue,
    currentStepCode,
  ];
  const isProjectDisputed = statusSignals.includes("DISPUTED");
  const isProjectClosed = statusSignals.some((status) =>
    ["CANCELED", "COMPLETED"].includes(status),
  );
  const isFinalConfirmationStep =
    milestone?.currentStep === "FINAL_CONFIRMATION";
  const isProjectActionLocked =
    Boolean(project) &&
    (isProjectDisputed ||
      isProjectClosed ||
      projectWorkspaceStatus !== "ACTIVE");
  const lockTitle = isProjectDisputed
    ? "Dự án đang tranh chấp"
    : isProjectClosed
      ? "Dự án đã đóng"
      : "Dự án chưa hoạt động";
  const lockDescription = isProjectDisputed
    ? "Quản trị viên đang xem xét dự án này. Các thao tác tạm dừng cho đến khi tranh chấp được xử lý."
    : isProjectClosed
      ? "Dự án đã đóng. Các thao tác bàn giao, phê duyệt, chỉnh sửa, tranh chấp và nhắn tin đã bị vô hiệu hóa."
      : "Khoản ký quỹ phải được thanh toán và dự án phải hoạt động trước khi có thể thao tác trong không gian làm việc.";
  const canOpenDispute =
    (project?.canOpenDispute ?? projectWorkspaceStatus === "ACTIVE") &&
    !isProjectActionLocked &&
    !isFinalConfirmationStep;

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
      toast.error("Không thể gửi tin nhắn");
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
  const handleOpenStatusReport = () => {
    const basePath = role === "EXPERT" ? ROUTES.EXPERT_PAGE : ROUTES.CLIENT_PAGE;

    navigate(`${basePath}/${ROUTES.DISPUTE_REPORTS}`);
  };

  const handleRefresh = () => {
    void milestoneQuery.refetch();
    void deliverablesQuery.refetch();
    void projectDetailQuery.refetch();
    void projectConversationQuery.refetch();
    void messagesQuery.refetch();
  };

  const handleSubmitDeliverable = () => {
    if (isProjectActionLocked) {
      toast.error(lockDescription);
      return;
    }

    if (!selectedFile) {
      toast.error("Vui lòng chọn tệp trước");
      return;
    }

    submitMutation.mutate(selectedFile, {
      onSuccess: () => setSelectedFile(null),
    });
  };

  const handleApproveMilestone = () => {
    if (isProjectActionLocked) {
      toast.error(lockDescription);
      return;
    }

    approveMutation.mutate();
  };

  const handleRequestRevision = () => {
    if (isProjectActionLocked) {
      toast.error(lockDescription);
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

    if (isProjectActionLocked) {
      toast.error(lockDescription);
      return;
    }

    if (!conversationId) {
      toast.error("Cuộc trò chuyện dự án chưa khả dụng");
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
        <div className="mb-5 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
                <AlertTriangle className="size-5 text-amber-700" />
              </div>
              <div className="min-w-0">
                <p className="font-bold">Dự án đang có tranh chấp</p>
                <p className="mt-1 break-words text-amber-800">
                  Công việc đang tạm dừng tại{" "}
                  <span className="font-semibold">
                    {project?.currentStepTitle ?? "cột mốc hiện tại"}
                  </span>
                  . Các thao tác bàn giao, phê duyệt, yêu cầu chỉnh sửa và ký quỹ bị khóa cho đến khi quản trị viên đưa ra quyết định.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              className="shrink-0 border-amber-300 bg-white text-amber-900 hover:bg-amber-100"
              onClick={handleOpenStatusReport}
            >
              <Scale className="size-4" />
              Báo cáo trạng thái
            </Button>
          </div>
        </div>
      ) : null}

      {!isProjectDisputed && isProjectClosed ? (
        <div className="mb-5 rounded-lg border border-border bg-muted p-4 text-sm text-foreground shadow-sm">
          <div className="flex gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
            <AlertTriangle className="size-5 text-muted-foreground" />
            </div>
            <div className="min-w-0">
              <p className="font-bold">{lockTitle}</p>
              <p className="mt-1 break-words text-muted-foreground">
                {lockDescription}
              </p>
            </div>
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

          <DeliverableHistoryCard
            projectId={projectId}
            deliverables={deliverables}
            isLoading={deliverablesQuery.isLoading}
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
            isLocked={isProjectActionLocked}
            lockMessage={lockDescription}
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
              isLocked={isProjectActionLocked}
              lockTitle={lockTitle}
              lockDescription={lockDescription}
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
              isLocked={isProjectActionLocked}
              lockTitle={lockTitle}
              lockDescription={lockDescription}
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
