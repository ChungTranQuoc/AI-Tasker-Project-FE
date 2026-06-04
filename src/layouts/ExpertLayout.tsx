import ExpertSidebar from "@/components/expert/dashboard/ExpertSidebar";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

function ExpertLayout() {
  return (
    <SidebarProvider>
      <ExpertSidebar />

      <main className="min-h-screen w-full bg-[#FAFAF7]">
        <DashboardTopbar />

        <section className="p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
}

export default ExpertLayout;
