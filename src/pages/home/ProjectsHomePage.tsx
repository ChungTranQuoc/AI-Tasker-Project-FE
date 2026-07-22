import CTASection from "@/components/public/common/CTASection";
import ProjectsHeroSection from "@/components/public/projects/ProjectsHeroSection";
import ProjectsListSection from "@/components/public/projects/ProjectsListSection";
import ProjectsWorkflowSection from "@/components/public/projects/ProjectsWorkflowSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import StatsBandSection from "@/components/public/sections/StatsBandSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { proofStats } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function ProjectsHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <ProjectsHeroSection />
      <StatsBandSection stats={proofStats} />
      <ProjectsListSection />
      <ProjectsWorkflowSection />
      <ComparisonShowcaseSection
        title="Dự án luôn giữ đầy đủ bối cảnh sau khi kết nối"
        description="Cam kết rất đơn giản: yêu cầu, phương án chuyên gia, trạng thái thanh toán, trao đổi và tệp luôn được quản lý cùng nhau."
      />
      <TestimonialsSection />
      <CTASection
        title="Bạn có quy trình AI cần triển khai?"
        description="Bắt đầu dự án và dùng quy trình nền tảng để quản lý phạm vi, cột mốc và bàn giao."
        actionLabel="Tạo tài khoản để bắt đầu"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default ProjectsHomePage;
