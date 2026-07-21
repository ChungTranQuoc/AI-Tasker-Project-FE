import ScrollToTop from "@/components/common/ScrollToTop";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useDashboardRealtime } from "@/hooks/useDashboardRealtime";
import type { RootState } from "@/redux/store";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import { getExpertProfileApi } from "@/services/expertApi";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";
import { isExpertVerified } from "@/utils/expertProfile";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ROUTES } from "@/models/routePath";

function ExpertLayout() {
  const userInfo = useSelector((state: RootState) => state.currentUser);
  const dispatch = useDispatch();
  const location = useLocation();
  const verified = isExpertVerified(userInfo?.expertProfile);
  const expertProfileId = userInfo?.expertProfile?.expertProfileId;
  const verificationPath = `${ROUTES.EXPERT_PAGE}/${ROUTES.EXPERT_VERIFICATION}`;
  const profilePath = `${ROUTES.EXPERT_PAGE}/${ROUTES.PROFILE_PAGE}`;
  const reviewCenterPath = `${ROUTES.EXPERT_PAGE}/${ROUTES.REVIEW_CENTER}`;
  const publicExpertProfilePath = `${ROUTES.EXPERT_PAGE}/experts/`;
  const isVerificationAllowedPath =
    location.pathname === verificationPath ||
    location.pathname.startsWith(`${verificationPath}/`) ||
    location.pathname === profilePath ||
    location.pathname.startsWith(`${profilePath}/`) ||
    location.pathname === reviewCenterPath ||
    location.pathname.startsWith(`${reviewCenterPath}/`) ||
    location.pathname.startsWith(publicExpertProfilePath);

  useDashboardRealtime({
    enabled: userInfo?.role === "EXPERT" && Boolean(userInfo?.userId),
    role: "EXPERT",
    userId: userInfo?.userId,
  });

  const expertProfileQuery = useQuery({
    queryKey: ["expert-profile", expertProfileId],
    queryFn: () => getExpertProfileApi(expertProfileId ?? 0),
    enabled: userInfo?.role === "EXPERT" && Boolean(expertProfileId),
  });

  useEffect(() => {
    if (!userInfo || !expertProfileQuery.data) return;

    dispatch(
      setCurrentUser({
        ...userInfo,
        expertProfile: {
          ...expertProfileQuery.data,
          yearsOfExperience:
            expertProfileQuery.data.yearsOfExperience ??
            expertProfileQuery.data.yearOfExperience ??
            0,
        },
      }),
    );
  }, [dispatch, expertProfileQuery.data, userInfo?.userId]);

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

      <main className="min-h-screen min-w-0 flex-1 overflow-x-visible bg-background">
        <DashboardTopbar />

        <section className="min-w-0 max-w-full overflow-x-visible p-5 lg:p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
}

export default ExpertLayout;

