import LeftBradingPanel from "@/components/Auth/LeftBradingPanel";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <main className="h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-[#FAFAF7]">
      {/* Left Branding Panel */}
      <LeftBradingPanel />

      {/* Right Login Area */}
      <section className="flex min-h-screen w-screen items-center justify-center bg-gray-100 px-6">
        <Outlet />
      </section>
    </main>
  );
}

export default AuthLayout;
