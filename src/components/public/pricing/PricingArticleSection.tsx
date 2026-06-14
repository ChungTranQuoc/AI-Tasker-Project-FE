// PricingArticleSection hiển thị sidebar và nội dung chính của trang Pricing.
import PublicArticleSection from "@/components/public/PublicArticleSection";
import { pricingPage } from "@/data/public/pricing";

function PricingArticleSection() {
  return (
    <PublicArticleSection
      sidebar={pricingPage.sidebar}
      article={pricingPage.article}
    />
  );
}

export default PricingArticleSection;
