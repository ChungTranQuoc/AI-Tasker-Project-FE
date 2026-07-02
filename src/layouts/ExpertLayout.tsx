import ScrollToTop from "@/components/common/ScrollToTop";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useDashboardRealtime } from "@/hooks/useDashboardRealtime";
import type { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

function ExpertLayout() {
  const userInfo = useSelector((state: RootState) => state.currentUser);

  useDashboardRealtime({
    enabled: Boolean(userInfo?.userId),
    role: "EXPERT",
    userId: userInfo?.userId,
  });

  return (
    <SidebarProvider>
      <ScrollToTop />
      <DashboardSidebar role="EXPERT" />

      <main className="min-h-screen w-full bg-muted/40">
        <DashboardTopbar />

        <section className="p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
}

export default ExpertLayout;

