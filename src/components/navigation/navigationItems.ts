import {
  FileText,
  FolderOpen,
  LayoutDashboard,
  FileSearch,
  History,
  ListChecks,
  MessageSquare,
  Newspaper,
  ReceiptText,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Tags,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import { NAVIGATION_ITEMS, ROUTES } from "@/models/routePath"

type NavigationItem = {
  title: string
  url: string
  icon: LucideIcon
}

export const mainNavigationItems = NAVIGATION_ITEMS

const clientPath = (page: string) => `${ROUTES.CLIENT_PAGE}/${page}`
const expertPath = (page: string) => `${ROUTES.EXPERT_PAGE}/${page}`
const adminPath = (page: string) => `${ROUTES.ADMIN_PAGE}/${page}`

export const clientNavigationItems: NavigationItem[] = [
  { title: "Bảng điều khiển", url: clientPath(ROUTES.DASHBOARD_PAGE), icon: LayoutDashboard },
  { title: "Khám phá dự án", url: clientPath("client-Browse-Jobs"),icon: Search },
  { title: "Dịch vụ AI", url: clientPath(ROUTES.AISERVICES), icon: Store },
  { title: "Dịch vụ của tôi", url: clientPath(ROUTES.MYAISERVICES), icon: Sparkles },
  {
    title: "Bài đăng dự án của tôi",
    url: clientPath(ROUTES.CLIENTMYJOBPOST),
    icon: Newspaper,
  },
  {
    title: "Lời mời",
    url: clientPath(ROUTES.CLIENTINVITATIONS),
    icon: FileText,
  },
  { title: "Dự án", url: clientPath(ROUTES.PROJECTS_DASHBOARD), icon: FolderOpen },
  { title: "Báo cáo trạng thái", url: clientPath(ROUTES.DISPUTE_REPORTS), icon: Scale },
  { title: "Hóa đơn", url: clientPath(ROUTES.INVOICES), icon: ReceiptText },
  { title: "Tin nhắn", url: clientPath("messages"), icon: MessageSquare },
  { title: "Ví", url: clientPath("wallet"), icon: Wallet },
];

export const expertNavigationItems: NavigationItem[] = [
  { title: "Bảng điều khiển", url: expertPath(ROUTES.DASHBOARD_PAGE), icon: LayoutDashboard },
  {
    title: "Xác minh",
    url: expertPath(ROUTES.EXPERT_VERIFICATION),
    icon: ShieldCheck,
  },
  { title: "Khám phá dự án", url: expertPath("expert-Browse-Jobs"), icon: Search },
  { title: "Dịch vụ AI", url: expertPath(ROUTES.AISERVICES), icon: Store },
  {
    title: "Dịch vụ AI của tôi",
    url: expertPath(ROUTES.MYAISERVICES),
    icon: Sparkles,
  },
  { title: "Trung tâm đánh giá", url: expertPath(ROUTES.REVIEW_CENTER), icon: ListChecks },
  { title: "Dự án", url: expertPath(ROUTES.PROJECTS_DASHBOARD), icon: FolderOpen },
  { title: "Báo cáo trạng thái", url: expertPath(ROUTES.DISPUTE_REPORTS), icon: Scale },
  {
    title: "Lời mời",
    url: expertPath(ROUTES.EXPERTINVITATIONS),
    icon: FileText,
  },
  { title: "Tin nhắn", url: expertPath("messages"), icon: MessageSquare },
  { title: "Ví", url: expertPath("wallet"), icon: Wallet },
];

export const adminNavigationItems: NavigationItem[] = [
  {
    title: "Bảng điều khiển",
    url: adminPath(ROUTES.ADMIN_DASHBOARD),
    icon: LayoutDashboard,

  },{
    title: "Người dùng",
    url: adminPath(ROUTES.ADMIN_USERS),
    icon: Users,
  },{
    title: "Xác minh chuyên gia",
    url: adminPath(ROUTES.ADMIN_EXPERT_VERIFICATIONS),
    icon: ShieldCheck,
  },{
    title: "Xét duyệt dịch vụ AI",
    url: adminPath(ROUTES.ADMIN_AI_SERVICE_REVIEWS),
    icon: ListChecks,
  },{
    title: "Yêu cầu rút tiền",
    url: adminPath(ROUTES.ADMIN_WITHDRAWAL_REQUESTS),
    icon: ReceiptText,
  },{
    title: "Lịch sử giao dịch",
    url: adminPath(ROUTES.ADMIN_TRANSACTIONS),
    icon: History,
  },{
    title: "Tranh chấp",
    url: adminPath(ROUTES.ADMIN_DISPUTES),
    icon: Scale,
  },{
    title: "Danh mục phân loại",
    url: adminPath(ROUTES.ADMIN_TAXONOMY),
    icon: Tags,
  },{
    title: "Kiểm duyệt nội dung",
    url: adminPath(ROUTES.ADMIN_CONTENT_MODERATION),
    icon: FileSearch,
  },
];

