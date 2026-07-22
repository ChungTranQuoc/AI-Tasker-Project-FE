import CTASection from "@/components/public/common/CTASection";
import MarketplaceFeaturesSection from "@/components/public/marketplace/MarketplaceFeaturesSection";
import MarketplaceHeroSection from "@/components/public/marketplace/MarketplaceHeroSection";
import MarketplaceServicesSection from "@/components/public/marketplace/MarketplaceServicesSection";
import CategoryShowcaseSection from "@/components/public/sections/CategoryShowcaseSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function MarketplaceHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <MarketplaceHeroSection />
      <MarketplaceServicesSection />
      <CategoryShowcaseSection
        title="Mỗi dịch vụ bắt đầu từ một kết quả kinh doanh"
        description="Dùng danh mục để giúp khách hàng tìm đúng chuyên gia AI và xác định phạm vi dự án."
      />
      <MarketplaceFeaturesSection />
      <ComparisonShowcaseSection />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Đã tìm thấy loại dịch vụ AI bạn cần?"
        description="Tạo yêu cầu dự án và nhận phương án bàn giao cụ thể từ các chuyên gia."
        actionLabel="Tạo tài khoản để đăng bài"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default MarketplaceHomePage;
