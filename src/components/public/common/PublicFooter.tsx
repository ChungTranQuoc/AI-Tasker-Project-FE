import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import AppLogo from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/models/routePath";

const footerSections = [
  {
    title: "Platform",
    links: [
      { label: "Marketplace", href: ROUTES.MARKETPLACE_PAGE },
      { label: "For Clients", href: ROUTES.CLIENTS_PUBLIC_PAGE },
      { label: "For Experts", href: ROUTES.EXPERTS_PUBLIC_PAGE },
      { label: "Projects", href: ROUTES.PROJECTS_PAGE },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Pricing", href: ROUTES.PRICING_PAGE },
      { label: "About", href: ROUTES.ABOUT_PAGE },
      { label: "Escrow Workflow", href: ROUTES.PRICING_PAGE },
      { label: "Project Examples", href: ROUTES.PROJECTS_PAGE },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign In", href: `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}` },
      { label: "Create Account", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` },
      { label: "Client Dashboard", href: `${ROUTES.CLIENT_PAGE}/${ROUTES.DASHBOARD_PAGE}` },
      { label: "Expert Dashboard", href: `${ROUTES.EXPERT_PAGE}/${ROUTES.DASHBOARD_PAGE}` },
    ],
  },
];

function PublicFooter() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;

  return (
    <footer className="w-full border-t bg-[#070A12] text-white">
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="grid gap-8 rounded-md border border-white/10 bg-white/[0.06] p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-bold text-white/75">
              <Sparkles className="size-3.5 text-[#FF9D12]" />
              AI expert delivery, made easier to trust
            </div>
            <h2 className="mt-4 max-w-3xl text-2xl font-black tracking-tight sm:text-4xl">
              Start with a clearer brief. End with a delivered AI product.
            </h2>
          </div>

          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-[#FF8A00] px-6 font-extrabold text-white hover:bg-[#F97316]"
          >
            <Link to={registerPath}>
              Post a Project
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.2fr_2fr]">
          <div className="flex flex-col items-start gap-5">
            <AppLogo />
            <p className="max-w-md text-sm leading-7 text-white/60">
              AITasker connects businesses with vetted AI developers, prompt
              engineers, automation builders, and machine learning specialists.
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-sm font-bold text-emerald-100">
              <ShieldCheck className="size-4" />
              Milestone and invoice surfaces are built into the workflow.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {footerSections.map((section) => (
              <div key={section.title} className="flex flex-col gap-4">
                <h5 className="text-xs font-black uppercase tracking-[0.18em] text-white/50">
                  {section.title}
                </h5>
                <ul className="flex flex-col gap-3">
                  {section.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        className="text-sm font-semibold text-white/70 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs font-semibold text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 AI-Tasker. Built for focused AI service delivery.</span>
          <span>Escrow-ready projects, expert proposals, and clean handoff.</span>
        </div>
      </div>
    </footer>
  );
}

export default PublicFooter;
