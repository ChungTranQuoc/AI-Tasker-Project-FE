import ScrollToTop from "@/components/common/ScrollToTop";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useDashboardRealtime } from "@/hooks/useDashboardRealtime";
import type { RootState } from "@/redux/store";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function ClientLayout() {
  const userInfo = useSelector((state: RootState) => state.currentUser);

  useDashboardRealtime({
    enabled: userInfo?.role === "CLIENT" && Boolean(userInfo?.userId),
    role: "CLIENT",
    userId: userInfo?.userId,
  });

  if (userInfo?.role !== "CLIENT") {
    return <Navigate to={getDashboardRouteForRole(userInfo?.role)} replace />;
  }

  return (
    <SidebarProvider>
      <ScrollToTop />
      <DashboardSidebar role="CLIENT" />

      <main className="min-h-screen w-full bg-background">
        <DashboardTopbar />

        <section className="p-5 lg:p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
}

export default ClientLayout;

