import { LockKeyhole, Sparkles, Target } from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const aboutValues = [
  {
    title: "Bảo mật",
    description: "Hỗ trợ quy trình trao đổi dự án an toàn hơn.",
    href: ROUTES.PRICING_PAGE,
    action: "Xem bảng giá",
    icon: LockKeyhole,
  },
  {
    title: "Đổi mới",
    description: "Giúp các đội ngũ khám phá những ứng dụng AI thiết thực.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Khám phá dịch vụ",
    icon: Sparkles,
  },
  {
    title: "Minh bạch",
    description: "Giúp việc so sánh kỳ vọng đối với dịch vụ AI trở nên dễ dàng hơn.",
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem dự án",
    icon: Target,
  },
];

export const aboutStats = [
  { value: "AI", label: "Tập trung vào dịch vụ chuyên biệt" },
  { value: "2 vai trò", label: "Quy trình dành cho khách hàng và chuyên gia" },
  { value: "1 nơi", label: "Yêu cầu, trao đổi, hóa đơn và tệp" },
];
