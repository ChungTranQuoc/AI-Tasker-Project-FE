import { Search } from "lucide-react";

import ServiceCard from "@/components/public/cards/ServiceCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { marketplaceServices } from "@/data/public-pages/marketplace";
import { homePopularTasks } from "@/data/public-pages/landing";

function MarketplaceServicesSection() {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Service catalog"
        title="Pick a service lane, then shape the brief"
        description="Each card gives clients a clearer starting point and helps experts understand what kind of AI work is being requested."
      />

      <div className="mx-auto mb-8 max-w-3xl rounded-md border border-border bg-card p-2 shadow-sm transition-shadow focus-within:shadow-[0_14px_32px_rgb(15_23_42/0.12)]">
        <button
          type="button"
          aria-label="Search AI services after creating an account"
          className="flex min-h-12 w-full cursor-default items-center gap-3 rounded-md px-4 text-left text-sm font-semibold text-muted-foreground transition-[background-color,box-shadow] hover:bg-muted hover:shadow-[0_10px_24px_rgb(15_23_42/0.1)] focus:outline-none focus:ring-2 focus:ring-primary/25"
        >
          <Search className="size-5 shrink-0" />
          <span className="truncate">
            Create an account to search AI services, automations, chatbot builds, dashboards...
          </span>
        </button>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {homePopularTasks.map((task) => (
          <span
            key={task.label}
            className="cursor-default rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-muted-foreground"
          >
            {task.label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {marketplaceServices.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}

export default MarketplaceServicesSection;
