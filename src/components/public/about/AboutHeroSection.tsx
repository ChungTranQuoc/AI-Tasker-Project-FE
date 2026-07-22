import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function AboutHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Giới thiệu AITasker"
      title="Cách tốt hơn để mua và bàn giao sản phẩm AI"
      description="AITasker kết nối khách hàng cần giải pháp AI thực tế với chuyên gia có thể xác định phạm vi, xây dựng, quản lý và bàn giao chuyên nghiệp."
      primaryAction={{ label: "Tạo tài khoản để tham gia", href: registerPath }}
      secondaryAction={{ label: "Đăng nhập để tiếp tục", href: loginPath }}
      imageUrl={publicHeroImages.about}
      imageAlt="Cộng tác trên AITasker"
      stats={[
        { value: "AI", label: "Chợ dịch vụ chuyên biệt" },
        { value: "2", label: "Vai trò khách hàng và chuyên gia" },
        { value: "Tin cậy", label: "Nền tảng ưu tiên quy trình" },
      ]}
      previewTitle="Sứ mệnh nền tảng"
      previewItems={["Yêu cầu rõ ràng", "Hồ sơ đã xác minh", "Không gian làm việc dự án", "Bàn giao an toàn hơn"]}
    />
  );
}

export default AboutHeroSection;
