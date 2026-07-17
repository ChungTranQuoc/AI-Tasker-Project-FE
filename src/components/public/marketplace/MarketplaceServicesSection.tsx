import { Search } from "lucide-react";
import { Link } from "react-router-dom";

import ServiceCard from "@/components/public/cards/ServiceCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { marketplaceServices } from "@/data/public-pages/marketplace";
import { homePopularTasks } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function MarketplaceServicesSection() {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Service catalog"
        title="Pick a service lane, then shape the brief"
        description="Each card gives clients a clearer starting point and helps experts understand what kind of AI work is being requested."
      />

      <div className="mx-auto mb-8 max-w-3xl rounded-md border border-border bg-card p-2 shadow-sm">
        <Link
          to={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
          className="flex min-h-12 items-center gap-3 rounded-md px-4 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted"
        >
          <Search className="size-5 shrink-0" />
          <span className="truncate">
            Search AI services, automations, chatbot builds, dashboards...
          </span>
        </Link>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {homePopularTasks.map((task) => (
          <Link
            key={task.label}
            to={task.href}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
          >
            {task.label}
          </Link>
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
