export const ROUTES = {
  HOME_PAGE: "/",
  AUTH_PAGE: "/auth",
  LOGIN_PAGE: "login",
  REGISTER_PAGE: "register",
  FORM_FIELD: "form",
  MARKETPLACE_PAGE: "/marketplace",
  CLIENTS_PUBLIC_PAGE: "/clients",
  EXPERTS_PUBLIC_PAGE: "/experts",
  CLIENT_PAGE: "/client",
  EXPERT_PAGE: "/expert",
  ADMIN_PAGE: "/admin",
  ADMIN_DASHBOARD: "Admin-dashboard",
  DASHBOARD_PAGE: "dashboard",
  PROFILE_PAGE: "profile",
  CLIENTBROWSEJOB: "client-Browse-Jobs",
  CLIENTMYJOBPOST: "my-job-posts",
  EDITJOBPOST: "my-job-posts/:jobPostId/edit",
  EXPERTBROWSEJOB: "expert-Browse-Jobs",
  AISERVICES: "ai-services",
  MYAISERVICES: "my-ai-services",
  PROJECTS_DASHBOARD: "projects",
  PROJECT_WORKSPACE: "projects/:projectId/workspace",
  CREATEJOBPOST: "create-Job-Post",
  FORMCREATEJOBPOST: "form-Create-Job-Post",
  EXPERTINVITATIONS: "expertInvitations",
  CLIENTINVITATIONS: "clientInvitations",
  CREATEAISERVICE: "create-AI-Service",
  EDITAISERVICE: "my-ai-services/:serviceId/edit",
  AISERVICE_DETAIL: "ai-services/:serviceId",
  PROJECTS_PAGE: "/projects",
  PRICING_PAGE: "/pricing",
  ABOUT_PAGE: "/about",
  SEPAY_PAYMENT_SANDBOX_PAGE:"sepay-payment-sandbox-page",
  MESSAGES: "messages",
  MESSAGES_DETAIL: "messages/:conversationId",
  PAYMENT_SUCCESS_PAGE: "/payment/success",
  PAYMENT_CANCEL_PAGE: "/payment/cancel",
  PAYMENT_ERROR_PAGE: "/payment/error",
  WALLET: "wallet",
  INVOICES: "invoices",
  ADMIN_WITHDRAWAL_REQUESTS: "withdrawal-requests",
  ADMIN_EXPERT_VERIFICATIONS: "expert-verifications",
  
  NOTFOUND_PAGE: "*",
};

export const NAVIGATION_ITEMS = [
  {
    name: "Home",
    path: ROUTES.HOME_PAGE,
  },
  {
    name: "Marketplace",
    path: ROUTES.MARKETPLACE_PAGE,
  },
  {
    name: "Clients",
    path: ROUTES.CLIENTS_PUBLIC_PAGE,
  },
  {
    name: "Experts",
    path: ROUTES.EXPERTS_PUBLIC_PAGE,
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


