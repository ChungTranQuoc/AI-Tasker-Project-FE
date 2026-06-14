import { useState } from "react";

import ServiceCard from "@/components/public/cards/ServiceCard";
import PageHero from "@/components/public/common/PageHero";
import FilterTabs from "@/components/public/sections/FilterTabs";
import { marketplaceServices } from "@/data/public-pages/marketplace";
import { ROUTES } from "@/models/routePath";

const marketplaceFilters = ["All", "Chatbot", "Automation", "Analytics"];

function MarketplaceHeroSection() {
  const [activeFilter, setActiveFilter] = useState(marketplaceFilters[0]);

  const filteredServices = marketplaceServices.filter((service) => {
    if (activeFilter === "All") return true;
    return service.tags.includes(activeFilter);
  });

  const previewServices = filteredServices.slice(0, 2);

  return (
    <PageHero
      eyebrow="Marketplace"
      title="Find AI services for your business"
      description="Browse AI service ideas and expert-ready solutions for teams that want to build faster."
      primaryAction={{ label: "Explore Services", href: ROUTES.MARKETPLACE_PAGE }}
      secondaryAction={{ label: "For Clients", href: ROUTES.CLIENTS_PUBLIC_PAGE }}
    >
      <div className="flex h-full min-h-[560px] flex-col gap-8">
        <FilterTabs
          items={marketplaceFilters}
          value={activeFilter}
          onValueChange={setActiveFilter}
        />

        <div className="grid flex-1 grid-rows-2 gap-4">
          {previewServices.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}

          {Array.from({ length: 2 - previewServices.length }).map((_, index) => (
            <div key={index} className="invisible min-h-[240px]" />
          ))}
        </div>
      </div>
    </PageHero>
  );
}

export default MarketplaceHeroSection;
