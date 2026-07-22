import { useQuery } from "@tanstack/react-query";
import { HelpCircle, Plus } from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";

import AppLogo from "@/components/AppLogo";
import {
  adminNavigationItems,
  clientNavigationItems,
  expertNavigationItems,
} from "@/components/navigation/navigationItems";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useSidebarUnreadNotifications } from "@/hooks/useNotificationReads";
import type { User } from "@/models/user";
import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";
import { conversationApi } from "@/services/conversationApi";
import { isExpertVerified } from "@/utils/expertProfile";

type DashboardSidebarProps = {
  role: User["role"];
};

const formatBadge = (count: number) => {
  if (count <= 0) return null;
  if (count > 99) return "99+";
  return String(count);
};

function DashboardSidebar({ role }: DashboardSidebarProps) {
  const { pathname } = useLocation();
  const userId = useSelector(
    (state: RootState) => state.currentUser?.userId ?? null,
  );
  const expertProfile = useSelector(
    (state: RootState) => state.currentUser?.expertProfile ?? null,
  );
  const expertBlocked = role === "EXPERT" && !isExpertVerified(expertProfile);
  const baseNavigationItems =
    role === "ADMIN"
      ? adminNavigationItems
      : role === "CLIENT"
        ? clientNavigationItems
        : expertNavigationItems;
  const navigationItems = expertBlocked
    ? baseNavigationItems.filter((item) =>
        ["Xác minh", "Trung tâm đánh giá", "Hồ sơ"].includes(item.title),
      )
    : baseNavigationItems;
  const actionUrl =
    role === "CLIENT"
      ? `${ROUTES.CLIENT_PAGE}/${ROUTES.CREATEJOBPOST}`
      : role === "EXPERT"
        ? expertBlocked
          ? null
          : `${ROUTES.EXPERT_PAGE}/${ROUTES.CREATEAISERVICE}`
        : null;
  const actionLabel = role === "CLIENT" ? "Đăng dự án" : "Tạo dịch vụ";

  const conversationsQuery = useQuery({
    queryKey: ["conversations"],
    queryFn: conversationApi.getMyConversations,
    enabled: role !== "ADMIN" && !expertBlocked,
  });
  const unreadNotificationsQuery = useSidebarUnreadNotifications(
    Boolean(userId) && !expertBlocked,
  );

  const unreadMessageCount =
    conversationsQuery.data?.reduce(
      (sum, conversation) => sum + (conversation.unreadCount ?? 0),
      0,
    ) ?? 0;
  const unreadNotifications = unreadNotificationsQuery.data ?? [];
  const countUnreadByReference = (...referenceTypes: string[]) => {
    const referenceTypeSet = new Set(referenceTypes);

    return unreadNotifications.filter((notification) =>
      referenceTypeSet.has(notification.referenceType),
    ).length;
  };
  const unreadDisputeNotificationCount = unreadNotifications.filter(
    (notification) => notification.referenceType === "DISPUTE",
  ).length;
  const unreadProjectNotificationCount = countUnreadByReference(
    "PROJECT",
    "ESCROW",
    "DELIVERABLE",
  );
  const unreadInvitationNotificationCount =
    countUnreadByReference("INVITATION");
  const unreadJobPostNotificationCount = countUnreadByReference("APPLICATION");
  const unreadWithdrawalNotificationCount = unreadNotifications.filter(
    (notification) => notification.referenceType === "WITHDRAW",
  ).length;
  const unreadAIServiceNotificationCount = unreadNotifications.filter(
    (notification) => notification.referenceType === "EXPERT_SERVICE",
  ).length;
  const unreadExpertVerificationNotificationCount = unreadNotifications.filter(
    (notification) =>
      notification.referenceType === "NONE" &&
      notification.notificationType === "SYSTEM",
  ).length;

  const getRawBadgeCount = (title: string) => {
    if (role === "ADMIN") {
      if (title === "Tranh chấp") return unreadDisputeNotificationCount;
      if (title === "Yêu cầu rút tiền") {
        return unreadWithdrawalNotificationCount;
      }
      if (title === "Xét duyệt dịch vụ AI") return unreadAIServiceNotificationCount;
      if (title === "Xác minh chuyên gia") {
        return unreadExpertVerificationNotificationCount;
      }

      return 0;
    }
    if (title === "Tin nhắn") return unreadMessageCount;
    if (title === "Dự án") return unreadProjectNotificationCount;
    if (title === "Báo cáo trạng thái") {
      return unreadDisputeNotificationCount;
    }
    if (title === "Bài đăng dự án của tôi") return unreadJobPostNotificationCount;
    if (title === "Lời mời") return unreadInvitationNotificationCount;

    return 0;
  };

  const getBadgeCount = (title: string) => {
    return getRawBadgeCount(title);
  };

  return (
    <TooltipProvider>
      <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
        <SidebarHeader
          className="
            px-4 py-5
            group-data-[collapsible=icon]:h-16
            group-data-[collapsible=icon]:items-center
            group-data-[collapsible=icon]:justify-center
            group-data-[collapsible=icon]:px-2
            group-data-[collapsible=icon]:py-3
          "
        >
          <AppLogo
            className="
              text-sidebar-foreground
              group-data-[collapsible=icon]:justify-center
              group-data-[collapsible=icon]:gap-0
            "
            iconClassName="
              h-10 w-14
            "
            textClassName="
              text-2xl font-extrabold
              group-data-[collapsible=icon]:hidden
            "
          />
        </SidebarHeader>

        <SidebarContent className="px-2">
          <SidebarGroup className="px-0">
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {navigationItems.map((item) => {
                  const isActive =
                    pathname === item.url ||
                    pathname.startsWith(`${item.url}/`);
                  const badge = formatBadge(getBadgeCount(item.title));

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        className="
                          h-11 rounded-md px-3 pr-10 text-sm font-semibold text-sidebar-foreground/90
                          hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                          data-[active=true]:bg-sidebar-primary data-[active=true]:font-bold data-[active=true]:text-sidebar-primary-foreground
                          group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:h-10
                          group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:justify-center
                          group-data-[collapsible=icon]:p-0 [&_svg]:size-4
                          group-data-[collapsible=icon]:[&_svg]:size-5
                        "
                      >
                        <NavLink
                          to={item.url}
                        >
                          <item.icon />
                          <span className="group-data-[collapsible=icon]:hidden">
                            {item.title}
                          </span>
                        </NavLink>
                      </SidebarMenuButton>
                      {badge ? (
                        <span
                          aria-label={`${badge} unread`}
                          className="
                            pointer-events-none absolute right-2 top-1/2 z-20 flex h-5 min-w-5
                            -translate-y-1/2 items-center justify-center rounded-full bg-error px-1.5
                            text-[11px] font-bold leading-none text-white shadow-sm ring-2 ring-sidebar
                            group-data-[collapsible=icon]:right-0 group-data-[collapsible=icon]:top-1
                            group-data-[collapsible=icon]:h-4 group-data-[collapsible=icon]:min-w-4
                            group-data-[collapsible=icon]:px-1 group-data-[collapsible=icon]:text-[9px]
                          "
                        >
                          {badge}
                        </span>
                      ) : null}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter
          className="
            gap-2 p-3
            group-data-[collapsible=icon]:items-center
            group-data-[collapsible=icon]:px-2
            group-data-[collapsible=icon]:py-3
          "
        >
          {actionUrl ? (
            <Button
              asChild
              className="
                h-11 w-full rounded-md p-0 font-bold shadow-[0_12px_24px_rgb(255_138_0/0.24)] transition-transform duration-200
                hover:scale-[1.02] active:scale-[0.98]
                group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10
                group-data-[collapsible=icon]:p-0
              "
            >
              <NavLink
                to={actionUrl}
                className="
                  flex size-full items-center justify-center gap-2 px-3
                  group-data-[collapsible=icon]:px-0
                "
              >
                <Plus className="size-4 group-data-[collapsible=icon]:size-5" />
                <span className="group-data-[collapsible=icon]:hidden">
                  {actionLabel}
                </span>
              </NavLink>
            </Button>
          ) : null}

          <Button
            type="button"
            variant="ghost"
            className="
              h-11 w-full justify-start gap-2 rounded-md px-3 text-sidebar-foreground/75
              hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
              group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10
              group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0
            "
          >
            <HelpCircle className="size-4 group-data-[collapsible=icon]:size-5" />
            <span className="group-data-[collapsible=icon]:hidden">
              Trung tâm trợ giúp
            </span>
          </Button>
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>
    </TooltipProvider>
  );
}

export default DashboardSidebar;
