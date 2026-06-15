import { Bell } from "lucide-react";
import { useSelector } from "react-redux";

import { AvatarDropdown } from "@/components/NavUser";
import SearchInput from "@/components/common/SearchInput";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { RootState } from "@/redux/store";

function DashboardTopbar() {
  const userInfo = useSelector((state: RootState) => state.currentUser);

  return (
    <header className="sticky top-0 z-50 flex h-[70px] items-center justify-between border-b bg-background px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />

        <SearchInput
          containerClassName="hidden w-[360px] md:block"
          className="rounded-full"
          placeholder="Search projects, experts, proposals..."
        />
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
