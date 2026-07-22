import CTASection from "@/components/public/common/CTASection";
import ExpertsFeaturesSection from "@/components/public/experts/ExpertsFeaturesSection";
import ExpertsHeroSection from "@/components/public/experts/ExpertsHeroSection";
import ExpertsProcessSection from "@/components/public/experts/ExpertsProcessSection";
import CategoryShowcaseSection from "@/components/public/sections/CategoryShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function ExpertsHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <ExpertsHeroSection />
      <ExpertsFeaturesSection />
      <CategoryShowcaseSection
        title="Chuyên môn AI khách hàng đang tìm kiếm"
        description="Thể hiện kỹ năng theo các lĩnh vực AI quen thuộc với khách hàng: chatbot, tự động hóa, dữ liệu, OCR, hệ thống prompt và tư vấn."
      />
      <ExpertsProcessSection />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Xây dựng hồ sơ chuyên nghiệp từ kỹ năng AI của bạn"
        description="Tạo tài khoản chuyên gia và chuẩn bị các dịch vụ để khách hàng dễ hiểu, dễ so sánh."
        actionLabel="Tạo tài khoản chuyên gia"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default ExpertsHomePage;
