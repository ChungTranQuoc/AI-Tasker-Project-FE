import {
  BadgeCheck,
  Bot,
  CheckCircle2,
  CreditCard,
  FileArchive,
  FileText,
  MessageSquareText,
} from "lucide-react";

const workflowSteps = [
  {
    icon: FileText,
    label: "Brief",
    description: "AI chatbot for customer support",
    meta: "Budget, skills, timeline",
  },
  {
    icon: BadgeCheck,
    label: "Proposals",
    description: "3 expert plans ready to compare",
    meta: "Scope and price visible",
  },
  {
    icon: CreditCard,
    label: "Escrow",
    description: "Milestone payment protected",
    meta: "Invoice generated",
  },
  {
    icon: FileArchive,
    label: "Delivery",
    description: "Files, source code, handoff notes",
    meta: "Client approved",
  },
];

const HeroWorkflowPreview = () => (
  <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-md border border-white/15 bg-white text-left shadow-[0_30px_90px_rgb(0_0_0/0.32)]">
    <div className="flex flex-col gap-4 border-b border-border bg-muted px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-md bg-[#070A12] text-white">
          <Bot className="size-5" />
        </div>
        <div>
          <p className="text-sm font-black text-foreground">
            AI project command center
          </p>
          <p className="text-xs font-semibold text-muted-foreground">
            Proposal, chat, milestones, invoice, and delivery in one flow
          </p>
        </div>
      </div>
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700">
        <CheckCircle2 className="size-3.5" />
        Ready for expert review
      </div>
    </div>

    <div className="grid gap-4 p-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="grid gap-3 sm:grid-cols-2">
        {workflowSteps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.label}
              className="rounded-md border border-border bg-card p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-primary/15 bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#EA580C]">
                    {step.label}
                  </p>
                  <h3 className="mt-1 text-sm font-black text-foreground">
                    {step.description}
                  </h3>
                  <p className="mt-1 text-xs font-semibold leading-5 text-muted-foreground">
                    {step.meta}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-md border border-white/10 bg-[#070A12] p-5 text-white">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#FFB454]">
              Project health
            </p>
            <h3 className="mt-1 text-xl font-black">Milestone 2 of 3</h3>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black">
            On track
          </span>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-2/3 rounded-full bg-[#FF8A00]" />
        </div>

        <div className="mt-5 space-y-3">
          <div className="rounded-md border border-white/10 bg-white/[0.08] p-3">
            <div className="flex items-center gap-2 text-sm font-black">
              <MessageSquareText className="size-4 text-orange-300" />
              Client feedback received
            </div>
            <p className="mt-1 text-xs font-medium leading-5 text-white/60">
              Expert is preparing source files and final deployment notes.
            </p>
          </div>
          <div className="rounded-md border border-white/10 bg-white/[0.08] p-3">
            <div className="flex items-center gap-2 text-sm font-black">
              <CreditCard className="size-4 text-emerald-300" />
              Escrow invoice linked
            </div>
            <p className="mt-1 text-xs font-medium leading-5 text-white/60">
              Funds release after the client approves this milestone.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HeroWorkflowPreview;
