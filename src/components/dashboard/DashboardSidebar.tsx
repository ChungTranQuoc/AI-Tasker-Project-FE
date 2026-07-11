import { useQuery } from "@tanstack/react-query";
import { HelpCircle, Plus } from "lucide-react";
import { useEffect, useState } from "react";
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
import { myProjectsQueryKey } from "@/hooks/useMyProjects";
import {
  getUnseenApplicationCount,
  JOB_POST_APPLICATION_SEEN_EVENT,
} from "@/lib/jobPostApplicationSeen";
import type { User } from "@/models/user";
import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";
import { conversationApi } from "@/services/conversationApi";
import { invitationApi } from "@/services/invitationApi";
import { myJobPostApi } from "@/services/myJobPostApi";
import { projectApi } from "@/services/projectApi";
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
  const [, setSeenVersion] = useState(0);
  const expertBlocked = role === "EXPERT" && !isExpertVerified(expertProfile);
  const baseNavigationItems =
    role === "ADMIN"
      ? adminNavigationItems
      : role === "CLIENT"
        ? clientNavigationItems
        : expertNavigationItems;
  const navigationItems = expertBlocked
    ? baseNavigationItems.filter((item) =>
        ["Verification", "Review Center", "Profile"].includes(item.title),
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
  const actionLabel = role === "CLIENT" ? "Post a Job" : "Create Service";

  const invitationsQuery = useQuery({
    queryKey:
      role === "CLIENT"
        ? ["client-invitations", "my", "sidebar"]
        : ["expert-invitations", "my", "sidebar"],
    queryFn:
      role === "CLIENT"
        ? invitationApi.getMyClientInvitations
        : invitationApi.getMyExpertInvitations,
    enabled: role !== "ADMIN" && !expertBlocked,
    staleTime: 0,
    refetchOnMount: "always",
  });
  const conversationsQuery = useQuery({
    queryKey: ["conversations"],
    queryFn: conversationApi.getMyConversations,
    enabled: role !== "ADMIN" && !expertBlocked,
  });
  const projectsQuery = useQuery({
    queryKey: [...myProjectsQueryKey, ""],
    queryFn: () => projectApi.getMyProjects(""),
    enabled: role !== "ADMIN" && !expertBlocked,
  });
  const myJobPostsQuery = useQuery({
    queryKey: ["my-job-posts"],
    queryFn: myJobPostApi.getMyJobPosts,
    enabled: role === "CLIENT",
  });

  const unreadMessageCount =
    conversationsQuery.data?.reduce(
      (sum, conversation) => sum + (conversation.unreadCount ?? 0),
      0,
    ) ?? 0;
  const activeProjectCount =
    projectsQuery.data?.filter((project) =>
      ["ACTIVE", "WAITING_ESCROW", "WAITING_EXPERT_ACCEPT"].includes(
        String(project.workflowStatus ?? project.projectStatus ?? ""),
      ),
    ).length ?? 0;
  const jobApplicationCount =
    myJobPostsQuery.data?.reduce(
      (sum, jobPost) =>
        sum +
        getUnseenApplicationCount(
          userId,
          jobPost.jobPostId,
          jobPost.applicationCount ?? 0,
        ),
      0,
    ) ?? 0;
  const invitationBadgeCount =
    invitationsQuery.data?.filter((invitation) =>
      role === "EXPERT"
        ? invitation.invitationStatus === "PENDING"
        : ["PENDING", "ACCEPTED"].includes(invitation.invitationStatus),
    ).length ?? 0;

  useEffect(() => {
    const handleSeenChange = () => {
      setSeenVersion((currentVersion) => currentVersion + 1);
    };

    window.addEventListener(JOB_POST_APPLICATION_SEEN_EVENT, handleSeenChange);
    window.addEventListener("storage", handleSeenChange);

    return () => {
      window.removeEventListener(
        JOB_POST_APPLICATION_SEEN_EVENT,
        handleSeenChange,
      );
      window.removeEventListener("storage", handleSeenChange);
    };
  }, []);

  const getRawBadgeCount = (title: string) => {
    if (role === "ADMIN") return 0;
    if (title === "Messages") return unreadMessageCount;
    if (title === "Projects") return activeProjectCount;
    if (title === "My Job Posts") return jobApplicationCount;
    if (title === "Invitations") return invitationBadgeCount;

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
                h-11 w-full rounded-md p-0 font-bold shadow-[0_12px_24px_rgb(11_92_255/0.24)] transition-transform duration-200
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
              Help Center
            </span>
          </Button>
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>
    </TooltipProvider>
  );
}

export default DashboardSidebar;
