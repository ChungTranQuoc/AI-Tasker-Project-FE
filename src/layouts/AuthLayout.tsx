import LeftBradingPanel from "@/components/auth/LeftBradingPanel";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <main className="h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-[#FAFAF7]">
      {/* Left Branding Panel */}
      <LeftBradingPanel />

      {/* Right Login Area */}
      <section className="w-full lg:w-[58%] h-full bg-[#FAFAF7] flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <Outlet />
      </section>
    </main>
  );
}

export default AuthLayout;
