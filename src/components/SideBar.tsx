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
} from "@/components/ui/sidebar";
import { AvatarDropdown } from "./NavUser";
import { BellRing, Briefcase, LayoutDashboard, Settings, Users } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import type { User } from "@/models/user";


const items = [
  {
    title: "Service",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Job Post",
    url: "/experts",
    icon: Users,
  },
  {
    title: "Projects",
    url: "/jobs",
    icon: Briefcase,
  },
  {
    title: "notification",
    url: "/projects",
    icon: BellRing,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

  

export function AppSidebar() {

  const userInfo = useSelector((state: { user: User | null }) => state.user);

  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="h-15 px-4 text-base  [&_svg]:h-5 [&_svg]:w-5"
                  >
                    <NavLink to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="pb-4">
        <div className="flex items-center gap-5 px-2">
          <AvatarDropdown />

          <div className="min-w-0 flex-1 text-left leading-tight">
            <span className="block truncate text-base font-semibold">
              {userInfo?.fullName}
              
            </span>
            <span className="block truncate text-sm text-muted-foreground">
              {userInfo?.email}
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
