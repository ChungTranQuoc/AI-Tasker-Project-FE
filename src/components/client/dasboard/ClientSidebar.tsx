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
  MessageSquare,
  Plus,
  Settings,
  Wallet,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const clientItems = [
  { title: "Dashboard", url: "/client/dashboard", icon: LayoutDashboard },
  { title: "Projects", url: "/client/projects", icon: FolderOpen },
  { title: "Proposals", url: "/client/proposals", icon: FileText },
  { title: "Messages", url: "/client/messages", icon: MessageSquare },
  { title: "Wallet", url: "/client/wallet", icon: Wallet },
  // { title: "Settings", url: "/client/settings", icon: Settings },
];

function ClientSidebar() {
  return (
    <Sidebar className="border-r bg-[#F4F7FB]">
      <SidebarHeader className="px-4 py-5">
        <h1 className="text-xl font-bold text-[#10251d]">AITasker</h1>
        <p className="text-sm text-zinc-500">Client Dashboard</p>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarMenu>
          {clientItems.map((item) => (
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
          <Plus size={18} />
          Post a Job
        </button>

        <div className="space-y-4 text-sm text-zinc-600">
          <div className="flex items-center gap-3">
            <HelpCircle size={18} />
            Help Center
          </div>

          {/* <div className="flex items-center gap-3">
            <LogOut size={18} />
            log Out
          </div> */}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export default ClientSidebar;
