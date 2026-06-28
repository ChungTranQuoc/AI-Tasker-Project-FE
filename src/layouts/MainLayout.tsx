import ScrollToTop from "@/components/common/ScrollToTop";
import PublicFooter from "@/components/public/common/PublicFooter";
import PublicNavbar from "@/components/public/common/PublicNavbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-muted">
      <ScrollToTop />
      <PublicNavbar />
      <main className="w-full flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}

export default MainLayout;

