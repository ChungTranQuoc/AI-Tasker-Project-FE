import { useNavigate } from "react-router-dom";
import { ArrowLeftIcon, Briefcase, FileText, ShieldCheck } from "lucide-react";

import AppLogo from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/models/routePath";

const trustSignals = [
  { label: "Verified experts", icon: ShieldCheck },
  { label: "Secure project flow", icon: FileText },
  { label: "Client-ready delivery", icon: Briefcase },
];

function LeftBradingPanel() {
  const navigate = useNavigate();

  return (
    <section className="hidden min-h-dvh select-none flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_top_left,rgb(255_138_0/0.2),transparent_34%),linear-gradient(135deg,#070A12_0%,#0B1220_48%,#081F45_100%)] p-12 text-white lg:flex">
      <div className="flex items-center justify-between">
        <AppLogo
          className="text-white hover:opacity-90"
          iconClassName="size-7"
          textClassName="text-xl"
        />
        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={() => navigate(ROUTES.HOME_PAGE)}
        >
          <ArrowLeftIcon className="size-4" />
        </Button>
      </div>

      <div className="my-auto flex max-w-md flex-col gap-6">
        <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
          The premium hub for AI execution.
        </h1>
        <p className="text-sm leading-relaxed text-white/75 xl:text-base">
          Connect with elite AI experts and orchestrate your project from brief
          to delivery.
        </p>

        <div className="grid gap-3 pt-4">
          {trustSignals.map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-sm">
              <span className="flex size-8 items-center justify-center rounded-lg bg-white/10">
                <item.icon className="size-4" />
              </span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15 pt-6 text-xs uppercase tracking-wider text-white/65">
        Architectural AI excellence
      </div>
    </section>
  );
}

export default LeftBradingPanel;
