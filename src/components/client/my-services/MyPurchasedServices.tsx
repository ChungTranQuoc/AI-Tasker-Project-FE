import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Archive, CheckCircle2, Layers3 } from "lucide-react";

import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import { useMyProjects } from "@/hooks/useMyProjects";
import { ROUTES } from "@/models/routePath";
import type { ClientServiceResponse } from "@/types/aiService.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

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
  const [activeTab, setActiveTab] = useState<MyServicesTab>(
    requestedTab === "completed-projects" ? "completed-projects" : "ai-services",
  );
  const [selectedService, setSelectedService] =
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
    setActiveTab(tab);

    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("tab", tab);

    if (tab !== "completed-projects") {
      nextParams.delete("projectId");
    }

    setSearchParams(nextParams, { replace: true });
  };

  useEffect(() => {
    setActiveTab(
      requestedTab === "completed-projects"
        ? "completed-projects"
        : "ai-services",
    );
  }, [requestedTab]);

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
            Client Library
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
            My Services
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Download purchased AI products and completed project handoffs from one workspace.
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[420px]">
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
              <Archive className="size-3.5" />
              AI services
            </div>
            <p className="mt-2 text-2xl font-extrabold text-foreground">
              {purchasedServices.length}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
              <CheckCircle2 className="size-3.5" />
              Projects
            </div>
            <p className="mt-2 text-2xl font-extrabold text-foreground">
              {completedProjects.length}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
              <Layers3 className="size-3.5" />
              Showing
            </div>
            <p className="mt-2 truncate text-sm font-extrabold text-foreground">
              {activeTab === "ai-services" ? "AI services" : "Projects"}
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
          onSelectService={setSelectedService}
        />
      ) : (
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
      )}

      <PurchasedServiceDetailDialog
        item={selectedService}
        open={Boolean(selectedService)}
        onOpenChange={(open) => {
          if (!open) setSelectedService(null);
        }}
      />
    </div>
  );
};

export default MyPurchasedServices;
