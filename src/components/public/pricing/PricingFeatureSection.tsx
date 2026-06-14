// PricingFeatureSection hiển thị nhóm thẻ chức năng/nội dung của trang Pricing.
import PublicFeatureSection from "@/components/public/PublicFeatureSection";
import { pricingPage } from "@/data/public/pricing";

function PricingFeatureSection() {
  return <PublicFeatureSection features={pricingPage.features} />;
}

export default PricingFeatureSection;
