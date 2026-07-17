import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectCard } from "@/types/project.type";

type ClientRecentProjectsProps = {
  projects: ProjectCard[];
  isLoading?: boolean;
};

function formatStatus(value?: string | null) {
  return value?.replaceAll("_", " ") ?? "Unknown";
}

function ClientRecentProjects({
  projects,
  isLoading = false,
}: ClientRecentProjectsProps) {
  const recentProjects = projects.slice(0, 4);

  return (
    <SectionCard title="Recent Projects" actionText="View all projects">
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Loading projects...
        </div>
      ) : recentProjects.length ? (
        <div className="space-y-5">
        {recentProjects.map((project) => (
          <div
            key={project.projectId ?? project.invitationId}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <h3 className="font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {project.description || project.expectedOutput || "No description"}
              </p>
            </div>

            <Badge variant="secondary">
              {formatStatus(project.workflowStatus ?? project.projectStatus)}
            </Badge>
          </div>
        ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          No projects yet. Paid projects will appear here.
        </p>
      )}
    </SectionCard>
  );
}

export default ClientRecentProjects;
