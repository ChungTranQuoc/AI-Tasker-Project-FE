import SectionCard from "@/components/dashboard/SectionCard";

const recentProposals = [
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
        {recentProposals.map((proposal) => (
          <div key={proposal.name}>
            <h3 className="font-semibold text-foreground">{proposal.name}</h3>
            <p className="text-sm text-muted-foreground">{proposal.role}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default ClientRecentProposals;
