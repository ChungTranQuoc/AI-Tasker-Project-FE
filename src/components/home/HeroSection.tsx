import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import HeroWorkflowPreview from "@/components/home/HeroWorkflowPreview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { homePopularTasks, homeStats } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function HeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;

  return (
    <section data-public-surface="fixed" className="relative isolate w-full overflow-hidden bg-[#070A12] px-4 pb-16 pt-14 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-20 xl:px-10 2xl:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgb(255_138_0/0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgb(255_180_84/0.08),transparent_35%),linear-gradient(135deg,#070A12_0%,#0B1220_48%,#081F45_100%)]" />

      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <Badge
          variant="outline"
          className="mb-5 rounded-full border-white/20 bg-white/[0.08] px-4 py-1.5 font-black text-white"
        >
          <Sparkles className="size-3.5 text-[#FF9D12]" />
          AI expert marketplace - real projects, cleaner delivery
        </Badge>

        <h1 className="max-w-5xl text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Build AI projects with experts who can ship the work.
        </h1>

        <p className="mt-6 max-w-3xl text-base font-medium leading-8 text-white/70 md:text-lg">
          Post an AI brief, compare expert plans, protect payment through
          milestones, and keep every file, invoice, and message in one place.
        </p>

        <div className="mt-8 flex w-full max-w-3xl flex-col gap-3 rounded-md border border-white/15 bg-white p-2 shadow-[0_22px_70px_rgb(0_0_0/0.28)] sm:flex-row">
          <button
            type="button"
            aria-label="Search AI products after creating an account"
            className="flex min-h-12 min-w-0 flex-1 cursor-default items-center gap-3 rounded-md px-4 text-left text-sm font-semibold text-muted-foreground transition-[background-color,box-shadow] hover:bg-muted hover:shadow-[0_10px_24px_rgb(15_23_42/0.12)] focus:outline-none focus:ring-2 focus:ring-[#FF8A00]/35 focus:shadow-[0_10px_24px_rgb(15_23_42/0.12)]"
          >
            <Search className="size-5 shrink-0 text-muted-foreground" />
            <span className="truncate">
              Create an account to search AI products, such as "customer chatbot" or "invoice OCR"...
            </span>
          </button>
          <Button
            asChild
            className="h-12 rounded-md bg-[#FF8A00] px-6 font-extrabold text-white hover:bg-[#F97316]"
          >
            <Link to={registerPath}>
              Create account to start
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-4 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-xs font-black uppercase tracking-[0.18em] text-white/50">
            Popular
          </span>
          {homePopularTasks.map((task) => (
            <span
              key={task.label}
              className="cursor-default rounded-full border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-bold text-white/75"
            >
              {task.label}
            </span>
          ))}
        </div>

        <div className="mt-10 grid w-full max-w-3xl grid-cols-1 divide-y divide-white/10 rounded-md border border-white/10 bg-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {homeStats.map((stat) => (
            <div key={stat.label} className="p-5">
              <p className="text-3xl font-black text-white">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 w-full">
          <HeroWorkflowPreview />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
