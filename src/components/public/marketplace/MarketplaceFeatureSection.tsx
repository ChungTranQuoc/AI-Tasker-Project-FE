// MarketplaceFeatureSection hiển thị nhóm thẻ chức năng/nội dung của trang Marketplace.
import PublicFeatureSection from "@/components/public/PublicFeatureSection";
import { marketplacePage } from "@/data/public/marketplace";

function MarketplaceFeatureSection() {
  return <PublicFeatureSection features={marketplacePage.features} />;
}

export default MarketplaceFeatureSection;
