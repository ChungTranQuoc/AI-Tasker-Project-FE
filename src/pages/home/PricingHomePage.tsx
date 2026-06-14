import PricingComparisonSection from "@/components/public/pricing/PricingComparisonSection";
import PricingFAQSection from "@/components/public/pricing/PricingFAQSection";
import PricingHeroSection from "@/components/public/pricing/PricingHeroSection";
import PricingPlansSection from "@/components/public/pricing/PricingPlansSection";

function PricingHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <PricingHeroSection />
      <PricingPlansSection />
      <PricingComparisonSection />
      <PricingFAQSection />
    </div>
  );
}

export default PricingHomePage;
