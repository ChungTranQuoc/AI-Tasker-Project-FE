import {
  CheckCircle2,
  MessageSquare,
  Network,
  Shield,
} from "lucide-react"

import { ROUTES } from "@/models/routePath"

export const homeFeatures = [
  {
    title: "Chợ chuyên gia AI",
    description: "Kết nối với các chuyên gia AI đã được xác minh và nguồn nhân lực hàng đầu.",
    href: ROUTES.EXPERT_PAGE,
    action: "Khám phá chuyên gia",
    icon: Network,
  },
  {
    title: "Bảo vệ bằng ký quỹ",
    description: "Thanh toán an toàn với cơ chế ký quỹ theo từng cột mốc.",
    href: ROUTES.ABOUT_PAGE,
    action: "Tìm hiểu thêm",
    icon: Shield,
  },
  {
    title: "Cộng tác theo thời gian thực",
    description: "Trao đổi, chia sẻ tệp và theo dõi tiến độ theo thời gian thực.",
    href: ROUTES.PROJECTS_PAGE,
    action: "Xem cách hoạt động",
    icon: MessageSquare,
  },
  {
    title: "Tự động hóa quy trình AI",
    description: "Tự động hóa công việc và mở rộng các quy trình AI của bạn.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Khám phá tự động hóa",
    icon: CheckCircle2,
  },
]
