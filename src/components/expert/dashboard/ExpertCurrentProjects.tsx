import SectionCard from "@/components/dashboard/SectionCard";

const projects = [
  {
    name: "Neural Search Engine Dev",
    contract: "Contract #8812",
    client: "Vercel Inc.",
    milestone: "Milestone 3/4",
    progress: "75%",
    dueDate: "Oct 24, 2024",
    status: "In Progress",
  },
  {
    name: "Custom OCR System",
    contract: "Contract #9021",
    client: "Perplexity",
    milestone: "Milestone 1/5",
    progress: "20%",
    dueDate: "Nov 12, 2024",
    status: "On Track",
  },
  {
    name: "Data Labeling Pipeline",
    contract: "Contract #7743",
    client: "Linear",
    milestone: "Milestone 5/5",
    progress: "100%",
    dueDate: "Oct 18, 2024",
    status: "Review",
  },
];

function ExpertCurrentProjects() {
  return (
    <SectionCard title="Current Projects" actionText="View all projects">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b text-sm uppercase text-zinc-600">
              <th className="pb-4 font-bold">Project Name</th>
              <th className="pb-4 font-bold">Client</th>
              <th className="pb-4 font-bold">Milestone Progress</th>
              <th className="pb-4 font-bold">Due Date</th>
              <th className="pb-4 font-bold">Status</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr key={project.name} className="border-b last:border-b-0">
                <td className="py-4">
                  <h3 className="font-bold text-[#10251d]">{project.name}</h3>
                  <p className="text-sm text-zinc-500">{project.contract}</p>
                </td>

                <td className="py-4 text-sm text-zinc-700">
                  {project.client}
                </td>

                <td className="py-4">
                  <div className="mb-2 flex justify-between text-xs">
                    <span>{project.milestone}</span>
                    <span>{project.progress}</span>
                  </div>

                  <div className="h-2 rounded-full bg-zinc-100">
                    <div
                      className="h-2 rounded-full bg-[#123f32]"
                      style={{ width: project.progress }}
                    />
                  </div>
                </td>

                <td className="py-4 text-sm text-zinc-700">
                  {project.dueDate}
                </td>

                <td className="py-4">
                  <span className="rounded-full bg-[#cfe3cc] px-3 py-1 text-sm font-medium text-[#123f32]">
                    {project.status}
                  </span>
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