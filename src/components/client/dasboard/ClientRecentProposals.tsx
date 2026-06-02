import SectionCard from "@/components/dashboard/SectionCard";

const proposals = [
  {
    name: "Sarah Johnson",
    role: "AI & ML Engineer",
  },
  {
    name: "Michael Chen",
    role: "NLP Specialist",
  },
  {
    name: "David Miller",
    role: "Full Stack AI Developer",
  },
];

function ClientRecentProposals() {
  return (
    <SectionCard title="Recent Proposals">
      <div className="space-y-5">
        {proposals.map((proposal) => (
          <div key={proposal.name}>
            <h3 className="font-semibold text-[#10251d]">{proposal.name}</h3>
            <p className="text-sm text-zinc-500">{proposal.role}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default ClientRecentProposals;