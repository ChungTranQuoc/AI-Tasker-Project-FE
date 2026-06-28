import ScrollToTop from "@/components/common/ScrollToTop";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

function ExpertLayout() {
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

