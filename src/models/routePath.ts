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
  PROFILE_PAGE: "profile",
  CLIENTBROWSEJOB: "client-Browse-Jobs",
  EXPERTBROWSEJOB: "expert-Browse-Jobs",
  CREATEJOBPOST: "create-Job-Post",
  FORMCREATEJOBPOST: "form-Create-Job-Post",

  CREATEAISERVICE: "create-AI-Service",
  PROJECTS_PAGE: "/projects",
  PRICING_PAGE: "/pricing",
  ABOUT_PAGE: "/about",

  NOTFOUND_PAGE: "*",
};

export const NAVIGATION_ITEMS = [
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
