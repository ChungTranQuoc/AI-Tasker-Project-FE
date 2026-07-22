import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function PricingHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Định giá"
      title="Điều khoản dự án minh bạch trước khi bắt đầu"
      description="AITasker giúp khách hàng và chuyên gia nắm rõ phạm vi, cột mốc, trạng thái thanh toán, chi tiết hóa đơn và kỳ vọng bàn giao."
      primaryAction={{ label: "Tạo tài khoản để bắt đầu", href: registerPath }}
      secondaryAction={{ label: "Đăng nhập để tiếp tục", href: loginPath }}
      imageUrl={publicHeroImages.pricing}
      imageAlt="Quy trình dự án AI minh bạch"
      stats={[
        { value: "0", label: "Không có phí đăng ký ẩn" },
        { value: "Ký quỹ", label: "Thanh toán minh bạch" },
        { value: "Hóa đơn", label: "Hộp thoại dùng lại" },
      ]}
      previewTitle="Minh bạch chi phí"
      previewItems={["Phạm vi rõ ràng", "Thanh toán cột mốc", "Lịch sử hóa đơn", "Hỗ trợ tranh chấp"]}
    />
  );
}

export default PricingHeroSection;
