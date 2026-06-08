import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  FileText,
  FolderOpen,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  User,
  Wallet,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const expertItems = [
  { title: "Dashboard", url: "/expert/dashboard", icon: LayoutDashboard },
  { title: "Profile", url: "/expert/profile", icon: User },
  { title: "Projects", url: "/expert/projects", icon: FolderOpen },
  { title: "Proposals", url: "/expert/proposals", icon: FileText },
  { title: "Services", url: "/expert/services", icon: Sparkles },
  { title: "Wallet", url: "/expert/wallet", icon: Wallet },
  { title: "Settings", url: "/expert/settings", icon: Settings },
];

function ExpertSidebar() {
  return (
    <Sidebar className="border-r bg-[#F4F7FB]">
      <SidebarHeader className="px-4 py-5">
        <h1 className="text-xl font-bold text-[#10251d]">AITasker</h1>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarMenu>
          {expertItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild className="h-11 px-4">
                <NavLink to={item.url}>
                  <item.icon />
                  <span>{item.title}</span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <button className="mb-4 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#123f32] text-white">
          + Post a Job
        </button>

        <div className="space-y-4 text-sm text-zinc-600">
          <div className="flex items-center gap-3">
            <HelpCircle size={18} />
            Help Center
          </div>

          {/* <div className="flex items-center gap-3">
            <LogOut size={18} />
            Log Out
          </div> */}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export default ExpertSidebar;
