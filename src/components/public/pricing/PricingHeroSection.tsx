// PricingHeroSection hiển thị phần hero của trang Pricing.
import PublicHero from "@/components/public/PublicHero";
import { pricingPage } from "@/data/public/pricing";

function PricingHeroSection() {
  return <PublicHero {...pricingPage.hero} />;
}

export default PricingHeroSection;
