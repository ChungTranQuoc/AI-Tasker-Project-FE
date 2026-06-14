import MarketplaceArticleSection from "@/components/public/marketplace/MarketplaceArticleSection";
import MarketplaceFeatureSection from "@/components/public/marketplace/MarketplaceFeatureSection";
import MarketplaceHeroSection from "@/components/public/marketplace/MarketplaceHeroSection";

function MarketplaceHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <MarketplaceHeroSection />
      <MarketplaceArticleSection />
      <MarketplaceFeatureSection />
    </div>
  );
}

export default MarketplaceHomePage;
