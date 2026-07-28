import { useQueries } from "@tanstack/react-query";
import { FolderCheck } from "lucide-react";

import {
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import { projectApi } from "@/services/projectApi";
import type {
  ProjectCard as ProjectCardType,
  ProjectDeliverable,
} from "@/types/project.type";

import CompletedProjectCard from "./CompletedProjectCard";
import EmptyState from "../shared/EmptyState";

type CompletedProjectsSectionProps = {
  isError: boolean;
  isLoading: boolean;
  onOpenWorkspace: (project: ProjectCardType) => void;
  onRetry: () => void;
  projects: ProjectCardType[];
  selectedProjectId?: string | null;
};

const CompletedProjectsSection = ({
  isError,
  isLoading,
  onOpenWorkspace,
  onRetry,
  projects,
  selectedProjectId,
}: CompletedProjectsSectionProps) => {
  const deliverableQueries = useQueries({
    queries: projects.map((project) => ({
      queryKey: ["project-deliverables", project.projectId],
      queryFn: () => projectApi.getProjectDeliverables(project.projectId as number),
      enabled: Boolean(project.projectId),
    })),
  });

  if (isLoading) return <AIServiceLoading />;

  if (isError) return <AIServiceError onRetry={onRetry} />;

  if (projects.length === 0) {
    return (
      <EmptyState
        icon={FolderCheck}
        title="Không có dự án đã hoàn thành"
        description="Dự án đã hoàn thành sẽ xuất hiện tại đây để bạn nhanh chóng tải dữ liệu bàn giao."
      />
    );
  }

  return (
    <div className="grid items-start gap-4 xl:grid-cols-2">
      {projects.map((project, index) => {
        const deliverableQuery = deliverableQueries[index];

        return (
          <CompletedProjectCard
            key={
              String(project.projectId ?? "pending") +
              "-" +
              String(project.invitationId)
            }
            deliverables={(deliverableQuery?.data ?? []) as ProjectDeliverable[]}
            isDeliverablesError={Boolean(deliverableQuery?.isError)}
            isDeliverablesLoading={Boolean(deliverableQuery?.isLoading)}
            isHighlighted={
              Boolean(project.projectId) &&
              String(project.projectId) === selectedProjectId
            }
            onOpenWorkspace={() => onOpenWorkspace(project)}
            onRetryDeliverables={() => {
              void deliverableQuery?.refetch();
            }}
            project={project}
          />
        );
      })}
    </div>
  );
};

export default CompletedProjectsSection;
