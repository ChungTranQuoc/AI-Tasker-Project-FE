import ServiceCard from "@/components/public/cards/ServiceCard";
import { marketplaceServices } from "@/data/public-pages/marketplace";

function MarketplaceServicesSection() {
  return (
    <section className="w-full px-4 py-10 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {marketplaceServices.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}

export default MarketplaceServicesSection;


