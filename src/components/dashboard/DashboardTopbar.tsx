import { useSelector } from "react-redux";

import { AvatarDropdown } from "@/components/NavUser";
import NotificationBell from "@/components/notifications/NotificationBell";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { RootState } from "@/redux/store";

function DashboardTopbar() {
  const userInfo = useSelector((state: RootState) => state.currentUser);

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-card/90 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="size-10 rounded-md border border-border bg-background text-foreground hover:bg-muted [&_svg]:size-5" />
      </div>

      <div className="flex items-center gap-3">
        <NotificationBell />
        <AvatarDropdown avatarUrl={userInfo?.avatarUrl ?? ""} />
      </div>
    </header>
  );
}

export default DashboardTopbar;
