import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ClientsHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Dành cho khách hàng"
      title="Thuê chuyên gia AI với kế hoạch rõ ràng hơn"
      description="Chuyển ý tưởng AI thành yêu cầu có cấu trúc, so sánh đề xuất của chuyên gia và quản lý bàn giao, thanh toán cùng tệp trong một quy trình."
      primaryAction={{ label: "Tạo tài khoản khách hàng", href: registerPath }}
      secondaryAction={{ label: "Đăng nhập để tiếp tục", href: loginPath }}
      imageUrl={publicHeroImages.clients}
      imageAlt="Khách hàng làm việc cùng chuyên gia AI"
      stats={[
        { value: "Yêu cầu", label: "Dự án ưu tiên phạm vi" },
        { value: "3+", label: "Phương án để so sánh" },
        { value: "Ký quỹ", label: "Hỗ trợ theo cột mốc" },
      ]}
      previewTitle="Quy trình của khách hàng"
      previewItems={["Đăng yêu cầu", "So sánh đề xuất", "Thanh toán cột mốc", "Phê duyệt bàn giao"]}
    />
  );
}

export default ClientsHeroSection;
