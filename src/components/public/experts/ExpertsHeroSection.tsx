import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ExpertsHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Dành cho chuyên gia"
      title="Biến kỹ năng AI thành dịch vụ sẵn sàng cho dự án"
      description="Xây dựng hồ sơ chuyên gia nổi bật, đóng gói dịch vụ AI, nhận lời mời và quản lý công việc khách hàng theo cột mốc."
      primaryAction={{ label: "Tạo tài khoản chuyên gia", href: registerPath }}
      secondaryAction={{ label: "Đăng nhập để tiếp tục", href: loginPath }}
      imageUrl={publicHeroImages.experts}
      imageAlt="Các chuyên gia AI đang triển khai dự án"
      stats={[
        { value: "Hồ sơ", label: "Kỹ năng và năng lực" },
        { value: "Dịch vụ", label: "Dịch vụ được đóng gói" },
        { value: "Dự án", label: "Không gian bàn giao" },
      ]}
      previewTitle="Không gian làm việc của chuyên gia"
      previewItems={["Tạo hồ sơ", "Đăng dịch vụ", "Nhận lời mời", "Bàn giao theo cột mốc"]}
    />
  );
}

export default ExpertsHeroSection;
