import ScrollToTop from "@/components/common/ScrollToTop";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

function ClientLayout() {
  return (
    <SidebarProvider>
      <ScrollToTop />
      <DashboardSidebar role="CLIENT" />

      <main className="min-h-screen w-full bg-muted/40">
        <DashboardTopbar />

        <section className="p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
}

export default ClientLayout;

