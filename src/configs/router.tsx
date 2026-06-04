import FormField from "@/components/Auth/FormField";
import AuthLayout from "@/layouts/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import UserLayout from "@/layouts/UserLayout";
import ClientLayout from "@/layouts/ClientLayout";
import ExpertLayout from "@/layouts/ExpertLayout";
import ClientPage from "@/pages/ClientPage";


import { ROUTES } from "@/models/routePath";
import ExpertPage from "@/pages/ExpertPage";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import UserPage from "@/pages/UserPage";
import { createBrowserRouter } from "react-router-dom";

import ClientProfilePage from "@/pages/ClientProfilePage";
import ExpertProfilePage from "@/pages/ExpertProfilePage";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME_PAGE,
    element: <MainLayout />,
    children: [
      {
        path: "",
        element: <HomePage />,
      },
    ],
  },
  {
    path: ROUTES.AUTH_PAGE,
    element: <AuthLayout />,
    children: [
      {
        path: ROUTES.LOGIN_PAGE,
        element: <LoginPage />,
      },
      {
        path: ROUTES.REGISTER_PAGE,
        element: <RegisterPage />,
      },
      {
        path: ROUTES.FORM_FIELD,
        element: <FormField />,
      },
    ],
  },
  {
    path: ROUTES.USER_PAGE,
    element: <UserLayout />,
    children: [
      {
        path: ROUTES.USER_PAGE,
        element: <UserPage />,
      },
    ],
  },
  {
    path: ROUTES.CLIENT_PAGE,
    element: <ClientLayout />,
    children: [
      {
        path: ROUTES.DASHBOARD_PAGE,
        element: <ClientPage />,
      },
      {
        path: ROUTES.PROFILE_PAGE,
        element: <ClientProfilePage />,
      },
    ],
  },
  {
    path: ROUTES.EXPERT_PAGE,
    element: <ExpertLayout />,
    children: [
      {
        path: ROUTES.DASHBOARD_PAGE,
        element: <ExpertPage />,
      },
      {
        path: ROUTES.PROFILE_PAGE,
        element: <ExpertProfilePage />,
      },
    ],
  },
]);
