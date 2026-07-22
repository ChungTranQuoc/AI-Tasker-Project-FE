import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ProjectsHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Dự án"
      title="Xem dự án AI đi từ yêu cầu đến bàn giao"
      description="Khám phá các dự án AI phổ biến và quy trình kết nối đề xuất, trao đổi, cột mốc, thanh toán cùng tệp."
      primaryAction={{ label: "Tạo tài khoản để bắt đầu", href: registerPath }}
      secondaryAction={{ label: "Đăng nhập để tiếp tục", href: loginPath }}
      imageUrl={publicHeroImages.projects}
      imageAlt="Lập kế hoạch dự án AI"
      stats={[
        { value: "6", label: "Các giai đoạn quy trình" },
        { value: "Tệp", label: "Sản phẩm bàn giao cuối cùng" },
        { value: "Chat", label: "Bối cảnh trong dự án" },
      ]}
      previewTitle="Vòng đời dự án"
      previewItems={["Yêu cầu", "Chuyên gia phù hợp", "Cột mốc", "Tệp mã nguồn"]}
    />
  );
}

export default ProjectsHeroSection;
