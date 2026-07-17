import PricingCard from "@/components/public/cards/PricingCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { pricingPlans } from "@/data/public-pages/pricing";

function PricingPlansSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Trust model"
        title="Pricing clarity is part of the workflow"
        description="Instead of hiding details, the public page should explain how scope, proposal, milestone, and invoice clarity support both roles."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.name} {...plan} />
        ))}
      </div>
    </section>
  );
}

export default PricingPlansSection;
