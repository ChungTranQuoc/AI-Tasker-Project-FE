import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function MarketplaceHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Chợ dịch vụ"
      title="Tìm dịch vụ AI theo kết quả, không theo thuật ngữ quảng cáo"
      description="Khám phá ý tưởng dịch vụ AI sẵn sàng triển khai, so sánh nội dung cần có của từng dự án và nhanh chóng chuyển cảm hứng thành yêu cầu rõ ràng."
      primaryAction={{ label: "Tạo tài khoản để khám phá", href: registerPath }}
      secondaryAction={{ label: "Đăng nhập để tiếp tục", href: loginPath }}
      imageUrl={publicHeroImages.marketplace}
      imageAlt="Chợ dịch vụ AI"
      stats={[
        { value: "6+", label: "Nhóm dịch vụ AI" },
        { value: "Chuyên gia", label: "Danh mục sẵn sàng" },
        { value: "Nhanh", label: "Lập kế hoạch yêu cầu" },
      ]}
      previewTitle="Khám phá dịch vụ"
      previewItems={["Danh mục phù hợp", "Danh sách kiểm tra phạm vi", "Kỹ năng chuyên gia", "Yêu cầu dự án"]}
    />
  );
}

export default MarketplaceHeroSection;
