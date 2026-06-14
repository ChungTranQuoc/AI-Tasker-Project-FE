// MarketplaceArticleSection hiển thị sidebar và nội dung chính của trang Marketplace.
import PublicArticleSection from "@/components/public/PublicArticleSection";
import { marketplacePage } from "@/data/public/marketplace";

function MarketplaceArticleSection() {
  return (
    <PublicArticleSection
      sidebar={marketplacePage.sidebar}
      article={marketplacePage.article}
    />
  );
}

export default MarketplaceArticleSection;
