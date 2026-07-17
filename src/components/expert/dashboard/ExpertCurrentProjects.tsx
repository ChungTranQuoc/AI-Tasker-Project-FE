import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectCard } from "@/types/project.type";

type ExpertCurrentProjectsProps = {
  projects: ProjectCard[];
  isLoading?: boolean;
};

function formatDate(value?: string | null) {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatStatus(value?: string | null) {
  return value?.replaceAll("_", " ") ?? "Unknown";
}

function getProgress(project: ProjectCard) {
  const steps = project.steps ?? [];

  if (!steps.length) return project.projectStatus === "COMPLETED" ? 100 : 0;

  const doneCount = steps.filter((step) => step.status === "DONE").length;
  const currentBonus = steps.some((step) => step.status === "CURRENT") ? 0.5 : 0;

  return Math.round(((doneCount + currentBonus) / steps.length) * 100);
}

function ExpertCurrentProjects({
  projects,
  isLoading = false,
}: ExpertCurrentProjectsProps) {
  const currentProjects = projects
    .filter((project) =>
      ["ACTIVE", "DISPUTED"].includes(
        String(project.workflowStatus ?? project.projectStatus ?? ""),
      ),
    )
    .slice(0, 5);

  return (
    <SectionCard title="Current Projects" actionText="View all projects">
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Loading projects...
        </div>
      ) : currentProjects.length ? (
      <div className="app-contained-table">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-sm uppercase text-muted-foreground">
              <th className="pb-4 font-bold">Project Name</th>
              <th className="pb-4 font-bold">Client</th>
              <th className="pb-4 font-bold">Milestone Progress</th>
              <th className="pb-4 font-bold">Due Date</th>
              <th className="pb-4 font-bold">Status</th>
            </tr>
          </thead>

          <tbody>
            {currentProjects.map((project) => (
              <tr
                key={project.projectId ?? project.invitationId}
                className="border-b last:border-b-0"
              >
                <td className="py-4">
                  <h3 className="font-bold text-foreground">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Project #{project.projectId}
                  </p>
                </td>

                <td className="py-4 text-sm text-muted-foreground">
                  {project.clientName ?? project.companyName ?? "N/A"}
                </td>

                <td className="py-4">
                  <div className="mb-2 flex justify-between text-xs">
                    <span>{project.currentStepTitle ?? "Milestone"}</span>
                    <span>{getProgress(project)}%</span>
                  </div>

                  <Progress value={getProgress(project)} />
                </td>

                <td className="py-4 text-sm text-muted-foreground">
                  {formatDate(project.deadlineAt)}
                </td>

                <td className="py-4">
                  <Badge variant="secondary">
                    {formatStatus(project.workflowStatus ?? project.projectStatus)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          No active projects yet.
        </p>
      )}
    </SectionCard>
  );
}

export default ExpertCurrentProjects;
