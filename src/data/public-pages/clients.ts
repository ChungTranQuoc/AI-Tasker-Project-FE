import { Bot, Briefcase, ChartColumn, FileText, MessageSquare, Workflow } from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const clientFeatures = [
  {
    title: "Yêu cầu rõ ràng",
    description: "Mô tả mục tiêu, ngân sách, thời gian và kết quả mong đợi.",
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem ví dụ",
    icon: FileText,
  },
  {
    title: "Đề xuất từ chuyên gia",
    description: "So sánh phương án từ các chuyên gia AI trước khi lựa chọn.",
    href: ROUTES.EXPERTS_PUBLIC_PAGE,
    action: "Khám phá chuyên gia",
    icon: Briefcase,
  },
  {
    title: "Trao đổi dự án",
    description: "Dễ dàng theo dõi các cập nhật và cột mốc.",
    href: ROUTES.ABOUT_PAGE,
    action: "Tìm hiểu thêm",
    icon: MessageSquare,
  },
];

export const clientSteps = [
  { title: "Đăng dự án", description: "Chia sẻ bài toán AI và bối cảnh kinh doanh." },
  { title: "Xem xét đề xuất", description: "So sánh hồ sơ chuyên gia, chi phí và thời gian thực hiện." },
  { title: "Quản lý bàn giao", description: "Theo dõi các cột mốc cho đến khi bàn giao cuối cùng." },
];

export const clientUseCases = [
  {
    title: "Triển khai chatbot",
    description: "Xây dựng công cụ hỗ trợ khách hàng hoặc trợ lý nội bộ.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Khám phá dịch vụ",
    icon: Bot,
  },
  {
    title: "Phân tích dữ liệu kinh doanh",
    description: "Dùng AI để tìm kiếm thông tin chuyên sâu và xu hướng nhanh hơn.",
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem dự án",
    icon: ChartColumn,
  },
  {
    title: "Tự động hóa vận hành",
    description: "Giảm công việc lặp lại trong đội ngũ của bạn.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Xem giải pháp tự động hóa",
    icon: Workflow,
  },
];
