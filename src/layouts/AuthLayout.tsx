import ScrollToTop from "@/components/common/ScrollToTop";
import LeftBradingPanel from "@/components/Auth/LeftBradingPanel";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <main className="min-h-dvh w-full overflow-x-hidden bg-background lg:grid lg:grid-cols-[minmax(320px,42%)_minmax(0,1fr)]">
      <ScrollToTop />
      <LeftBradingPanel />

      <section className="flex min-h-dvh min-w-0 items-center justify-center bg-muted/50 px-4 py-6 sm:px-6">
        <Outlet />
      </section>
    </main>
  );
}

export default AuthLayout;

