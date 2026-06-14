// MarketplaceHeroSection hiển thị phần hero của trang Marketplace.
import PublicHero from "@/components/public/PublicHero";
import { marketplacePage } from "@/data/public/marketplace";

function MarketplaceHeroSection() {
  return <PublicHero {...marketplacePage.hero} />;
}

export default MarketplaceHeroSection;
