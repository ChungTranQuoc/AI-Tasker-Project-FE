import ScrollToTop from "@/components/common/ScrollToTop";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useDashboardRealtime } from "@/hooks/useDashboardRealtime";
import type { RootState } from "@/redux/store";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";
import { isExpertVerified } from "@/utils/expertProfile";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ROUTES } from "@/models/routePath";

function ExpertLayout() {
  const userInfo = useSelector((state: RootState) => state.currentUser);
  const location = useLocation();
  const verified = isExpertVerified(userInfo?.expertProfile);
  const verificationPath = `${ROUTES.EXPERT_PAGE}/${ROUTES.EXPERT_VERIFICATION}`;
  const profilePath = `${ROUTES.EXPERT_PAGE}/${ROUTES.PROFILE_PAGE}`;
  const reviewCenterPath = `${ROUTES.EXPERT_PAGE}/${ROUTES.REVIEW_CENTER}`;
  const isVerificationAllowedPath =
    location.pathname === verificationPath ||
    location.pathname.startsWith(`${verificationPath}/`) ||
    location.pathname === profilePath ||
    location.pathname.startsWith(`${profilePath}/`) ||
    location.pathname === reviewCenterPath ||
    location.pathname.startsWith(`${reviewCenterPath}/`);

  useDashboardRealtime({
    enabled: userInfo?.role === "EXPERT" && Boolean(userInfo?.userId),
    role: "EXPERT",
    userId: userInfo?.userId,
  });

  if (userInfo?.role !== "EXPERT") {
    return <Navigate to={getDashboardRouteForRole(userInfo?.role)} replace />;
  }

  if (!verified && !isVerificationAllowedPath) {
    return <Navigate to={verificationPath} replace />;
  }

  return (
    <SidebarProvider>
      <ScrollToTop />
      <DashboardSidebar role="EXPERT" />

      <main className="min-h-screen w-full bg-background">
        <DashboardTopbar />

        <section className="p-5 lg:p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
}

export default ExpertLayout;

