import ScrollToTop from "@/components/common/ScrollToTop";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useDashboardRealtime } from "@/hooks/useDashboardRealtime";
import type { RootState } from "@/redux/store";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function ExpertLayout() {
  const userInfo = useSelector((state: RootState) => state.currentUser);

  useDashboardRealtime({
    enabled: userInfo?.role === "EXPERT" && Boolean(userInfo?.userId),
    role: "EXPERT",
    userId: userInfo?.userId,
  });

  if (userInfo?.role !== "EXPERT") {
    return <Navigate to={getDashboardRouteForRole(userInfo?.role)} replace />;
  }

  return (
    <SidebarProvider>
      <ScrollToTop />
      <DashboardSidebar role="EXPERT" />

      <main className="min-h-screen w-full bg-background">
        <DashboardTopbar />

        <section className="p-5 lg:p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
}

export default ExpertLayout;

