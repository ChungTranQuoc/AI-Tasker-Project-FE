import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search } from "lucide-react";
import { AvatarWithBadge } from "./AvartaWithBarge";
import { useSelector } from "react-redux";
import type { User } from "@/models/user";
import { AvatarDropdown } from "../NavUser";

function DashboardTopbar() {

    const userInfo = useSelector((state: { user: User | null }) => state.user);
  return (
    // thanh search và thông báo ở trên cùng của dashboard, có thể dùng lại cho các layout khác nếu cần thiết
    <header className="sticky top-0 z-50 flex h-[70px] items-center justify-between border-b bg-white px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />

        <div className="flex h-11 w-[360px] items-center gap-3 rounded-full border px-4">
          <Search size={18} className="text-zinc-500" />
          <input
            className="w-full bg-transparent text-sm outline-none"
            placeholder="Search  di tui tim kiem cho"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} />
        <div className="flex items-center gap-5 px-2">
                 <AvatarDropdown />
       
                 {/* <div className="min-w-0 flex-1 text-left leading-tight">
                   <span className="block truncate text-base font-semibold">
                     {userInfo?.fullName}
                     
                   </span>
                   <span className="block truncate text-sm text-muted-foreground">
                     {userInfo?.email}
                   </span>
                 </div> */}
               </div>
      </div>
    </header>
  );  
}

export default DashboardTopbar;
