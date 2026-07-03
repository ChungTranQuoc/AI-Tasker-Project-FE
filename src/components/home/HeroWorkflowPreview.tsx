import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";

const workflowSteps = [
  {
    icon: FileCheck2,
    label: "Post Request",
    description: "Define your AI scope, budget, and timeline.",
  },
  {
    icon: UserRoundCheck,
    label: "Match Expert",
    description: "Review qualified proposals from verified experts.",
  },
  {
    icon: CreditCard,
    label: "Secure Escrow",
    description: "Fund milestones before work starts.",
  },
  {
    icon: CheckCircle2,
    label: "Receive Product",
    description: "Approve deliverables and download project files.",
  },
];

const HeroWorkflowPreview = () => (
  <div className="relative mx-auto w-full max-w-4xl">
    <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-lg bg-primary/10" />
    <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-[0_24px_80px_rgb(7_26_61/0.16)]">
      <div className="border-b border-border bg-gradient-to-r from-[#071A3D] via-[#073B9A] to-[#0B5CFF] p-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold">
              <Sparkles className="size-3.5" />
              AI delivery workflow
            </div>
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight">
              From idea to shipped AI product
            </h3>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/10 p-3 text-right">
            <p className="text-xs text-white/70">Protected value</p>
            <p className="text-xl font-black">Escrow ready</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 bg-[linear-gradient(180deg,#ffffff_0%,#f6faff_100%)] p-5 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.label}
                className="flex items-center gap-3 rounded-lg border border-border bg-white p-4 shadow-sm"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-foreground">{step.label}</p>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                {index < workflowSteps.length - 1 ? (
                  <ArrowRight className="hidden size-4 text-muted-foreground sm:block" />
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="space-y-4 rounded-lg border border-border bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-md bg-cyan-50 text-primary">
              <Bot className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">
                AI Automation Suite
              </p>
              <p className="text-xs text-muted-foreground">
                Ready for expert review
              </p>
            </div>
          </div>

          <div className="space-y-2 rounded-lg border border-border bg-muted/45 p-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-muted-foreground">Milestone</span>
              <span className="text-primary">2 of 3</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
          </div>

          <div className="rounded-lg border border-cyan-200 bg-cyan-50 p-3">
            <div className="flex items-center gap-2 text-sm font-bold text-cyan-900">
              <ShieldCheck className="size-4" />
              Payment protected
            </div>
            <p className="mt-1 text-xs leading-5 text-cyan-800">
              Funds are released only after milestone approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HeroWorkflowPreview;
