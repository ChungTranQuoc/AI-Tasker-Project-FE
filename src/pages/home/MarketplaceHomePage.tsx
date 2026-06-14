import MarketplaceFeaturesSection from "@/components/public/marketplace/MarketplaceFeaturesSection";
import MarketplaceHeroSection from "@/components/public/marketplace/MarketplaceHeroSection";
import MarketplaceServicesSection from "@/components/public/marketplace/MarketplaceServicesSection";

function MarketplaceHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <MarketplaceHeroSection />
      <MarketplaceServicesSection />
      <MarketplaceFeaturesSection />
    </div>
  );
}

export default MarketplaceHomePage;
