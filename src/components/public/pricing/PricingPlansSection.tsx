import PricingCard from "@/components/public/cards/PricingCard";
import { pricingPlans } from "@/data/public-pages/pricing";

function PricingPlansSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.name} {...plan} />
        ))}
      </div>
    </section>
  );
}

export default PricingPlansSection;


