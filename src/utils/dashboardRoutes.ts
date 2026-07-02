import { ROUTES } from "@/models/routePath";
import type { User } from "@/models/user";

export const getDashboardRouteForRole = (role?: User["role"] | null) => {
  if (role === "ADMIN") {
    return `${ROUTES.ADMIN_PAGE}/${ROUTES.ADMIN_WITHDRAWAL_REQUESTS}`;
  }

  if (role === "EXPERT") {
    return `${ROUTES.EXPERT_PAGE}/${ROUTES.DASHBOARD_PAGE}`;
  }

  if (role === "CLIENT") {
    return `${ROUTES.CLIENT_PAGE}/${ROUTES.DASHBOARD_PAGE}`;
  }

  return `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;
};
