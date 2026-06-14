import PricingArticleSection from "@/components/public/pricing/PricingArticleSection";
import PricingFeatureSection from "@/components/public/pricing/PricingFeatureSection";
import PricingHeroSection from "@/components/public/pricing/PricingHeroSection";

function PricingHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <PricingHeroSection />
      <PricingArticleSection />
      <PricingFeatureSection />
    </div>
  );
}

export default PricingHomePage;
