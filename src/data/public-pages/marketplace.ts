import {
  Bot,
  ChartColumn,
  FileSearch,
  MessageSquareText,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const marketplaceServices = [
  {
    title: "Thiết lập chatbot AI",
    description: "Chatbot hỗ trợ khách hàng cho website và công cụ nội bộ.",
    tags: ["Chatbot", "Hỗ trợ"],
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem ví dụ",
    icon: Bot,
  },
  {
    title: "Bot trợ lý bán hàng",
    description: "Trợ lý sàng lọc khách hàng tiềm năng, trả lời câu hỏi và đặt lịch hẹn.",
    tags: ["Chatbot", "Bán hàng"],
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem chatbot",
    icon: MessageSquareText,
  },
  {
    title: "Tự động hóa quy trình",
    description: "Tự động hóa các tác vụ lặp lại bằng quy trình có AI hỗ trợ.",
    tags: ["Tự động hóa", "Vận hành"],
    href: ROUTES.PROJECTS_PAGE,
    action: "Khám phá tự động hóa",
    icon: Workflow,
  },
  {
    title: "Quy trình xử lý tài liệu",
    description: "Trích xuất, phân loại và điều phối tài liệu bằng tự động hóa AI.",
    tags: ["Tự động hóa", "Tài liệu"],
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem quy trình",
    icon: FileSearch,
  },
  {
    title: "Mô hình phân tích dữ liệu",
    description: "Chuyển dữ liệu kinh doanh thành báo cáo, dự báo và thông tin chuyên sâu.",
    tags: ["Phân tích", "Dự báo"],
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem chi tiết",
    icon: ChartColumn,
  },
  {
    title: "Bảng phân tích khách hàng",
    description: "Dùng bản tóm tắt và biểu đồ AI để hiểu hành vi người dùng nhanh hơn.",
    tags: ["Phân tích", "Bảng điều khiển"],
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem phân tích",
    icon: ChartColumn,
  },
];

export const marketplaceFeatures = [
  {
    title: "Ý tưởng đã được kiểm chứng",
    description: "Bắt đầu từ các danh mục dịch vụ AI rõ ràng.",
    href: ROUTES.ABOUT_PAGE,
    action: "Tìm hiểu thêm",
    icon: ShieldCheck,
  },
  {
    title: "Lập kế hoạch nhanh hơn",
    description: "Nắm rõ phạm vi trước khi trao đổi với chuyên gia.",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "Dành cho khách hàng",
    icon: Zap,
  },
  {
    title: "Tập trung vào AI",
    description: "Mọi tính năng đều xoay quanh công việc dự án AI.",
    href: ROUTES.EXPERTS_PUBLIC_PAGE,
    action: "Dành cho chuyên gia",
    icon: Bot,
  },
];
