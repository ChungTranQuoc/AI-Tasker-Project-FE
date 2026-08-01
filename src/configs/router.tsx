import FormField from "@/components/Auth/FormField";
import AuthLayout from "@/layouts/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import ClientLayout from "@/layouts/ClientLayout";
import ExpertLayout from "@/layouts/ExpertLayout";
import AdminLayout from "@/layouts/AdminLayout";
import ClientPage from "@/pages/ClientPage";

import { ROUTES } from "@/models/routePath";
import AboutHomePage from "@/pages/home/AboutHomePage";
import ClientsHomePage from "@/pages/home/ClientsHomePage";
import ExpertPage from "@/pages/ExpertPage";
import ExpertsHomePage from "@/pages/home/ExpertsHomePage";
import HomePage from "@/pages/home/HomePage";
import LoginPage from "@/pages/LoginPage";
import MarketplaceHomePage from "@/pages/home/MarketplaceHomePage";
import PricingHomePage from "@/pages/home/PricingHomePage";
import ProjectsHomePage from "@/pages/home/ProjectsHomePage";
import RegisterPage from "@/pages/RegisterPage";
import NotFoundPage from "@/pages/NotFoundPage";
import PaymentSuccessPage from "@/pages/payment-notification/PaymentSuccessPage";
import PaymentCancelPage from "@/pages/payment-notification/PaymentCancelPage";
import PaymentErrorPage from "@/pages/payment-notification/PaymentErrorPage";
import { createBrowserRouter } from "react-router-dom";

import AIServiceMarketplacePage from "@/pages/AIServiceMarketplacePage";
import AIServiceDetailPage from "@/pages/AIServiceDetailPage";
import ClientProfilePage from "@/pages/ClientProfilePage";
import ExpertProfilePage from "@/pages/ExpertProfilePage";
import ExpertPublicProfilePage from "@/pages/ExpertPublicProfilePage";
import ExpertVerificationPage from "@/pages/ExpertVerificationPage";
import JobPostPage from "@/pages/JobPostPage";
import MyAIServicesPage from "@/pages/MyAIServicesPage";
import MyJobPostsPage from "@/pages/MyJobPostsPage";
import ProjectsPage from "@/pages/ProjectsPage";
import ProjectWorkspacePage from "@/pages/ProjectWorkspacePage";

import UpdateAIService from "@/components/expert/update-service/UpdateAIService";
import CreateAIService from "@/components/expert/create-service/CreateAIService";
import ChooseModelForm from "@/components/client/ChooseModelForm";
import CreateJobPost from "@/components/client/CreateJobPost";
import UpdateJobPost from "@/components/client/update-job-post/UpdateJobPost";
import ExpertInvitations from "@/pages/ExpertInvitations";
import SepayPage from "@/pages/home/SepayPage";
import MessagesPage from "@/pages/MessagesPage";
import WalletPage from "@/pages/WalletPage";
import ClientInvitationsPages from "@/pages/ClientInvitationsPages";
import AdminWithdrawalRequestsPage from "@/pages/AdminWithdrawalRequestsPage";
import AdminDashboardPage from "@/pages/AdminDashboardPage";
import { GoogleCallback } from "@/components/GoogleCallBack";
import AdminExpertVerificationsPage from "@/pages/AdminExpertVerificationsPage";
import AdminAIServiceReviewsPage from "@/pages/AdminAIServiceReviewsPage";
import AdminUsersPage from "@/pages/AdminUsersPage";
import AdminDisputesPage from "@/pages/AdminDisputesPage";
import AdminTaxonomyPage from "@/pages/AdminTaxonomyPage";
import AdminContentModerationPage from "@/pages/AdminContentModerationPage";
import AdminTransactionsPage from "@/pages/AdminTransactionsPage";
import InvoicesPage from "@/pages/InvoicesPage";
import ReviewCenterPage from "@/pages/ReviewCenterPage";
import DisputeReportsPage from "@/pages/DisputeReportsPage";
export const router = createBrowserRouter([
  {
    path: ROUTES.HOME_PAGE,
    element: <MainLayout />,
    children: [
      {
        path: "",
        element: <HomePage />,
      },
      {
        path: ROUTES.MARKETPLACE_PAGE,
        element: <MarketplaceHomePage />,
      },
      {
        path: ROUTES.CLIENTS_PUBLIC_PAGE,
        element: <ClientsHomePage />,
      },
      {
        path: ROUTES.EXPERTS_PUBLIC_PAGE,
        element: <ExpertsHomePage />,
      },
      {
        path: ROUTES.PROJECTS_PAGE,
        element: <ProjectsHomePage />,
      },
      {
        path: ROUTES.PRICING_PAGE,
        element: <PricingHomePage />,
      },
      {
        path: ROUTES.ABOUT_PAGE,
        element: <AboutHomePage />,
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
      {
        path: ROUTES.GOOGLE_CALLBACK,
        element: <GoogleCallback />,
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
      {
        path: ROUTES.CLIENTBROWSEJOB,
        element: <JobPostPage />,
      },
      {
        path: ROUTES.CLIENTMYJOBPOST,
        element: <MyJobPostsPage />,
      },
      {
        path: ROUTES.PROJECTS_DASHBOARD,
        element: <ProjectsPage />,
      },
      {
        path: ROUTES.PROJECT_WORKSPACE,
        element: <ProjectWorkspacePage />,
      },
      {
        path: ROUTES.DISPUTE_REPORTS,
        element: <DisputeReportsPage />,
      },
      {
        path: ROUTES.EDITJOBPOST,
        element: <UpdateJobPost />,
      },
      {
        path: ROUTES.AISERVICES,
        element: <AIServiceMarketplacePage />,
      },
      {
        path: ROUTES.MYAISERVICES,
        element: <MyAIServicesPage />,
      },
      {
        path: ROUTES.AISERVICE_DETAIL,
        element: <AIServiceDetailPage />,
      },
      {
        path: ROUTES.EXPERT_PUBLIC_PROFILE,
        element: <ExpertPublicProfilePage />,
      },
      {
        path: ROUTES.CREATEJOBPOST,
        element: <ChooseModelForm />,
      },
      {
        path: ROUTES.FORMCREATEJOBPOST,
        element: <CreateJobPost />,
      },
      {
        path: ROUTES.CLIENTINVITATIONS,
        element: <ClientInvitationsPages/>
      },
      {
        path: ROUTES.MESSAGES,
        element: <MessagesPage />,
      },
      {
        path: ROUTES.MESSAGES_DETAIL,
        element: <MessagesPage />,
      },
      {
        path: ROUTES.WALLET,
        element: <WalletPage />,
      },
      {
        path: ROUTES.INVOICES,
        element: <InvoicesPage />,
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
      {
        path: ROUTES.EXPERT_VERIFICATION,
        element: <ExpertVerificationPage />,
      },
      {
        path: ROUTES.REVIEW_CENTER,
        element: <ReviewCenterPage />,
      },
      {
        path: ROUTES.EXPERTBROWSEJOB,
        element: <JobPostPage />,
      },
      {
        path: ROUTES.AISERVICES,
        element: <AIServiceMarketplacePage />,
      },
      {
        path: ROUTES.MYAISERVICES,
        element: <MyAIServicesPage />,
      },
      {
        path: ROUTES.PROJECTS_DASHBOARD,
        element: <ProjectsPage />,
      },
      {
        path: ROUTES.PROJECT_WORKSPACE,
        element: <ProjectWorkspacePage />,
      },
      {
        path: ROUTES.DISPUTE_REPORTS,
        element: <DisputeReportsPage />,
      },
      {
        path: ROUTES.CREATEAISERVICE,
        element: <CreateAIService />,
      },
      {
        path: ROUTES.EXPERTINVITATIONS,
        element: <ExpertInvitations />,
      },
      {
        path: ROUTES.EDITAISERVICE,
        element: <UpdateAIService />,
      },
      {
        path: ROUTES.AISERVICE_DETAIL,
        element: <AIServiceDetailPage />,
      },
      {
        path: ROUTES.EXPERT_PUBLIC_PROFILE,
        element: <ExpertPublicProfilePage />,
      },
      {
        path: ROUTES.WALLET,
        element: <WalletPage />,
      },
      {
        path: ROUTES.MESSAGES,
        element: <MessagesPage />,
      },
      {
        path: ROUTES.MESSAGES_DETAIL,
        element: <MessagesPage />,
      },
    ],
  },
  {
    path: ROUTES.ADMIN_PAGE,
    element: <AdminLayout />,
    children: [{
      path: ROUTES.ADMIN_DASHBOARD,
      element: <AdminDashboardPage />,
    },
      {
        path: ROUTES.ADMIN_USERS,
        element: <AdminUsersPage />,
      },
      {
        path: ROUTES.ADMIN_EXPERT_VERIFICATIONS,
        element: <AdminExpertVerificationsPage />,
      },
      {
        path: ROUTES.ADMIN_AI_SERVICE_REVIEWS,
        element: <AdminAIServiceReviewsPage />,
      },
      {
        path: ROUTES.ADMIN_WITHDRAWAL_REQUESTS,
        element: <AdminWithdrawalRequestsPage />,
      },
      {
        path: ROUTES.ADMIN_DISPUTES,
        element: <AdminDisputesPage />,
      },
      {
        path: ROUTES.ADMIN_TAXONOMY,
        element: <AdminTaxonomyPage />,
      },
      {
        path: ROUTES.ADMIN_CONTENT_MODERATION,
        element: <AdminContentModerationPage />,
      },
      {
        path: ROUTES.ADMIN_TRANSACTIONS,
        element: <AdminTransactionsPage />,
      },
    ],
  },
  {
    path: ROUTES.PAYMENT_SUCCESS_PAGE,
    element: <PaymentSuccessPage />,
  },
  {
    path: ROUTES.PAYMENT_CANCEL_PAGE,
    element: <PaymentCancelPage />,
  },
  {
    path: ROUTES.PAYMENT_ERROR_PAGE,
    element: <PaymentErrorPage />,
  },
  {
    path: ROUTES.SEPAY_PAYMENT_SANDBOX_PAGE,
    element: <SepayPage />,
  },
  {
    path: ROUTES.NOTFOUND_PAGE,
    element: <NotFoundPage />,
  },
]);

