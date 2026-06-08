import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const currentProjects = [
  {
    name: "Neural Search Engine Dev",
    contract: "Contract #8812",
    client: "Vercel Inc.",
    milestone: "Milestone 3/4",
    progress: 75,
    dueDate: "Jul 24, 2026",
    status: "In Progress",
  },
  {
    name: "Custom OCR System",
    contract: "Contract #9021",
    client: "Perplexity",
    milestone: "Milestone 1/5",
    progress: 20,
    dueDate: "Aug 12, 2026",
    status: "On Track",
  },
  {
    name: "Data Labeling Pipeline",
    contract: "Contract #7743",
    client: "Linear",
    milestone: "Milestone 5/5",
    progress: 100,
    dueDate: "Jun 18, 2026",
    status: "Review",
  },
];

function ExpertCurrentProjects() {
  return (
    <SectionCard title="Current Projects" actionText="View all projects">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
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
              <tr key={project.name} className="border-b last:border-b-0">
                <td className="py-4">
                  <h3 className="font-bold text-foreground">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {project.contract}
                  </p>
                </td>

                <td className="py-4 text-sm text-muted-foreground">
                  {project.client}
                </td>

                <td className="py-4">
                  <div className="mb-2 flex justify-between text-xs">
                    <span>{project.milestone}</span>
                    <span>{project.progress}%</span>
                  </div>

                  <Progress value={project.progress} />
                </td>

                <td className="py-4 text-sm text-muted-foreground">
                  {project.dueDate}
                </td>

                <td className="py-4">
                  <Badge variant="secondary">{project.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

export default ExpertCurrentProjects;
