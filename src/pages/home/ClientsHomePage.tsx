import CTASection from "@/components/public/common/CTASection";
import ClientsFeaturesSection from "@/components/public/clients/ClientsFeaturesSection";
import ClientsHeroSection from "@/components/public/clients/ClientsHeroSection";
import ClientsProcessSection from "@/components/public/clients/ClientsProcessSection";
import ClientsUseCasesSection from "@/components/public/clients/ClientsUseCasesSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function ClientsHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <ClientsHeroSection />
      <ClientsFeaturesSection />
      <ClientsProcessSection />
      <ClientsUseCasesSection />
      <ComparisonShowcaseSection
        title="Công việc của khách hàng an tâm hơn khi phạm vi được minh bạch"
        description="Khách hàng cần nắm rõ phương án, chi phí và các bước bàn giao trước khi lựa chọn chuyên gia."
      />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Đăng dự án AI với yêu cầu rõ ràng hơn"
        description="Bắt đầu từ quy trình khách hàng và mời chuyên gia vào không gian dự án có cấu trúc."
        actionLabel="Tạo tài khoản khách hàng"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default ClientsHomePage;
