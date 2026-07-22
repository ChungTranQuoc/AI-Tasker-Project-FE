import {
  BadgeCheck,
  ChartColumn,
  CreditCard,
  FileArchive,
  FileText,
  Handshake,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const projectExamples = [
  {
    title: "Chatbot hỗ trợ khách hàng",
    description: "Chatbot trả lời câu hỏi thường gặp và chuyển vấn đề phức tạp cho nhân viên.",
    category: "Chatbot",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "Tạo dự án tương tự",
    icon: MessageSquare,
  },
  {
    title: "Quy trình OCR tài liệu",
    description: "Trích xuất dữ liệu có cấu trúc từ hóa đơn, biểu mẫu và tài liệu đã tải lên.",
    category: "OCR",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "Lập kế hoạch dự án",
    icon: FileText,
  },
  {
    title: "Mô hình dự báo doanh số",
    description: "Dùng dữ liệu bán hàng lịch sử để dự báo nhu cầu và hỗ trợ lập kế hoạch.",
    category: "Phân tích",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "Xem quy trình",
    icon: ChartColumn,
  },
];

export const projectWorkflowSteps = [
  {
    title: "Đăng yêu cầu dự án",
    description:
      "Khách hàng mô tả mục tiêu, ngân sách, thời gian, kỹ năng cần thiết và kết quả mong đợi để chuyên gia hiểu rõ công việc.",
    icon: FileText,
  },
  {
    title: "Mời hoặc tiếp nhận chuyên gia",
    description:
      "Khách hàng có thể mời chuyên gia phù hợp; chuyên gia có thể xem dự án và gửi đề xuất phù hợp với kỹ năng AI của mình.",
    icon: UserPlus,
  },
  {
    title: "So sánh đề xuất",
    description:
      "Đánh giá từng đề xuất theo phạm vi, chi phí, thời gian và hồ sơ chuyên gia trước khi lựa chọn.",
    icon: BadgeCheck,
  },
  {
    title: "Làm việc và trao đổi tại một nơi",
    description:
      "Sau khi kết nối, hai bên có thể trao đổi chi tiết, lưu giữ bối cảnh dự án và theo dõi tiến độ mà không thất lạc thông tin.",
    icon: MessageSquare,
  },
  {
    title: "Thanh toán theo cột mốc rõ ràng",
    description:
      "Quy trình dự án hỗ trợ theo dõi thanh toán để khách hàng và chuyên gia biết khoản nào đã trả và khoản nào đang chờ.",
    icon: CreditCard,
  },
  {
    title: "Bàn giao tệp và mã nguồn",
    description:
      "Tài liệu cuối cùng, tệp nguồn và ghi chú bàn giao được sắp xếp theo dự án sau khi hoàn tất công việc.",
    icon: FileArchive,
  },
];

export const projectTrustPoints = [
  {
    title: "Phạm vi rõ ràng trước khi bắt đầu",
    description:
      "Bài đăng dự án thể hiện kỳ vọng từ sớm, giúp giảm hiểu nhầm giữa khách hàng và chuyên gia.",
    icon: ShieldCheck,
  },
  {
    title: "Kết nối công bằng cho hai bên",
    description:
      "Khách hàng chọn chuyên gia dựa trên đề xuất, còn chuyên gia quyết định dự án phù hợp với kỹ năng và thời gian của mình.",
    icon: Handshake,
  },
  {
    title: "Được xây dựng để cung cấp dịch vụ AI",
    description:
      "Quy trình kết nối dịch vụ AI, bài đăng dự án, trao đổi, tệp và thanh toán thành một trải nghiệm nhất quán.",
    icon: Sparkles,
  },
];
