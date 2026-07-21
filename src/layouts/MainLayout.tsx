import ScrollToTop from "@/components/common/ScrollToTop";
import PublicFooter from "@/components/public/common/PublicFooter";
import PublicNavbar from "@/components/public/common/PublicNavbar";
import PublicScrollReveal from "@/components/public/common/PublicScrollReveal";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-muted">
      <ScrollToTop />
      <PublicScrollReveal />
      <div className="sticky top-0 z-50 shrink-0">
        <PublicNavbar />
      </div>
      <main className="w-full flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}

export default MainLayout;
