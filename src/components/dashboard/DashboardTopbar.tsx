import { Bell, Search } from "lucide-react";
import { useSelector } from "react-redux";

import { AvatarDropdown } from "@/components/NavUser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { RootState } from "@/redux/store";

function DashboardTopbar() {
  const userInfo = useSelector((state: RootState) => state.currentUser);

  return (
    <header className="sticky top-0 z-50 flex h-[70px] items-center justify-between border-b bg-background px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />

        <div className="relative hidden w-[360px] md:block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="rounded-full pl-9"
            placeholder="Search projects, experts, proposals..."
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="button" variant="ghost" size="icon">
          <Bell className="size-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <AvatarDropdown avatarUrl={userInfo?.avatarUrl ?? ""} />
      </div>
    </header>
  );
}

export default DashboardTopbar;
