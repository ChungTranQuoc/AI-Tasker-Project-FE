import {
  FileText,
  FolderOpen,
  LayoutDashboard,
  MessageSquare,
  Newspaper,
  ReceiptText,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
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
  {
    title: "Dashboard",
    url: clientPath(ROUTES.DASHBOARD_PAGE),
    icon: LayoutDashboard,
  },
  { title: "Browse Jobs", url: clientPath("client-Browse-Jobs"),icon: Search },
  { title: "AI Services", url: clientPath(ROUTES.AISERVICES), icon: Store },
  { title: "My Services", url: clientPath(ROUTES.MYAISERVICES), icon: Sparkles },
  {
    title: "My Job Posts",
    url: clientPath(ROUTES.CLIENTMYJOBPOST),
    icon: Newspaper,
  },
  {
    title: "Invitations",
    url: clientPath(ROUTES.CLIENTINVITATIONS),
    icon: FileText,
  },
  { title: "Projects", url: clientPath(ROUTES.PROJECTS_DASHBOARD), icon: FolderOpen },
  { title: "Invoices", url: clientPath(ROUTES.INVOICES), icon: ReceiptText },
  { title: "Messages", url: clientPath("messages"), icon: MessageSquare },
  { title: "Wallet", url: clientPath("wallet"), icon: Wallet },
];

export const expertNavigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    url: expertPath(ROUTES.DASHBOARD_PAGE),
    icon: LayoutDashboard,
  },
  // { title: "Profile", url: expertPath(ROUTES.PROFILE_PAGE), icon: User },
  { title: "Browse Jobs", url: expertPath("expert-Browse-Jobs"), icon: Search },
  { title: "AI Services", url: expertPath(ROUTES.AISERVICES), icon: Store },
  {
    title: "My AI Services",
    url: expertPath(ROUTES.MYAISERVICES),
    icon: Sparkles,
  },
  { title: "Projects", url: expertPath(ROUTES.PROJECTS_DASHBOARD), icon: FolderOpen },
  {
    title: "Invitations",
    url: expertPath(ROUTES.EXPERTINVITATIONS),
    icon: FileText,
  },
  { title: "Messages", url: expertPath("messages"), icon: MessageSquare },
  { title: "Wallet", url: expertPath("wallet"), icon: Wallet },
];

export const adminNavigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    url: adminPath(ROUTES.ADMIN_DASHBOARD),
    icon: LayoutDashboard,

  },{
    title: "Expert Verifications",
    url: adminPath(ROUTES.ADMIN_EXPERT_VERIFICATIONS),
    icon: ShieldCheck,
  },{
    title: "Withdrawal Requests",
    url: adminPath(ROUTES.ADMIN_WITHDRAWAL_REQUESTS),
    icon: ReceiptText,
  },
];

