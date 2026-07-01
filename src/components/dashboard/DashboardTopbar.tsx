import { useSelector } from "react-redux";

import { AvatarDropdown } from "@/components/NavUser";
import NotificationBell from "@/components/notifications/NotificationBell";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { RootState } from "@/redux/store";

function DashboardTopbar() {
  const userInfo = useSelector((state: RootState) => state.currentUser);

  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b bg-background px-7">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="size-11 rounded-xl [&_svg]:size-6" />
      </div>

      <div className="flex items-center gap-4">
        <NotificationBell />
        <AvatarDropdown avatarUrl={userInfo?.avatarUrl ?? ""} />
      </div>
    </header>
  );
}

export default DashboardTopbar;
