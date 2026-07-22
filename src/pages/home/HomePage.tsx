import FeatureCardsSection from "@/components/home/FeatureCardsSection";
import HeroSection from "@/components/home/HeroSection";
import HomeHowItWorksSection from "@/components/home/HomeHowItWorksSection";
import CTASection from "@/components/public/common/CTASection";
import CategoryShowcaseSection from "@/components/public/sections/CategoryShowcaseSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import StatsBandSection from "@/components/public/sections/StatsBandSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { proofStats, publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function HomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <HeroSection />
      <StatsBandSection stats={proofStats} />
      <CategoryShowcaseSection />
      <HomeHowItWorksSection />
      <FeatureCardsSection />
      <ComparisonShowcaseSection />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Sẵn sàng biến ý tưởng AI thành một dự án được quản lý bài bản?"
        description="Tạo tài khoản khách hàng hoặc chuyên gia và bắt đầu sử dụng quy trình của nền tảng."
        actionLabel="Tạo tài khoản để bắt đầu"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default HomePage;
