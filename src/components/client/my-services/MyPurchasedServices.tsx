import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Archive, CheckCircle2, Layers3 } from "lucide-react";

import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import { useMyProjects } from "@/hooks/useMyProjects";
import { ROUTES } from "@/models/routePath";
import type { ClientServiceResponse } from "@/types/aiService.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";
import ClientServiceRatingDialog from "@/components/ratings/ClientServiceRatingDialog";
import MyReviewsSection from "@/components/ratings/MyReviewsSection";
import { useMyClientRatings } from "@/hooks/useMyClientRatings";

import MyServicesTabs from "./components/MyServicesTabs";
import CompletedProjectsSection from "./components/completed-projects/CompletedProjectsSection";
import PurchasedServiceDetailDialog from "./components/purchased-services/PurchasedServiceDetailDialog";
import PurchasedServicesSection from "./components/purchased-services/PurchasedServicesSection";
import type { MyServicesTab } from "./types";
import { isCompletedProject } from "./utils";

const MyPurchasedServices = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const selectedProjectId = searchParams.get("projectId");
  const activeTab: MyServicesTab =
    requestedTab === "completed-projects" || requestedTab === "my-reviews"
      ? requestedTab
      : "ai-services";
  const [selectedService, setSelectedService] =
    useState<ClientServiceResponse | null>(null);
  const [serviceToReview, setServiceToReview] =
    useState<ClientServiceResponse | null>(null);

  const purchasedServicesQuery = useMyPurchasedAIServices();
  const projectsQuery = useMyProjects("", true);

  const purchasedServices = purchasedServicesQuery.data ?? [];
  const completedProjects = useMemo(
    () =>
      [...(projectsQuery.data ?? [])]
        .filter(isCompletedProject)
        .sort((a, b) => {
          const left = new Date(a.completedAt ?? a.updateAt ?? 0).getTime();
          const right = new Date(b.completedAt ?? b.updateAt ?? 0).getTime();
          return right - left;
        }),
    [projectsQuery.data],
  );
  const clientRatings = useMyClientRatings({
    projects: completedProjects,
    services: purchasedServices,
  });

  const handleOpenWorkspace = (project: ProjectCardType) => {
    if (!project.projectId) return;

    navigate(
      ROUTES.CLIENT_PAGE +
        "/" +
        ROUTES.PROJECTS_DASHBOARD +
        "/" +
        project.projectId +
        "/workspace",
      { state: { project } },
    );
  };

  const handleTabChange = (tab: MyServicesTab) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("tab", tab);

    if (tab !== "completed-projects") {
      nextParams.delete("projectId");
    }

    setSearchParams(nextParams, { replace: true });
  };

  useEffect(() => {
    if (
      activeTab !== "completed-projects" ||
      !selectedProjectId ||
      projectsQuery.isLoading
    ) {
      return;
    }

    window.requestAnimationFrame(() => {
      document
        .getElementById("completed-project-" + selectedProjectId)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, [
    activeTab,
    completedProjects.length,
    projectsQuery.isLoading,
    selectedProjectId,
  ]);

  return (
    <div className="app-page-shell">
      <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase text-muted-foreground">
            Thư viện khách hàng
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
            Dịch vụ của tôi
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Tải sản phẩm AI đã mua và tệp bàn giao của dự án đã hoàn thành tại cùng một nơi.
          </p>
        </div>

        <div className="grid min-w-0 gap-2 sm:grid-cols-3 lg:w-full lg:max-w-[420px]">
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
              <Archive className="size-3.5" />
              Dịch vụ AI
            </div>
            <p className="mt-2 text-2xl font-extrabold text-foreground">
              {purchasedServices.length}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
              <CheckCircle2 className="size-3.5" />
              Dự án
            </div>
            <p className="mt-2 text-2xl font-extrabold text-foreground">
              {completedProjects.length}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
              <Layers3 className="size-3.5" />
              Đang hiển thị
            </div>
            <p className="mt-2 truncate text-sm font-extrabold text-foreground">
              {activeTab === "ai-services"
                ? "Dịch vụ AI"
                : activeTab === "completed-projects"
                  ? "Dự án"
                  : "Đánh giá của tôi"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <MyServicesTabs
          activeTab={activeTab}
          completedProjectCount={completedProjects.length}
          onTabChange={handleTabChange}
          purchasedServiceCount={purchasedServices.length}
          reviewCount={clientRatings.reviews.length}
        />
      </div>

      {activeTab === "ai-services" ? (
        <PurchasedServicesSection
          services={purchasedServices}
          isLoading={purchasedServicesQuery.isLoading}
          isError={purchasedServicesQuery.isError}
          onRetry={() => {
            void purchasedServicesQuery.refetch();
          }}
          onReviewService={setServiceToReview}
          onSelectService={setSelectedService}
        />
      ) : activeTab === "completed-projects" ? (
        <CompletedProjectsSection
          projects={completedProjects}
          isLoading={projectsQuery.isLoading}
          isError={projectsQuery.isError}
          onRetry={() => {
            void projectsQuery.refetch();
          }}
          onOpenWorkspace={handleOpenWorkspace}
          selectedProjectId={selectedProjectId}
        />
      ) : (
        <MyReviewsSection
          reviews={clientRatings.reviews}
          isLoading={clientRatings.isLoading}
          isError={clientRatings.isError}
          onRetry={() => {
            void clientRatings.refetch();
          }}
        />
      )}

      <PurchasedServiceDetailDialog
        item={selectedService}
        open={Boolean(selectedService)}
        onOpenChange={(open) => {
          if (!open) setSelectedService(null);
        }}
      />

      <ClientServiceRatingDialog
        item={serviceToReview}
        open={Boolean(serviceToReview)}
        onOpenChange={(open) => {
          if (!open) setServiceToReview(null);
        }}
      />
    </div>
  );
};

export default MyPurchasedServices;
