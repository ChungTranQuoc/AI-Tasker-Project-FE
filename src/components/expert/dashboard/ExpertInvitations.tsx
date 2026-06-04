import { FileText } from "lucide-react";

const invitations = [
  {
    title: "LLM Fine-tuning for Fintech",
    budget: "$4,500 Budget • 2 weeks",
  },
  {
    title: "Predictive Supply Chain Model",
    budget: "$8,200 Budget • 1 month",
  },
];

function ExpertInvitations() {
  return (
    <div className="rounded-xl border bg-white p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#10251d]">
          Active Invitations
        </h2>

        <span className="rounded-full bg-[#cfe3cc] px-3 py-1 text-xs font-bold text-[#123f32]">
          2 NEW
        </span>
      </div>

      <div className="space-y-4">
        {invitations.map((item) => (
          <div key={item.title} className="rounded-lg border bg-white p-4">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-100">
                <FileText size={20} className="text-[#10251d]" />
              </div>

              <div>
                <h3 className="font-semibold text-[#10251d]">{item.title}</h3>
                <p className="text-sm text-zinc-500">{item.budget}</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button className="h-9 flex-1 rounded-md bg-[#123f32] text-sm font-medium text-white">
                Accept
              </button>

              <button className="h-9 flex-1 rounded-md border bg-white text-sm font-medium text-zinc-700">
                Decline
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExpertInvitations;