import { HelpCircle, Plus } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import AppLogo from "@/components/AppLogo";
import {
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
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { User } from "@/models/user";
import { ROUTES } from "@/models/routePath";

type DashboardSidebarProps = {
  role: User["role"];
};

function DashboardSidebar({ role }: DashboardSidebarProps) {
  const { pathname } = useLocation(); // lấy ra url mà user chọn

  const navigationItems =
    role === "CLIENT" ? clientNavigationItems : expertNavigationItems;

  const dashboardLabel =
    role === "CLIENT" ? "Client Dashboard" : "Expert Dashboard";

  const actionUrl =
    role === "CLIENT"
      ? `${ROUTES.CLIENT_PAGE}/${ROUTES.CREATEJOBPOST}`
      : `${ROUTES.EXPERT_PAGE}/${ROUTES.CREATEAISERVICE}`;

  const actionLabel = role === "CLIENT" ? "Post a Job" : "Create Service";

  return (
    <TooltipProvider>
      <Sidebar collapsible="icon" className="border-r border-border bg-sidebar">
        {/* HEADER */}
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
              size-8
              group-data-[collapsible=icon]:size-7
            "
            textClassName="
              text-xl font-bold
              group-data-[collapsible=icon]:hidden
            "
          />

          <SidebarGroupLabel
            className="
              mt-1 px-0 text-xs text-muted-foreground
              group-data-[collapsible=icon]:hidden
            "
          >
            {dashboardLabel}
          </SidebarGroupLabel>
        </SidebarHeader>

        {/* MENU */}
        <SidebarContent className="px-2">
          <SidebarGroup className="px-0">
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {navigationItems.map((item) => {
                  const isActive = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        className="
    h-11 rounded-lg px-3
    text-sm font-semibold
    text-sidebar-foreground

    hover:bg-zinc-200
    hover:text-zinc-950

    data-[active=true]:bg-gray-600
    data-[active=true]:text-white
    data-[active=true]:font-semibold

    group-data-[collapsible=icon]:mx-auto
    group-data-[collapsible=icon]:h-10
    group-data-[collapsible=icon]:w-10
    group-data-[collapsible=icon]:justify-center
    group-data-[collapsible=icon]:p-0

    [&_svg]:size-4
    group-data-[collapsible=icon]:[&_svg]:size-5
  "
                      >
                        <NavLink to={item.url}>
                          <item.icon />
                          <span className="group-data-[collapsible=icon]:hidden">
                            {item.title}
                          </span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        {/* FOOTER */}
        <SidebarFooter
          className="
            gap-2 p-3
            group-data-[collapsible=icon]:items-center
            group-data-[collapsible=icon]:px-2
            group-data-[collapsible=icon]:py-3
          "
        >
          <Button
            asChild
            className="
              h-11 w-full rounded-lg p-0
              transition-transform duration-200
              hover:scale-[1.02]
              active:scale-[0.98]

              group-data-[collapsible=icon]:h-10
              group-data-[collapsible=icon]:w-10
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

          <Button
            type="button"
            variant="ghost"
            className="
              h-11 w-full justify-start gap-2 rounded-lg px-3
              text-muted-foreground

              group-data-[collapsible=icon]:h-10
              group-data-[collapsible=icon]:w-10
              group-data-[collapsible=icon]:justify-center
              group-data-[collapsible=icon]:p-0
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
