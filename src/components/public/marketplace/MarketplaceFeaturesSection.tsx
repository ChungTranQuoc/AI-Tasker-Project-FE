import FeatureSection from "@/components/public/sections/FeatureSection";
import { marketplaceFeatures } from "@/data/public-pages/marketplace";

function MarketplaceFeaturesSection() {
  return (
    <FeatureSection
      title="Why use the marketplace"
      description="Quickly compare service directions before starting a project."
      features={marketplaceFeatures}
    />
  );
}

export default MarketplaceFeaturesSection;

