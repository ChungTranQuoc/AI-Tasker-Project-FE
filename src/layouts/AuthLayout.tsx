import ScrollToTop from "@/components/common/ScrollToTop";
import LeftBradingPanel from "@/components/Auth/LeftBradingPanel";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <main className="flex h-screen w-full flex-col overflow-hidden bg-background lg:flex-row">
      <ScrollToTop />
      <LeftBradingPanel />

      <section className="flex min-h-screen w-screen items-center justify-center bg-muted/50 px-6">
        <Outlet />
      </section>
    </main>
  );
}

export default AuthLayout;

