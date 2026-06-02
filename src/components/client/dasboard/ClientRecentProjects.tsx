import SectionCard from "@/components/dashboard/SectionCard";

const projects = [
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
        {projects.map((project) => (
          <div
            key={project.name}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <h3 className="font-semibold text-[#10251d]">{project.name}</h3>
              <p className="text-sm text-zinc-500">{project.description}</p>
            </div>

            <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default ClientRecentProjects;