import { BadgeCheck, Bot, Briefcase, ChartColumn, Sparkles, Workflow } from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const expertCategories = [
  {
    title: "Chuyên gia tự động hóa AI",
    description: "Xây dựng hệ thống quy trình và công cụ nội bộ.",
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem dự án",
    icon: Workflow,
  },
  {
    title: "Nhà phát triển chatbot",
    description: "Xây dựng trợ lý phục vụ hỗ trợ và vận hành.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Khám phá dịch vụ",
    icon: Bot,
  },
  {
    title: "Chuyên gia AI dữ liệu",
    description: "Thiết kế quy trình phân tích và dự báo.",
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem ví dụ",
    icon: ChartColumn,
  },
];

export const expertFeatures = [
  {
    title: "Thể hiện kỹ năng",
    description: "Giới thiệu công cụ AI, kinh nghiệm và hồ sơ năng lực của bạn.",
    href: ROUTES.ABOUT_PAGE,
    action: "Tìm hiểu thêm",
    icon: BadgeCheck,
  },
  {
    title: "Tìm việc",
    description: "Nhận lời mời dự án và cơ hội gửi đề xuất.",
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem dự án",
    icon: Briefcase,
  },
  {
    title: "Tạo dịch vụ",
    description: "Đóng gói kỹ năng AI thành các dịch vụ rõ ràng.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Khám phá dịch vụ",
    icon: Sparkles,
  },
];

export const expertSteps = [
  { title: "Tạo hồ sơ", description: "Thêm kỹ năng, kinh nghiệm, giới thiệu và hồ sơ năng lực." },
  { title: "Cung cấp dịch vụ", description: "Mô tả các giải pháp AI bạn có thể cung cấp." },
  { title: "Làm việc với khách hàng", description: "Quản lý dự án, cột mốc và thu nhập." },
];
