import FeatureSection from "@/components/public/sections/FeatureSection";
import { marketplaceFeatures } from "@/data/public-pages/marketplace";

function MarketplaceFeaturesSection() {
  return (
    <FeatureSection
      title="Vì sao nên dùng chợ dịch vụ"
      description="Nhanh chóng so sánh các hướng dịch vụ trước khi bắt đầu dự án."
      features={marketplaceFeatures}
    />
  );
}

export default MarketplaceFeaturesSection;

