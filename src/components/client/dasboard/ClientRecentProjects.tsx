import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";

const recentProjects = [
  {
    name: "AI Chatbot Development",
    description: "Conversational AI for SaaS platform",
    status: "In Progress",
  },
  {
    name: "Document Intelligence System",
    description: "AI-powered document processing",
    status: "Review",
  },
  {
    name: "Predictive Analytics Model",
    description: "Sales forecasting with machine learning",
    status: "Completed",
  },
];

function ClientRecentProjects() {
  return (
    <SectionCard title="Recent Projects" actionText="View all projects">
      <div className="space-y-5">
        {recentProjects.map((project) => (
          <div
            key={project.name}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <h3 className="font-semibold text-foreground">
                {project.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>
            </div>

            <Badge variant="secondary">{project.status}</Badge>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default ClientRecentProjects;
