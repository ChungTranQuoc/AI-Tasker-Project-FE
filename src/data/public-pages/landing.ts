import {
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  ChartColumn,
  FileSearch,
  FileText,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { ROUTES } from "@/models/routePath";

export type LandingLink = {
  label: string;
  href: string;
  icon?: LucideIcon;
};

export type LandingStat = {
  value: string;
  label: string;
};

export const publicCategoryLinks: LandingLink[] = [
  { label: "Chatbot AI", href: ROUTES.MARKETPLACE_PAGE, icon: Bot },
  { label: "Tự động hóa", href: ROUTES.MARKETPLACE_PAGE, icon: Workflow },
  { label: "Phân tích dữ liệu", href: ROUTES.PROJECTS_PAGE, icon: ChartColumn },
  { label: "Hệ thống prompt", href: ROUTES.EXPERTS_PUBLIC_PAGE, icon: Sparkles },
  { label: "Quy trình OCR", href: ROUTES.PROJECTS_PAGE, icon: FileSearch },
  { label: "Tư vấn AI", href: ROUTES.CLIENTS_PUBLIC_PAGE, icon: BriefcaseBusiness },
];

export const homePopularTasks: LandingLink[] = [
  { label: "Chatbot khách hàng", href: ROUTES.MARKETPLACE_PAGE },
  { label: "OCR hóa đơn", href: ROUTES.PROJECTS_PAGE },
  { label: "Dự báo doanh số", href: ROUTES.PROJECTS_PAGE },
  { label: "Bot quy trình", href: ROUTES.MARKETPLACE_PAGE },
  { label: "Bảng dữ liệu", href: ROUTES.MARKETPLACE_PAGE },
];

export const homeStats: LandingStat[] = [
  { value: "3+", label: "Đề xuất từ chuyên gia" },
  { value: "24h", label: "Mục tiêu phản hồi đầu tiên" },
  { value: "Ký quỹ", label: "Bảo vệ theo cột mốc" },
];

export const proofStats: LandingStat[] = [
  { value: "2 vai trò", label: "Quy trình khách hàng và chuyên gia" },
  { value: "6 trang", label: "Kênh khám phá công khai" },
  { value: "1 nơi", label: "Yêu cầu, trao đổi, tệp và thanh toán" },
];

export const homeSteps = [
  {
    title: "Mô tả kết quả AI",
    description:
      "Biến ý tưởng ban đầu thành yêu cầu rõ ràng về phạm vi, ngân sách, thời gian và kết quả mong đợi.",
    icon: FileText,
    meta: "Yêu cầu",
  },
  {
    title: "So sánh phương án của chuyên gia",
    description:
      "Đánh giá chất lượng đề xuất, kỹ năng, cách bàn giao và chi phí trước khi chọn chuyên gia.",
    icon: BadgeCheck,
    meta: "Kết nối",
  },
  {
    title: "Bàn giao theo cột mốc",
    description:
      "Quản lý công việc, tin nhắn, thanh toán, hóa đơn và tệp bàn giao theo từng dự án.",
    icon: ShieldCheck,
    meta: "Triển khai",
  },
];

export const oldWayItems = [
  "Đăng yêu cầu mơ hồ rồi chờ tin nhắn",
  "Chủ yếu lựa chọn dựa trên lời giới thiệu và thông tin hồ sơ",
  "Mất bối cảnh giữa trao đổi, tệp và thanh toán",
  "Xử lý chỉnh sửa mà không có góc nhìn cột mốc rõ ràng",
];

export const newWayItems = [
  "Bắt đầu từ yêu cầu và danh mục sẵn sàng cho AI",
  "So sánh chuyên gia theo phạm vi, chi phí và phương án",
  "Sử dụng không gian dự án, ký quỹ, hóa đơn và tệp",
  "Theo dõi các bước bàn giao từ đề xuất đến hoàn tất",
];

export const trustHighlights = [
  {
    title: "Xác thực trước khi triển khai",
    description:
      "Khách hàng có thể so sánh các phương án rõ ràng trước khi bắt đầu quy trình dự án.",
    icon: Search,
  },
  {
    title: "An tâm thanh toán",
    description:
      "Ký quỹ và hóa đơn giúp trạng thái thanh toán dễ hiểu hơn.",
    icon: ShieldCheck,
  },
  {
    title: "Bàn giao chuyên biệt cho AI",
    description:
      "Nền tảng được thiết kế cho dịch vụ AI, không phải công việc tự do nói chung.",
    icon: Zap,
  },
  {
    title: "Trao đổi luôn đúng trọng tâm",
    description:
      "Trao đổi và sản phẩm bàn giao giúp duy trì đầy đủ bối cảnh công việc.",
    icon: MessageSquareText,
  },
];

export const testimonials = [
  {
    quote:
      "Tôi có thể mô tả bài toán tự động hóa, so sánh các đề xuất và quản lý toàn bộ quá trình bàn giao tại một nơi.",
    name: "Mina Tran",
    role: "Trưởng bộ phận vận hành",
    task: "Tự động hóa quy trình",
  },
  {
    quote:
      "Quy trình dự án giúp thể hiện phạm vi, các cột mốc và những gì khách hàng sẽ nhận được dễ dàng hơn.",
    name: "Duy Nguyen",
    role: "Chuyên gia tự động hóa AI",
    task: "Bàn giao của chuyên gia",
  },
  {
    quote:
      "Chợ dịch vụ có trọng tâm rõ ràng. Việc tìm công việc AI dễ dàng hơn so với một bảng việc làm tự do thông thường.",
    name: "Sarah Le",
    role: "Nhà sáng lập startup",
    task: "Chatbot AI",
  },
];

export const publicFaqs = [
  {
    question: "Nền tảng này có giống chợ việc làm tự do thông thường không?",
    answer:
      "Không. AITasker được thiết kế xoay quanh dịch vụ AI, yêu cầu dự án rõ ràng, đề xuất chuyên gia, cột mốc, hóa đơn và tệp bàn giao.",
  },
  {
    question: "Khách hàng có thể tham khảo ý tưởng trước khi đăng dự án không?",
    answer:
      "Có. Chợ dịch vụ và trang dự án giúp khách hàng hiểu các ứng dụng AI phổ biến trước khi tạo yêu cầu.",
  },
  {
    question: "Chuyên gia có thể cung cấp các gói dịch vụ AI không?",
    answer:
      "Có. Chuyên gia có thể xây dựng hồ sơ, đăng dịch vụ AI, nhận lời mời và quản lý công việc dự án từ bảng điều khiển.",
  },
];

