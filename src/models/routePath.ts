export const ROUTES = {
  HOME_PAGE: "/",
  AUTH_PAGE: "/auth",
  LOGIN_PAGE: "login",
  REGISTER_PAGE: "register",
  FORM_FIELD: "form",

  MARKETPLACE_PAGE: "/marketplace",

  CLIENT_PAGE: "/client",
  EXPERT_PAGE: "/expert",
  DASHBOARD_PAGE: "dashboard",
  USER_PAGE: "/userpage",
  PROFILE_PAGE: "profile",

  PROJECTS_PAGE: "/projects",
  PRICING_PAGE: "/pricing",
  ABOUT_PAGE: "/about",

  NOTFOUND_PAGE: "*",
};

export const NAVIGATE_kEY = [
  {
    name: "Marketplace",
    path: ROUTES.MARKETPLACE_PAGE,
  },
  {
    name: "Clients",
    path: ROUTES.CLIENT_PAGE,
  },
  {
    name: "Experts",
    path: ROUTES.EXPERT_PAGE,
  },
  {
    name: "Projects",
    path: ROUTES.PROJECTS_PAGE,
  },
  {
    name: "Pricing",
    path: ROUTES.PRICING_PAGE,
  },
  {
    name: "About",
    path: ROUTES.ABOUT_PAGE,
  },
];
